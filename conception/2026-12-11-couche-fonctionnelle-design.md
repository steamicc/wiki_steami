# Mettre en avant la couche fonctionnelle : conception

Date : 2026-12-11. Statut : validée par l'utilisateur (séance de questions du 2026-12-11).

## Intention

La couche fonctionnelle des bibliothèques STeaMi (des classes par fonction, `Temperature`,
`Compass`, `Screen`… en MicroPython, `SteamiTemperature`, `SteamiCompass`, `SteamiScreen`…
en Arduino, et les blocs qui s'appuient dessus) est ce qui distingue la STeaMi : le programme
demande une fonction, la carte choisit le composant qui la sert, et le même programme tourne
sur toutes les cartes, presque à l'identique en MicroPython, en Arduino et en blocs.

Le wiki ne le montre nulle part d'un coup d'œil. Le message est enfoui dans « Reconnaître la
carte », et les pages d'exemples de la couche (`micropython/exemples/steami-board.md`, 449
lignes ; `arduino/exemples/steami-board.md`, 871 lignes, 40 sections) sont des fourre-tout :
six paragraphes de précautions, puis les exemples à plat, dans l'ordre de la bibliothèque.

Deux chantiers, dans cet ordre, une PR chacun :

1. **Une vitrine** : « Un programme, toutes les cartes, tous les langages ».
2. **Les exemples de la couche** rangés en catégorie : une page par exemple.

## Chantier 1 : la vitrine

### Lecteur et ton

Un enseignant ou un décideur qui découvre la STeaMi. Le principe en quelques phrases, la
preuve par le code, sans détailler l'interface. Ton neutre du wiki (infinitif, ni « tu » ni
« vous »), aucun tiret cadratin.

### Place

- Page `docs/software/un-programme/index.md`, titre « Un programme, toutes les cartes, tous
  les langages », en tête de la partie Programmation (juste après son accueil, avant
  MicroPython, Arduino et Blocs).
- L'accueil du site (section « Choisir comment programmer », `src/pages/index.js`) et les
  Premiers pas (`docs/premiers-pas.md`, `<ParcoursLangages>`) y mènent par un lien.
- L'accueil de la partie Programmation (`docs/software/index.md`) la cite.

### Contenu de la page, dans l'ordre

1. **Le principe** : le programme demande une fonction (« l'humidité »), la classe choisit le
   composant de la carte (WSEN-HIDS sur une V1b, BME280 sur une V1c) ; le même programme tourne
   sur toutes les cartes et s'écrit presque pareil dans les trois langages.
2. **Le tableau ligne à ligne** du programme vitrine, trois étapes (créer, lire, afficher),
   colonnes MicroPython, Arduino, Blocs. Programme vitrine : `ecran/jauge` (l'humidité en
   jauge), qui existe déjà dans micropython-steami-sample (`main.py` et
   `main-vittascience.py`) et arduino-steami-sample (`jauge.ino`).
3. **Toutes les cartes, en images** : les captures du même programme sur l'écran en gris de
   la V1b et l'écran couleur de la V1c, côte à côte (captures existantes :
   `static/img/software/micropython/jumelles/ecran-jauge-v1b.webp` et `-v1c.png`).
