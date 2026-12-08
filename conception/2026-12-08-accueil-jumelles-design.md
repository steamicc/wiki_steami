# Accueils MicroPython et Arduino sur le modèle de Blocs : conception

Date : 2026-12-08. Statut : approuvée le 2026-12-08.

## Intention

L'accueil de la section Blocs a été refondu ([wiki_steami#978](https://github.com/steamicc/wiki_steami/pull/978)) : cartes illustrées, trois étapes, « Aussi dans la section », galerie « Mesurer, afficher, réagir ». Les accueils jumeaux MicroPython et Arduino gardent une liste de liens numérotés et de longs tableaux techniques. L'utilisateur veut que les trois pages jumelles aient la même présentation, pour qu'on retrouve la même page en passant de l'une à l'autre avec le sélecteur de langage.

## Objectifs

Pour `docs/software/micropython/index.md` et `docs/software/arduino/index.md`, dans le même ordre que Blocs :

1. Titre et une introduction courte (ce qu'est le langage sur la carte).
2. Six cartes, avec le composant `AccueilCartes` :

   | Carte                     | Image MicroPython                                   | Image Arduino                                   | Page                      |
   | ------------------------- | --------------------------------------------------- | ----------------------------------------------- | ------------------------- |
   | Lire les capteurs         | `micropython/jumelles/ecran-humidite-v1c.png`       | `arduino/jumelles/ecran-humidite-v1c.png`       | `capteurs/`               |
   | Afficher sur l'écran rond | `micropython/jumelles/ecran-formes-v1c.png`         | `arduino/jumelles/ecran-formes-v1c.png`         | `ecran`                   |
   | Boutons, LED et son       | `micropython/jumelles/io-compteur-de-tapes-v1c.png` | `arduino/jumelles/io-compteur-de-tapes-v1c.png` | `io`                      |
   | Exemples à essayer        | `micropython/essayer-micropython-05-console.png`    | `arduino/essayer-exemple-04-console.png`        | `exemples/`               |
   | Activités                 | `micropython/activites/dino-steam-v1c.png`          | `arduino/activites/dino-steam-v1c.png`          | `activites/`              |
   | Drivers                   | `/img/software/carte-v1c-dessus.webp`               | `/img/software/carte-v1c-dessus.jpg`            | `drivers` (nouvelle page) |

3. « Démarrer en trois étapes » (`AccueilEtapes`) : Installation, Premier essai, Premiers programmes.
4. « Aussi dans la section » : Reconnaître la carte, Communication, Stockage, Éditeurs et outils, Mémoire, timers et veille, Conventions ; côté Arduino en plus : Programmer sans installation (Codespace), Développer les drivers.
5. « Mesurer, afficher, réagir » (`AccueilGalerie`), huit photos de la section, liées à leur exemple :

   | Photo                                                                      | Ancre MicroPython                                   | Ancre Arduino                          |
   | -------------------------------------------------------------------------- | --------------------------------------------------- | -------------------------------------- |
   | Jauge                                                                      | `ecran#jauge`                                       | `ecran#jauge`                          |
   | Boussole                                                                   | `ecran#boussole`                                    | `ecran#boussole`                       |
   | Visages (`ecran-face-gallery-v1c` / `ecran-visages-v1c`)                   | `ecran#visages`                                     | `ecran#visages`                        |
   | Graphe                                                                     | `ecran#graphe`                                      | `ecran#graphe-et-historique`           |
   | Menu                                                                       | `ecran#menu`                                        | `ecran#menu`                           |
   | Montre                                                                     | `ecran#montre`                                      | `ecran#montre`                         |
   | Sonomètre (`microphone-sound-level-demo-v1c` / `microphone-sonometre-v1c`) | `capteurs/microphone#afficher-le-niveau-sur-lécran` | `capteurs/microphone#le-niveau-sonore` |
   | Texte                                                                      | `ecran#le-texte`                                    | `ecran#le-texte`                       |

6. « Voir aussi » conservé.

Nouvelles pages `docs/software/micropython/drivers.md` et `docs/software/arduino/drivers.md` (`sidebar_position: 13.5`, entre « Mémoire, timers et veille » et « Conventions ») :

- MicroPython : le tableau « Drivers disponibles » et le résumé « Conventions API des drivers » de l'ancien accueil, tels quels.
- Arduino : l'encart « Support en cours de développement » et « État du support » (onglets par release) de l'ancien accueil, tels quels, avec le lien vers la matrice de compatibilité.

Les liens du wiki vers `micropython#drivers-disponibles` (`docs/software/daplink.md`, `docs/software/micropython/avance.md`) pointent vers la nouvelle page.

## Non-objectifs

- Pas de changement du composant `AccueilSection`.
- Une seule nouvelle image, demandée par l'utilisateur le 2026-12-08 : la photo de la V1c vue de dessus (`static/img/software/carte-v1c-dessus.webp`, caméra du banc photo), pour les deux cartes Drivers.
- Pas de réécriture des tableaux techniques : ils changent de page, pas de contenu.

## Anti-objectifs

- Une page de la section qui n'est plus atteignable depuis son accueil.
- Un lien ou une ancre cassés ailleurs dans le wiki (le build échoue sur l'un comme sur l'autre).

## Approches

Une seule raisonnable : réutiliser `AccueilCartes`, `AccueilEtapes` et `AccueilGalerie`, et déplacer les blocs techniques dans une page Drivers par section (choix B de l'utilisateur, contre A « les garder en bas de l'accueil » et C « une phrase et un lien vers la matrice de compatibilité »).

## Décisions

- Communication va dans « Aussi dans la section », pas en carte (six cartes, pas d'image adaptée).
- Le rapport de parité comparera les deux pages Drivers ; leurs tableaux sont construits différemment, les écarts signalés restent informatifs.

## Laissé au réalisateur

- Les phrases d'introduction et les textes des étapes, d'après les listes « Par où commencer » actuelles.
- Les textes alternatifs des images.
