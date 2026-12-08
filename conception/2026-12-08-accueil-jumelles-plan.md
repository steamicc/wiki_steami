# Accueils MicroPython et Arduino sur le modèle de Blocs : plan de réalisation

> **Pour les agents :** sous-skill requise : superpowers:executing-plans, tâche par tâche. Les étapes se cochent (`- [ ]`).

**But :** donner aux accueils MicroPython et Arduino la présentation de l'accueil Blocs et déplacer leurs tableaux techniques dans une page Drivers par section.

**Architecture :** aucun code nouveau ; les pages réutilisent `AccueilCartes`, `AccueilEtapes` et `AccueilGalerie` de `src/components/AccueilSection/` (vérification des entrées au rendu, déjà testée). Les tableaux partent tels quels dans `drivers.md`.

**Pile :** Docusaurus 3.10 (MDX).

**Conception :** [`conception/2026-12-08-accueil-jumelles-design.md`](2026-12-08-accueil-jumelles-design.md)

<!-- cspell:ignore ecran -->

## Contraintes globales

- Worktree de la branche `docs/accueil-jumelles` (partie de `origin/main`) ; `npm ci` avant la première commande npm.
- Liens des composants : chemins absolus `/docs/software/<langage>/...` ; images : chemins `/img/...`. Le build échoue sur un lien ou une ancre cassés.
- Ordre de chaque accueil : introduction, cartes, « Démarrer en trois étapes », « Aussi dans la section », « Mesurer, afficher, réagir », « Voir aussi ».
- Rédaction : ton neutre, infinitif, ni « tu » ni « vous », aucun tiret cadratin ; relecture humanizer avant la PR.
- Prévenir « Mise à jour Wiki » avant de modifier les pages, et après la fusion.
- Une issue dans steamicc/wiki_steami et une PR qui la ferme, squash, CI verte.

## Points d'attention en relecture

1. **Ancre avec apostrophe :** `/docs/software/micropython/capteurs/microphone#afficher-le-niveau-sur-lécran` doit exister ; le build le prouve (tâche 2).
2. **Liens entrants :** aucun lien du wiki ne vise plus `micropython#drivers-disponibles`, `#conventions-api-des-drivers`, `arduino#état-du-support`, `#sur-toutes-les-releases` ou `#selon-la-release` ; `grep` et build (tâche 1).
3. **Onglets par release :** `ReleaseTabs` s'affiche dans `arduino/drivers.md` comme avant sur l'accueil (capture, tâche 4).
4. **Sélecteur de langage :** depuis l'accueil MicroPython, « Arduino » et « Blocs » mènent aux accueils jumeaux, et les deux pages Drivers sont jumelles l'une de l'autre (`src/data/jumelles.json` après `npm run build`).
5. **Rien de perdu :** toute page listée dans l'ancien « Par où commencer » et « Pour aller plus loin » est atteignable depuis le nouvel accueil (cartes, étapes ou « Aussi »).

---

### Tâche 1 : pages Drivers et liens entrants

**Fichiers :**

- Créer : `docs/software/micropython/drivers.md`, `docs/software/arduino/drivers.md`
- Modifier : `docs/software/daplink.md:293`, `docs/software/micropython/avance.md:75`

- [ ] **Étape 1 :** `micropython/drivers.md` : front matter `title: Drivers`, `sidebar_position: 13.5`, une phrase d'introduction, puis les sections « Drivers disponibles » et « Conventions API des drivers » copiées de l'accueil actuel (liens `./exemples/...`, `./conventions` inchangés, la page étant au même niveau), puis « Voir aussi » vers l'accueil et [la même page en Arduino](../arduino/drivers).
- [ ] **Étape 2 :** `arduino/drivers.md` : même front matter, l'import `ReleaseTabs`, l'encart `:::info` et « État du support » avec ses deux sous-sections, copiés de l'accueil actuel, puis « Voir aussi » vers l'accueil et [la même page en MicroPython](../micropython/drivers).
- [ ] **Étape 3 :** dans `daplink.md` et `micropython/avance.md`, remplacer `micropython#drivers-disponibles` (et sa forme relative) par la page `micropython/drivers#drivers-disponibles`.
- [ ] **Étape 4 :** vérifier `grep -rn "drivers-disponibles\|état-du-support\|sur-toutes-les-releases\|selon-la-release" docs` : seules les nouvelles pages Drivers restent concernées. Commit : `docs(software): pages Drivers MicroPython et Arduino`.

### Tâche 2 : accueil MicroPython

**Fichiers :** Modifier : `docs/software/micropython/index.md`

- [ ] **Étape 1 :** réécrire la page avec les valeurs de la conception (objectifs 1 à 6, colonne MicroPython) : import `{ AccueilCartes, AccueilEtapes, AccueilGalerie }`, `export const cartes`, `etapes`, `photos`, liens absolus `/docs/software/micropython/...`. Sous-titres de la galerie : « Écran » ou « Capteurs ». « Voir aussi » conservé, avec en plus un lien vers [Drivers](./drivers). Disparaissent : « Par où commencer », « Drivers disponibles », « Conventions API des drivers ».
- [ ] **Étape 2 :** vérifier : `npm run build` réussi ; `npx prettier --check docs/software/micropython && npx markdownlint docs/software/micropython && npx cspell --no-progress "docs/software/micropython/**/*.md"` sans erreur. Commit : `docs(micropython): accueil en cartes, étapes et galerie`.

### Tâche 3 : accueil Arduino

**Fichiers :** Modifier : `docs/software/arduino/index.md`

- [ ] **Étape 1 :** même travail avec la colonne Arduino (ancre du graphe : `ecran#graphe-et-historique`, sonomètre : `capteurs/microphone#le-niveau-sonore`). L'import `ReleaseTabs` quitte l'accueil. « Aussi dans la section » ajoute [Programmer sans installation](./outils/codespace) et [Développer les drivers](./contribuer).
- [ ] **Étape 2 :** vérifier comme à la tâche 2 sur `docs/software/arduino`, puis `npm run test:js`. Commit : `docs(arduino): accueil en cartes, étapes et galerie`.

### Tâche 4 : contrôle, relecture et PR

- [ ] **Étape 1 :** servir le build (`npx docusaurus serve --port 3210`), captures des deux accueils et de `arduino/drivers` en thème clair, sombre et à 375 px ; vérifier les points d'attention 3 et 4.
- [ ] **Étape 2 :** relecture humanizer des textes ajoutés ; `grep -c '—'` nul sur les fichiers modifiés.
- [ ] **Étape 3 :** relecture de toute la branche par un sous-agent (paquet `review-package`), corriger les points importants.
- [ ] **Étape 4 :** issue, commit de la conception et du plan, push, PR `Closes <URL>`, CI verte, fusion en squash, prévenir « Mise à jour Wiki ».
