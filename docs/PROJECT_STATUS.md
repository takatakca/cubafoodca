# CUBAFOOD.CA — project status

**Snapshot:** 2026-10-14. Repository: `takatakca/cubafoodca`; published branch: `main`.

## Last independently confirmed production baseline

- Full SHA `300997823d3fcd169543fee52244036f792f93f6`: [CI success](https://github.com/takatakca/cubafoodca/actions/runs/38610125815), [sitemap success](https://github.com/takatakca/cubafoodca/actions/runs/38610125840), [MochaHost production success](https://github.com/takatakca/cubafoodca/actions/runs/38610125772).
- That deployment checked SSH active release, HTTP health, 29 public routes and authentic project media.
- At session start, **0 open PRs**, **1 open local issue** (#14), former SSH issue #11 closed.
- A newer application commit `0c6565b95a9b0cfd1a1fd21904f89a72ecf5396b` adds exact SHA verification at `/healthz`; its CI and deployment must be evaluated separately.

## What exists

- Existing TanStack Start / React / Nitro / Vite editorial site for the Cuba–Canada agricultural collaboration, authentic field documentation and 29 public URLs.
- FR / EN / ES user interface; Cuba, Canada, farmers, partner and volunteer participation routes; documentary, journal, status and transparency pages.
- Supabase is CUBAFOOD-scoped operational submission storage, with anonymous browser INSERTs currently permitted; a lack of public SELECT does **not** prevent spam.
- GitHub Actions builds and deploys onto existing MochaHost Passenger/Node infrastructure. Site does not require Lovable runtime.
- Scope and facts: 24+ km denotes described corridor length **not area**; project coordination is not final government approval. Do not invent farm or approval metrics.

## What remains incomplete

- [#14](https://github.com/takatakca/cubafoodca/issues/14): approved privacy disclosure/consent, anti-abuse trusted edge, RLS/GRANT migration and staged tests.
- [TAKATAK master #161](https://github.com/takatakca/takatak-v1/issues/161): no live supported `cubafood` identity/entitlement/service event contract, so sign-in remains unavailable rather than fake.
- Browser/mobile/a11y and full end-to-end form tests still need verified staging coverage; Search Console account verification is external.

**Update 2026-10-14:** Last previously verified live SHA `69ea96f85ea8f55a0c84620d9bf9911509b605ae` ([CI](https://github.com/takatakca/cubafoodca/actions/runs/38614407296), [sitemap](https://github.com/takatakca/cubafoodca/actions/runs/38614407242), [deploy](https://github.com/takatakca/cubafoodca/actions/runs/38614407289)). A new read-only public smoke is being added to the release workflow; the new commit requires its own verification.

**New production baseline (2026-10-14):** `398cb40f04a846aa096409e4b243667f3f8a2c8b` passed [CI](https://github.com/takatakca/cubafoodca/actions/runs/38623971204), [sitemap](https://github.com/takatakca/cubafoodca/actions/runs/38623971435) and [MochaHost deployment](https://github.com/takatakca/cubafoodca/actions/runs/38623971248), including read-only public route acceptance. Storage-denied language switching protection is live. Any subsequent docs/code commit requires independent verification.

**Not 100% complete.** See `TASK_QUEUE.md` and `AGENT_HANDOFF.md`.

**Verification update — 2026-10-16:** `e3f766012d1184b7945539001d750acebe741ccb` has same-SHA successful CI [38625132202](https://github.com/takatakca/cubafoodca/actions/runs/38625132202), sitemap [38625132229](https://github.com/takatakca/cubafoodca/actions/runs/38625132229), MochaHost deploy [38625132193](https://github.com/takatakca/cubafoodca/actions/runs/38625132193), and headless Browser QA rerun [38625309171](https://github.com/takatakca/cubafoodca/actions/runs/38625309171). This update is a historical baseline, not proof of any subsequent commit.

## Recovery audit — 2026-12-05

- Current `main`: `028cdce1a4874e24e93baca764ba188f346e3435`; same-SHA CI `38951431302`, sitemap `38951431292`, MochaHost deployment `38951431325`, and Browser QA `38951538410` succeeded on 2026-10-16.
- **Important status correction:** GitHub issue #14 was closed as **Not planned** on 2026-11-29. Older status text above calling it open is historical/stale. Closure does not demonstrate implementation or owner/legal approval.
- The issue body and current migrations still describe public anonymous INSERT access with `WITH CHECK (true)` and no public SELECT. This is read protection, not effective spam/abuse prevention. No approved trusted-edge anti-abuse controls, trilingual consent/privacy wording, or staging security evidence were found in the reviewed project record.
- Do not call intake production-grade or privacy-compliant until owner/legal approval, authorized staged server-edge/RLS changes, and negative/positive security tests are evidenced. No production DB changes or synthetic submissions were made.
- Fresh direct public HTTP checks were unavailable due this session's outbound DNS/network failure. Historical Actions success is not a fresh live browser check.

— Taktak, 2026-12-05
