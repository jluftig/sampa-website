import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { matchRoute, routes } from '../src/lib/routeManifest.js';

const PREVIEW_PATHS = [
  '/preview/redesign',
  '/preview/concept-a',
  '/preview/concept-a/join',
  '/preview/concept-b',
  '/preview/concept-b/join',
];

const PAGE_FILES = [
  'src/pages/preview/PreviewRedesignHub.jsx',
  'src/pages/preview/PreviewConceptAHome.jsx',
  'src/pages/preview/PreviewConceptAJoin.jsx',
  'src/pages/preview/PreviewConceptBHome.jsx',
  'src/pages/preview/PreviewConceptBJoin.jsx',
];

test('preview redesign routes are public, unmatched by the sitemap, and declared', () => {
  for (const path of PREVIEW_PATHS) {
    const route = matchRoute(path);
    assert.ok(route, path);
    assert.equal(route.path, path);
    assert.equal(route.sitemap, undefined);
    assert.equal(route.devOnly, undefined);
  }
  const sitemap = readFileSync('public/sitemap.xml', 'utf8');
  assert.equal(sitemap.includes('/preview/'), false);
});

test('preview pages set noindex and keep Join CTAs on the live flow', () => {
  const shell = readFileSync('src/components/preview/PreviewShell.jsx', 'utf8');
  assert.match(shell, /noindex, nofollow/);
  for (const file of PAGE_FILES) {
    const source = readFileSync(file, 'utf8');
    assert.match(source, /PreviewShell/);
    assert.equal(source.includes('physician assistant'), false, file);
    assert.equal(/\babuse\b/i.test(source), false, file);
  }
  const joinA = readFileSync('src/pages/preview/PreviewConceptAJoin.jsx', 'utf8');
  const joinB = readFileSync('src/pages/preview/PreviewConceptBJoin.jsx', 'utf8');
  assert.match(joinA, /to="\/join"/);
  assert.match(joinB, /to="\/join"/);
});

test('preview concepts do not reuse the live font stack', () => {
  const css = readFileSync('src/preview/redesign.css', 'utf8');
  const shell = readFileSync('src/components/preview/PreviewShell.jsx', 'utf8');
  for (const banned of ['Playfair Display', 'IBM Plex Mono', 'Inter']) {
    assert.equal(css.includes(banned), false, banned);
    assert.equal(shell.includes(banned), false, banned);
  }
  assert.match(css, /Source Serif 4/);
  assert.match(css, /Source Sans 3/);
  assert.match(css, /Fraunces/);
  assert.match(css, /Plus Jakarta Sans/);
  assert.match(shell, /Source\+Serif\+4/);
  assert.match(shell, /Source\+Sans\+3/);
  assert.match(shell, /Fraunces/);
  assert.match(shell, /Plus\+Jakarta\+Sans/);
});

test('route list still includes production home and join', () => {
  assert.equal(matchRoute('/').page, 'Home');
  assert.equal(matchRoute('/join').page, 'Join');
  assert.equal(routes.some((route) => route.path === '/'), true);
});
