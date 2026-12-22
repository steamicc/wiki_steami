---
title: Écrire à l'écran
sidebar_position: 4
description: "Un titre, un cœur et une ligne sur l'écran rond."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore ecran Novmicro -->

# Écrire à l'écran

Un réveil donne l'heure, une montre connectée compte les pas, un thermomètre de salon montre la température. Dans chacun, un petit écran rend visible ce que le programme sait.

La STeaMi a le sien : sur la V1c, un écran **rond**, en couleur, large de 240 pixels. Sur les V1a et V1b, il compte 128 pixels de large, en niveaux de gris. Le programme de cette page est le même pour toutes.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 30 minutes.

## Le programme

Un titre en haut, un cœur `<3` au centre et une ligne de tirets en bas.

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i10-texte-ecran/i10-texte-ecran.ino

```

<EssayerExemple id="inovmicro/i10-texte-ecran" source="sample" />

![Écran rond de la STeaMi V1c : Hello World en haut, un cœur écrit avec les caractères inférieur et 3 au centre, une ligne de tirets en bas](/img/software/fiches/i10-texte.webp)

## Comment ça marche

- **La préparation** : `SteamiScreen ecran;` crée l'objet qui représente l'écran, et `ecran.begin()` le démarre.
- **Effacer** : `ecran.clear()` repart d'une image noire.
- **Dessiner** : `ecran.title()` écrit un titre centré en haut. `ecran.text()` écrit un texte à l'endroit indiqué, par exemple `SteamiAt::CENTER`.
- **Montrer** : `ecran.show()` envoie l'image à l'écran.

Tout est dans `setup()`, qui s'exécute une fois. `loop()` reste vide : l'image ne change pas, il n'y a rien à répéter.

Tout se passe comme derrière un rideau de théâtre. `clear()`, `title()` et `text()` préparent le décor dans la mémoire de la carte. Le public ne voit rien tant que `show()` n'a pas ouvert le rideau. Oublier `show()` est l'erreur la plus fréquente : le croquis tourne sans erreur, mais l'écran ne change pas.

### Où écrire

L'écran est rond, sans coins visibles. Neuf positions nommées évitent les calculs, quelle que soit la taille de l'écran.

| Position                                                       | Endroit                              |
| -------------------------------------------------------------- | ------------------------------------ |
| `SteamiAt::N`, `SteamiAt::S`                                   | en haut, en bas                      |
| `SteamiAt::W`, `SteamiAt::E`                                   | à gauche, à droite                   |
| `SteamiAt::NW`, `SteamiAt::NE`, `SteamiAt::SW`, `SteamiAt::SE` | en diagonale, dans la partie visible |
| `SteamiAt::CENTER`                                             | au centre                            |

Les lettres sont celles d'une boussole, en anglais : nord, sud, ouest (_west_) et est.

## À essayer

1. Remplacer « Hello World » par un prénom, et `SteamiAt::S` par une autre position.
2. Colorer le cœur : `ecran.text("<3", SteamiAt::CENTER, STEAMI_RED);`. Sur une V1a ou une V1b, la couleur devient un gris.
3. L'agrandir avec un dernier nombre : `ecran.text("<3", SteamiAt::CENTER, STEAMI_RED, 3);`. Jusqu'à quelle taille tient-il dans l'écran ?

**Défi** : faire traverser l'écran de gauche à droite à un petit personnage dessiné avec les caractères `|_`. Il faut une boucle : effacer, écrire un peu plus loin, montrer, attendre.

Avec deux nombres au lieu d'une position, `ecran.text("|_", x, y, STEAMI_WHITE)` place le texte en pixels depuis le bord gauche et le bord haut. `ecran.width()` donne la largeur de l'écran.

La suite : [Afficher la température à l'écran](/docs/software/arduino/apprendre/premiers-programmes/ecran), où le texte change à chaque mesure. La page [Écran](/docs/software/arduino/explorer/ecran) présente les formes, les couleurs et les affichages tout prêts.

## Pour comprendre

- [Pixel art](https://fr.wikipedia.org/wiki/Pixel_art) : dessiner avec des pixels, des premiers jeux vidéo à aujourd'hui.
- [Susan Kare](https://fr.wikipedia.org/wiki/Susan_Kare) : la graphiste qui a dessiné les premières icônes du Macintosh sur du papier quadrillé.
- [Mémoire d'image](https://fr.wikipedia.org/wiki/M%C3%A9moire_d%27image) : là où l'image se prépare avant d'être montrée.

_D'après la fiche [Afficher du texte sur l'écran](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i10-texte-oled) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Afficher la température à l'écran](/docs/software/arduino/apprendre/premiers-programmes/ecran)
