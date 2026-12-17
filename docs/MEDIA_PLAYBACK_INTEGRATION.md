# Media accessibility changes · 2026-12-16

Integration of the video and image work from #25–#29 and #31 on the application after #33. The original intake branch is excluded. The entries below are historical.

## WORKLOG.md

- 2026-12-14 | ChatGPT | fix/cubafood-media-a11y-reconcile-20261214 → PR #31 | active | Browser fixture and CI wiring added; first CI 49347291322 failed before test because the Vite fixture URL returned 404; Chrome 158 present and script syntax passed | isolate Vite test root, rerun exact-head CI + sitemap, record browser results and remaining media/rights blockers
- 2026-12-14 | ChatGPT | fix/cubafood-video-playback-rejections-20261214 → PR #28 stacked on #27 | final head b286957; exact-head CI + sitemap SUCCESS; both Drive journals read back; draft only | Catch rejected play() promises in VideoPlayer and MediaStage; expose localized status/retry controls; preserve preload=none and no autoplay | owner review only; no merge/deploy; keep #22 and production gates open
- 2026-12-14 | ChatGPT | perf/cubafood-lazy-image-decoding-20261214 → PR #27 (stacked on #25) | CI + sitemap SUCCESS; draft only | Default async decoding for lazy SafeImage only; preserve eager and explicit decoding hints; no asset rewrite | owner review; no merge/deploy; keep issue #22 and production gates open
- 2026-12-14 | ChatGPT | fix/cubafood-reduced-motion-media-20261214 → PR #25 (stacked on #17) | CI + sitemap SUCCESS; draft only | Gate decorative autoplay on a confirmed no-preference result; add SSR/helper regression coverage; no change to main or production | owner review; no merge/deploy; keep issue #22 and existing LIVE gates open

## docs/AGENT_HANDOFF.md

## 14 décembre 2026, 12 h 18 HNE — PR #31 : Vite de test isolé, deuxième CI en attente (active)

- Dépôt/PR : `takatakca/cubafoodca`, branche `fix/cubafood-media-a11y-reconcile-20261214`, PR #31 OPEN/DRAFT/NON MERGED; base exacte PR #28 `d7bfa1be119724ae6828b84c5e91f01a213192f4`; HEAD avant cette passe `dd8e3ef67c84e51be96859311c3220cd6c7f0184`.
- Périmètre demandé : vérifier dans un vrai navigateur l'activation manuelle, l'état accessible play/pause, le pending `aria-busy`, les touches Enter/Espace et les messages d'échec EN/ES/FR après rejet de `HTMLMediaElement.play()`, avec retry.
- Le navigateur connecté n'est pas disponible dans ce contexte : `Browser access requires the originating browser context`. L'ancien `scripts/browser-qa.mjs` est un smoke public post-déploiement (langues/formulaires/mobile/focus) et ne teste pas la lecture de la vidéo; il ne peut pas valider cette PR non déployée. CI actuel vérifie seulement sa syntaxe.
- Premier CI après ajout : run `49347291322`, job `151858551742`, échec au step « Run EditorialHero playback QA in headless Chrome ». Le script `node --check` a réussi, Chrome `158.0.8127.88` est présent, mais le serveur Vite principal a répondu HTTP 404 à `/tests/browser/editorial-hero-playback.html`; le test navigateur n'a pas démarré. Les tests préexistants avant ce step ont réussi; TypeScript/lint ont été ignorés à cause de l'échec précoce.
- Correction active : isoler la fixture sur un Vite config minimal propre à `tests/browser`, avec React plugin, alias `@` vers `src`, accès FS borné au dépôt et sans TanStack Start/Nitro. La fixture reste locale et non publiée; `play/pause` simulés pour exercer l'état React et les événements du navigateur. Cela vérifie l'interaction et l'accessibilité, **pas** le décodage réel d'un des dix fichiers source. Aucun média public/production ne sera demandé.
- Recherche Drive delta : le dossier projet CUBAFOOD contient les deux journaux canoniques, pas les médias. Recherche exacte documentée des dix noms `field-1..5.mp4` + `field-1..5-poster.jpg` : 0/10. Recherche image « Matanzas » a trouvé 48 éléments dans plusieurs dossiers; les cinq fichiers `20260115_185531.jpg`, `20260115_185957.jpg`, `20260115_185900.jpg`, `20260115_185909.jpg`, `20260115_185912.jpg` inspectés sont des photos d'écran de diapositives, pas des affiches de terrain; leurs SHA-256 ne correspondent à aucun des cinq hashes poster du manifeste.
- Le dossier découvert `ALL MY PHOTO` contient un seul MP4 direct, `20250228_213645.mp4` (5 625 764 octets). Son SHA-256 Drive `50e008f11ae271dc615ed5d4d62d142fe21d4aa24ee0e7703726613207aa9da1` ne correspond à aucun des cinq hashes vidéo du manifeste; il n'est donc pas compté comme original. Aucun formulaire de cession, crédit, consentement de personne filmée ou provenance éditoriale n'a été identifié dans les recherches effectuées. Posséder un fichier dans Drive ne prouve pas les droits.
- Décision d'identité A/B issue #22 laissée à Matt. Aucun merge, déploiement, dispatch, DNS, DB, SMTP, secret, formulaire/commande, paiement, achat, courriel, reset ou logout.

