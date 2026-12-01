import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import test from 'node:test';

const CLAIM = /function\s+public\.claim_member_import\s*\(\s*(?:p_profile_id\s+)?uuid\s*,\s*(?:p_email\s+)?text\s*\)/;
const TRIGGER = /function\s+public\.handle_new_user\s*\(\s*\)/;
const CLIENT_ROLES = ['public', 'anon', 'authenticated'];
const MIGRATION = 'supabase/migrations/2026-12-01-lock-import-claim-rpc.sql';

function stripSql(sql) {
  return sql
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/--[^\n]*/g, ' ')
    .replace(/\$[A-Za-z0-9_]*\$[\s\S]*?\$[A-Za-z0-9_]*\$/g, ' ');
}

function statements(sql) {
  return stripSql(sql)
    .split(';')
    .map((part) => part.replace(/\s+/g, ' ').trim().toLowerCase())
    .filter(Boolean);
}

function privilegeTargets(sql, kind, signature) {
  const roles = new Set();
  const verb = kind === 'revoke' ? 'from' : 'to';
  for (const statement of statements(sql)) {
    if (!statement.startsWith(`${kind} `)) continue;
    if (!/\b(execute|all)\b/.test(statement)) continue;
    if (!signature.test(statement)) continue;
    const tail = statement.split(new RegExp(`\\b${verb}\\b`)).slice(1).join(' ');
    for (const role of tail.split(',')) {
      const name = role.trim().split(/\s+/)[0];
      if (name) roles.add(name);
    }
  }
  return roles;
}

export function lockGaps(sql) {
  const gaps = [];
  for (const [name, signature] of [['claim_member_import', CLAIM], ['handle_new_user', TRIGGER]]) {
    const revoked = privilegeTargets(sql, 'revoke', signature);
    for (const role of CLIENT_ROLES) {
      if (!revoked.has(role)) gaps.push(`missing revoke of ${name} from ${role}`);
    }
    const granted = privilegeTargets(sql, 'grant', signature);
    for (const role of granted) {
      if (CLIENT_ROLES.includes(role)) gaps.push(`grants ${name} to ${role}`);
    }
    if (name === 'claim_member_import' && !granted.has('service_role')) {
      gaps.push('missing grant of claim_member_import to service_role');
    }
    if (name === 'handle_new_user' && granted.size > 0) {
      gaps.push(`handle_new_user grants execute to ${[...granted].join(', ')}`);
    }
  }
  return gaps;
}

function walk(dir, files) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist' || name === '.expo') continue;
    const path = join(dir, name);
    const info = statSync(path);
    if (info.isDirectory()) walk(path, files);
    else if (['.js', '.jsx', '.mjs', '.ts', '.tsx'].includes(extname(name))) files.push(path);
  }
  return files;
}

const unlockedSql = `
create or replace function public.claim_member_import(p_profile_id uuid, p_email text)
returns void language plpgsql security definer set search_path = public as $$
begin
  return;
end; $$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform public.claim_member_import(new.id, new.email);
  return new;
end; $$;
`;

const lockedSql = `
revoke execute on function public.claim_member_import(uuid, text) from public;
revoke execute on function public.claim_member_import(uuid, text) from anon;
revoke execute on function public.claim_member_import(uuid, text) from authenticated;
grant execute on function public.claim_member_import(uuid, text) to service_role;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
`;

test('old import-claim SQL is executable by client roles', () => {
  const gaps = lockGaps(unlockedSql);
  assert.ok(gaps.some((gap) => gap.includes('claim_member_import from public')));
  assert.ok(gaps.some((gap) => gap.includes('claim_member_import from anon')));
  assert.ok(gaps.some((gap) => gap.includes('claim_member_import from authenticated')));
  assert.ok(gaps.some((gap) => gap.includes('handle_new_user from public')));
  assert.ok(gaps.some((gap) => gap.includes('service_role')));
});

test('a combined revoke and a service_role grant locks both functions', () => {
  assert.deepEqual(lockGaps(lockedSql), []);
});

test('schema.sql and the 2026-12-01 migration lock both functions', () => {
  const schema = readFileSync('supabase/schema.sql', 'utf8');
  assert.match(
    schema,
    /function public\.claim_member_import\(p_profile_id uuid, p_email text\)\s*returns void language plpgsql security definer set search_path = public/,
  );
  assert.match(
    schema,
    /function public\.handle_new_user\(\)\s*returns trigger language plpgsql security definer set search_path = public/,
  );
  assert.match(schema, /perform public\.claim_member_import\(new\.id, new\.email\)/);
  assert.deepEqual(lockGaps(schema), [], `supabase/schema.sql\n${lockGaps(schema).join('\n')}`);
  assert.equal(existsSync(MIGRATION), true, `missing ${MIGRATION}`);
  const migration = readFileSync(MIGRATION, 'utf8');
  assert.equal(/create\s+or\s+replace\s+function/i.test(migration), false);
  assert.deepEqual(lockGaps(migration), [], `${MIGRATION}\n${lockGaps(migration).join('\n')}`);
});

test('browser and server code do not call the import functions', () => {
  const files = ['src', 'api', 'scripts', 'mobile'].flatMap((dir) => walk(dir, []));
  const callers = [];
  for (const file of files) {
    if (file.endsWith('verify-import-claim-lock.mjs')) continue;
    const source = readFileSync(file, 'utf8');
    if (/\.rpc\(\s*['"]claim_member_import['"]/.test(source) || /\.rpc\(\s*['"]handle_new_user['"]/.test(source)) {
      callers.push(file);
    }
  }
  assert.deepEqual(callers, []);
  const roster = readFileSync('src/pages/AdminMembers.jsx', 'utf8');
  assert.match(roster, /\.from\(\s*['"]member_import['"]\s*\)/);
});
