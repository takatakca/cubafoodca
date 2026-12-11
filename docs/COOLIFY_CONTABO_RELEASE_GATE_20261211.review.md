# CUBAFOOD.CA — Dossier de prépublication Coolify/Contabo (REVUE SEULEMENT)

**État : PRÉPARÉ / NON AUTORISÉ / NON EXÉCUTÉ.** Établi le 11 décembre 2026 (reprise Chat vers 16 h HNE). Ce document ne remplace ni l'approbation explicite de Matt ni une preuve de production. Aucun bouton Redeploy, Reset, Restart, Rollback, Merge ou changement de DNS ne doit être activé au titre de cette préparation.

## Portée et références vérifiées

- Dépôt : `takatakca/cubafoodca`. Code publié de référence : `main` `028cdce1a4874e24e93baca764ba188f346e3435` (à revérifier avant une future intervention).
- Correctif public isolé : [PR #19](https://github.com/takatakca/cubafoodca/pull/19), candidat constaté `f89e5f8cfdfbb318795e38b31c45165f3450acbe`, **brouillon non fusionné**. Le SHA définitif après merge/squash pourrait être différent de la tête de cette PR.
- Le parcours inscriptions/services [PR #17](https://github.com/takatakca/cubafoodca/pull/17) est **hors périmètre** : ne pas fusionner ni déployer simultanément. `INTAKE_SERVER_ENABLED` doit rester non activé sans les validations séparées.
- Origine publique historiquement identifiée : Contabo/Coolify `209.145.49.63`, projet `CUBAFOOD`, application `azuneijc8tgcpodlva3ps0vd`. **Configuration actuelle de l'application, identité du processus, déclencheur Coolify, dernier déploiement et rollback : NON CONSULTÉS** dans cette session, faute d'accès autorisé ; une adresse IP ne les certifie pas.
- La branche `main` actuelle contient un ancien workflow MochaHost déclenché par push sur `main` et manuellement. La PR #19 rend ce workflow **manuel uniquement**. Le webhook automatique Coolify reste **inconnu**. Ne pas présumer d'une voie de déploiement unique avant vérification.
- Évidence publique datée : GitHub Actions [preuve PR #19, run 48861915162](https://github.com/takatakca/cubafoodca/actions/runs/48861915162) a échoué avec SHA nul, landmarks `main` dupliqués et médias 0/10. Une nouvelle lecture GET des deux hôtes / 29 pages depuis la PR #17 est consignée dans ses commentaires; elle confirme les défauts publics, pas la publication de #19.
- CI candidat sur `f89e5f8c` : [CUBAFOOD CI 48861918371](https://github.com/takatakca/cubafoodca/actions/runs/48861918371) et [Sitemap 48861918494](https://github.com/takatakca/cubafoodca/actions/runs/48861918494), SUCCESS. Ces succès sont **hors production**.

## Porte A — Inspection Coolify, uniquement en lecture seule, par l'opérateur autorisé

Avant tout merge ou déploiement, relever **sans copier de secrets** :
- Projet / application UUID exactement `CUBAFOOD / azuneijc8tgcpodlva3ps0vd` ; serveur/réseau réellement associé au domaine `cubafood.ca`.
- Dépôt source, branche suivie, révision déclenchée, mode de build (Docker/Nixpacks/etc.), répertoire de build et commande `bun run build` ou équivalent réel; provenance de `SOURCE_COMMIT` / présence de `.git` dans le contexte de compilation.
- Webhook GitHub/Coolify, auto-déploiement à chaque push, commandes de démarrage, nombre d'instances, healthcheck et URL publique ; préciser si une fusion déclencherait directement une publication.
- Historique du dernier déploiement fonctionnel et de son image/artefact immuable ; **vérifier qu'un rollback ciblé est disponible** sans exécuter de rollback. Consigner l'identifiant de restauration, le mécanisme d'activation et la limite des volumes persistants.
- Montages/volumes réellement servis pour `/media/cubafood/` et permissions requises. Aucun upload des médias, aucune lecture de variables secrètes ni changement de configuration durant cette inspection.

**Arrêt obligatoire** si application, source, déclencheurs, volumes ou rollback ne sont pas prouvés. Ne pas déconnecter de compte, réinitialiser de secret ni basculer le DNS vers MochaHost.

## Porte B — Identité exacte de compilation

Le SHA de référence est le **commit complet de 40 caractères extrait de `main` après une fusion autorisée**, pas nécessairement le HEAD actuel de PR #19. Dans `vite.config.ts`, le contrôle refuse les SHA malformés et contradictoires ; `/healthz` expose la valeur fixée **au build**, et non une étiquette modifiable au démarrage.

Choisir et prouver **une seule méthode cohérente** sur l'application confirmée :
1. Le fournisseur de build expose `SOURCE_COMMIT` au moment de compiler. Ne pas supposer que l'option Coolify (« Include Source Commit in Build » selon version) existe ou est active : lire sa configuration effective.
2. Ou définir **au build** `VITE_CUBAFOOD_RELEASE_SHA` égal au SHA réel du commit déployé, à mettre à jour à chaque publication ; ne pas afficher sa valeur aux logs avec d'autres variables sensibles.
3. Ou utiliser le fallback `git rev-parse HEAD` si `.git` est présent et si le dépôt à la racine est **propre**. Une archive sans métadonnées Git ni SHA explicite n'est pas identifiable : elle doit rester non certifiée.

Si plusieurs sources sont utilisées, elles doivent désigner le **même commit** ; sinon arrêter (fail-closed). Ne jamais fabriquer `release_sha` à partir de la description de PR, de la date, d'un autre hôte ou d'un SHA du serveur non démontré.

## Porte C — Dix médias authentiques, manifestés et vérifiés

La source de vérité est [`deploy/cubafood-media.sha256`](../deploy/cubafood-media.sha256) : **exactement cinq MP4 et cinq JPG**, noms `field-1..5.mp4` et `field-1..5-poster.jpg` (total documenté : 32 893 635 octets). Les dix originaux ont été contrôlés historiquement sur MochaHost, mais **ne figurent pas dans l'artefact GitHub du manifeste** et ne sont pas encore présents sur l'origine publique Contabo.

L'opérateur doit établir une source de transfert **approuvée** vers un emplacement de build non public `public/media/cubafood/` **avant** `bun run build`, ou un volume réellement servi sous `.output/public/media/cubafood/`. Aucune URL de récupération privée ou identifiant SSH ne doit être ajouté ici. Le build de PR #19 ne rétablit pas automatiquement les fichiers absents sur Contabo.

Commandes de vérification **à exécuter uniquement après autorisation, dans le checkout et le répertoire de build correctement identifiés** :

```bash
set -euo pipefail
repo_root="$PWD"
manifest="$repo_root/deploy/cubafood-media.sha256"
test -s "$manifest"
node scripts/verify-field-media.mjs --manifest
test -d "$repo_root/public/media/cubafood"
(cd "$repo_root/public/media/cubafood" && sha256sum --check --strict "$manifest")
bun install --frozen-lockfile
bun run build
test -f "$repo_root/.output/server/index.mjs"
(cd "$repo_root/.output/public/media/cubafood" && sha256sum --check --strict "$manifest")
```

Une erreur, un fichier manquant, un lien symbolique inattendu, un type MIME incorrect ou une empreinte différente bloque la publication. Ne pas ajouter de faux médias, copies non authentifiées ou placeholders comme si la restauration était réussie. Si la solution retenue est un montage **après** build, adapter la vérification à l'artefact effectivement servi et prouver les dix GET publics, sans présumer qu'un montage a été propagé.

## Porte D — Décision propriétaire AVANT la première écriture

Laisser ces cases **non cochées** tant qu'une preuve vérifiable n'existe pas :

- [ ] Matt approuve explicitement la fusion **PR #19 uniquement** sur la tête recontrôlée, avec la stratégie merge/squash connue.
- [ ] Matt approuve explicitement la **publication** de ce commit dans **cette application Coolify** (ne pas déduire la publication de l'autorisation de fusion).
- [ ] L'opérateur a prouvé le bon UUID, la branche, les déclencheurs, un rollback exploitable et une fenêtre de déploiement autorisée.
- [ ] Les dix originaux sont disponibles sur un chemin contrôlé et leurs SHA-256 correspondent au manifeste.
- [ ] Le SHA attendu au build et la voie de déploiement **unique** sont convenus ; les déclencheurs MochaHost/Coolify ne provoqueront pas de collision.

**Aucun de ces points n'a été marqué approuvé par cette passe.**

## Porte E — Acceptation après publication AUTORISÉE

Depuis un checkout de la version **effectivement publiée**, utiliser le SHA complet de `main` et des requêtes GET uniquement :

```bash
set -euo pipefail
expected_sha="$(git rev-parse HEAD)"
[[ "$expected_sha" =~ ^[a-f0-9]{40}$ ]]
curl --fail --silent --show-error https://cubafood.ca/healthz -o /tmp/cubafood-apex-health.json
curl --fail --silent --show-error https://www.cubafood.ca/healthz -o /tmp/cubafood-www-health.json
node scripts/verify-release-health.mjs /tmp/cubafood-apex-health.json "$expected_sha"
node scripts/verify-release-health.mjs /tmp/cubafood-www-health.json "$expected_sha"
node scripts/smoke-public-site.mjs https://cubafood.ca
node scripts/verify-field-media.mjs --public
```

Exiger **dans la même campagne de validation** :
- Les deux réponses `/healthz` HTTP 200, `ok:true`, service `cubafood-web`, `release_sha` strictement égal au commit de production.
- Les **29 URL publiées**, les formulaires en GET sans POST, le vrai 404, **une URL canonical et exactement un landmark `main`** pour chaque page valide.
- **10/10** fichiers média en HTTP 200, MIME `video/mp4` ou `image/jpeg`, et SHA-256 exact du manifeste.
- Les quatre jobs `public-health`, `public-pages`, `public-media`, `public-source` **SUCCESS sur un contrôle nouvellement exécuté**, sans réutiliser comme « fraîche » la réussite `public-source` conservée d'une ancienne tentative.

Si l'un des contrôles échoue, **ne pas annoncer LIVE 100 %** : l'opérateur décide de la restauration depuis la cible déjà reconnue, dans sa fenêtre autorisée. Aucun reset ou rollback automatique ne peut être inféré de ce document ; ne pas toucher aux données, au DNS, à PostgreSQL ni à SMTP.

## Séparation des autres dépendances

La réussite du hotfix public #19 ne prouve pas la finalisation globale de Cuba Food : PR #17 reste bloquée par les tests réels PostgreSQL/SMTP en staging isolé, l'avis et le consentement FR/EN/ES approuvés, l'anti-abus côté edge et le contrat TAKATAK #161. Une issue close administrativement n'est pas une approbation juridique ni une preuve d'intégration.

**Ce document est du travail de préparation autonome, pas une autorisation de déployer. Aucun courriel, achat, déconnexion, reset, action de paiement, migration, soumission de formulaire ou intervention production n'a été effectué pour le rédiger.**
