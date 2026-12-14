# CUBAFOOD — successor verification checkpoint

**Timestamp:** 2026-12-14 08:54 America/Toronto  
**Repository:** `takatakca/cubafoodca`  
**Scope:** CubaFood only. Read-only verification plus documentation; no production mutation.

## Fresh evidence

- Default branch `main` is still `028cdce1a4874e24e93baca764ba188f346e3435`.
- PR [#30](https://github.com/takatakca/cubafoodca/pull/30) is OPEN / DRAFT / NOT MERGED. Its current head at inspection was `17f32878b8654ca63b99a9309cbcd5b0cc5e6d3c`, based on PR #19 head `d8516d7b012d010f2bcb69db6b86969c57186ed7`.
- Exact-head [CUBAFOOD CI run 49300020333](https://github.com/takatakca/cubafoodca/actions/runs/49300020333) completed SUCCESS (verify job `151689555879`). Exact-head [Sitemap Integrity run 49300020297](https://github.com/takatakca/cubafoodca/actions/runs/49300020297) completed SUCCESS (sitemap job `151689555349`). These are candidate-branch checks, not production proof.
- The PR #30 candidate MochaHost workflow is `workflow_dispatch` only. The current `main` workflow still contains `push: branches: [main]` plus `workflow_dispatch`. Do not merge or dispatch: the real production origin and rollback path remain unverified.
- Fresh public GET reads at 08:54 HNE returned `{"ok":true,"service":"cubafood-web","release_sha":null}` from both `https://cubafood.ca/healthz` and `https://www.cubafood.ca/healthz`. The service responds, but neither hostname identifies the served release SHA.
- The public homepage was readable and identified the Canada–Cuba agricultural initiative in Matanzas. Its canonical URL is `https://cubafood.ca/`; the page does not establish a restaurant-ordering offer.
- Latest recorded public proof campaign [49018774221](https://github.com/takatakca/cubafoodca/actions/runs/49018774221) remains FAILURE: 1/4 jobs successful, 56 page findings across 29 routes, and 0/10 valid public field-media files. This campaign is the latest recorded full audit; it was not re-run in this pass because no production change occurred.
- [Issue #22](https://github.com/takatakca/cubafoodca/issues/22) remains OPEN with no explicit owner A/B decision. Current repository content supports the agricultural initiative (A), but historical descriptions are not a substitute for the requested owner decision.

## Exact blockers

1. **Product identity:** explicit owner A/B decision in issue #22 is still missing. Until then, do not add menu, prices, cart, checkout, payments, pickup, delivery, or customer-order claims.
2. **Production origin and rollback:** authorized read-only evidence is still required for the actual Coolify/Contabo application, repository/ref, build-time source SHA, unique deployment trigger, active release/image, rollback image and media volume. The owner-reported prior Coolify 503 is not treated as a current probe or a LIVE result.
3. **Authentic media:** ten original field videos/posters plus rights, provenance and consent evidence are still required; verify all ten against `deploy/cubafood-media.sha256`.
4. **Release authority:** merge and deployment approvals are separate and remain outstanding. PR #30 is a draft candidate, not a deployment.
5. **Separate application gates:** PR #17/#21 still require real staging PostgreSQL/SMTP, FR/EN/ES consent/legal approval, trusted-edge/origin isolation, RLS/grants and the TAKATAK integration contract. Do not conflate these with the public website release gate.

## Next exact step

Obtain the explicit owner A/B decision and authorized read-only operator evidence for the real Coolify origin, source/ref, build SHA, deployment trigger, rollback image and media volume. Recover the ten authentic originals and rights/provenance records. Then reconcile the PR #19/#30 stack and request separate merge/deployment authorization. After any authorized release, require a fresh 4/4 public proof: exact SHA on apex and www, all 29 pages with one `main` and valid canonicals, 10/10 media with HTTP/MIME/SHA-256, and public-source fingerprint. Until then: **NO-GO / NOT LIVE CERTIFIED**.

## Safety boundary observed

No merge, deployment, workflow dispatch, DNS, Coolify, database, SMTP, secret, purchase, payment, email, external message, reset, logout or account change was performed. BesoinAvocat was not accessed or changed. No Revenu Québec submission was made (Matt freeze).
