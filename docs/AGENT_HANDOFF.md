# CUBAFOOD.CA — Agent handoff

## 2026-12-11 15:30 UTC — Claude, branche `claude/sweet-brown-u1intp` (PR #19) — état vérifié, blocage d'accès exact

Consigne du propriétaire (2026-12-11) : garder l'origine actuelle (Contabo/Coolify) ; aucun DNS, aucun changement d'hébergement, aucun achat, aucun reset, aucun courriel ; ne pas déclarer 100 % sans preuve live.

**Live revérifié le 2026-12-11 à 15:26 UTC — pas à 100 %**
- DNS `cubafood.ca` et `www.cubafood.ca` → `209.145.49.63` (inchangé).
- `/healthz` → `{"ok":true,"service":"cubafood-web","release_sha":null}`.
- Les 10 fichiers `/media/cubafood/field-*` → HTTP 404 (10/10).
- Bundle client public identique à celui du 2026-12-10 (`index-cUHOwH2v.js`, `styles-Dx4x0U2C.css`, …) : c'est toujours le build de `main` `028cdce1`. `/watch` → 200.

**Blocage d'accès exact (rien n'a été inventé ni contourné)**
- Aucun accès Contabo/Coolify dans cette session : aucune variable d'environnement ni clé SSH, aucun outil ou connecteur Coolify/Contabo, aucun ordinateur Remote Control disponible (`list_computer_folders` vide).
- Aucun workflow, sur aucune branche, ne référence un secret Coolify/Contabo : seulement `CUBAFOOD_PRODUCTION_*` (SSH MochaHost) et `VITE_*`. L'API GitHub des secrets/environnements répond 403 depuis la session.
- `main` alimente Coolify, mais la fusion n'est pas autorisée dans cette session (branche de travail imposée ; autorisation expresse exigée pour #19).
- Conséquence : impossible d'ajouter `VITE_CUBAFOOD_RELEASE_SHA` ou de placer les 10 médias sur Contabo d'ici.

