# CUBAFOOD.CA — preuves sur l'origine publique et les médias (2026-12-10)

Toutes les vérifications ci-dessous sont en lecture seule. Aucun DNS, serveur,
déploiement, fusion, base de données ou secret n'a été modifié.

## 1. Quel code sert réellement `cubafood.ca` ?

Mesuré à 21:55 UTC : `cubafood.ca` et `www` → `209.145.49.63` (Contabo) ;
`/healthz` → HTTP 200 `{"ok":true,"service":"cubafood-web","release_sha":null}`.

Méthode : `scripts/fingerprint-public-build.mjs` compare les fichiers
`/assets/*` cités par la page d'accueil publique avec un `bun run build` local.
Les empreintes Vite dépendent du contenu : un CSS identique signifie les mêmes
sources de style ; un bundle qui ne diffère que par l'objet des variables
`VITE_*` révèle quelles variables existaient pendant le build public (noms
seulement, jamais les valeurs).

Résultat contre un build local de `main` `028cdce1a4874e24e93baca764ba188f346e3435`
(sources `src/` inchangées depuis `398cb40f`) : **7/7 fichiers publics
correspondent.**

| Fichier public | Statut |
|---|---|
| `styles-Dx4x0U2C.css`, `needs-43NfVO7P.js`, `roles-Cgt3EKYH.js` | identiques octet pour octet |
| `map-*`, `primitives-*`, `routes-*` | identiques, seuls les noms de chunks diffèrent |
| `index-cUHOwH2v.js` | identique sauf l'objet des variables de build |

Variables présentes dans le build public : `VITE_SUPABASE_PROJECT_ID`,
`VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_URL`.
Absentes : `VITE_CUBAFOOD_RELEASE_SHA`, `VITE_PROJECT_WHATSAPP`,
`VITE_PROJECT_EMAIL`. Contrôle positif : un build local avec
`VITE_CUBAFOOD_RELEASE_SHA` fait apparaître ce nom dans le même objet.

**Conclusion prouvée :** le serveur public compile le code source de `main`
(même contenu que `028cdce1`) avec les trois variables Supabase publiques
seulement. Le `release_sha: null` vient de la configuration de ce build, pas
d'un code différent ni d'un défaut de `healthz`. La plateforme exacte sur
Contabo (Coolify probable) et son déclencheur (branche suivie, déploiement
automatique ou manuel) restent **non vérifiés**.

Pour reproduire :

```bash
bun run build
```

```bash
node scripts/fingerprint-public-build.mjs https://cubafood.ca .output/public/assets
```

## 2. Les 10 médias existent sur MochaHost

Workflow lecture seule `.github/workflows/inspect-mochahost-media.yml` :

- run [48657318062](https://github.com/takatakca/cubafoodca/actions/runs/48657318062) :
  version active + 5 versions précédentes (`028cdce1`, `398cb40f`, `449a9d28`,
  `642304ea`, `e3f76601`) ont **10/10 fichiers à la taille attendue** ; un
  dossier `.staging-…` abandonné n'en a qu'un ;
- run [48657703659](https://github.com/takatakca/cubafoodca/actions/runs/48657703659) :
  copie `scp` en lecture seule de la version active vers le runner, 10 fichiers,
  SHA-256 recalculés côté runner = SHA-256 côté serveur. Seul le manifeste a été
  publié en artefact, pas les fichiers.

Manifeste figé : `deploy/cubafood-media.sha256` (32 893 635 octets au total).
Les médias manquent donc **uniquement sur l'origine publique Contabo** (404).

## 3. Défaut corrigé dans le déploiement MochaHost

Avant consolidation dans la PR #17, le workflow de déploiement téléchargeait les médias depuis
`https://cubafood.ca/media/cubafood/…` (puis l'ancien chemin Lovable, aussi en
404). Depuis que le domaine pointe vers Contabo, **tout déploiement depuis `main`
aurait échoué à cette étape**. Correctif consolidé dans la PR #17 :
site public d'abord ; sinon copie en lecture seule depuis la version active
MochaHost par SSH ; dans tous les cas chaque fichier doit correspondre au
manifeste SHA-256, et l'artefact final est revérifié. Testé localement avec
des fichiers fictifs : repli SSH, fichier altéré refusé, chemin public intact.

## 4. Ce qui reste au propriétaire

Choisir l'origine qui doit servir `cubafood.ca` :

- **Contabo (origine actuelle)** : ajouter au build `VITE_CUBAFOOD_RELEASE_SHA`
  (= commit construit ; sous Coolify, rendre le commit source disponible au
  build) et, si voulu, `VITE_PROJECT_WHATSAPP` / `VITE_PROJECT_EMAIL` ; placer les
  10 fichiers du manifeste dans `public/media/cubafood/` du build ou du volume
  servi. Puis exiger `/healthz.release_sha` = SHA construit.
- **MochaHost** : remettre en route l'application Node/Passenger et le TLS de
  l'origine configurée (aucun processus Node visible, HTTPS direct en échec),
  puis basculer le DNS et déployer ; les médias sont déjà sur place.

Indépendamment : consentement/Loi 25 et anti-abus (#14), staging PostgreSQL et
SMTP pour la PR #17, contrat TAKATAK #161.

## 5. Consolidation PR #17 — 2026-12-10

- Manifeste `deploy/cubafood-media.sha256` copié dans la PR #17 après vérification des runs read-only `48657318062` et `48657703659`.
- `deploy-mochahost.yml` de la PR #17 utilise maintenant le manifest SHA-256 et un repli SCP **lecture seule** depuis la release active MochaHost si le public est incomplet/altéré.
- `scripts/fingerprint-public-build.mjs` + tests unitaires consolidés dans la PR #17; la CI exécute le test offline et ne dépend d'aucun secret.
- Aucun DNS, serveur, déploiement, secret, achat ou paiement modifié par cette consolidation.
