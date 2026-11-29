# Bascule MicroPython / Arduino et rapport de parité : plan de réalisation

**Suivi de réalisation :** sous le titre de chaque tâche, une ligne donne la ou les PR fusionnées qui l'ont réalisée (« Réalisé par PR … »), ou indique « Non réalisé », « Réalisation non retrouvée » ou « Réalisé sans PR » quand la tâche ne produisait pas de code, avec un lien vers la trace (commentaire d'issue ou description de PR). Relevé du 2026-11-29 ; les cases à cocher n'ont pas été mises à jour.

> **Pour les agents qui exécutent :** compétence requise : superpowers:subagent-driven-development (ou superpowers:executing-plans). Les étapes se cochent (`- [ ]`).

**But :** faire converger les arbres `docs/software/micropython/` et `docs/software/arduino/`, puis afficher un sélecteur « MicroPython | Arduino » sur les pages jumelles et publier un rapport de parité.

**Architecture :** (A) déplacements de pages avec redirections permanentes (`@docusaurus/plugin-client-redirects`, liste dans un module dédié) ; (B) un script Node lancé à la fin du `prebuild` apparie les pages par chemin, compare sections et fonctions, écrit la page de rapport et un fichier de données ; une enveloppe du composant de thème `DocItem/Content` lit ces données et affiche le sélecteur. (C) les liens des autres dépôts suivent.

**Pile :** Docusaurus 3.9.2, React, Node (`node --test`), Python 3 (tests des robots), GitHub Actions.

**Conception :** `conception/2026-11-28-bascule-langages-design.md`.

## Contraintes globales

- Le build échoue sur un lien ou une ancre cassés (`onBrokenLinks` et `onBrokenAnchors` à `throw`) : aucun lien du rapport ni du sélecteur ne doit pouvoir le casser.
- Pages et textes générés en français, ton neutre (infinitif, ni « tu » ni « vous »).
- Titres de commit de 100 caractères au plus (accents compris) ; aucune ligne d'attribution ; jamais « [skip ci] ».
- Une redirection ne se retire jamais ; elle recopie l'ancre (`#…`) et la chaîne de requête.
- Un écart de parité n'est jamais une erreur : le script de parité sort toujours en 0.
- Fichiers générés (`docs/software/parite.md`, `src/data/jumelles.json`) : ignorés par git, jamais édités à la main.
- Avant tout déplacement : prévenir les autres sessions (fait le 2026-11-28) ; après chaque fusion : prévenir avec le numéro de PR. Le robot `suivre-exemples-arduino` est relu par la session « Unification CI » avant fusion.

## Points d'attention de la relecture

1. Une ancienne adresse ouverte **avec une ancre** (`…/arduino/codespace#le-bouton-redémarrer-la-carte-ne-fonctionne-pas`) doit arriver sur la même section de la nouvelle page. Testé en tâche A3.
2. Un titre de section accentué ou avec ponctuation (« Pression, humidité et température ») se rapproche du même titre écrit autrement des deux côtés. Testé en tâche B1.
3. Un bloc `file=` dont le fichier manque (`.external/` absent hors ligne) n'interrompt pas le build : il est compté « non lu ». Testé en tâche B1.
4. Une page déplacée ne doit pas apparaître deux fois dans la barre latérale ni perdre sa position. Vérifié en tâche A2 (build et lecture de la barre).
5. Le sélecteur ne doit jamais mener à une ancre absente de la jumelle. Testé en tâche B2.

---

## Partie A : arborescences qui convergent (une PR)

### Tâche A1 : redirections permanentes

