
## 14 décembre 2026, 14 h 34 HNE — re-vérification indépendante (slot 13/15)

**Verdict : NON FINALISÉ / NO-GO LIVE.** Lecture seule; aucun merge, publication, dispatch de déploiement, changement DNS, Coolify, base, SMTP, secret, formulaire, commande, paiement, courriel, reset ou déconnexion.

### Sources et méthode
- Relecture préalable des notes GitHub existantes : AGENTS.md, début de WORKLOG.md, docs/AGENT_HANDOFF.md, docs/PROJECT_STATUS.md, docs/TASK_QUEUE.md, docs/DEPLOYMENT.md, docs/DECISIONS.md, docs/TAKATAK_INTEGRATION_STATUS.md sur la branche existante taktak/successor-audit-20261214.
- Tentative préalable Drive : bibliothèque Files vide (0 fichier), recherche des deux notes canoniques et de CUBAFOOD sans résultat, aucun connecteur Google Drive/Docs dans les outils disponibles et aucun onglet Google Docs dans le navigateur connecté. Les notes Drive n'ont donc pas pu être relues dans cette session; aucune synchronisation Drive n'est revendiquée.
- Au moins 15 cycles indépendants de lecture seule effectués : API de branche main; listing de PR ouvertes; listing d'issues; 14 requêtes CI par SHA exact (une par PR ouverte); 3 détails de runs push main par SHA exact; lecture issue #22 et commentaires; lecture PR #30; inspection job par job PR30 CI + sitemap; inspection des workflows main/#17/#19/#30; 4 journaux de jobs de la campagne publique; 5 GET HTTP séparés; vérification de l'historique workflow_dispatch. Aucun workflow n'a été relancé.

### Main et décompte actuel
- Dépôt : takatakca/cubafoodca; branche main SHA exact 028cdce1a4874e24e93baca764ba188f346e3435.
- **14 PR ouvertes**, toutes OPEN / DRAFT / NON MERGED : #16, #17, #18, #19, #20, #21, #23, #25, #26, #27, #28, #29, #30, #31. Le nombre indiqué dans la demande (13) est dépassé par la création de #31; le compte courant provient de GET /pulls?state=open.
- Issue #22 OPEN, 22 commentaires, aucun choix explicite du propriétaire A/B dans le corps ou les commentaires examinés.
- #30 confirmé OPEN / DRAFT / non fusionnée, mergeable; HEAD 54995e86155ce0d66b5b0cabd012a5eb5d7b656f, base PR #19 d8516d7b012d010f2bcb69db6b86969c57186ed7.

### Vérification CI exacte par tête

| PR | Head SHA | Exact-head CI | Exact-head sitemap | Current state |
|---:|---|---:|---:|---|
| #16 | 0a24b78b82ebb71dd08a5c558e5c1b1dff2dc005 | [49337901763 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49337901763) | [49337901910 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49337901910) | OPEN / DRAFT / unmerged; docs-only audit branch |
| #17 | d80c534a30b82d0ad2ad3cf420b0a866db1ba16e | [48720287324 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/48720287324) | [48720287438 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/48720287438) | OPEN / DRAFT / unmerged; service lock 48720287449 SUCCESS; deploy workflow still push-main |
| #18 | b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6 | [48673113101 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) | [48673113166 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/48673113166) | OPEN / DRAFT / unmerged; do not merge independently |
| #19 | d8516d7b012d010f2bcb69db6b86969c57186ed7 | [49018780518 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49018780518) | [49018780525 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49018780525) | OPEN / DRAFT / unmerged; manual-only deployment workflow, no built-SHA preflight |
| #20 | b14c87988671620ce0a30b8b3980b63df2512ce6 | [49201585729 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49201585729) | [49201585718 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49201585718) | OPEN / DRAFT / unmerged; offline media verifier only |
| #21 | c07a17f765fb947551af99ebf67c6c133af73334 | [49204701470 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49204701470) | [49204701352 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49204701352) | OPEN / DRAFT / unmerged; synthetic intake-gate tests only |
| #23 | 0c31c65e54638ddac0b365a75ad1cf326f0fc3c3 | [49231965668 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49231965668) | [49231965729 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49231965729) | OPEN / DRAFT / unmerged; stacked on #19 |
| #25 | 15ad1e974776682025a372b5089abc46a1e212b1 | [49273070677 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49273070677) | [49273070715 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49273070715) | OPEN / DRAFT / unmerged; reduced-motion media handling |
| #26 | edb9ae039af86750b419a95dc3de9bca1d9b8dfc | [49273641108 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49273641108) | [49273641216 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49273641216) | OPEN / DRAFT / unmerged; manual hero play/pause |
| #27 | bb00a4bbb7b8fddaa74e4d48450ac1132578bbaa | [49273984537 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49273984537) | [49273984439 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49273984439) | OPEN / DRAFT / unmerged; async decoding for lazy images |
| #28 | d7bfa1be119724ae6828b84c5e91f01a213192f4 | [49276257995 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49276257995) | [49276257913 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49276257913) | OPEN / DRAFT / unmerged; catches rejected manual video playback |
| #29 | 33493eeda8a18e67adc1d093fd60bad6dcc06f02 | [49281121990 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49281121990) | [49281121741 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49281121741) | OPEN / DRAFT / unmerged; localized playback failure and retry feedback |
| #30 | 54995e86155ce0d66b5b0cabd012a5eb5d7b656f | [49303838898 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49303838898) | [49303838932 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49303838932) | OPEN / DRAFT / unmerged; manual-only plus local built-SHA preflight |
| #31 | 6edbbd6fbee9db0210919f502eec52f4fd8e2bef | [49350727595 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49350727595) | [49350727773 SUCCESS](https://github.com/takatakca/cubafoodca/actions/runs/49350727773) | OPEN / DRAFT / unmerged; headless Chrome fixture QA, mocked media API |

Tous les couples CI + sitemap ci-dessus sont SUCCESS sur les SHA exacts. Cela prouve les contrôles candidats seulement, pas un build servi ou un déploiement LIVE. Pour main, les runs push exact-SHA CI 38951431302, sitemap 38951431292 et déploiement MochaHost 38951431325 sont SUCCESS sur le SHA actuel, mais datent du 16 octobre 2026; ils sont historiques et ne prouvent pas le runtime public actuel.

### PR #30 — reconciliation du déploiement
- Le workflow dans le HEAD #30 a workflow_dispatch uniquement. Il ne s'exécute pas sur push. Le préflight démarre le serveur Nitro construit en local et vérifie /healthz.release_sha === $RELEASE_SHA avant toute mutation distante; les tests de sécurité du workflow, build, TypeScript, lint et récupération manuelle ont tous réussi dans CI #30.
- Le seul accès distant pré-préflight est le SCP média remote-to-local documenté, destiné à lire les dix médias depuis l'ancien répertoire actif. La préparation de dossiers, l'upload et l'activation restent après le préflight local.
- Aucun run de déploiement #30 n'a été dispatché. La recherche de runs workflow_dispatch renvoie seulement un ancien run du 2 octobre sur un SHA main sans lien avec le HEAD #30.
- Contraste important : workflow actuel de main conserve push: branches: [main]; la branche candidate #17 conserve aussi push main. Le workflow de #19 est manuel mais ne comporte pas encore le préflight SHA du #30. Ne pas fusionner #17/#18 ou fusionner le stack #19 sans réconcilier ces voies; aucun déclenchement accidentel n'est autorisé.

