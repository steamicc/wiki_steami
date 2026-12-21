# Vitrine de la couche fonctionnelle : plan de réalisation

<!-- cspell:ignore vigiechiro Frontmatter -->

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ajouter au wiki la page « Un programme, toutes les cartes, tous les langages », qui montre la couche fonctionnelle, et y mener depuis l'accueil, les Premiers pas et l'accueil Programmation (chantier 1).

**Architecture:** Une page MDX `docs/software/un-programme/index.md` (pas de sous-pages), qui réutilise les composants existants (`ParcoursLangages`, images des captures jumelles) et renvoie aux pages Jauge de la catégorie Écran. Le build Docusaurus (liens et ancres en `throw`) est le test de bout en bout.

**Tech Stack:** Docusaurus 3, MDX, composants du wiki (`src/components/ParcoursLangages`), markdownlint, prettier, cspell.

**Spec:** `conception/2026-12-11-couche-fonctionnelle-design.md` (chantier 1).

## Global Constraints

- Ton neutre du wiki : infinitif, ni « tu » ni « vous » ; aucun tiret cadratin (—) ni demi-cadratin.
- Liens internes vers le fichier `.md` (ou `/docs/…` absolu dans du JSX) ; contrôle CI `liens-relatifs-build`.
- Promesse : « toutes les cartes », sans nuance sur la V1a.
- Programme vitrine : `ecran/jauge` (micropython-steami-sample `examples/ecran/jauge/main.py` et `main-vittascience.py`, arduino-steami-sample `examples/ecran/jauge/jauge.ino`). Aucune copie de programme complet dans la page.
- Pas de sous-pages : les cartes des trois langages mènent à `docs/software/{blocs,micropython,arduino}/ecran/widgets/jauge.md`.
- `sidebar_position: 1.5` pour la page.
- Relecture de tout texte nouveau avec la compétence française `humaniser` (vigiechiro-pr-companion, `.claude/skills/humaniser/SKILL.md`) avant la PR, corps de PR compris.

## Review Focus

- Un nom de classe ou de bloc du tableau des fonctions qui n'existe pas dans la version épinglée : vérifier chaque nom à sa source (Task 2).
- Le tableau ligne à ligne qui ne correspond plus au code réel des samples épinglés (`exemples-micropython-sample.json`, `exemples-arduino-sample.json`) : citer les lignes telles qu'elles sont (Task 1).
- Lecture sur téléphone : tableaux à quatre colonnes trop larges ; garder des cellules courtes (Task 1, vérification en largeur 390 px).
- Le lecteur arrivé depuis l'accueil doit trouver tout de suite le principe : les deux premières phrases suffisent seules (Task 1).
- Le cas de la V1c sans capteur de lumière présenté comme un comportement voulu, pas comme une limite cachée (Task 1).

---

### Task 1: La page vitrine (sections 1 à 5)

**Files:**

- Create: `docs/software/un-programme/index.md`

**Interfaces:**

- Produces: la page, adresse `/docs/software/un-programme`, ancre `#les-fonctions` attendue par la Task 2 (section vide à remplir).

