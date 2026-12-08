# SAMPA Glossary

Words as Josh and the site use them. No implementation details here (see `CLAUDE.md` and `docs/architecture/` for how things work). Format: `.claude/skills/domain-modeling/GLOSSARY-FORMAT.md`.

**SAMPA**: The official AAPA constituent organization focused on addiction. In copy, PAs are "physician associates", never "physician assistants". Write "misuse", not "abuse".

**Member**: A person whose SAMPA membership is currently active (paid, or lifetime). _Avoid_: "user" or "account" when you mean a member.

**Account**: A sign-in on the site. Having an account does not make someone a member.

**Lapsed member**: Someone whose membership is past due or canceled. Has an account, is not currently a member.

**Staff**: Editors and administrators of the site. Staff see member areas without paying.

**Editor**: Staff who write and publish News. Lands on the editor dashboard after sign-in.

**Administrator**: Staff with full control of people, permissions, and records.

**Board member**: A person on the SAMPA board of directors. A board role, separate from membership.

**Committee chair**: A person who chairs (or co-chairs) a SAMPA committee. A role, separate from membership.

**Roster**: The private staff list of all members (`/editor/members`). Board and chair roles alone do not open it.

**Directory**: The member-to-member directory (`/members`), open to members.

**Board hub**: The board meetings, records, and schedule area at `/board`.

**Board dashboard**: Organization numbers (membership, reach, finance) at `/board/dashboard`, for board members, committee chairs, and administrators.

**Keyword**: A topic label on News, as shown to readers and in URLs. Called a "tag" in code and the database.

**SAMPA Daily News Roundup**: The weekday email and the digest at `/news/daily`.

**Quarterly Emerging Practice Review**: The page at `/news/topic` and its email. A quarterly look at an emerging addiction practice. Distinct from the SAMPA Daily News Roundup and the SAMPA Weekly Newsletter. Subscription labels say SAMPA Quarterly Emerging Practice Review, beside those two lists. The strings are `EMERGING_PRACTICE_NAME` and `SAMPA_EMERGING_PRACTICE_NAME` in `src/lib/emergingPractice.js`.

**Join**: Starting a new paid membership (`/join`).

**My SAMPA**: The signed-in menu. It holds My account, Sign out, and Directory, Board, and Editor when that person is allowed in.

**Renew**: What a lapsed member sees instead of Join. Past due, it means fix the payment. Canceled, it means start membership again. _Avoid_: Rejoin.

## House style

**Medications for addiction treatment**: Medication treatment across use disorders. _Avoid_: MAT.

**MOUD**: Medications for opioid use disorder. _Avoid_: MAT, when the subject is opioids.

**MAUD**: Medications for alcohol use disorder. _Avoid_: MAT, when the subject is alcohol.

**bup**: Lowercase short form of buprenorphine. The merch slogan "XR BUP" stays in that exact form. _Avoid_: BUP, Bupe, bupe.

**Person-first**: "A person with a substance use disorder", "people who use fentanyl", "people who use drugs". A urine drug test is positive or negative. _Avoid_: addict, abuser, substance abuse, drug abuse, clean or dirty urine, fentanyl users, drug users.

**prior auth**: Prior authorization. _Avoid_: calling that step PA. In SAMPA copy, PA means physician associate.