4. **Quand une fonction manque** : deux ou trois phrases, sans code : la V1c n'a pas de
   capteur de lumière ; la classe le signale (message codé `E20`, valeur d'absence) au lieu
   de planter, et le programme continue. C'est présenté comme une force de la couche.
5. **Les trois langages** : trois cartes `ParcoursLangages` vers les pages Jauge existantes de
   la catégorie Écran (`docs/software/{micropython,arduino,blocs}/ecran/widgets/jauge.md`),
   qui portent déjà le programme complet, son explication et le bouton « Essayer sur la
   carte » dans chaque langage.
6. **Le tableau des fonctions** : une ligne par fonction (température, humidité, pression,
   mouvement, boussole, distance, lumière, batterie, microphone, écran, boutons, LED, pads,
   radio, fichier du disque USB), colonnes classe MicroPython, classe Arduino, bloc, lien vers
   la page détaillée. Écrit à la main.

Promesse : « toutes les cartes », sans nuance sur la V1a (décision de l'utilisateur : seule
sa propre carte est une V1a).

### Pas de sous-pages

Décision de l'utilisateur : les sous-pages « En MicroPython », « En Arduino », « En blocs »
répéteraient les pages Jauge de la catégorie Écran (même programme, même bouton). La vitrine
reste une seule page, et ses trois cartes mènent à ces pages Jauge.

### Choix du constructeur (relecture du 2026-12-11)

- Tableau ligne à ligne : la colonne Blocs donne le nom des blocs en gras, pas une image.
- Menu : `sidebar_position: 1.5`, avant Blocs (2), MicroPython (3) et Arduino (5).
- Tableau des fonctions : « — » quand un langage n'a pas l'équivalent ; chaque nom vérifié dans
  les bibliothèques et l'éditeur de blocs. Ses liens visent les pages Capteurs, Écran,
  Entrées et sorties, Communication et Stockage, pas les exemples : la vitrine ne dépend pas
  du chantier 2.
- Accueil du site : un lien vers la vitrine dans le texte de la section « Choisir comment
  programmer » ; Premiers pas : une phrase et un lien près de `<ParcoursLangages>`.

## Chantier 2 : les exemples de la couche fonctionnelle

### Pages concernées

- MicroPython : `exemples/steami-board.md` (Exemples STEAMI) et `exemples/steami-screen.md`
  (Exemples STEAMI_SCREEN).
- Arduino : `exemples/steami-board.md` (Exemples STEAMI_BOARD, qui contient aussi les exemples
  d'écran).

Elles deviennent des catégories, avec le même découpage dans les deux langages.

### Structure

```text
exemples/steami-board/
  index.md          schéma commun des classes, carte des exemples, « Avant de lancer »
  environnement/    température, humidité, pression, point de rosée (Arduino)…
  mouvement/        accéléromètre, orientation, chute libre, gyroscope, magnétomètre, boussole, calibration
  distance-lumiere/ distance, proximité, lumière, couleur, gestes
  batterie-son/     batterie, microphone
  entrees-sorties/  boutons, LED, pads
  carte-stockage/   reconnaître la carte, fichier du disque USB, station météo
  ecran/            les exemples d'écran (STEAMI_SCREEN en MicroPython, Screen* en Arduino)
```

Groupe Écran (décision de l'utilisateur) : la catégorie Écran a déjà une page par widget avec
un programme du sample ; une page d'exemple d'écran reste courte (objectif, code, ce que cet
exemple ajoute par rapport au widget) et renvoie à la page du widget pour l'explication.

Noms de dossiers et répartition exacte : au constructeur, en gardant les mêmes groupes dans
les deux langages. Chaque groupe s'ouvre sur une ligne qui renvoie à la vitrine et au groupe
jumeau dans l'autre langage.

### Une page par exemple

« Une page doit rester simple avec un objectif, un exemple. » Titre : le nom de la fonction en
français (« Température »), avec le nom du fichier de la bibliothèque (`temperature.py`,
`Temperature.ino`) en première ligne. Modèle identique partout :

1. l'objectif, en une phrase ;
2. ce qu'on observe (console, écran) ;
3. le code et le bouton « Essayer » ;
4. comment ça marche ;
5. le même exemple dans l'autre langage (lien).

Le contenu actuel de chaque section est repris ; les six paragraphes de précautions se
réduisent à une section « Avant de lancer » sur l'accueil de la catégorie, les cas
particuliers restant dans leur exemple.

### Liens

Rien n'a été diffusé hors du wiki sauf son accueil (décision de l'utilisateur) : pas de
redirection. Tous les liens sont mis à jour, y compris les README de micropython-steami-lib et
d'arduino-steami-lib (liens « ▶ Try it » vers `…/steami-board#…`), les ancres citées par les
autres pages et les outils du wiki qui nomment ces pages.

Ordre : la PR du wiki d'abord, puis une PR par bibliothèque pour ses README. Un exemple sans
programme dans un sample garde son code dans la page.

### Avant de généraliser

Une page type (Température, MicroPython) est rédigée et validée par l'utilisateur avant le
reste.

## Non-objectifs

- Les pages d'exemples par composant (BME280, ISM330DL…), qui documentent les pilotes, ne
  changent pas.
- Pas de nouvelle fonction dans les bibliothèques.

## Anti-objectifs

- Une vitrine qui explique l'interface au lieu de montrer la ressemblance.
- Des programmes recopiés dans le wiki au lieu d'être inclus depuis les samples testés.
- Une navigation différente entre MicroPython et Arduino.

## Approches envisagées

- **Vitrine autonome + catalogue par fonction** (retenue) : la vitrine porte le message, les
  pages d'exemples deviennent lisibles.
- Réorganiser seulement la page d'exemples, la comparaison étant faite dans chaque groupe :
  sert le programmeur, pas le lecteur qui découvre la STeaMi.
- Trois colonnes côte à côte pour tout le programme : illisible sur téléphone ; remplacé par
  le tableau ligne à ligne et les sous-pages.

## Laissé au constructeur

Le texte exact, la forme du tableau ligne à ligne, la position `sidebar_position` précise, la
répartition des exemples Arduino propres (point de rosée, chute libre) dans les groupes.
