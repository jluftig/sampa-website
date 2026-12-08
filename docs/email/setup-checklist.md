# Brevo setup checklist (SAMPA)

Operator steps in the Brevo UI + env. Architecture: [`../architecture/email-brevo.md`](../architecture/email-brevo.md).

## 1. API key

1. Brevo → SMTP & API → API Keys → **Generate** (full access or email+contacts as needed).  
2. Name it `hermes-sampa-campaigns` (or similar).  
3. Put in Hermes egg env only (never git):

```bash
# ~/.hermes/profiles/egg/.env
BREVO_API_KEY=xkeysib-...
BREVO_SENDER_EMAIL=info@addictionpas.org
BREVO_SENDER_NAME=SAMPA
BREVO_REPLY_TO=info@addictionpas.org
```

Optional after lists exist:

```bash
BREVO_LIST_ANNOUNCEMENTS=   # numeric id
BREVO_LIST_WEEKLY_NEWS=
BREVO_LIST_POLICY=
BREVO_LIST_JOBS=
BREVO_LIST_CME=
BREVO_LIST_TEST=
```

**Do not** reuse the Supabase SMTP key as `BREVO_API_KEY`.

## 2. Sender

- From: **SAMPA** / `info@addictionpas.org`  
- Inbox: alias → `kelsey@addictionpas.org`  
- Auth path stays `no-reply@` via SMTP  

In Brevo: Senders → add/verify `info@` if not already listed under authenticated domain.

## 3. Lists

**v1 product:** one catch-all + Test.

| Env | Brevo name | Role |
|-----|------------|------|
| `BREVO_LIST_UPDATES` | SAMPA Weekly Newsletter | Catch-all marketing |
| `BREVO_LIST_TEST` | SAMPA Test | Josh only (expand later) |

Topic lists (Weekly News / Policy / Jobs / CME) may exist in Brevo as **reserved**. Do not attach Policy, Jobs, or CME. The SAMPA Quarterly Emerging Practice Review is the one exception, and only through `BREVO_LIST_TOPIC` (see §4). Do not assume that list is id 7.

Add Josh email to **SAMPA Test** only.

```bash
cd ~/Projects/sampa-website
scripts/run-brevo.sh account
scripts/run-brevo.sh lists
```

## 4. Preference center

Signed-in members choose lists at `/dashboard/emails`
(`GET` and `POST /api/newsletter-stats?section=email-preferences`).
On adds that one list. Off removes that one list. The campaign-footer
unsubscribe stays a full exit. Turning one list back on after that exit
keeps the other non-Updates lists and leaves the SAMPA Weekly Newsletter off unless
that switch is the one turned on.

| List | Env | Id |
|------|-----|----|
| SAMPA Weekly Newsletter | `BREVO_LIST_UPDATES` | 3 |
| SAMPA Daily News Roundup | `BREVO_LIST_DAILY_NEWS` | 15 |
| SAMPA Quarterly Emerging Practice Review | `BREVO_LIST_TOPIC` | unset until Josh creates it. Docs name Weekly News among reserved ids 4–7 and do not assign a number. Do not assume 7. |

`PREFERENCE_CENTER_URL` stays empty. This is the site page, not a Brevo-hosted center.

```
PREFERENCE_CENTER_URL=
BREVO_LIST_TOPIC=
```

## 5. Double opt-in (public) — T5

Site form: footer → `POST /api/newsletter-signup` → Brevo
`POST /contacts/doubleOptinConfirmation` → **SAMPA Weekly Newsletter** only.
Confirm redirect: `/newsletter-confirmed`.

1. Brevo → Campaigns → Templates → create a **Double opt-in** template
   (must include `{{ params.DOIurl }}` for the confirm link).  
2. Note the numeric **template id**.  
3. Vercel **Production** (and Preview if you want) server env:

```bash
BREVO_API_KEY=xkeysib-...          # same campaign API key as Hermes (not SMTP)
BREVO_LIST_UPDATES=3               # SAMPA Weekly Newsletter
BREVO_DOI_TEMPLATE_ID=13            # SAMPA Weekly Newsletter DOI (created 2026-08-07)
# optional:
# BREVO_DOI_REDIRECT_URL=https://www.addictionpas.org/newsletter-confirmed
```

4. Smoke: submit footer form with a throwaway address → confirm email → land on
   `/newsletter-confirmed` → contact on Updates with `SOURCE=public_signup`.

- Members: verified via site auth (dashboard opt-in → sync later).  
- Legacy Google Group: **Landing A** — see `google-group-import.md`.

### Daily roundup list (T64)

The `/news/daily` form posts `list: "daily"`. The server maps that to
`BREVO_LIST_DAILY_NEWS`. Josh creates the Brevo list. It does not exist yet.
Until the env var is set, the form gets "Daily email signup is coming soon. Please check back."

```bash
BREVO_LIST_DAILY_NEWS=             # numeric id, after the list exists
# BREVO_DOI_TEMPLATE_ID_DAILY=     # optional; falls back to BREVO_DOI_TEMPLATE_ID
```

Confirm redirect is `${origin}/newsletter-confirmed?list=daily`.
Attribute `SOURCE=daily_roundup_signup`. Do not point the SAMPA Weekly Newsletter DOI
redirect at that query string. The footer form omits `list` and stays on Updates.

## 6. Smoke test

```bash
scripts/run-brevo.sh account
scripts/run-brevo.sh campaign-draft --validate-only --file docs/email/templates/site-membership-launch.json
# after key + lists + active info@ sender:
scripts/run-brevo.sh campaign-draft --file docs/email/templates/site-membership-launch.json
scripts/run-brevo.sh campaign-test --id <campaignId> --email luftig@gmail.com
```

Mass send only with explicit approval + `campaign-send --i-understand-send-to-production`.

## 7. Backlog (do not block v1)

- [ ] Exit interview after full unsubscribe  
- [ ] Reply-To flip to no-reply + Contact us form (scale)  
- [ ] Site `/email-preferences` (optional)  
- [ ] Privacy policy Brevo disclosure update  
- [x] Public footer signup (T5 — DOI live 2026-08-08; template 13; Vercel Production env) 
- [ ] Automated member sync cron  
- [ ] Topic lists / multi-list prefs if volume grows  
- [ ] Weekly digest auto-draft (still human approve)  
