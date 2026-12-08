# Accueil de la section Blocs : plan de réalisation

> **Pour les agents :** sous-skill requise : superpowers:subagent-driven-development (recommandée) ou superpowers:executing-plans, tâche par tâche. Les étapes se cochent (`- [ ]`).

**But :** remplacer la page d'accueil `docs/software/blocs/index.md` par des cartes illustrées, trois étapes et une galerie de photos de l'écran.

**Architecture :** un module de composants `src/components/AccueilSection/` exporte trois composants (`AccueilCartes`, `AccueilEtapes`, `AccueilGalerie`) qui reçoivent chacun une liste d'entrées, vérifiée par une logique pure testée (`logique.mjs`). Les titres `##` restent en Markdown dans `index.md` (sommaire, ancres, sélecteur de langage) ; les listes y sont déclarées en `export const`. Écart assumé avec la conception (« un composant AccueilSection qui reçoit trois listes ») : trois composants au lieu d'un, pour garder les titres dans la page.

**Pile :** Docusaurus 3.10 (MDX), React, CSS modules, `node --test`.

**Conception :** [`conception/2026-12-08-accueil-blocs-design.md`](2026-12-08-accueil-blocs-design.md)

<!-- cspell:ignore editeur ecran -->

## Contraintes globales

- Tout se passe dans le worktree de la branche `docs/accueil-blocs` (partie de `origin/main`) ; installer les dépendances avec `npm ci` avant la première commande npm.
- Liens des composants : chemins absolus `/docs/software/blocs/...` passés à `@docusaurus/Link` ; `onBrokenLinks` et `onBrokenAnchors` valent `'throw'`, le build les vérifie.
- Images : chemins `/img/software/blocs/<fichier>.png` passés à `useBaseUrl` ; aucune nouvelle image.
- Rédaction : ton neutre, infinitif, ni « tu » ni « vous », aucun tiret cadratin, relecture humanizer avant la PR.
- Titre de la galerie : « Mesurer, afficher, réagir ». Les cartes n'ont pas de titre de section.
- Ordre de la page : introduction, cartes, « Démarrer en trois étapes », ligne « Aussi dans la section », galerie, « Voir aussi ».
- Thème clair et sombre ; mobile (largeur 375 px) lisible.
- Prévenir la session « Mise à jour Wiki » avant de modifier un fichier de `docs/software/blocs/`, et après la fusion.
- Une issue dans steamicc/wiki_steami et une PR qui la ferme (`Closes <URL complète>`), squash, CI verte.

## Points d'attention en relecture

1. **Thème sombre :** les captures à fond blanc (simulateur, graphique, blocs) et le fond des cartes doivent rester lisibles ; utiliser les variables `--ifm-*`, jamais de couleurs fixes pour le texte et les fonds. Vérifié par la capture de la tâche 4.
2. **Mobile :** à 375 px, cartes sur une colonne, étapes sur une colonne, galerie sur deux colonnes, photos rondes de 120 px au plus. Vérifié par la capture de la tâche 4.
3. **Ancre accentuée :** `/docs/software/blocs/capteurs/boussole#carte-tenue-à-plat` doit passer le contrôle d'ancres ; le build de la tâche 3 le prouve.
4. **Clavier :** chaque carte et chaque photo est un seul lien, avec un contour de focus visible (`:focus-visible`). Vérifié à la tâche 4 (tabulation dans la page servie).
5. **Entrée incomplète :** une entrée sans `alt` ou sans lien fait échouer le build avec un message qui nomme la liste et l'indice ; testé à la tâche 1.

---

### Tâche 1 : logique de vérification des entrées

**Fichiers :**

- Créer : `src/components/AccueilSection/logique.mjs`
- Test : `src/components/AccueilSection/logique.test.mjs`

**Interfaces :**

- Produit : `verifierEntrees(nom: string, entrees: object[], champs: string[]) -> object[]` (renvoie `entrees` inchangé) ; constantes `CHAMPS_CARTE = ['titre', 'texte', 'image', 'alt', 'lien']`, `CHAMPS_ETAPE = ['titre', 'texte', 'lien']`, `CHAMPS_PHOTO = ['titre', 'sousTitre', 'image', 'alt', 'lien']`.

- [ ] **Étape 1 : écrire les tests qui échouent** (sur le modèle de `src/components/Blocs/logique.test.mjs`)

