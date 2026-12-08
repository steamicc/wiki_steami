# Accueil de la section Blocs : conception

Date : 2026-12-08. Statut : approuvée le 2026-12-08.

## Intention

La page [docs/software/blocs/](https://wiki.steami.cc/docs/software/blocs/) est surtout du texte : un paragraphe, une capture de blocs, dix liens numérotés, « Ce qu'il faut » et le tableau des catégories de la boîte à outils. Elle ne montre pas ce que la section permet de faire.

Le lecteur visé est un enseignant qui découvre la carte et se demande ce qu'il pourra faire avec ses élèves. La page doit lui montrer, avant toute lecture, les thèmes de la section et ce que la carte affiche une fois programmée.

## Objectifs

1. Sous le titre et une phrase d'introduction, six cartes illustrées, cliquables en entier, sans titre de section au-dessus :

   | Carte                        | Image                           | Texte                                                                                   | Lien                                                      |
   | ---------------------------- | ------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------- |
   | Lire les capteurs            | `environnement-mesures-v1c.png` | Mouvement, boussole, distance, température, humidité, pression, lumière, son, batterie. | `./capteurs/`                                             |
   | Afficher sur l'écran rond    | `ecran-formes-v1c.png`          | Formes, texte, jauges, graphes, menus, visages, montre.                                 | `./ecran`                                                 |
   | Boutons, LED et son          | `io-buzzer.png`                 | Réagir aux boutons, allumer la LED, jouer une note, utiliser les pads.                  | `./io`                                                    |
   | Prendre en main Vittascience | `outils-simulateur.png`         | Éditeur, simulateur sans carte, console, graphique, fichiers.                           | `./outils/`                                               |
   | Échanger avec l'ordinateur   | `outils-graphique.png`          | Console, courbes en direct, Bluetooth, fichier sur le disque USB.                       | `./communication` (le texte renvoie aussi à `./stockage`) |
   | Passer au code               | `premier-programme.png`         | Lire le MicroPython produit par les blocs, puis l'écrire soi-même.                      | `./avance`                                                |

2. « Démarrer en trois étapes », trois cases numérotées :
   1. Brancher la carte : Chrome ou Edge, un câble USB de données ; le site installe MicroPython tout seul (`./installation`).
   2. Premier essai : assembler un programme, le téléverser, lire la console (`./premier-essai`).
   3. Premiers programmes : LED, boutons et son (`./premiers-programmes`).

3. Une ligne « Aussi dans la section » : [Reconnaître la carte](./carte), [Activités](./activites/) (calibration). Aucune page de la section ne disparaît de l'accueil.

4. « Mesurer, afficher, réagir » : huit photos rondes de l'écran de la V1c, avec un titre et la page d'origine, chacune liée à l'exemple :

   | Photo                       | Titre                | Lien                                      |
   | --------------------------- | -------------------- | ----------------------------------------- |
   | `ecran-jauge-v1c.png`       | Une jauge d'humidité | `./ecran#jauge`                           |
   | `boussole-cap-v1c.png`      | Une boussole         | `./capteurs/boussole#carte-tenue-à-plat`  |
   | `ecran-visage-v1c.png`      | Des visages          | `./ecran#visages`                         |
   | `ecran-graphe-v1c.png`      | Un graphe en direct  | `./ecran#graphe`                          |
   | `distance-mesure-v1c.png`   | Mesurer une distance | `./capteurs/distance#mesurer-la-distance` |
   | `microphone-niveau-v1c.png` | Le niveau sonore     | `./capteurs/microphone#le-niveau-sonore`  |
   | `ecran-montre-v1c.png`      | Une montre           | `./ecran#montre`                          |
   | `ecran-menu-v1c.png`        | Un menu aux boutons  | `./ecran#menu`                            |

5. Le tableau « Les catégories de blocs » part dans [L'éditeur de blocs](./outils/editeur), section « Les palettes », qui décrit déjà la boîte à outils. Le paragraphe « Ce qu'il faut » disparaît : son contenu est dans l'étape 1 et dans [Installation](./installation). « Voir aussi » reste en bas de l'accueil.

## Non-objectifs

- Les accueils MicroPython et Arduino gardent leur forme.
- Aucune nouvelle photo : toutes les images existent dans `static/img/software/blocs/`.
- Pas de version anglaise de la page dans ce chantier.

## Anti-objectifs

- Une page plus belle mais plus pauvre : chaque page de la section reste atteignable depuis l'accueil.
- Une page en `<div>` que les rédacteurs ne savent plus modifier : le contenu reste lisible dans `index.md`.
- Des images sans texte alternatif.

## Contraintes

- Docusaurus 3.10, pages `.md` qui importent des composants de `src/components/` (comme `<Blocs>`).
- Le build échoue sur un lien cassé (`onBrokenMarkdownLinks: 'throw'`) ; les ancres de la galerie doivent exister.
- Rédaction du wiki : ton neutre, infinitif, pas de tiret cadratin, relecture humanizer avant la PR.
- Rendu correct en thème clair et sombre, et sur mobile (cartes et galerie passent sur une ou deux colonnes).
- Coordination : prévenir « Mise à jour Wiki » avant de toucher aux fichiers de la section.

## Approches

1. **Composant `AccueilSection` (retenue).** `index.md` lui passe trois listes (cartes, étapes, galerie) ; le composant fait la mise en page avec un `styles.module.css`. Une `logique.mjs` testée, sur le modèle de `src/components/Blocs`, refuse une entrée sans lien, sans image ou sans texte alternatif. Le contenu reste lisible dans la page, la mise en forme vit à un seul endroit, et le composant pourra servir aux autres accueils.
2. HTML dans la page avec des classes CSS globales : plus rapide, mais `index.md` devient illisible pour les rédacteurs et rien ne vérifie les entrées.
3. `DocCardList` de Docusaurus : cartes générées depuis le menu, sans photos ni phrases choisies ; on retrouve la liste de liens actuelle.

L'utilisateur a choisi l'approche 1.

## Décisions prises

- Ordre de la page : cartes, trois étapes, « Aussi dans la section », galerie, « Voir aussi ».
- Les cartes suivent directement l'introduction, sans titre.
- La galerie garde huit photos rondes. Son titre dit ce que la carte fait, pas ce que les blocs produisent : « Mesurer, afficher, réagir ».
- Les maquettes validées sont dans `option-ab5.png` (hors dépôt, envoyée à l'utilisateur le 2026-12-08).

## Laissé au réalisateur

- Le nom exact des propriétés du composant et la forme des listes.
- Les réglages fins du CSS (espacements, taille des photos, points de rupture), dans l'esprit de la maquette.
- La phrase d'introduction, à partir de « Assembler des blocs dans le navigateur, brancher la carte en USB, et voir le résultat sur l'écran rond. Rien à installer. »
- Les textes alternatifs des images, rédigés d'après ce que montre chaque photo.