**Réalisé par PR** [wiki_steami#398](https://github.com/steamicc/wiki_steami/pull/398).

**Fichiers :**

- Créer : `redirections.js` (racine du dépôt) : `module.exports = [{ from: '/docs/software/…', to: '/docs/software/…' }, …]`
- Modifier : `docusaurus.config.js` (plugin `@docusaurus/plugin-client-redirects` avec `redirects: require('./redirections')`), `package.json`, `package-lock.json`
- Test : `scripts/redirections.test.mjs`

**Interfaces :** produit la liste `redirections.js` que A2 remplit.

- [ ] **Étape 1 : test qui échoue.** `scripts/redirections.test.mjs` : pour chaque entrée, `to` correspond à un fichier `docs/…(.md|/index.md)` existant, `from` n'en correspond à aucun, aucun `from` n'est en double, et la liste contient au moins `/docs/software/arduino/codespace` → `/docs/software/arduino/outils/codespace`.
- [ ] **Étape 2 :** `npm run test:js` : échoue (module absent).
- [ ] **Étape 3 :** installer `@docusaurus/plugin-client-redirects@3.9.2` dans la copie de travail (son propre `node_modules`, pas celui du clone partagé), écrire `redirections.js` avec les entrées du tableau de la conception, brancher le plugin.
- [ ] **Étape 4 :** `npm run test:js` passe.
- [ ] **Étape 5 :** commit `build(configs): redirections permanentes des pages déplacées`.

### Tâche A2 : déplacer les pages et réparer les liens

**Réalisé par PR** [wiki_steami#398](https://github.com/steamicc/wiki_steami/pull/398).

**Fichiers :**

- Déplacer (`git mv`, contenu inchangé sauf liens relatifs et front matter) :
  - `docs/software/arduino/exemples/premier-essai.md` → `docs/software/arduino/premier-essai.md`
  - `docs/software/micropython/install.md` → `docs/software/micropython/installation.md`
  - `docs/software/arduino/bibliotheques.md` → `docs/software/arduino/installation.md`
  - `docs/software/micropython/{thonny,mpremote,vittascience}.md` → `docs/software/micropython/outils/`
  - `docs/software/arduino/{arduino-ide,platformio,codespace}.md` → `docs/software/arduino/outils/`
- Créer : `docs/software/micropython/outils/index.md`, `docs/software/arduino/outils/index.md` (titre « Outils », une phrase par outil, liens) ; `docs/software/micropython/carte.md` (la section « Reconnaître la carte » de `micropython/capteurs/index.md`, déplacée telle quelle, l'index des capteurs y renvoyant)
- Modifier : liens entrants dans `docs/`, `src/` (dont `src/components/EssayerExemple/EtapesDaplink.js`), `static/` ; `.github/workflows/suivre-exemples-arduino.yml` (l. 44 et 308) et `scripts/tests/test_suivre_prs_robot.py` (`PLATFORMIO`, l. 354) vers `docs/software/arduino/outils/platformio.md` ; tout autre chemin trouvé par `grep -rn "platformio.md\|premier-essai\|bibliotheques\|micropython/install\|codespace.md\|arduino-ide" .github scripts` ; `redirections.js` (une entrée par adresse déplacée, ancres comprises par le mécanisme d'A3).

**Interfaces :** consomme `redirections.js` (A1). Produit les chemins finaux sur lesquels B1 apparie.

- [ ] **Étape 1 :** faire les `git mv` et créer les deux `outils/index.md` et `micropython/carte.md` ; `sidebar_position` de chaque page déplacée recopiée, celles des `outils/index.md` placées après les pages « Par fonction ».
- [ ] **Étape 2 :** `npm run build` : relever chaque lien ou ancre cassés et les corriger jusqu'au build vert ; les titres qui portent une ancre citée de l'extérieur (`Le bouton Redémarrer la carte ne fonctionne pas`) gardent leur texte exact.
- [ ] **Étape 3 :** mettre à jour le robot et son test ; `python3 -m pytest scripts/tests -q` passe (hors l'échec connu `test_garde_fusion_auto::test_executable`, lié au umask local).
- [ ] **Étape 4 :** `npm run lint:md`, `prettier --check`, `cspell`, `npm run lint:inline-sketches`, `npm run lint:micropython-blocks` passent ; la barre latérale du build montre chaque page une seule fois, à sa place.
- [ ] **Étape 5 :** commit `docs(software): arborescences MicroPython et Arduino qui convergent`.

### Tâche A3 : vérifier les redirections avec l'ancre

**Réalisé par PR** [wiki_steami#398](https://github.com/steamicc/wiki_steami/pull/398) ; test lancé dans la CI après le build par [wiki_steami#400](https://github.com/steamicc/wiki_steami/pull/400).

**Fichiers :** test `scripts/redirections-build.test.mjs` (lancé après un build, ignoré si `build/` manque).

- [ ] **Étape 1 :** test : pour chaque entrée de `redirections.js`, `build/<from>/index.html` existe et son script de redirection ajoute `location.hash` (et `location.search`) à l'adresse cible.
- [ ] **Étape 2 :** `npm run build && node --test scripts/redirections-build.test.mjs`. Si le plugin ne recopie pas l'ancre, remplacer sa page par la sienne (option `createRedirects` ou composant `src/pages`), puis relancer jusqu'au vert.
- [ ] **Étape 3 :** essai dans Chrome sans interface sur `npm run serve` : ouvrir `/docs/software/arduino/codespace#le-bouton-redémarrer-la-carte-ne-fonctionne-pas`, constater l'arrivée sur `/docs/software/arduino/outils/codespace` à cette section ; noter le résultat dans la PR.
- [ ] **Étape 4 :** commit `test(configs): les redirections gardent l'ancre`.

**Fin de la partie A :** PR (issue courte, « Closes #N »), relue par la session « Unification CI » pour le robot, fusion, build de `main` vérifié, sessions prévenues.

---

## Partie B : sélecteur et rapport (une PR)

### Tâche B1 : script de parité

**Réalisé par PR** [wiki_steami#403](https://github.com/steamicc/wiki_steami/pull/403) ; robustesse du script reprise par [wiki_steami#418](https://github.com/steamicc/wiki_steami/pull/418).

**Fichiers :**

- Créer : `scripts/parite.mjs`, `scripts/parite.test.mjs`
- Modifier : `package.json` (`prebuild` : ajouter `&& node scripts/parite.mjs` en dernier) ; `.gitignore` (`docs/software/parite.md`, `src/data/jumelles.json`)

**Interfaces (produit) :**

- `apparier(racineDocs) → { paires: [{ micropython, arduino }], seules: { micropython: [], arduino: [] }, voulues: { micropython: [], arduino: [] }, exclues: [] }` : chemins relatifs à `docs/software/<langage>/` ; `jumelle: aucune` → `voulues` ; `arduino/exemples/**` → `exclues`.
- `normaliserTitre(texte) → string` (minuscules, sans accents ni ponctuation) et `motsTitre(texte) → Set<string>` (sans « et », « de », « la », « le », « les », « des », « du », « en », « a », « au », « aux », « l », « d »).
- `comparerSections(mdA, mdB, seulesA = [], seulesB = []) → { communes: [{ a, b, ancreA, ancreB }], seulementA: [], seulementB: [], voulues: [] }` : titres `##` et `###` ; correspondance si `normaliserTitre` égaux ou ensembles de `motsTitre` égaux ; `parite_sections_seules` du front matter → `voulues`.
- `nomFonction(identifiant) → string` (minuscules, sans `_`) et `comparerFonctions(codeA, codeB, exclusions) → { communes: [], seulementA: [], seulementB: [] }` : identifiants suivis de `(`.
- `lireCode(cheminPage, md) → { code: string, nonLus: string[] }` : blocs de code de la page, plus le contenu des blocs `file=` résolus comme `plugins/remark-code-file.js` ; fichier absent → ajouté à `nonLus`.
- Sorties : `docs/software/parite.md` (front matter `unlisted: true`, titre « Parité MicroPython / Arduino », totaux en tête, puis une section par paire) ; `src/data/jumelles.json` : `{ "/docs/software/micropython/capteurs/boussole": { "jumelle": "/docs/software/arduino/capteurs/boussole", "ancres": ["carte-tenue-inclinée", …] }, … }` dans les deux sens ; `$GITHUB_STEP_SUMMARY` si la variable existe.

- [ ] **Étape 1 : tests qui échouent** (`node --test scripts/parite.test.mjs`) :
  - `apparier` sur un arbre factice : `a/x.md` et `b/x.md` appariés ; une page `jumelle: aucune` dans `voulues` ; `arduino/exemples/y.md` dans `exclues`.
  - `comparerSections("## Température, humidité, pression", "## Pression, humidité et température")` → une section commune, aucune seule.
  - `comparerSections("## Graphe", "## Graphe et historique")` → `seulementA: ["Graphe"]`, `seulementB: ["Graphe et historique"]`.
  - `comparerFonctions("c.heading_tilt_compensated()", "c.headingTiltCompensated();", [])` → `communes: ["headingtiltcompensated"]`.
  - `lireCode` avec un `file=` absent → `nonLus` contient le chemin, pas d'exception.
  - Le script entier sur un arbre factice sort en 0 même avec des écarts.
- [ ] **Étape 2 :** les lancer : échec (module absent).
- [ ] **Étape 3 :** écrire `scripts/parite.mjs` ; liste d'exclusions de départ : mots du langage et fonctions standard (`print`, `range`, `len`, `int`, `float`, `str`, `sleep`, `sleep_ms`, `ticks_ms`, `setup`, `loop`, `delay`, `millis`, `begin`, `Serial`, `println`, `print`, `if`, `for`, `while`), à ajuster en lisant le premier rapport.
- [ ] **Étape 4 :** tests verts ; `npm run build` : la page `/docs/software/parite` existe et n'apparaît pas dans la barre latérale ; le rapport ne lie que des pages et des ancres présentes dans `jumelles.json`.
- [ ] **Étape 5 :** commit `feat(software): rapport de parité MicroPython / Arduino`.

### Tâche B2 : sélecteur

**Réalisé par PR** [wiki_steami#403](https://github.com/steamicc/wiki_steami/pull/403) ; composant ajusté par [wiki_steami#418](https://github.com/steamicc/wiki_steami/pull/418).

**Fichiers :**

- Créer : `src/components/BasculeLangage/index.js`, `src/components/BasculeLangage/logique.mjs`, `src/components/BasculeLangage/logique.test.mjs`, `src/components/BasculeLangage/styles.module.css`
- Créer : `src/theme/DocItem/Content/index.js` (enveloppe : `@theme-original/DocItem/Content`, précédée de `<BasculeLangage />`)

**Interfaces :** consomme `src/data/jumelles.json` (B1). Produit `cible(cheminCourant, ancre, donnees) → { langage, url } | null` dans `logique.mjs`.

- [ ] **Étape 1 : tests qui échouent** : `cible("/docs/software/micropython/capteurs/boussole", "#carte-tenue-inclinée", donnees)` → url avec l'ancre quand elle est dans `ancres` ; sans l'ancre quand elle n'y est pas ; `null` pour une page sans jumelle ; tolère la barre finale (`…/capteurs/` et `…/capteurs`).
- [ ] **Étape 2 :** échec attendu, puis écrire `logique.mjs` ; tests verts.
- [ ] **Étape 3 :** composant : deux boutons « MicroPython » et « Arduino », le langage courant actif et non cliquable ; l'autre est un `<Link>` dont l'adresse est recalculée au clic avec `window.location.hash` ; rien d'affiché hors de `docs/software/micropython|arduino` ni sans jumelle ; accessible au clavier (`aria-current` sur le langage actif).
- [ ] **Étape 4 :** `npm run build`, `npm run test:js`, `npm run lint:js` passent ; contrôle visuel dans Chrome sans interface, thème clair et sombre, sur `capteurs/boussole` des deux côtés : le sélecteur s'affiche, le clic depuis `#carte-tenue-inclinée` arrive sur la même section.
- [ ] **Étape 5 :** commit `feat(software): sélecteur MicroPython | Arduino sur les pages jumelles`.

### Tâche B3 : annotations et liens vers le rapport

**Réalisé par PR** [wiki_steami#403](https://github.com/steamicc/wiki_steami/pull/403).

**Fichiers :** front matter `jumelle: aucune` de `micropython/essayer.md`, `micropython/avance.md`, `arduino/premiers-programmes.md`, `arduino/contribuer.md` ; `parite_sections_seules` sur les pages où le premier rapport montre une section voulue d'un seul côté (par exemple « De MicroPython à Arduino ») ; un lien « Parité MicroPython / Arduino » en bas de `micropython/index.md` et `arduino/index.md`.

- [ ] **Étape 1 :** poser les annotations, relancer `npm run build`, lire le rapport : plus aucune page « voulue seule » dans la liste des pages sans jumelle.
- [ ] **Étape 2 :** ajuster la liste d'exclusions de B1 si le rapport est bruité ; joindre à la PR un extrait du rapport (totaux).
- [ ] **Étape 3 :** commit `docs(software): pages voulues sans jumelle et lien vers le rapport de parité`.

**Fin de la partie B :** PR, relecture, fusion, build de `main`, sessions prévenues.

---

## Partie C : liens hors du wiki (après la fusion de A)

### Tâche C1 : tuteur IA du starter

**Réalisé par PR** [arduino-steami-starter#28](https://github.com/steamicc/arduino-steami-starter/pull/28).

**Fichiers (steamicc/arduino-steami-starter) :** `AGENTS.md`, `.github/copilot-instructions.md` (contenus identiques à garder identiques), `.agents/skills/approfondir-une-notion/SKILL.md`.

- [ ] **Étape 1 :** remplacer les adresses déplacées (premier-essai, installation, outils/codespace…) et ajouter les nouvelles pages Arduino (`capteurs/…`, `io`, `stockage`, `communication`) là où le tuteur liste les pages ; vérifier `diff AGENTS.md .github/copilot-instructions.md` vide.
- [ ] **Étape 2 :** chaque adresse répond 200 sur wiki.steami.cc (`curl -sI`), sans passer par une redirection.
- [ ] **Étape 3 :** issue + PR dans le starter, CI verte, fusion, sessions prévenues.

### Tâche C2 : lien du flasher du devcontainer

**Réalisé par PR** [arduino-steami-devcontainer#72](https://github.com/steamicc/arduino-steami-devcontainer/pull/72).

Fait par la session « Petites corrections » (`.devcontainer/source/flasher/index.html`, l. 52) une fois la nouvelle adresse de `codespace` fusionnée : lui envoyer l'adresse exacte, ancre comprise.

---

## Partie D : adresses cohérentes et version anglaise prête (après la partie B)

Voir la section « Partie D » de la conception.

### Tâche D1 : table des segments (validée par le mainteneur avant toute réalisation)

**Réalisation non retrouvée** : aucune table des segments n'a été trouvée dans le dépôt, ses issues ou ses PR.

- [ ] Lister tous les segments d'adresse des 148 pages (dossiers et noms de fichiers) avec, pour chacun, le nom anglais (source) et le nom français (`slug`). Exemples : `software` / `logiciel`, `hardware` / `materiel`, `overview` / `presentation`, `design` / `conception`, `manufacturing` / `fabrication`, `sensors` / `capteurs`, `tools` / `outils`.
- [ ] Faire valider la table par le mainteneur.

### Tâche D2 : infrastructure i18n

**Non réalisé** : sur `main`, `docusaurus.config.js` n'a que la locale `fr` ; le plan place cette tâche après la validation de la table D1.

- [ ] `docusaurus.config.js` : `i18n` (`defaultLocale: 'fr'`, `locales: ['fr', 'en']`), sélecteur de langue dans la barre de navigation ; `npm run write-translations -- --locale en` pour le squelette des textes de l'interface.
- [ ] Build des deux langues vert. Une page non traduite s'affiche sous `/en/` en français.

### Tâche D3 : renommage des sources et slugs français

**Non réalisé** : sur `main`, les dossiers de `docs/software/` gardent leurs noms français (`capteurs`, `outils`) et `scripts/i18n-slugs.mjs` n'existe pas.

- [ ] Script `scripts/i18n-slugs.mjs` (avec tests `node --test`) qui applique la table : `git mv` des dossiers et fichiers vers les noms anglais, `slug` français dans le front matter de chaque page, entrées de redirection des adresses actuelles vers les adresses françaises.
- [ ] Liens internes réparés jusqu'au build vert (`onBrokenLinks` et `onBrokenAnchors` à `throw`) ; robots et scripts qui citent des chemins mis à jour (relecture par la session « Unification CI ») ; parité (partie B) adaptée aux adresses publiées.
- [ ] Test des redirections avec ancre (comme A3) sur toutes les anciennes adresses.

### Tâche D4 : liens hors du wiki

**Non réalisé** : les adresses françaises de la tâche D3 n'existent pas encore.

- [ ] Mettre à jour les liens des README des bibliothèques (`Try it`), du starter, du devcontainer et du flasher vers les nouvelles adresses françaises, en coordination avec les sessions qui portent ces dépôts.