```js
test('verifierEntrees : renvoie les entrées complètes', () => {
  const e = [{ titre: 'T', texte: 'x', lien: '/docs/a' }];
  assert.equal(verifierEntrees('etapes', e, CHAMPS_ETAPE), e);
});
test('verifierEntrees : un champ manquant ou vide nomme la liste, l’indice et le champ', () => {
  const e = [
    { titre: 'A', texte: 'x', image: '/img/a.png', alt: 'a', lien: '/docs/a' },
    { titre: 'B', texte: 'x', image: '/img/b.png', alt: '', lien: '/docs/b' },
  ];
  assert.throws(() => verifierEntrees('cartes', e, CHAMPS_CARTE), /cartes\[1\].*« alt »/);
});
test('verifierEntrees : un lien relatif est refusé', () => {
  assert.throws(
    () => verifierEntrees('etapes', [{ titre: 'T', texte: 'x', lien: './a' }], CHAMPS_ETAPE),
    /etapes\[0\].*commencer par \//,
  );
});
test('verifierEntrees : une liste vide ou absente est refusée', () => {
  assert.throws(() => verifierEntrees('galerie', [], CHAMPS_PHOTO), /galerie.*vide/);
  assert.throws(() => verifierEntrees('galerie', undefined, CHAMPS_PHOTO), /galerie.*vide/);
});
```

- [ ] **Étape 2 : vérifier l'échec**

Lancer : `node --test src/components/AccueilSection/logique.test.mjs`
Attendu : échec, module introuvable.

- [ ] **Étape 3 : écrire `verifierEntrees` et les trois constantes dans `logique.mjs`**

Messages d'erreur préfixés par « `<AccueilSection> :` ». Le contrôle « commencer par / » porte sur `lien` et `image`.

- [ ] **Étape 4 : vérifier la réussite**

Lancer : `npm run test:js`
Attendu : tous les tests passent, dont les 4 nouveaux.

- [ ] **Étape 5 : commit**

```bash
git add src/components/AccueilSection/logique.mjs src/components/AccueilSection/logique.test.mjs
git commit -m "feat(blocs): vérifier les entrées de l'accueil de section"
```

### Tâche 2 : composants et styles

**Fichiers :**

- Créer : `src/components/AccueilSection/index.js`
- Créer : `src/components/AccueilSection/styles.module.css`

**Interfaces :**

- Consomme : `verifierEntrees`, `CHAMPS_CARTE`, `CHAMPS_ETAPE`, `CHAMPS_PHOTO` (tâche 1).
- Produit : exports nommés `AccueilCartes({ cartes })`, `AccueilEtapes({ etapes })`, `AccueilGalerie({ photos })`. Entrées : carte `{ titre, texte, image, alt, lien }`, étape `{ titre, texte, lien }`, photo `{ titre, sousTitre, image, alt, lien }`.

- [ ] **Étape 1 : écrire les trois composants**