- [ ] **Step 1: Écrire la page.** Frontmatter : `title: Un programme, toutes les cartes, tous les langages`, `sidebar_label: Un programme, tous les langages`, `sidebar_position: 1.5`, `description:` (une phrase). Sections, dans cet ordre :
  1. intro sans titre, deux ou trois phrases : le programme demande une fonction (« l'humidité »), la classe choisit le composant (WSEN-HIDS sur une V1b, BME280 sur une V1c), le même programme tourne sur toutes les cartes et s'écrit presque pareil en MicroPython, en Arduino et en blocs ;
  2. `## Le même programme, ligne à ligne` : tableau Étape | MicroPython | Arduino | Blocs, quatre lignes (créer, lire, dessiner la jauge, envoyer à l'écran), cellules tirées des trois fichiers épinglés : `humidite = Humidity()` / `SteamiHumidity humidite;` / (pas de bloc) ; `h = humidite.read()` / `float h = humidite.read();` / bloc d'humidité ; `screen.gauge(h, min_val=0, max_val=100)` / `ecran.gauge(h, 0, 100)` / **dessiner une jauge … de 0 à 100** ; `screen.show()` / `ecran.show();` / **actualiser l'écran**. Noms de blocs : ceux de `docs/software/blocs/ecran/widgets/jauge.md` (texte alternatif de `<Blocs sample="ecran/jauge">`) et de `docs/software/blocs/capteurs/environnement.md` ;
  3. `## Toutes les cartes` : les deux captures côte à côte (`/img/software/micropython/jumelles/ecran-jauge-v1b.webp` et `-v1c.png`), légendes « V1b : écran de 128 pixels en niveaux de gris » et « V1c : écran couleur de 240 pixels », dans un `<div>` flex comme la section « Reconnaître sa version » de `docs/premiers-pas.md` ; une phrase : même programme, même image, adaptée à l'écran ;
  4. `## Quand une fonction manque` : deux ou trois phrases, sans code : la V1c n'a pas de capteur de lumière ; `Light` (MicroPython) et `SteamiLight` (Arduino) le signalent par le message `E20` et renvoient une valeur d'absence, le programme continue ; lien vers `./micropython/carte.md` ;
  5. `## Essayer dans chaque langage` : `<ParcoursLangages parcours={…} />` avec trois entrées (Blocs, MicroPython, Arduino) dont `lien` vise `/docs/software/blocs/ecran/widgets/jauge`, `/docs/software/micropython/ecran/widgets/jauge`, `/docs/software/arduino/ecran/widgets/jauge` ; images ou code : reprendre la forme des entrées de `src/components/ParcoursLangages/exemples.js` ;
  6. `## Les fonctions` (vide, rempli par la Task 2) ;
  7. `## Voir aussi` : Reconnaître la carte (MicroPython, Arduino), Capteurs, Écran.

- [ ] **Step 2: Construire.**
      Run: `npm run build`
      Expected: `[SUCCESS] Generated static files`, aucune erreur de lien ni d'ancre.

- [ ] **Step 3: Contrôles.**
      Run: `npx markdownlint docs/software/un-programme/index.md && npx prettier --check docs/software/un-programme/index.md && npx cspell --no-progress docs/software/un-programme/index.md`
      Expected: aucun problème.

- [ ] **Step 4: Commit.**
      `git add docs/software/un-programme && git commit -m "docs(software): page Un programme, toutes les cartes, tous les langages"`

### Task 2: Le tableau des fonctions

**Files:**

- Modify: `docs/software/un-programme/index.md` (section `## Les fonctions`)

**Interfaces:**

- Consumes: la section `## Les fonctions` de la Task 1.

- [ ] **Step 1: Relever les noms.** Sources : tableaux de `docs/software/micropython/capteurs/index.md` et `docs/software/arduino/capteurs/index.md` (classes des capteurs), pages `ecran/index.md`, `io/index.md`, `communication/index.md`, `stockage.md` des deux langages, et pages `docs/software/blocs/**` (noms des blocs en gras). Une fonction sans équivalent dans un langage : « — ».

- [ ] **Step 2: Écrire le tableau.** Colonnes : Fonction | MicroPython | Arduino | Blocs. Lignes, dans cet ordre : température, humidité, pression, mouvement, boussole, distance, lumière, batterie, microphone, écran, boutons, LED, pads, radio, fichier du disque USB. La cellule Fonction est un lien vers la page MicroPython détaillée de la fonction (capteurs, écran, entrées et sorties, communication, stockage). Une phrase avant le tableau : chaque langage a une page par fonction.

- [ ] **Step 3: Construire et contrôler** comme Task 1, Steps 2 et 3. Expected : idem.

- [ ] **Step 4: Commit.** `git commit -am "docs(software): tableau des fonctions de la couche fonctionnelle"`

### Task 3: Les liens vers la vitrine

**Files:**

- Modify: `src/pages/index.js` (section « Choisir comment programmer », paragraphe `aideSection`, vers la ligne 333)
- Modify: `docs/premiers-pas.md` (section « Choisir un premier essai », phrase avant `<ParcoursLangages parcours={parcoursEssai} />`)
- Modify: `docs/software/index.md` (une phrase et un lien en tête, avant les cartes)

**Interfaces:**

- Consumes: l'adresse `/docs/software/un-programme` (JSX) et le fichier `./software/un-programme/index.md` (Markdown).

- [ ] **Step 1: Accueil.** Ajouter au paragraphe `aideSection` une phrase avec un `<Link to="/docs/software/un-programme">` : le même programme s'écrit presque pareil dans les trois langages et tourne sur toutes les cartes.
- [ ] **Step 2: Premiers pas.** Ajouter à la phrase « Les trois parcours ci-dessous réalisent la même première expérience… » un renvoi vers `./software/un-programme/index.md`.
- [ ] **Step 3: Accueil Programmation.** Une phrase et un lien vers `./un-programme/index.md`.
- [ ] **Step 4: Construire et contrôler** (build, prettier sur `src/pages/index.js`, markdownlint et cspell sur les deux pages). Expected : aucun problème.
- [ ] **Step 5: Commit.** `git commit -am "docs: liens vers la page Un programme, toutes les cartes, tous les langages"`

### Task 4: Relecture et PR

- [ ] **Step 1: Relecture `humaniser`** (grille française de vigiechiro) des textes nouveaux (Tasks 1 à 3) et du corps de PR ; aucun tiret cadratin : `grep -rn "—" docs/software/un-programme docs/premiers-pas.md docs/software/index.md` ne renvoie rien de nouveau.
- [ ] **Step 2: Vérifier en largeur 390 px** (`npm run serve`, capture d'écran de la page) que les deux tableaux restent lisibles.
- [ ] **Step 3: Tests du wiki.** Run: `node --test scripts/*.test.mjs scripts/blocs/*.test.mjs`. Expected: `fail 0`.
- [ ] **Step 4: Issue et PR** (conception et plan inclus), CI verte, fusion, prévenir les autres sessions.