### Production publique — dernier log public connu et sondes de cette session
- Dernière campagne complète connue : [run 49018774221, tentative 25](https://github.com/takatakca/cubafoodca/actions/runs/49018774221), job logs relus. public-health : apex et www HTTP 200, ok:true, mais release_sha:null des deux côtés contre SHA attendu main 028cdce1...; job FAILURE. public-pages : 56 anomalies, 28 pages avec deux landmarks main et 28 canonicals absentes/non conformes; job FAILURE. public-media : 0/10, les dix MP4/JPG retournent HTTP 404 ou URL/MIME invalide; job FAILURE. public-source : 7/7 fichiers JS/CSS clients compatibles, mais le log indique explicitement « Server release not assessed »; ce n'est pas une attestation SHA serveur.
- Tentative 25 (mise à jour 2026-12-14T15:11:23Z, dernière tentative connue) re-confirme ces mêmes résultats; les jobs les plus récents sont public-pages 151750374235, public-health 151750374837, public-media 151750375147 et public-source 151750377360. Cinq nouveaux GET distincts tentés : https://cubafood.ca/healthz, https://www.cubafood.ca/healthz, https://cubafood.ca/robots.txt, https://cubafood.ca/sitemap.xml, https://cubafood.ca/. Tous ont échoué avant HTTP, code curl 6 « Could not resolve host »; HTTP=000, aucune IP distante. L'outil Web a également marqué ces URLs inaccessibles. **Ceci est une limite DNS du runtime de vérification, pas une preuve que le site est en panne ou accessible.** Aucun GET réussi frais n'est revendiqué.

### Portes encore fermées
1. Matt doit décider explicitement sur #22 : A = initiative agricole Canada–Cuba à Matanzas dans ce dépôt; B = entreprise/restaurant distinct avec identité légale, domaine et dépôt canonique vérifiés. Le code supporte A, mais l'audit ne choisit pas pour Matt. Aucun menu, prix, panier, checkout, paiement, pickup/livraison ou promesse de commande ne doit être ajouté avant choix B et sources approuvées.
2. Opérateur autorisé : fournir des preuves de lecture seule de la vraie application/origine (Coolify/Contabo vs MochaHost), repo/ref, SHA build/servi, déclencheur unique, image de rollback et volume médias. Aucun accès opérateur exploitable depuis cette session.
3. Fournir 5 vidéos MP4 + 5 affiches JPG originaux avec provenance, droits, crédits, dates et consentements; vérifier 10/10 SHA-256 avec le manifeste PR #20. CI offline ne fournit aucun média.
4. Autorisations distinctes de Matt : merge du stack désigné puis publication seulement après origine/rollback/media prêts. Le succès CI ne vaut pas autorisation.
5. PR #17/#21 restent un chantier distinct : vraie staging PostgreSQL/RLS/grants, SMTP contrôlé, avis/consentement légal FR/EN/ES, trusted-edge/direct-origin, limitation abus et contrat TAKATAK #161. Tests synthétiques seuls.
6. Après publication autorisée seulement : nouvelle campagne publique fraîche 4/4, SHA exact apex + www, 29/29 pages avec canonical correcte et un seul main, 10/10 médias HTTP/MIME/SHA, puis lecture/seek/accessibilité réelle 5/5 vidéos.

**Handoff :** NON FINALISÉ. Reprendre uniquement sur un delta vérifiable (décision Matt #22, accès opérateur read-only, réception autorisée des originaux, approbations distinctes). Ne pas ouvrir de fil parallèle; poursuivre la branche de continuité existante.
# CUBAFOOD successor audit — 2026-12-14

Status: NOT COMPLETE — production is not certified. Read-only audit plus documentation only; no merge, deploy, DNS, Coolify, database, SMTP, form submission, payment, purchase, email, or external customer contact.

## Authoritative state checked
- Repository: https://github.com/takatakca/cubafoodca
- Published branch main SHA: 028cdce1a4874e24e93baca764ba188f346e3435 (verified via GitHub branches API).
- Latest open work: PR #19 head d8516d7b012d010f2bcb69db6b86969c57186ed7 (OPEN/DRAFT, base main); PR #20 head b14c87988671620ce0a30b8b3980b63df2512ce6 (OPEN/DRAFT); PR #21 head c07a17f765fb947551af99ebf67c6c133af73334 (OPEN/DRAFT, base PR #17); PR #17 head d80c534a30b82d0ad2ad3cf420b0a866db1ba16e (OPEN/DRAFT). PR #18 also remains open/draft.
- PR #21 CI 49204701470 SUCCESS and sitemap 49204701352 SUCCESS. PR #20 CI 49201585729 SUCCESS and sitemap 49201585718 SUCCESS.
- PR #19 exact-head CI 49018780518 SUCCESS and sitemap 49018780525 SUCCESS; public production evidence 49018774221 FAILURE.

## Public LIVE evidence — PR #19 run 49018774221
- public-source: SUCCESS; current-main client assets fingerprint successfully.
- public-media: FAILURE; all 10 authentic assets (five MP4 + five poster JPG) return HTTP 404 or wrong media type/URL; verified 0/10.
- public-pages: FAILURE; public pages show duplicate <main> landmarks and missing/duplicate canonical links.
- public-health: FAILURE; cubafood.ca and www.cubafood.ca each return HTTP 200, ok:true, service cubafood-web, but release_sha is null. Expected main SHA was 028cdce1a4874e24e93baca764ba188f346e3435. HTTP 200 is not same-release proof.
- Thus production is reachable but current release identity, canonical/landmark behavior and all ten media remain uncertified. No new production probe was possible through the web interface in this audit.

## Latest independent work
- PR #20: offline staged-media integrity gate, no release; CI and sitemap green.
- PR #21: fail-closed server intake gate and offline composition tests; CI and sitemap green. Logs/tests do not prove real reverse-proxy header stripping, direct-origin blocking, rate/bot policy, or production Supabase anon/authenticated grant revocation.
- PR #19 contains release-origin/media corrections; current PR head still lacks a successful fresh public production proof.
- PR #17 remains separate and blocked on approved privacy/consent/legal wording, staging, trusted-edge/anti-abuse, RLS/grants, E2E staging evidence, and TAKATAK master contract #161.
- Do not merge PR #17/#19/#20/#21 or deploy without owner authorization and verified source/runtime/media evidence. Do not switch DNS to MochaHost.

## Competitor review — current public market check
Compared the current Cuba-from-abroad food marketplace landscape using public coverage updated Sep–Nov 2026: Katapulk, Supermarket23, Cuballama, Tuambia/Jámazon, Cubamax, and Mandao. Main differentiation requirements: municipality-level coverage and stock truth, clear seller-specific delivery fee and timing, visible order status, explicit refunds/claims and responsive support. Katapulk remains the closest multi-seller marketplace comparator; its official FAQ describes private suppliers, per-store delivery fees and multi-store cart. Do not copy competitor payment promises or assert coverage without direct validation. Existing CCC-specific Katapulk/TropiPay analysis is in its own repository and is not a CubaFood implementation.
Sources: https://cubanews.today/online-stores-to-buy-in-cuba-from-abroad/ ; https://tuambia.org/enviar-comida-a-cuba/ ; https://expresssolutions.com/top-5-las-mejores-tiendas-online-en-cuba-tiendas-100-funcionales/ ; https://ayuda.katapulk.com/modelo-economico

## Next actions / blockers
1. Owner confirms Coolify source commit, trigger, rollback and the intended immutable release SHA.
2. Supply the ten authentic media matching deploy/cubafood-media.sha256 to the actual served artifact/origin.
3. Authorized deployment of PR #19 candidate only after review; no DNS switch.
4. Re-run all four public gates on same release; require 4/4 SUCCESS, exact release SHA on both hosts, 29 canonical checks/one main landmark, and 10/10 media HTTP/MIME/SHA-256.
5. Keep intake disabled until real proxy trust, origin isolation, RLS/grants, legal/consent and authorized staging E2E are independently proven.
6. Keep TAKATAK integration blocked until #161 contract is real and approved.

## Scope and safety
No reset, email, payment, purchase, secret, OTP, signature, external send, production database change, merge, deployment, DNS change or Coolify mutation. CUBAFOOD remains independent of TAKATAK unless an approved API contract exists.

## Delta de relève conjointe — 2026-12-14, passe ouverte 01:10 HNE
NON CERTIFIÉ 100 % LIVE. Vérifications directes GitHub de cette passe :
- main 028cdce1a4874e24e93baca764ba188f346e3435 ; SIX PR ouvertes et DRAFT #16 (7511e02a), #17 (d80c534a), #18 (b80bf7f3), #19 (d8516d7b), #20 (b14c8798), #21 (c07a17f7). Aucune fusion. #16 est une note consentement/anti-abus ; ne pas dupliquer.
- Run historique 49018774221 relu par jobs : public-source SUCCESS, public-media/pages/health FAILURE (1/4). La précédente campagne documente 56 constats sur 29 pages, release_sha=null sur apex/www et 0/10 médias ; ne pas les présenter comme de nouvelles mesures.
- GET public https://cubafood.ca/ et les deux /healthz via web inaccessible ; tentative de canal secondaire impossible (quota épuisé). Aucun HTTP, titre ou SHA LIVE frais n'est établi par cette passe. Coolify 503 déjà connu, non requalifié en nouvel incident.
- Contrôle source exact PR #19 : src/routes/__root.tsx RootComponent utilise div#main autour d'Outlet, et RootShell émet canonical/og:url pour une route réussie. src/routes/food-for-families.tsx conserve le statut futur/non actif et son propre main, en FR/EN/ES. Ceci corrobore le correctif, pas la recette HTML des 29 routes.
- Manifeste deploy/cubafood-media.sha256 sur #19 : 10 noms et empreintes (field-1 à field-5 MP4 + posters JPG). Recherche Drive ciblée par les cinq préfixes, puis médias/ZIP du dossier projet : zéro résultat. Aucun original ou droit attesté ; 0/10 confirmé comme absence de preuve, pas inventaire exhaustif des copies renommées.
- Issue #22 et ses 15 commentaires relus : aucune décision A/B postérieure identifiée. Le dépôt agricole est techniquement cohérent avec A. Ne pas créer de menu/commande, checkout, livraison ou modifier l'identité.

### Priorité comparateur appliquée à la recette (documentation, pas déploiement)
CARE She Produces Too, programme sectoriel directement comparable à Matanzas (pas partenaire ni concurrent marchand établi) : https://www.care.org/our-work/where-we-work/cuba/ et https://w05.international.gc.ca/projectbrowser-banqueprojets/project-projet/details/p009805001 . Le profil public sépare objectifs, activités et résultats ; CARE publie des résultats attribués. Critères P1 de recette à conserver : chaque résultat chiffré CUBAFOOD doit avoir date, territoire, source et statut vérifié ; distinguer objectifs et résultats, conserver les statuts prospectifs FR/EN/ES, rendre les parcours participation/farmer/partenaire accessibles sans prétendre qu'un formulaire a été envoyé ; publier les photos/vidéos seulement avec origine/droits vérifiés. Le benchmark commercial Katapulk/IRACUBA reste conditionnel à #22 B et n'autorise aucun commerce. Aucune affiliation CARE affirmée.
Ordre : #22 décision explicite ; récupérer dix originaux avec provenance/droits et vérifier #20 10/10 SHA-256 ; vérifier source/origine, rollback, routage/volumes en accès autorisé ; autorisation séparée de merge/deploy ; 4/4 preuves publiques fraîches, SHA attendu sur les deux domaines, 29/29 canonicals et un main, 10/10 HTTP/MIME/hash et 5/5 lecture vidéo. #17/#21 restent séparés jusqu'aux preuves staging PG/SMTP, consentement, trusted-edge/origin isolation, RLS et contrat #161. Aucun code applicatif nouveau ni run déclenché : les lots existants couvrent déjà le correctif et le travail ne doit pas être dupliqué.
Aucun courriel, ordre, achat, paiement, formulaire réel, reset, secret, merge, déploiement, DNS ou modification de production. Notes uniquement sur branche de relève et Drive.


## Independent competitor and source-integrity refresh — 2026-12-14

### Scope gate
Issue #22 remains OPEN (16 comments; latest checkpoint 2026-12-14 01:13 HNE). No explicit owner A/B selection was present in the latest issue state. The repository's current offer remains the Canada–Cuba agricultural initiative in Matanzas; the field-to-family route is future-state. Keep restaurant/menu/checkout/delivery out of scope until an explicit decision and, if B, separate legal identity, canonical domain/repository and approved current menu are supplied.

### Fresh sector/commercial benchmark
- CARE's current Cuba page describes She Produces Too in Matanzas as support for 80 women farmers through solar irrigation, tools, seeds and technical training; CARE says many participants quadrupled production: https://www.care.org/our-work/where-we-work/cuba/
- Global Affairs Canada's official project profile P009805001 describes the broader CARE Canada project as operational from 2022-09-07 to 2027-03-02, with 6,400 direct beneficiaries (4,280 women, 2,120 men), while its public “Results achieved” field is N/A: https://w05.international.gc.ca/projectbrowser-banqueprojets/project-projet/details/P009805001 . Keep the 80 women-farmer programme figure separate from the 6,400 project-wide beneficiary target/population; do not aggregate them or present the government page as having published achieved results.
- IRACUBA + Alimentos Cuba is a commercial e-commerce/distribution benchmark, not a direct competitor to the agricultural initiative: its official site advertises 13+ regional delivery points in 9 provinces, selection by province/municipality/store, online purchase/payment, local distribution and producer/vendor onboarding: https://iracuba.ca/
- Mandao is another commerce/fulfilment reference, not a direct agricultural-development competitor: its public site advertises grocery categories, delivery in under 48 hours and pay-on-delivery in Las Tunas: https://mandao.shop/
- Finding: no direct commercial competitor is established for the current agricultural/participation scope. CARE is a peer/sector comparator; IRACUBA and Mandao become relevant only if the owner selects a separate commerce scope. Do not copy their products, prices, delivery claims or operational promises into CUBAFOOD.

### Evidence and production state
- Current main remains 028cdce1a4874e24e93baca764ba188f346e3435. Six PRs #16–#21 remain OPEN/DRAFT/unmerged. Main push CI/sitemap/MochaHost runs 38951431302, 38951431292 and 38951431325 are historical; they do not establish the current public release.
- Public site and both /healthz URLs were inaccessible through the available web check in this pass. No fresh HTTP status, HTML, canonical count or served SHA is claimed. Coolify was not re-probed; the earlier 503 is not a new observation.
- Deployment documentation still describes MochaHost, while PR #19's candidate release notes describe Coolify/Contabo. The intended origin, deployed commit, trigger, immutable image/release, rollback and media volume remain unverified.
- PR #19 remains a draft candidate; PR #20 is offline manifest/integrity validation only; PR #21 is synthetic request-boundary validation only. None is a live release.
- Issues #14 and takatak-v1#161 are CLOSED as NOT_PLANNED; closure is not legal/privacy approval, a production edge/RLS proof, or an implemented CUBAFOOD integration contract. Their requirements remain unresolved gates.
- No fresh authentic media/provenance/rightsholder evidence or 10/10 public SHA-256 proof was obtained in this pass. Keep the ten original media files and rights/provenance gate; no new public claim.

### Next actions
1. Owner records an explicit A/B answer on #22.
2. Obtain the ten authentic originals with source, date, rights/consent and SHA-256 matching the PR #19 manifest; run the existing PR #20 verifier, do not duplicate it.
3. Obtain authorized read-only origin evidence resolving MochaHost vs Coolify/Contabo, repo/ref/full SHA, deployment trigger, active release/image, rollback and mounted media volume.
4. Obtain separate authorization for PR #19 review/merge and production deployment; do not infer either from this request.
5. After an authorized release, require fresh 4/4 public gates, exact release SHA on apex and www, 29/29 canonical/one-main checks, 10/10 media HTTP/MIME/SHA-256 and 5/5 actual video playback checks.
6. Keep PR #17/#21 intake work separate until legal FR/EN/ES consent, trusted-edge/direct-origin isolation, PostgreSQL RLS/grants, real staging E2E and SMTP/outbox evidence exist.

No application code, PR state, production, DNS, database, SMTP, form, order, payment, secret, reset, purchase, email or external message was changed.

## CONTINUE — 2026-12-14 — revue ciblée P0/P1, clôture de tranche (NON TERMINÉ / NON CERTIFIÉ LIVE)
Relèves GitHub et Drive des deux projets relues et début de tranche inscrit aux deux endroits avant travail. Aucune intervention production.
- #22 OPEN, 16 commentaires ; dernier checkpoint 01:13 HNE. README exact main 028cdce1a4874e24e93baca764ba188f346e3435 (blob a58f6ad017a38c8a02f5203cf9341f4fab368490) contient le cahier des charges MASTER WEBSITE BUILD : initiative agricole Canada–Cuba, Matanzas/Varadero, recrutement, participation, partenaires, documentation et transparence ; future plateforme de dons/contributions, aucune autorisation institutionnelle finale à inventer. Preuve supplémentaire forte pour A, pas nouvelle approbation A/B propriétaire. Recherche d'anciennes consignes : pas de décision post-#22 explicite retrouvée. Garder commerce restaurant exclu et issue ouverte. Ne pas attribuer au projet un restaurant distinct.
- Recherche alternative des originaux : arbres Git complets non tronqués main (192 entrées) et PR20 (211) : aucun des dix binaires field-*. Recherche Drive noms Cuba/Matanzas + vidéos/images/ZIP : aucun résultat ; recherche Matanzas et dossier projet : notes/documents, aucun original authentifié. Quatre listes d'artefacts Actions relues : 48657703659, 48657318062, 38610125772, 38625132193 = aucun artefact disponible. Aucun binaire téléchargé ni hash de média réel calculé ici. 0/10 actuellement authentifiés ; historique 10/10 MochaHost (32 893 635 octets), documenté dans docs/LIVE_ORIGIN_EVIDENCE_20261210.md, run 48657703659 (copie SCP et SHA concordants ; seul manifeste/sizes publié historiquement). Source de récupération prioritaire : copie autorisée en lecture seule de current/public/media/cubafood/field-* depuis version active MochaHost, ou version précédente identifiée ; à revalider aujourd'hui, ne jamais supposer présence ni copier sans accès/autorisation, pas de secret manipulé. Préserver dix fichiers, provenance/droits/crédits/consentement, vérifier avec PR20 dans répertoire local contrôlé, 10/10 SHA-256 et taille totale indicative, puis MIME/lecture et volume servi. Manifeste blob f27e63dbd78ced7cfffeb3f969db0c84e1e52604 ; parser refuse entrée inconnue, doublon, manque ; #20 refuse symlinks, fichiers non réguliers, altérations. Aucun substitut.
- Six PR OPEN/DRAFT, mergeable=true à la lecture (aucune autorisation ; #17/#19 mergeable_state unstable, autres clean). Toutes les têtes inchangées et 13/13 workflows pull_request exact-head SUCCESS : #16 7511e02a (48894772509, 48894772515, 6 fichiers doc), #17 d80c534a (48720287324, 48720287449, 48720287438, 95 fichiers service/accessibilité), #18 b80bf7f3 (48673113101, 48673113166, 10 fichiers SHA isolé), #19 d8516d7b (49018780518, 49018780525, 29 fichiers public), #20 b14c8798 (49201585729, 49201585718, 4 fichiers, base exacte #19), #21 c07a17f7 (49204701470, 49204701352, 6 fichiers, base exacte #17). L'ancienne tête #21 dans le corps #22 est historique. #18/#19 partagent 9 chemins dont 2 blobs identiques ; #17/#19 partagent 24 chemins dont 11 blobs identiques ; #16/#17 2 chemins doc. Ne pas fusionner en cascade ni rebaser ici. Garder #19/#20 voie release et #17/#21 voie intake séparées ; #18 ne doit pas écraser #19, préserver ses cas de tests SHA pertinents ; #16 référence de documentation. Main workflow MochaHost push main + manuel, #19 manuel seul ; déclencheur automatique Coolify inconnu. Aucun rerun ni campagne publique sans changement de production.
- NOUVEAU constat vérifié localement sur fonctions exactes #19, trois blobs Git vérifiés octet par octet : build-release.mjs efffc2a2753ff78869042f4a3a727cfe841ac9fd ; release-sha-build.ts ddf9f7a0bc4fccbd41a41abbe32d9cba41e0f76e ; vite.config.ts d9983418a29bed18c516eaac711ddfce5554453e. Node 22.16 sur un dépôt jetable local synthétique, extraction du helper gitHead seulement, sans Vite/build/CI distant. 5/5 observations reproduites : checkout propre -> vrai HEAD ; SHA fournisseur contradictoire et HEAD propre -> rejet ; média non suivi exclu du statut Git -> HEAD ; fichier source suivi modifié sans SHA -> null ; fichier suivi modifié AVEC SHA explicite -> SHA accepté. Le dernier cas confirme une limite de l'attestation, PAS une preuve qu'un tel build a été déployé. P0 review avant publication : distinguer Git absent d'un checkout présent mais modifié ; dans ce dernier cas refuser le label explicite, ou imposer preuve de checkout immuable indépendante ; tester clean/mismatch/dirty+provider/no-Git archive autorisée et hash séparé des médias exclus. Ne pas modifier la tête testée #19 sans décision de portage ; pas de nouvelle PR, code applicatif ou déploiement dans cette passe. Test local terminé, fixture supprimée.
- Accès : Browser list_tabs retourne exactement « Browser access requires the originating browser context ». Hosting MAIN FILE Drive relu, O-19 administratif non établi ; aucune inspection de l'app azuneijc8tgcpodlva3ps0vd ou du rollback. Aucun reset. Dernier run public 49018774221 1/4 reste historique ; aucune nouvelle preuve LIVE, ni réexécution. 
- Reprise : #22 A/B explicite ; opérateur autorisé récupère originaux/droits MochaHost (vérifier disponibilité), #20 10/10 ; résoudre limite SHA et arbitrer revue #19/#20/#18 ; vérifier Coolify source/ref/trigger/rollback/volume et preuve checkout immuable ; autorisations distinctes, campagne fraîche 4/4, 29/29 pages, 10/10 médias, recette vidéo 5/5. Intake #17/#21 reste bloquée staging PG/SMTP, légal FR/EN/ES, trusted edge/RLS et #161. Notes uniquement. Aucun email, RESET, merge, deploy, DNS, achat, paiement, transaction, formulaire réel, secret ni changement production.

## Relève indépendante — 14 décembre 2026, 02:03 HNE — correctif testé / NO-GO LIVE
- NEW: [PR #23](https://github.com/takatakca/cubafoodca/pull/23), brouillon empilé sur #19 d8516d7b, HEAD 0c31c65e54638ddac0b365a75ad1cf326f0fc3c3; 6 commits/5 fichiers, main et #19 inchangés. Distinction archive sans Git et checkout modifié/non vérifiable; SHA explicite ou SOURCE_COMMIT refusé pour le second, fallback HEAD propre et manifeste médias conservés. Tests synthétiques locaux 5/5 (Node 22.16, import test adapté); blobs 2abd1d89a7846afb4994ed071b1af5d899b8d5c3 et 1fe7dce45daed878f7a41fb4d322470b1506577c correspondent exactement au GitHub. CI 49231965668 SUCCESS : 8 tests SHA (5 nouveaux + 3 existants), build, SSR 29 pages/canonicals/main + 404, TypeScript, lint et autres étapes vertes. CI exécutée sur merge de test 6c80ffba0eee8b01628e600644a1f86579dab542; sitemap 49231965729 en attente au relevé. Pas une attestation cryptographique d'archive ni production.
- NEW LIVE: accès web inaccessible, curl 000/DNS runtime, Browser contexte d'origine requis, Firecrawl crédits épuisés. Contournement autorisé par demande de preuve fraîche: une seule relance du job GET-only public-health (run 49018774221, job 151457820240) terminée FAILURE. Logs 02:03:42–43 HNE: https://cubafood.ca/healthz et https://www.cubafood.ca/healthz HTTP 200, ok:true, service cubafood-web, release_sha:null; expected main 028cdce1a4874e24e93baca764ba188f346e3435. Aucun titre racine ni flux complet vérifié; anciens 56 écarts/29 pages et 0/10 médias restent historiques, pas de nouvelle campagne. Aucun déploiement lancé.
- #22 A/B explicite toujours absente; conserver périmètre agricole, pas de commerce. #19/#20/#23 à arbitrer, pas de fusion en cascade; #17/#21 séparées (staging PG/SMTP, edge/RLS, légal FR/EN/ES, contrat #161). Original 10 médias et droits/provenance, accès opérateur app azuneijc8tgcpodlva3ps0vd, source/build/trigger/rollback/volume, autorisations distinctes merge/publication; après publication, 4/4 campagne fraîche, SHA exact, 29/29, 10/10 SHA/MIME, 5/5 lectures. Aucun reset, achat, paiement, compte, email, transaction ou changement production.


## ÉCRAN 1 fleet pass — 2026-12-14 02:31 HNE

**Status: NOT COMPLETE — NOT CERTIFIED 100% LIVE.** This is a read-only verification and documentation pass. No application code, production deployment, DNS, database, SMTP, secret, or customer-facing setting was changed.

### PR #2 — existing branch, CI, and merge ancestry
- PR #2, “Force IPv4 for MochaHost deployment connection”, is **already merged** (2026-10-10); it is not awaiting merge and should not be reopened merely to satisfy a merge-readiness check.
- Existing branch: `codex/mochahost-ssh-ipv4`; current branch HEAD remains `d2005f2c57b7b1263504b7086eabd5c13cdb9696`.
- Exact PR CI run `38037453652`: SUCCESS; sole `verify` job `114170766921`: SUCCESS.
- Merge commit `36746157c68e4e786463e8abd4423c8a47a47f30` is an ancestor of current `main` `028cdce1a4874e24e93baca764ba188f346e3435`; compare result: 90 commits ahead, 0 behind.
- Conclusion: PR #2 is integrated and its historical CI passed. This does not prove the currently served production release.

### Current candidate PRs
- `main`: `028cdce1a4874e24e93baca764ba188f346e3435`.
- PR #18 remains OPEN/DRAFT at `b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6`; CI `48673113101` and sitemap `48673113166` SUCCESS.
- PR #19 remains OPEN/DRAFT at `d8516d7b012d010f2bcb69db6b86969c57186ed7`; exact-head CI `49018780518` and sitemap `49018780525` SUCCESS. Its public-production evidence run remains failed.
- PR #20 remains OPEN/DRAFT at `b14c87988671620ce0a30b8b3980b63df2512ce6`; CI `49201585729` and sitemap `49201585718` SUCCESS. This is an offline staged-media integrity gate, not recovered originals or public media proof.
- PR #21 remains OPEN/DRAFT at `c07a17f765fb947551af99ebf67c6c133af73334`; CI `49204701470` and sitemap `49204701352` SUCCESS. These are synthetic request-boundary tests, not live edge, PostgreSQL/RLS, SMTP, or legal evidence.
- PR #23 remains OPEN/DRAFT at `0c31c65e54638ddac0b365a75ad1cf326f0fc3c3`, stacked on PR #19 head `d8516d7b`; CI `49231965668` and sitemap `49231965729` SUCCESS. The patch rejects explicit/provider SHA labels when a Git checkout is dirty or unverified. It is not cryptographic archive attestation and does not prove the deployed image or rollback. No formal review, merge, or deployment approval is implied.
- PR #16 and #17 also remain OPEN/DRAFT. Do not merge or combine the intake path with the release path.

### Fresh public GET-only evidence — run 49018774221
The public evidence workflow is read-only (`contents: read`; GET checks only). The relevant scripts were inspected: public pages and media checks issue GET requests and do not submit forms or create records.

- **Health:** job `151470348471`, 2026-12-14 02:03:42–43 HNE. Both `https://cubafood.ca/healthz` and `https://www.cubafood.ca/healthz` returned HTTP 200, `ok=true`, `service=cubafood-web`, but `release_sha=null`. Expected `main` SHA was `028cdce1a4874e24e93baca764ba188f346e3435`. The job failed exact-release verification.
- **Pages:** job `151470345316`, 2026-12-14 02:30:53 HNE. Fresh GET check failed with **56 findings across 29 pages**: each page had two main landmarks (found 2) and no canonical link (expected exactly one). The check traversed the 29 sitemap pages.
- **Media:** job `151470396308`, 2026-12-14 02:30:15–17 HNE. Fresh public check returned **0/10 verified**. All five posters and five MP4 files reported HTTP 404 or incorrect media type/URL; no public SHA-256 match was established.
- **Public source:** job `151470349432` is an older 2026-12-13 21:49 HNE result, not freshly rerun in this pass. It reported 7/7 client assets identical or same-source after normalization, while explicitly stating that server release was not assessed.
- Direct web opens of the apex and www storefront were unavailable through the web viewer. That is a tooling limitation, not proof of site outage.
- Conclusion: health responds, but exact deployed SHA, public-page compliance, and all ten public media assets are not proven. A 200 response is not a LIVE release certificate.

### Origin and release provenance
- Current `main` `docs/DEPLOYMENT.md` describes Node/Passenger on MochaHost cPanel. Main `.github/workflows/deploy-mochahost.yml` triggers on push to `main` and `workflow_dispatch`.
- PR #19 changes that MochaHost workflow to `workflow_dispatch` only and labels Coolify/Contabo as the currently verified public origin. However, the PR #19 release-gate review explicitly says the current Coolify app configuration, source/ref, deployment trigger, active image, rollback, and media volume were **not inspected**. It only records the historical Contabo IP `209.145.49.63` and app UUID `azuneijc8tgcpodlva3ps0vd`.
- Therefore the main runbook and candidate branch conflict; the actual current origin and single deployment trigger remain unverified. The public health response does not identify the origin. The historical `docs/LIVE_ORIGIN_EVIDENCE_20261210.md` path is not present on main (GitHub returned 404).
- Coolify was not re-probed in this pass; no repeated 503 loop and no claim of current Coolify status.

### Media provenance
- PR #19 manifest `deploy/cubafood-media.sha256`, blob `f27e63dbd78ced7cfffeb3f969db0c84e1e52604`, contains exactly ten expected files: five JPG posters and five MP4 videos.
- The new public check verified 0/10. No new authentic original, rightsholder permission, provenance, or consent evidence was obtained in this pass. Do not substitute placeholders or unrelated media. PR #20's green CI is offline-only.

### Product-scope gate #22
- Issue #22 remains OPEN; no explicit owner A/B decision was found in the latest issue/comments.
- The repository and `/food-for-families` route describe a Canada–Cuba agricultural development initiative in Matanzas; the field-to-family chain is future-state, not a current food-delivery service.
- Keep the product fail-closed: no restaurant menu, prices, cart, checkout, payment, pickup/delivery, inventory, or order promises. A historical project description supporting A is not a new owner decision. If B is intended, require the distinct legal business, canonical domain/repository, and owner-approved source data.

### Competitor and sector check
- CARE's current Cuba page describes She Produces Too in Matanzas as supporting 80 women farmers with solar irrigation, tools, seeds, and training; CARE says many participants quadrupled production. This is a sector/mission comparator, not a commercial competitor or established CUBAFOOD partner: https://www.care.org/our-work/where-we-work/cuba/
- Global Affairs Canada's project profile P009805001 lists the broader CARE Canada initiative as operational 2022-09-07 to 2027-03-02, maximum contribution $4.6M, and 6,400 direct beneficiaries; its public “Results achieved” field is N/A. Keep this project-wide figure separate from CARE's 80-women-farmer programme statement: https://w05.international.gc.ca/projectbrowser-banqueprojets/project-projet/details/p009805001
- IRACUBA + Alimentos Cuba's official site advertises 13+ regional delivery points in 9 provinces, province/municipality/store selection, online purchase/payment, local distribution, and supplier onboarding. It is an adjacent commerce benchmark only if a separate commerce scope is approved: https://iracuba.ca/ and https://alimentoshabana.iracuba.ca/en_CA/filtro_empresas/acerca-de-iracuba
- Mandao's official site advertises grocery categories, delivery in under 48 hours, and payment on delivery in Las Tunas. It is also a commerce/fulfilment benchmark, not a direct competitor to the current agricultural initiative: https://mandao.shop/
- Finding: no direct commercial competitor is established for scope A. CARE is a peer/sector comparator; IRACUBA and Mandao are adjacent commerce models. Do not copy their prices, products, payment, delivery, or coverage promises into CUBAFOOD.

### Next actions and safety
1. Obtain the owner's explicit A/B decision on #22.
2. Obtain the ten authentic originals with source, rights, provenance, and consent; then run the existing #20 verifier to 10/10 against the manifest.
3. Obtain authorized **read-only** operator evidence for the actual origin, repository/ref, build SHA, trigger, active image, rollback, and served media volume. Do not reset or change accounts/secrets.
4. Keep PR #19 and stacked PR #23 in draft until technical review and separate explicit merge/deploy approvals exist. No deployment is authorized by green CI.
5. Only after approved publication, require fresh 4/4 public gates, exact expected SHA on apex and www, 29/29 canonical checks with one main landmark, 10/10 HTTP/MIME/SHA-256 media, and 5/5 video playback checks.
6. Keep PR #17/#21 intake work separate until approved FR/EN/ES privacy/consent, staging PostgreSQL/SMTP, trusted-edge/origin isolation, RLS/grants, and TAKATAK #161 contract evidence exist.

No merge, deployment, DNS change, database/SMTP action, secret change, form submission, order, payment, purchase, email, external message, reset, or disconnect was performed. Only GitHub reads, read-only GET workflow reruns, public-source research, and documentation updates were used.


## 2026-12-14 06:16 HNE — successor revalidation and accessible video controls

- Published `main` remains `028cdce1a4874e24e93baca764ba188f346e3435`; no merge or deployment occurred.
- Issue #22 remains OPEN (17 comments); no explicit owner A/B decision was found. Keep the agricultural initiative scope; do not add restaurant commerce, menu, cart, checkout, payment, pickup or delivery.
- Read the latest recorded public-evidence run `49018774221`, attempt 14, including job logs: 1/4 jobs passed. Both health endpoints returned HTTP 200 with `ok=true` and `release_sha=null`; pages failed with 56 findings across 29 pages (two main landmarks and no canonical link per page); media failed 0/10 (five posters and five MP4s returned 404 or incorrect MIME/URL). The source fingerprint result is not server-release evidence. Direct web opens remain unavailable from this tool; that is not proof of an outage. No redundant public workflow rerun was started without a production change.
- PR #25 is OPEN/DRAFT/UNMERGED, stacked on PR #17, current head `15ad1e974776682025a372b5089abc46a1e212b1`. Exact-head CI `49273070677` and Sitemap Integrity `49273070715` both SUCCESS. It gates decorative autoplay on a confirmed `no-preference` result and pauses on `reduce`; its tests cover preference states and SSR.
- PR #26 is OPEN/DRAFT/UNMERGED, stacked on PR #25, head `edb9ae039af86750b419a95dc3de9bca1d9b8dfc`. Exact-head CI `49273641108` SUCCESS (verify job `151598030300`); Sitemap Integrity `49273641216` SUCCESS (job `151598030317`). It keeps the `EditorialHero` video paused by default, provides a keyboard-operable EN/ES/FR play/pause toggle, uses `preload="none"`, and omits the control for unpublished/failed media. The full CI build, media fallback suite, TypeScript, lint, simulated rollback and manual recovery checks passed.
- PR #24 was closed UNMERGED as a duplicate/superseded draft; its manual-control work was carried into PR #26 on top of PR #25 to avoid parallel competing branches.
- Neither PR #25 nor #26 proves real browser playback, public media availability, public release SHA, or production deployment. The ten original media files and rights/provenance remain unavailable; no 10/10 media proof exists.

### Exact remaining blockers

1. Owner decision: explicit A/B product identity on issue #22.
2. Media custodian: ten authentic originals plus rights, provenance and consent, then PR #20 verifier 10/10 SHA-256.
3. Authorized operator: read-only proof of actual serving origin, repository/ref, full build SHA, single trigger, rollback image and served media volume (MochaHost vs Coolify/Contabo remains unresolved).
4. Separate owner approvals for PR #19 merge and production deployment.
5. After an authorized release: fresh public 4/4, exact SHA on apex/www, 29/29 one-main/canonical, 10/10 HTTP/MIME/SHA-256 and 5/5 video playback/browser checks.
6. Keep PR #17/#21 intake separate pending staging PostgreSQL/SMTP, FR/EN/ES legal consent, trusted-edge/origin isolation, RLS/grants and TAKATAK #161 evidence.

No email, purchase, payment, reset, DNS, secret, database, SMTP, real form submission, external customer contact, merge or deployment was performed.


## 2026-12-14 07:15 HNE — déploiement repris, PR #29/#30 et revalidation publique

**Verdict : NOT COMPLETE — NOT CERTIFIED 100% LIVE.** Main reste `028cdce1a4874e24e93baca764ba188f346e3435`; aucune fusion ni publication.

### Preuve publique fraîche

Run read-only `49018774221`, tentative 25, sur candidat PR #19 head `d8516d7b012d010f2bcb69db6b86969c57186ed7`, résultat FAILURE :
- Health job `151627265714` : apex + www HTTP 200, mais `release_sha=null` sur les deux; SHA main attendu non prouvé.
- Pages job `151627259336` : 56 constats sur 29 pages (28 pages avec deux landmarks main et 28 canonicals absentes/non conformes).
- Media job `151627170420` : 0/10, cinq MP4 et cinq posters JPG 404 ou URL/MIME incorrect.
- Source job `151627174481` SUCCESS historique; le fingerprint client ne prouve pas le SHA serveur.
- Recherche Drive sur les dix noms exacts `field-1.mp4`…`field-5-poster.jpg` et sur les images « CUBAFOOD Matanzas field photos » n'a retourné aucun original source; seuls les journaux et un patch texte. Cela n'exclut pas une copie renommée ailleurs.

### Volets indépendants terminés côté candidat

- PR #29 OPEN/DRAFT, base PR #26, head `33493eeda8a18e67adc1d093fd60bad6dcc06f02`: retour accessible EN/ES/FR, état de démarrage, retry manuel pour EditorialHero. CI `49281121990` SUCCESS (job `151623945426`), sitemap `49281121741` SUCCESS (job `151623944535`).
- PR #30 OPEN/DRAFT, base PR #19, head `8b21cd550ebb629bbaafba3e66b3851992512302`: préflight Nitro /healthz local comparant le SHA exact avant SSH/activation; workflow MochaHost reste workflow_dispatch seulement. CI `49283524225` SUCCESS (job `151632156970`), sitemap `49283524158` SUCCESS (job `151632156450`). Le contrôle statique garantit qu'aucun push main n'est réintroduit.
- PR #18 reste ouverte et non fusionnée; son préflight est porté dans #30 pour éviter de fusionner séparément son ancien workflow qui gardait push main. PR #19 body corrigé : aucune note/CI n'accorde d'autorisation de production.
- PR #25/#26/#27/#28 restent OPEN/DRAFT, non fusionnées; les CI/sitemap candidats sont verts sur leurs têtes documentées.
- Les deux journaux Drive canoniques contiennent le delta public, PR #29/#30 et ont été relus avec succès.

### Blocages exacts

1. Issue #22 OPEN sans décision A/B explicite du propriétaire; pas de commerce/menus/commandes inférés.
2. Dix originaux authentiques et droits/provenance/consentements non trouvés dans les recherches Drive ciblées; le vérificateur #20 exige 10/10 SHA-256.
3. Pas d'accès opérateur Coolify/Contabo read-only démontré pour confirmer application, origine, dépôt/ref, SHA build, déclencheur, rollback image et volume média; runbook main et PR #19 divergent MochaHost vs Coolify.
4. Autorisations distinctes de merge et de déploiement absentes; aucune note de dépôt ne les remplace.
5. Browser connector exige le contexte navigateur d'origine; Web et curl de ce runtime ne résolvent pas le domaine. Les Actions publiques, elles, ont retourné HTTP 200 sur health mais sans SHA.
6. PR #17/#21 intake reste séparée : staging PostgreSQL/SMTP, consentement légal FR/EN/ES, trusted-edge/origin isolation, RLS/grants et TAKATAK #161.

Aucun courriel, envoi externe, achat, paiement, reset, logout, DNS, secret, DB, SMTP, formulaire réel, merge ou déploiement. Verdict NO-GO.


## 2026-12-14 07:35 HNE — fresh GET-only production recheck, attempts 19–21

**Verdict: NO-GO — production remains NOT CERTIFIED 100% LIVE.** Main remains `028cdce1a4874e24e93baca764ba188f346e3435`; PR #19 remains OPEN/DRAFT and unmerged.

### Safe workflow scope
Re-read `.github/workflows/public-assets.yml` from PR #19 before rerunning. It declares `permissions: contents: read`, uses checkout with `persist-credentials: false`, and performs `git ls-remote`, public HTTP GETs, local Node validation and a local main build/fingerprint. No deploy, SSH, POST, secret, database, SMTP, purchase or customer contact is present in this workflow.

### Corrected and fresh public evidence
- **Attempt 19:** only `public-health` was actually re-run (job `151643028694`, 2026-12-14 12:30:46–48Z / 07:30:46–48 HNE). Both `https://cubafood.ca/healthz` and `https://www.cubafood.ca/healthz` returned HTTP 200, `ok:true`, `service:cubafood-web`, but `release_sha:null`; expected main SHA is `028cdce1a4874e24e93baca764ba188f346e3435`. The page/media/source logs shown alongside that attempt were not new executions and must not be described as fresh attempt-19 results.
- **Attempt 20:** the failed public jobs were re-run with fresh logs on 2026-12-14 12:33:07–24Z / 07:33:07–24 HNE. `public-health` job `151644548548` failed: both hosts HTTP 200 but `release_sha:null`. `public-pages` job `151644547546` failed: **56 findings across 29 pages**; each affected page has two `main` landmarks and no canonical link. `public-media` job `151644548268` failed: **0/10**; all five MP4s and five poster JPGs returned 404 or incorrect URL/MIME.
- **Attempt 21:** `public-source` was freshly re-run (job `151645617589`, 12:34:50–35:02Z / 07:34:50–35:02 HNE) and passed: **7/7 client assets** matched exactly or after normalization. Its own log explicitly says the server release was not assessed. The three public failures remained from attempt 20; run `49018774221` attempt 21 therefore remains FAILURE.
- Thus the four gate types have fresh observations across attempts 20–21, but there is **no 4/4 passing attempt** and no server-release SHA proof. Do not turn the client fingerprint success into a production-release claim.

### Candidate branches and scope
Exact-head CI and Sitemap Integrity both remain SUCCESS for PR #23, #25, #26, #27, #28, #29 and #30; PR #20 and #21 also retain their exact-head CI/sitemap successes. All remain OPEN/DRAFT/unmerged. PR #30 is only a manual preflight safeguard; PR #23 is only a build-SHA attestation safeguard. Neither changes production. Main is unchanged.

Issue #22 remains OPEN. Latest issue comment read in this pass was 2026-12-14 09:23:30Z / 04:23:30 HNE; it does not contain an explicit owner A/B decision. The targeted Drive search for CUBAFOOD/Matanzas field photos, media and video returned only the two canonical CUBAFOOD note documents, not any authentic original media file. No new source, rights, provenance or consent evidence was found.

### Exact blockers and next safe action
1. Explicit owner A/B product-identity decision on #22; historical project wording supports the agricultural initiative but does not replace the requested decision. Do not infer restaurant commerce.
2. Ten authentic original media files with rights, provenance and consent, then the existing PR #20 manifest verifier must pass 10/10 SHA-256.
3. Authorized operator read-only evidence for the actual serving app/origin, repository/ref, build SHA, single deploy trigger, rollback image and media volume (MochaHost vs Coolify/Contabo remains unresolved).
4. Separate explicit approvals for PR #19 merge and production deployment.
5. Only after authorized publication: fresh exact SHA on apex/www, 29/29 pages with one main/canonical, 10/10 HTTP/MIME/SHA-256 media, and 5/5 actual video playback checks.
6. Keep PR #17/#21 intake separate pending real staging PostgreSQL/SMTP, approved FR/EN/ES privacy/consent, trusted-edge/origin isolation, RLS/grants and TAKATAK #161 evidence.

No code or main branch change, merge, deployment, SSH, DNS, upload, database, SMTP, secret, form, order, payment, email, external message, reset, logout or purchase was performed. Only read-only GitHub/public checks and project-note updates were made.

## 2026-12-14 07:42 HNE — PR #30 latest exact-head hardening verified

PR #30 advanced after the previous checkpoint. The current exact head is `81f12dc676a9f58c058170b56fd263c9bedd6780`, based on PR #19 head `d8516d7b012d010f2bcb69db6b86969c57186ed7`. It remains OPEN/DRAFT/unmerged.

Fresh exact-head checks:
- [CUBAFOOD CI 49288569349](https://github.com/takatakca/cubafoodca/actions/runs/49288569349) SUCCESS; verify job `151649704555`, all steps SUCCESS including the new deployment-workflow safety regression.
- [Sitemap Integrity 49288569335](https://github.com/takatakca/cubafoodca/actions/runs/49288569335) SUCCESS; sitemap job `151649670220`, all steps SUCCESS.

Independent read of `.github/workflows/deploy-mochahost.yml` at this head confirms:
- `workflow_dispatch` only; no `push main`; `permissions: contents: read`.
- Pre-build media fallback may use public GETs and remote-to-local SCP from the old MochaHost release only. No SSH shell or remote application-root mutation is part of that media retrieval step.
- After Nitro build, a local server on `127.0.0.1:18765` must return `/healthz.release_sha === $RELEASE_SHA`.
- SSH verification, remote folder preparation, archive upload and activation are all ordered after that local SHA preflight.
- New `tests/deploy-workflow-safety.test.mjs` checks the manual-only trigger, exact build SHA inputs, read-only media retrieval, and ordering before remote deployment mutations.

This corrects the earlier broad wording “before any SSH”: the safe boundary is **before any remote deployment mutation**; a read-only remote-to-local media copy is permitted by the candidate workflow. It does not prove that the old MochaHost release is the current origin, that Coolify/Contabo is correctly configured, or that the original files have current rights/provenance/consent. The manual workflow was not dispatched. No merge, SSH, upload, activation, deployment or production change occurred.

The public run `49018774221` attempts 20–21 remains FAILURE: health SHA null on both hosts, 56 findings across 29 pages, 0/10 public media; the fresh 7/7 client fingerprint does not assess the server. Main remains `028cdce1a4874e24e93baca764ba188f346e3435`. Issue #22 remains OPEN without an explicit owner A/B decision. The owner/operator, authentic-media and separate merge/deploy gates remain unchanged.

## 2026-12-14 — Exact-head review PR #17 / #21 / #31 and issue #22 A/B matrix

### Repository and decision state
- Canonical repository: `takatakca/cubafoodca`; `main` remains `028cdce1a4874e24e93baca764ba188f346e3435`.
- Issue [#22](https://github.com/takatakca/cubafoodca/issues/22) remains OPEN with 17 comments; its latest recorded update is `2026-12-14T09:23:31Z`. The latest comment does not record an explicit owner A/B selection.
- The current main-branch product evidence describes the Canada–Cuba agricultural / food-sustainability initiative in Matanzas. `/food-for-families` is described as a future goal, not an active distribution service. The similarly named Montréal restaurant listing is not proven to be the same legal or operating entity.

### Exact-head PR review

**PR #17 — [Cuba Food: isolated service and accessibility finalisation](https://github.com/takatakca/cubafoodca/pull/17)**
- OPEN / DRAFT / not merged; head `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`; base `main` at `028cdce1a4874e24e93baca764ba188f346e3435`.
- Scope: 148 commits, 95 files, +4,281 / -622. This is a broad candidate combining application, intake, media and deployment/release changes.
- Exact-head Actions: [CUBAFOOD CI 48720287324](https://github.com/takatakca/cubafoodca/actions/runs/48720287324) SUCCESS (verify job 149764748328); [Sitemap 48720287438](https://github.com/takatakca/cubafoodca/actions/runs/48720287438) SUCCESS (job 149764749053); [service lockfile 48720287449](https://github.com/takatakca/cubafoodca/actions/runs/48720287449) SUCCESS (job 149764748567). All steps in the main CI job completed SUCCESS.
- Review findings: `.github/workflows/deploy-mochahost.yml` in this PR still has `push: branches: [main]` plus `workflow_dispatch` and a `production` environment. Merging it to main would trigger a production workflow; this is not authorized here, and the actual serving origin / trigger remains unresolved between the documented MochaHost path and the reported Coolify/Contabo path.
- The new intake path is fail-closed behind exact `INTAKE_SERVER_ENABLED === "true"` and a configured trusted-edge proof. PostgreSQL URL validation requires `sslmode=verify-full`; the candidate separates app and worker roles and records consent/outbox events. The confirmation worker contains SMTP transport code but is documented as candidate-only with no scheduler/production entry point.
- CI's PostgreSQL path is a disposable local cluster (the fixture uses a local Unix socket with `ssl: false`) and an in-memory/simulated mail transport. The staging SQL files are explicitly review-only; the direct-intake revoke is a separate cutover step. No real staging TLS/RLS/grants, proxy, SMTP receipt or legal approval is proven.
- Documentation drift was corrected on 14 December 2026: the PR #17 body now records the exact-head CI, sitemap and lockfile SUCCESS runs. Legal, real staging, trusted-edge, serving-origin, release-trigger and LIVE gates remain open.

**PR #21 — [Fail-closed server intake gate with offline composition tests](https://github.com/takatakca/cubafoodca/pull/21)**
- OPEN / DRAFT / not merged; head `c07a17f765fb947551af99ebf67c6c133af73334`; base branch is PR #17's branch at exact SHA `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`.
- Scope: 6 files, +270 / -41. It is explicitly stacked on #17 and must not be treated as an independent main-ready change.
- Exact-head Actions: [CUBAFOOD CI 49204701470](https://github.com/takatakca/cubafoodca/actions/runs/49204701470) SUCCESS (verify job 151370137409); [Sitemap 49204701352](https://github.com/takatakca/cubafoodca/actions/runs/49204701352) SUCCESS (job 151370137005). All steps completed SUCCESS.
- Review findings: strict envelope parsing rejects body-supplied proof/header fields; the server request gate validates activation, intake type, consent purpose, trusted-edge header and row schema before lazily creating the database service. Six composition tests use injected fake services and synthetic inputs.
- Explicit remaining gap: tests do not prove the real proxy strips client-supplied proof headers, injects its own high-entropy proof, enforces rate/bot policy or is the only origin ingress. They also do not prove real staging PostgreSQL/RLS/grants, SMTP, legal consent or privacy approval. Keep intake disabled.
- Documentation drift: issue #22's body still contains an older #21 head/run reference; the current PR API and exact-head Actions are the SHA and runs recorded above.

**PR #31 — [fix(a11y): reconcile manual video playback feedback](https://github.com/takatakca/cubafoodca/pull/31)**
- OPEN / DRAFT / not merged; head `dd8e3ef67c84e51be96859311c3220cd6c7f0184`; base branch is PR #28's current head `d7bfa1be119724ae6828b84c5e91f01a213192f4`. PR #28 remains a separate open draft parent.
- Scope: 2 files, +135 / -13, 2 commits.
- Exact-head Actions: [CUBAFOOD CI 49323222171](https://github.com/takatakca/cubafoodca/actions/runs/49323222171) SUCCESS (verify job 151771943679); [Sitemap 49323222165](https://github.com/takatakca/cubafoodca/actions/runs/49323222165) SUCCESS (job 151771943753). All steps completed SUCCESS.
- Review findings: adds an explicit visitor-controlled hero video button; no autoplay, `preload="none"`, pressed/busy state, localized EN/ES/FR failure feedback and retry. The shared helper catches rejected `play()` promises. Tests cover SSR markup, unpublished-media fallback and rejected playback.
- Remaining gap: these are fixture/SSR tests, not browser playback E2E; the 10 authentic public media assets remain unverified in the latest recorded public evidence. Keep #31 stacked on #28; do not merge it directly to main.

No review submissions or inline review threads were present on PR #17, #21 or #31 at this read. The legacy combined-status endpoint returned no separate status contexts; the exact-head GitHub Actions runs listed above are the CI evidence.

### Issue #22 — neutral A/B identity decision matrix (no selection made)

| Decision | A — agricultural initiative | B — separate Montréal restaurant |
|---|---|---|
| Identity supported by current repository evidence | Canada–Cuba agricultural / food-sustainability initiative centred on Matanzas; participation and cooperation pathways. | A third-party Montréal restaurant listing exists, but no evidence establishes that it is the same legal entity, offer or operating system as this repository. |
| Product boundary | Informational and participation-based. “Food for Families” remains a future goal, not an active distribution service. | Separate restaurant product; do not assume this repository/domain is its canonical system. |
| Evidence Matt must confirm | Explicitly confirm this repository remains the agricultural initiative and keep commerce out of scope until an approved operating programme exists. | Legal/business identity, canonical domain and repository, plus owner-approved current menu and operating source data. |
| Additional acceptance evidence | If distribution is later proposed: named operator, approved programme, inventory, service area, fulfilment process and customer terms. | Item names/descriptions, price and currency, taxes, modifiers, allergens/cross-contact, photo rights, location/store mapping, hours, pickup/delivery zones, fees, lead times, cancellation/refund rules and order contact; then isolated order-lifecycle testing. |
| Safe action before decision | Preserve participation/cooperation content; do not add menu, prices, cart, checkout, payment, pickup, delivery or order promises. | Do not copy the BMBD listing's menu, prices, addresses, hours or claims. Establish the distinct product identity and source first. |

**No A/B choice is recorded or inferred.** Current code evidence aligns with A, but it is not an owner decision.

### Current blockers and stop conditions
1. Owner's explicit A/B decision on issue #22.
2. Ten authentic original media files (five MP4 + five JPG) with rights, provenance and consent; latest Drive checkpoint reports 0/10 originals located.
3. Authorized read-only operator proof of actual serving origin/app, repository/ref, build SHA, unique deploy trigger, active image, usable rollback and media volume.
4. Real isolated staging proof for PostgreSQL TLS/schema/RLS/grants, trusted-edge/origin isolation, FR/EN/ES privacy/consent and SMTP acceptance/receipt; keep intake disabled until approved.
5. Separate owner authorization for any future merge and deployment. PR #17/#21 are one intake stack; PR #31 is stacked on #28.
6. Latest recorded public campaign remains run 49018774221 at 1/4: health returned HTTP 200 but `release_sha=null` on apex and www; pages reported 56 findings across 29 routes; public media 0/10. This review did not rerun the public campaign, and no fresh LIVE proof is claimed.

No application code, main branch, production, DNS, database, SMTP, secret, workflow dispatch, merge, deployment, payment, email, external send, reset or logout was changed or performed.


## Independent PR #17 description correction — 14 December 2026, 13:53 HNE

### Re-read and exact evidence
- Re-read repository `AGENTS.md`, `docs/AGENT_HANDOFF.md`, `WORKLOG.md`, `docs/ISOLATED_SERVICE_ACCEPTANCE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, the PR #17 implementation files and staging review SQL; re-read the latest canonical Drive project log and successor audit, PR #17 discussion, issue #22, and the issue bodies for CUBAFOOD #14 and TAKATAK #161.
- PR #17 remains OPEN / DRAFT / NOT MERGED; base `main` = `028cdce1a4874e24e93baca764ba188f346e3435`; head `fix/cubafood-finalisation-20261207` = `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`.
- Exact-head Actions: CUBAFOOD CI `48720287324` SUCCESS; Sitemap `48720287438` SUCCESS; service-lock PR `48720287449` SUCCESS; service-lock push `48720282875` SUCCESS. These certify candidate checks only.
- The original PR description was stale: it said lockfile regeneration and CI remained outstanding and pointed only to #14. The exact-head workflows above disprove the first two statements; issue #14 is closed as `not_planned`, not approved.
- Rechecked `.github/workflows/deploy-mochahost.yml` at the PR #17 head: it is configured for `push: branches: [main]` and `workflow_dispatch`, with a `production` environment. A merge can trigger the production workflow. `docs/DEPLOYMENT.md` separately says the public site answers from a different address than the configured MochaHost host and requires operator confirmation of the actual serving app, source, branch, trigger, rollback and origin.

### Independent action completed
- Updated the PR #17 description to remove the false outstanding-CI/lockfile statements and to state exact-head run IDs, current acceptance gates, fail-closed activation, and the production-trigger/origin risk.
- GitHub readback at `2026-12-14T18:53:42Z`: PR #17 remains OPEN / DRAFT / not merged; head SHA unchanged at `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`; updated body contains the staging, TAKATAK, and production-trigger gates.
- No code, PR head, base branch, draft state or workflow was changed.

### Actual blockers verified from code and acceptance records
1. **PostgreSQL/RLS:** `docs/ISOLATED_SERVICE_ACCEPTANCE.md` requires an owner-approved isolated staging database, TLS `sslmode=verify-full`, actual schema/constraint/RLS/grant and role checks, synthetic application-path tests and rollback. CI uses a disposable local PostgreSQL fixture (local Unix socket, `ssl: false`); `docs/staging/*.review.sql` remains review-only. No real staging TLS/RLS/grants or production migration is certified.
2. **SMTP:** acceptance requires protected staging configuration, TLS verification, `transport.verify()`, one explicitly authorized test mailbox, and separate evidence of SMTP acceptance and mailbox receipt. CI uses an in-memory/simulated transport; no real staging send or mailbox receipt is certified. No email was sent in this pass.
3. **Trusted edge / abuse controls:** `src/lib/intake-abuse.server.ts` requires configured proof, while its own comments assign bot/rate policy to the trusted edge. No real proxy header-stripping, trusted-proof injection, rate/bot enforcement or direct-origin isolation is proven.
4. **Fail-closed intake / worker:** `src/lib/intake.functions.ts` returns disabled unless `INTAKE_SERVER_ENABLED=true`; keep it disabled until all gates pass. `src/lib/confirmation-worker.server.ts` documents the worker as candidate-only with no scheduler or production entry point.
5. **Legal:** CUBAFOOD #14 is closed `not_planned`, but its issue body still states the privacy, consent, trusted-edge and staging requirements are BLOCKED. Existing FR/EN/ES UI copy and unit tests are not owner/legal approval.
6. **TAKATAK:** `takatak-v1#161` is closed `not_planned`; its issue body says the current master API is restricted to `1lv` and requires a future CUBAFOOD-specific contract. No endpoint or credential may be invented or borrowed.
7. **Product identity / release:** issue #22 remains OPEN with no owner A/B choice; no choice was made. The project remains NO-GO / not certified 100% LIVE. No owner authorization for merge or deployment was found.

### Next steps and limits
- Owner/legal: approve the responsible controller, FR/EN/ES privacy and consent terms, purposes, retention/deletion, processors/transfers and purpose separation.
- Authorized operator: provide an isolated staging PostgreSQL/SMTP environment and evidence of the actual trusted edge and serving-origin topology; never place credentials in chat or notes.
- TAKATAK owner/team: either maintain independent CUBAFOOD operation or deliver and authorize a CUBAFOOD-specific master contract; do not infer implementation from issue closure.
- Matt: resolve issue #22 A/B without an agent choosing; provide separate explicit merge/deploy authorization only after the origin, trigger and rollback are verified.
- Do not merge or dispatch the production workflow. No public campaign was rerun because production did not change; no PR #31 browser/media work was repeated.

**This task is complete at the documentation level only.** PR #17 description is corrected and read back; real staging, legal, trusted-edge, TAKATAK and operator/owner gates remain blocking. No merge, deployment, workflow dispatch, DNS, database, SMTP, secret change, payment, purchase, email, external send, reset or logout was performed.


### Follow-up read-only public probe — 14 December 2026, 13:55 HNE
After the PR/documentation readbacks, a single direct GET was attempted for `https://cubafood.ca/healthz` and `https://www.cubafood.ca/healthz`. The web reader reported both URLs inaccessible; runtime `curl` returned exit code **6** for both hosts (`Could not resolve host`). This is a DNS-resolution limitation in this runtime, **not** an HTTP response and not proof that the public service is down or up. No public GitHub Actions campaign was rerun because production had not changed. No fresh served SHA or HTTP status is available from this pass.