Chacun appelle `verifierEntrees` au rendu (l'erreur fait échouer le build). Rendu :

- `AccueilCartes` : grille de cartes ; chaque carte est un seul `<Link>` qui contient l'image (`object-fit: contain`, hauteur fixe, fond `--ifm-color-emphasis-100`), le titre en couleur primaire et le texte.
- `AccueilEtapes` : liste ordonnée `<ol>` en grille de trois cases ; numéro dans une pastille ; titre lié par `<Link>`.
- `AccueilGalerie` : grille de quatre colonnes ; chaque photo est un `<Link>` qui contient l'image ronde (`border-radius: 50%`), le titre et le sous-titre.

- [ ] **Étape 2 : écrire `styles.module.css`**

Points de rupture : cartes 3 colonnes, 2 sous 996 px, 1 sous 600 px ; étapes 3 colonnes, 1 sous 600 px ; galerie 4 colonnes, 2 sous 600 px. Couleurs et bordures par variables `--ifm-*` uniquement. `:focus-visible` avec le contour de `src/components/Blocs/styles.module.css`. Hauteur égale des cartes d'une même rangée.

- [ ] **Étape 3 : vérifier lint et format**

Lancer : `npx eslint src/components/AccueilSection && npx prettier --check src/components/AccueilSection`
Attendu : aucune erreur.

- [ ] **Étape 4 : commit**

```bash
git add src/components/AccueilSection/index.js src/components/AccueilSection/styles.module.css
git commit -m "feat(blocs): composants cartes, étapes et galerie pour l'accueil de section"
```

### Tâche 3 : nouvelle page d'accueil et tableau déplacé

**Fichiers :**

- Modifier : `docs/software/blocs/index.md` (réécriture du corps, front matter conservé)
- Modifier : `docs/software/blocs/outils/editeur.md` (section « Les palettes »)

**Interfaces :**

- Consomme : `AccueilCartes`, `AccueilEtapes`, `AccueilGalerie` (tâche 2).

- [ ] **Étape 1 : prévenir « Mise à jour Wiki »**

Message : fichiers `docs/software/blocs/index.md`, `docs/software/blocs/outils/editeur.md` et `src/components/AccueilSection/`, branche `docs/accueil-blocs`.

- [ ] **Étape 2 : réécrire `index.md`**

Contenu, dans l'ordre :

1. `import { AccueilCartes, AccueilEtapes, AccueilGalerie } from '@site/src/components/AccueilSection';` puis `export const cartes`, `etapes`, `photos` avec les valeurs exactes des tableaux de la conception (objectifs 1, 2 et 4), liens convertis en absolus (`./capteurs/` → `/docs/software/blocs/capteurs/`). Une carte étant un seul lien, « Échanger avec l'ordinateur » mène à `communication` et la page Stockage passe dans la ligne « Aussi dans la section » (écart assumé avec la conception, qui voulait un renvoi depuis la carte). Sous-titres de la galerie : « Écran », « Capteurs », ou « Écran, boutons » pour le menu.
2. `# Blocs (Vittascience)`, puis une phrase d'introduction à partir de « Assembler des blocs dans le navigateur, brancher la carte en USB, et voir le résultat sur l'écran rond. Rien à installer. », qui garde le lien vers [vittascience.steami.cc](https://vittascience.steami.cc/steami/).
3. `<AccueilCartes cartes={cartes} />`
4. `## Démarrer en trois étapes` puis `<AccueilEtapes etapes={etapes} />`
5. Paragraphe « Aussi dans la section : [Reconnaître la carte](./carte), [Activités](./activites/) (calibration) et [Stockage](./stockage) (le fichier du disque USB). »
6. `## Mesurer, afficher, réagir` puis `<AccueilGalerie photos={photos} />`
7. `## Voir aussi` : conservé tel quel.

Disparaissent : la capture `premier-programme.png`, « Par où commencer », « Ce qu'il faut », « Les catégories de blocs ». Textes alternatifs : décrire ce que montre chaque photo (ex. « L'écran rond affiche une jauge d'humidité graduée de 0 à 100 »).

- [ ] **Étape 3 : déplacer le tableau des catégories**

Dans `outils/editeur.md`, à la fin de « Les palettes » (après la liste des formes de blocs), ajouter le tableau « Catégorie | Ce qu'on y trouve | Page » repris de l'ancien accueil, liens réécrits depuis `outils/` (`./ecran` → `../ecran`, `./io#leds` → `../io#leds`, etc.), précédé d'une phrase : « Les palettes propres à la carte et la page qui décrit leurs blocs : ».

- [ ] **Étape 4 : vérifier**

Lancer : `npm run build && npm run test:js && npx prettier --check docs/software/blocs && npx markdownlint docs/software/blocs && npx cspell docs/software/blocs/**/*.md`
Attendu : build réussi sans lien ni ancre cassés ; aucune erreur de lint. Un mot refusé par cspell va dans `.cspell/steami.txt` seulement s'il est correct.

- [ ] **Étape 5 : commit**

```bash
git add docs/software/blocs/index.md docs/software/blocs/outils/editeur.md .cspell/steami.txt
git commit -m "docs(blocs): accueil de section en cartes, étapes et galerie"
```

### Tâche 4 : contrôle visuel, relecture et PR

**Fichiers :**

- Ajouter au commit final : `conception/2026-12-08-accueil-blocs-design.md`, `conception/2026-12-08-accueil-blocs-plan.md`

- [ ] **Étape 1 : captures**

Lancer `npm run serve -- --port 3210` en arrière-plan, puis Chrome sans interface sur `http://localhost:3210/docs/software/blocs/` : largeur 1280 en thème clair, 1280 en thème sombre (`localStorage.theme = 'dark'` ou `?docusaurus-theme=dark`), 375 en thème clair. Attendu : les cinq points d'attention en relecture sont respectés ; sinon corriger le CSS (tâche 2) et refaire les captures.

- [ ] **Étape 2 : clavier**

Dans la page servie, parcourir avec Tab : chaque carte et chaque photo reçoit le focus une seule fois, avec un contour visible.

- [ ] **Étape 3 : relecture humanizer**

Passer le texte de `index.md` et l'ajout de `editeur.md` à la skill humanizer ; vérifier l'absence de tiret cadratin (`grep -n '—'` ne renvoie rien sur les fichiers modifiés).

- [ ] **Étape 4 : envoyer les captures à l'utilisateur et attendre son accord**

- [ ] **Étape 5 : issue, commit de la conception, PR**

```bash
gh issue create -R steamicc/wiki_steami --title "Accueil de la section Blocs : cartes illustrées, étapes et galerie" --body-file -
git add conception/2026-12-08-accueil-blocs-design.md conception/2026-12-08-accueil-blocs-plan.md
git commit -m "docs(conception): accueil de la section Blocs"
git push -u origin docs/accueil-blocs
gh pr create -R steamicc/wiki_steami --base main --title "docs(blocs): accueil de section en cartes, étapes et galerie" --body-file -
```

Corps de la PR : `Closes https://github.com/steamicc/wiki_steami/issues/<n>`, les captures, la liste des fichiers. Puis surveiller la CI ; fusion en squash une fois verte, et prévenir « Mise à jour Wiki » (dépôt, numéro, impact).