Correction appliquée sur le head `ef4662ca10c1aa556de3223ef69af968ae5811d2` : config Vite minimal propre à `tests/browser`, plugin React, alias `@` vers `src`, accès FS borné au dépôt et sans TanStack Start/Nitro. Le run `49347291322` a échoué avant interaction avec 404; l'URL de la commande Node est maintenant alignée sur la racine de fixture. Le nouveau CI exact-head est à vérifier.

Suite : vérifier CI et sitemap sur le nouveau SHA; si le test passe, relever les étapes et publier les résultats dans les journaux; sinon corriger uniquement le test. Les originaux/droits restent non certifiés.


## 14 décembre 2026, 06 h 23 HNE — rejet de lecture vidéo manuelle (suivi indépendant de PR #27)

- Branche : `fix/cubafood-video-playback-rejections-20261214`, créée depuis la tête finale PR #27 `bb00a4bbb7b8fddaa74e4d48450ac1132578bbaa`. PR #27 reste OPEN/DRAFT et non fusionnée.
- Lacune isolée : les composants `VideoPlayer` et `MediaStage` appelaient `HTMLMediaElement.play()` sans traiter la promesse rejetée. Une politique du navigateur ou un échec de décodage pouvait donc créer une promesse non gérée et laisser l'interface dans un état incohérent.
- Correctif candidat : helper `attemptVideoPlayback` retourne un résultat booléen et capture les rejets; les deux composants conservent leur démarrage manuel et leur preload actuel, affichent un état `role=status` traduit EN/ES/FR et conservent les commandes natives pour réessayer. `MediaStage` désactive le bouton de démarrage pendant la tentative et suit les événements `play/pause`.
- Tests : succès de lecture, rejet `NotAllowedError` simulé et élément vidéo absent. Les tests existants couvrent toujours les fallbacks, l'absence de vidéo non publiée, les commandes manuelles et `preload="none"`.
- Fichiers : `src/lib/video-playback.ts`, `src/components/site/media.tsx`, `src/components/site/editorial.tsx`, `tests/media-fallback.test.tsx`.
- Commits : `655092c898269bba18483b127444e2822e023ee2` (helper), `4492521063bfd919190660c88fbf566b69adfc41` (VideoPlayer), `2218d90440b157d38c57b637fb9e19255eacdb8f` (MediaStage), `bd67ee5cc85b3c1a5a9a154b05718e877f725cdf` (tests).
- Aucun test local revendiqué. CI exact-head et sitemap en attente. Pas de média original, poster, URL, manifeste, DNS, DB, SMTP, formulaire, secret, production, merge ou déploiement modifié.
- Blocage propriétaire : issue #22 reste OPEN, sans décision A/B explicite de Matt; aucun menu/commerce/commande n'est déduit. Les GET publics `/robots.txt`, `/sitemap.xml` et `/healthz` apex/www ne sont pas accessibles via l'outil Web; cela ne prouve pas une panne de l'origine.
- Tête finale actuelle de PR #28 : `b28695754941e228e5127eeb7ced299b6d5311a4`. [CUBAFOOD CI 49275808036](https://github.com/takatakca/cubafoodca/actions/runs/49275808036) SUCCESS, job verify 151605594831; [Sitemap Integrity 49275808066](https://github.com/takatakca/cubafoodca/actions/runs/49275808066) SUCCESS, job sitemap 151605586799. Build Nitro, health/canonical SSR QA, tests média, TypeScript, lint, rollback simulé et recovery manuel : SUCCESS. Les deux journaux Drive canoniques ont été mis à jour avec ce HEAD et relus après écriture.

## 14 décembre 2026, 06 h 17 HNE — décodage des images différées (PR #27, CI verte)