**Fait et vérifié sur la branche**
- `1f11854` : `src/routeTree.gen.ts` régénéré et commité (route `/watch`, déjà servie en 200). Sans lui, chaque build salissait le checkout ; un rebuild dans le même dossier perdait alors le SHA (`release_sha: null`) via le repli « checkout propre ». Preuve : deux builds successifs, arbre propre, `/healthz` = `1f11854bf36594d656d66e4fbcac952a0884d84a`.
- Suite locale complète sur `1f11854` : `bun install --frozen-lockfile`, contrat SHA (`verify-release-sha-fallback.ts` + 8 tests Bun), build, `/healthz` = HEAD exact, canonicals SSR (29 pages, variantes de requête, 2×404), 23 tests Node, i18n Bun, typecheck, lint (0 erreur, 10 avertissements), sitemap 29 URL, manifeste 10 médias, scripts de récupération manuelle.
- Tête précédente `da584fb` (même SHA) : [CI 48683374838](https://github.com/takatakca/cubafoodca/actions/runs/48683374838) ✅, [sitemap 48683374784](https://github.com/takatakca/cubafoodca/actions/runs/48683374784) ✅ ; [preuve publique 48683366793](https://github.com/takatakca/cubafoodca/actions/runs/48683366793) : `public-source` ✅, `public-health` / `public-pages` / `public-media` ❌ (attendu tant que #19 n'est pas déployé). Les runs de la nouvelle tête sont à lire sur PR #19 ; aucun résultat n'est présumé.

**Actions exactes restantes (propriétaire, console Coolify, application `azuneijc8tgcpodlva3ps0vd`)**
1. Autoriser la fusion de PR #19 seule dans `main`, une fois la CI de sa tête verte.
2. Identité de release au build, une seule option :
   a. activer l'option Coolify qui transmet `SOURCE_COMMIT` au build (Coolify v4 : « Include Source Commit in Build », nom à confirmer dans la console) ;
   b. ou une variable **de build** `VITE_CUBAFOOD_RELEASE_SHA` = SHA complet (40 hex) du commit déployé, à changer à chaque déploiement. Un SHA différent du checkout ou de `SOURCE_COMMIT` fait échouer le build (fail-closed, voulu) ;
   c. sans a ni b, PR #19 prend le SHA du checkout Git propre, si `.git` est présent dans le contexte de build (non vérifiable d'ici).
3. Médias : fournir les 10 fichiers de `deploy/cubafood-media.sha256`, soit dans `public/media/cubafood/` avant le build (chemin exclu du contrôle « checkout propre »), soit via un volume persistant Coolify monté sur `.output/public/media/cubafood`. Originaux vérifiés sur MochaHost : `$APP_ROOT/current/public/media/cubafood/` (version active et 5 précédentes, 10/10). Contrôle : `sha256sum --check --strict deploy/cubafood-media.sha256` dans ce dossier.
4. Redéployer dans Coolify, puis exiger : `/healthz.release_sha` = SHA de `main` ; 10 médias en 200 avec les SHA-256 du manifeste ; workflow « Public production evidence » relancé avec ses 4 jobs verts. Seulement alors : 100 % LIVE.
- #14, staging PG/SMTP et TAKATAK #161 restent des chantiers séparés.

## 2026-12-10 19:3x EST — rotation screen 8, second pass

- PR #19 head après correctifs: `ff830e9d7980062ba3debc731294011b582dffd8`; base `main` `028cdce1a4874e24e93baca764ba188f346e3435`; compare GitHub = 24 commits ahead, 0 behind.
- CI précédent `48676653441`: le build production réussissait; l'échec venait du helper canonical de test avec deux regex literals sur-échappées (`\\b`, `\\s`) qui produisaient 5 échecs en cascade. Corrigé sans modifier le contrat public.
- Release identity portée depuis la PR #17 verte: validation fail-closed des provider SHAs, `SOURCE_COMMIT`, concordance avec checkout Git propre, fallback checkout exact, SHA tout-zéro/malformé refusé.
- `/healthz` lit maintenant `import.meta.env.VITE_CUBAFOOD_RELEASE_SHA` via accès statique Vite; `src/release-env.d.ts` ajouté.
- Origine publique identifiée sans Drive/Chrome: projet Coolify `CUBAFOOD`, UUID `azuneijc8tgcpodlva3ps0vd`, VPS `209.145.49.63`, repo `takatakca/cubafoodca`, branche `main`.
- Dernier gate public connu avant déploiement, run `48676644871`: `public-source` SUCCESS; `public-health`, `public-pages`, `public-media` FAILED. Le public sert donc le bon code source de main mais pas encore l'identité/canonicals/médias du hotfix.
- Aucun merge, déploiement, DNS, Coolify mutation, SQL, SMTP réel, secret, achat/paiement ou Drive/Chrome utilisé.


## 2026-12-10 17 h 46 HNE — Contrôle des fichiers publics, PR #19

- [4b1db3c2](https://github.com/takatakca/cubafoodca/commit/4b1db3c23205adeec5d93323bf779be165e2953f) compare les octets, refuse les listes vides, les redirections et les types inattendus. Le contrôle des médias exige cinq vidéos et cinq affiches distinctes, leurs types et leurs empreintes SHA-256. L’archive de secours vérifie également ses dix fichiers avant et après compilation.
- Les dix tests locaux sont passés. [CI](https://github.com/takatakca/cubafoodca/actions/runs/48664950040) et [sitemap](https://github.com/takatakca/cubafoodca/actions/runs/48664950041) réussis sur ce code. [Test public](https://github.com/takatakca/cubafoodca/actions/runs/48664941873) en échec sur les médias, 10 HTTP 404. Côté navigateur, trois fichiers sont identiques et quatre concordent après normalisation. Le serveur renvoie toujours `release_sha: null`.
- Confirmer l’origine publique, y installer les originaux authentifiés avant la compilation et y injecter le SHA approuvé. Relancer les deux contrôles publics. Ne pas fusionner les modifications communes à #17 et #19 deux fois. Aucun déploiement ni changement DNS.

## 2026-12-10 17:30 EST (Claude, branche `claude/sweet-brown-u1intp`) — origine publique identifiée, médias retrouvés

Détails et commandes : `docs/LIVE_ORIGIN_EVIDENCE_20261210.md`.

- **Prouvé :** `cubafood.ca` (Contabo 209.145.49.63) sert le code source de `main` (`028cdce1`, `src/` inchangé depuis `398cb40f`) : 7/7 fichiers publics correspondent à un build local. Le build public avait seulement `VITE_SUPABASE_PROJECT_ID`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_URL` ; il n'avait **pas** `VITE_CUBAFOOD_RELEASE_SHA` (d'où `release_sha:null`), ni WhatsApp/courriel. Contrôle positif fait.
- **Prouvé :** les 10 médias sont intacts sur MochaHost (version active + 5 précédentes, tailles exactes) ; copie SSH en lecture seule vérifiée par SHA-256 (runs 48657318062, 48657703659). Manifeste : `deploy/cubafood-media.sha256`.
- **Corrigé (non fusionné) :** `deploy-mochahost.yml` dépendait des médias du site public (404) ; repli SSH vers la version active MochaHost + vérification SHA-256 avant et après le build. Ajout de `scripts/fingerprint-public-build.mjs` (+ 4 tests, branchés en CI).
- Vérifié localement sur la branche : install figée, build, typecheck, lint (0 erreur), 15 tests Node, 5 tests Bun, sitemap 29 URL.
- Non fait : aucune fusion, aucun déploiement, aucun DNS, aucune base, aucun SMTP, aucun courriel « TERMINÉ » (production non certifiée).
- **Suivant (propriétaire) :** choisir l'origine. Contabo : ajouter `VITE_CUBAFOOD_RELEASE_SHA` au build + y placer les 10 médias du manifeste. MochaHost : relancer Node/Passenger + TLS, puis DNS et déploiement. Puis exiger `/healthz.release_sha` = SHA construit. #14, staging PG/SMTP et #161 restent séparés.

**Updated:** 2026-10-16 · Repository: `takatakca/cubafoodca` · Branch: `main`.

## Last verified production release

- Code SHA before this change: `e3f766012d1184b7945539001d750acebe741ccb`.
- Same-SHA **success**: [CI 38625132202](https://github.com/takatakca/cubafoodca/actions/runs/38625132202), [sitemap 38625132229](https://github.com/takatakca/cubafoodca/actions/runs/38625132229), [MochaHost deployment 38625132193](https://github.com/takatakca/cubafoodca/actions/runs/38625132193), [Chrome Browser QA rerun 38625309171](https://github.com/takatakca/cubafoodca/actions/runs/38625309171).
- Browser QA first run 38625158556 failed; rerun succeeded without a code change. Inspect logs before declaring any future intermittent run stable.
- Production QA tests language FR/EN/ES, navigation, mobile overflow, keyboard focus, unavailable localStorage and first form-step validation, without submitting personal data.

## Task completed this session

- Verified current HEAD and the exact workflow evidence. Improved `scripts/browser-qa.mjs` to **fail**, not silently succeed, if `/healthz` identifies a different SHA than the triggered workflow.
- Updated `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/AGENT_HANDOFF.md` and `WORKLOG.md`. This commit's own SHA must be resolved after push; no future deployment is claimed in advance.

## Current task, commands and verification

- Observe same-SHA runs on the **new commit**: CI, sitemap, production and triggered Browser QA.
- Runner commands include `bun install --frozen-lockfile`, `bun run build`, `bun run typecheck`, `bun run lint`, `bun run sitemap:check`, `node --test scripts/smoke-public-site.test.mjs`, `node --test scripts/verify-release-health.test.mjs`, `bun test scripts/i18n-preferences.test.mjs`, and `node scripts/browser-qa.mjs https://cubafood.ca`. Only mark commands actually run by Actions as completed.
- Browser QA never sends a recruitment POST. Browser interaction tests are not staging end-to-end database verification.

## Known blockers and access required

- [CUBAFOOD #14](https://github.com/takatakca/cubafoodca/issues/14): approve FR/EN/ES privacy disclosures, separate marketing consent, controller/contact/retention; authorize staging trusted-edge anti-bot and Supabase INSERT/RLS migration with production-safe rollback.
- [TAKATAK master #161](https://github.com/takatakca/takatak-v1/issues/161): approved CUBAFOOD-scoped identity, service credential, tenant/entitlement APIs and verified test coverage. Do not invent integrations.
- Need authorized nonproduction form test environment and owner Google Search Console access for optional later checks; all production credentials remain in GitHub Actions protected environment, not in docs.

## Next exact action

1. Read newest `main` SHA and all workflows sharing that SHA. Diagnose failures via per-job logs, keep release rollback/health gates.
2. If all green, continue safe P1 SEO/canonical checks and responsive-media review. No synthetic participant insertion on production.
3. Keep this handoff up-to-date before another session ends and do not claim 100% completion until #14 and #161 are resolved.