- Dépôt/branche : `takatakca/cubafoodca`, `perf/cubafood-lazy-image-decoding-20261214`; PR #27 OPEN/DRAFT, empilée sur PR #25, elle-même empilée sur PR #17.
- Base exacte : PR #25 head `15ad1e974776682025a372b5089abc46a1e212b1`; `main` reste `028cdce1a4874e24e93baca764ba188f346e3435`.
- Correctif : `SafeImage` utilise `decoding="async"` par défaut uniquement pour `loading="lazy"`; les hints explicites restent intacts et les images eager ne changent pas.
- Aucun média original, poster, URL, dimension, manifeste, compression, vidéo, DNS ou configuration de production modifié.
- Commits : `9a8d7528dc1475725235138f71d8b8269ab71a01` (code) et `4786bcbc31500bde9244497fc81a5529d4e08add` (tests).
- Preuve sur la tête code initiale `432bb5beced424dc5dda8cf04e1acc746a783c5e` : [CI 49273800939](https://github.com/takatakca/cubafoodca/actions/runs/49273800939) SUCCESS, verify job 151598579891; [Sitemap 49273800982](https://github.com/takatakca/cubafoodca/actions/runs/49273800982) SUCCESS, sitemap job 151598580587. Build, test média, TypeScript, lint, rollback et recovery simulés : SUCCESS.
- Aucun test local revendiqué; PR #27 reste Draft, sans fusion ni déploiement. La preuve doit être répétée sur la tête finale après la mise à jour documentaire.
- Blocage propriétaire : issue #22 toujours OPEN sans décision A/B explicite de Matt; le site public n'est pas accessible via l'outil Web/navigateur connecté, sans preuve que l'origine soit en panne.
- Suite : finir la relève GitHub/Drive, vérifier CI+sitemap exact-head final, maintenir PR #27 empilée sur #25 sans merge/deploy.

## 14 décembre 2026, 06 h 16 HNE — décodage des images différées (suivi indépendant de PR #25)

- Branche : `perf/cubafood-lazy-image-decoding-20261214`, créée depuis la tête vérifiée PR #25 `15ad1e974776682025a372b5089abc46a1e212b1`; PR #25 reste Draft et empilée sur #17.
- Scope : `SafeImage` ajoute `decoding="async"` par défaut seulement lorsque `loading="lazy"`; une valeur explicite (`sync`, `async`, `auto`) est préservée et les images eager ne reçoivent pas de changement implicite.
- Aucun fichier original, poster, URL, manifeste, dimensions, qualité, compression, route ou comportement vidéo modifié.
- Commits code/tests : `9a8d7528dc1475725235138f71d8b8269ab71a01` et `4786bcbc31500bde9244497fc81a5529d4e08add`.
- Tests ajoutés : lazy -> async, override explicite conservé, eager non modifié. CI exact-head/sitemap en attente.
- Aucun test local revendiqué; aucun merge, déploiement, formulaire, DB, SMTP, DNS, achat, paiement, reset ou email.
- Suite : ouvrir un PR Draft empilé sur PR #25 après vérification des commits, lire CI/sitemap sur la tête exacte, puis consigner la preuve GitHub et Drive. Ne pas fusionner ou déployer.

## 14 décembre 2026, 06 h 10 HNE — média décoratif et réduction des mouvements (PR #25, CI verte)

- Dépôt/branche : `takatakca/cubafoodca`, `fix/cubafood-reduced-motion-media-20261214`; PR #25 OPEN/DRAFT, empilée sur PR #17 (`fix/cubafood-finalisation-20261207`).
- Base exacte : PR #17, commit `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`; `main` reste `028cdce1a4874e24e93baca764ba188f346e3435`.
- Périmètre déjà couvert par PR #17 : médias sûrs (fallback si fichier absent), vérification de disponibilité, `preload="none"` des lecteurs manuels et tests de fallback. Ce suivi ne duplique pas ces changements.
- Lacune isolée : les vidéos décoratives `SafeVideo` héritaient encore de `autoPlay` sans consulter `prefers-reduced-motion`. Le CSS reduced-motion ne stoppait pas le média.
- Correctif : attendre la préférence `matchMedia("(prefers-reduced-motion: reduce)")` avant d'ajouter l'attribut autoplay; mettre en pause immédiatement si « reduce » devient actif; reprendre seulement si l'utilisateur revient à « no-preference ». Les lecteurs manuels ne changent pas.
- Commits applicatifs : `edf26cd1afdadaba5369acfff2190ac370e820af` (SafeVideo) et `c35dd8087e24a53f318331d4307c109202102c5e` (tests). Tests ajoutés : helper des états de préférence et SSR sans attribut autoplay avant détection.
- Preuve exacte HEAD `665c5359b8f9f28c64bd9ae38ce630982a131d4b` : [CI 49272567695](https://github.com/takatakca/cubafoodca/actions/runs/49272567695) SUCCESS, job verify 151594338182; [Sitemap 49272567682](https://github.com/takatakca/cubafoodca/actions/runs/49272567682) SUCCESS, job sitemap 151594337734. Build Nitro, tests média, typecheck, lint, rollback simulé et recovery hors production : SUCCESS dans CI.
- Aucun test local revendiqué. PR #25 reste Draft; aucune fusion, activation ou modification de production.
- Blocages séparés : issue #22 reste ouverte sans décision A/B de Matt; origine publique non accessible via l'outil Web/navigateur connecté; cela ne prouve pas une panne du site.
- Les deux journaux Drive ont reçu une relève avec révision contrôlée; relecture après écriture requise pour fermer la boucle documentaire.
- Suite : revue propriétaire de PR #25; la maintenir empilée sur #17 et en Draft, sans fusion ni déploiement; conserver toutes les gates owner/live.



## docs/TASK_QUEUE.md

| P1 | ACTIVE — PR #31 OPEN/DRAFT; head `770f129b`; sitemap SUCCESS; CI browser step failed before test (fixture route 404) | Isolate the browser fixture on a minimal test-only Vite root, then pass headless-Chrome manual play/pause, pending `aria-busy`, Enter/Space, EN/ES/FR rejection and retry; mocked media API only; no production media/network, merge or deploy. |
