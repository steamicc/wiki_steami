---
title: Écrire à l'écran
sidebar_position: 4
description: "Un titre, un cœur et une ligne sur l'écran rond."
---

<!-- cspell:ignore ecran Novmicro -->

# Écrire à l'écran

Un réveil donne l'heure, une montre connectée compte les pas, un thermomètre de salon montre la température. Dans chacun, un petit écran rend visible ce que le programme sait.

La STeaMi a le sien : sur la V1c, un écran **rond**, en couleur, large de 240 pixels. Sur les V1a et V1b, il compte 128 pixels de large, en niveaux de gris. Le programme de cette page est le même pour toutes.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 30 minutes.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, montre le résultat sur une carte affichée dans la page.

## Le programme

Un titre en haut, un cœur `<3` au centre et une ligne de tirets en bas.

```python file=.external/micropython-steami-sample/examples/inovmicro/i10-texte-ecran/main.py simuler consigne="Regarder l'écran : un titre, un cœur et une ligne de tirets."

```

**Dossier** : <LienSample id="inovmicro/i10-texte-ecran" />.

![Écran rond de la STeaMi V1c : Hello World en haut, un cœur écrit avec les caractères inférieur et 3 au centre, une ligne de tirets en bas](/img/software/fiches/i10-texte.webp)

## Comment ça marche

- **La préparation** : `ecran = Screen()` crée l'objet qui représente l'écran, et `ecran.begin()` le démarre.
- **Effacer** : `ecran.clear()` repart d'une image noire.
- **Dessiner** : `ecran.title()` écrit un titre centré en haut. `ecran.text()` écrit un texte à l'endroit indiqué par `at`.
- **Montrer** : `ecran.show()` envoie l'image à l'écran.

Il n'y a pas de boucle : le programme dessine une seule fois, puis se termine. L'image reste affichée.

Tout se passe comme derrière un rideau de théâtre. `clear()`, `title()` et `text()` préparent le décor dans la mémoire de la carte. Le public ne voit rien tant que `show()` n'a pas ouvert le rideau. Oublier `show()` est l'erreur la plus fréquente : le programme tourne sans erreur, mais l'écran ne change pas.

### Où écrire

L'écran est rond, sans coins visibles. Neuf positions nommées évitent les calculs, quelle que soit la taille de l'écran.

| Position                       | Endroit                              |
| ------------------------------ | ------------------------------------ |
| `'N'`, `'S'`                   | en haut, en bas                      |
| `'W'`, `'E'`                   | à gauche, à droite                   |
| `'NW'`, `'NE'`, `'SW'`, `'SE'` | en diagonale, dans la partie visible |
| `'CENTER'`                     | au centre                            |

Les lettres sont celles d'une boussole, en anglais : nord, sud, ouest (_west_) et est.

## À essayer

1. Remplacer « Hello World » par un prénom, et `'S'` par une autre position.
2. Agrandir le cœur : `ecran.text('<3', at='CENTER', scale=3)`. Jusqu'à quelle valeur de `scale` tient-il dans l'écran ?
3. Le colorer : ajouter `from steami_screen import RED` en haut du programme, puis `color=RED` dans `ecran.text()`. Sur une V1a ou une V1b, la couleur devient un gris.

**Défi** : faire traverser l'écran de gauche à droite à un petit personnage dessiné avec les caractères `|_`. Il faut une boucle : effacer, écrire un peu plus loin, montrer, attendre.

<details>
<summary>Une solution</summary>

```python run
from time import sleep_ms

from steami import Screen

ecran = Screen()
ecran.begin()

x = 0
y = ecran.center[1]  # au milieu en hauteur
while True:
    ecran.clear()
    ecran.text('|_', at=(x, y))
    ecran.show()
    x = (x + 4) % ecran.width  # revient à gauche après le bord droit
    sleep_ms(100)
```

Ici, `at` reçoit deux nombres au lieu d'une position nommée : la distance au bord gauche et la distance au bord haut, en pixels.

</details>

La suite : [Afficher la température à l'écran](/docs/software/micropython/apprendre/premiers-programmes/ecran), où le texte change à chaque mesure. La page [Écran](/docs/software/micropython/explorer/ecran) présente les formes, les couleurs et les affichages tout prêts.

## Pour comprendre

- [Pixel art](https://fr.wikipedia.org/wiki/Pixel_art) : dessiner avec des pixels, des premiers jeux vidéo à aujourd'hui.
- [Susan Kare](https://fr.wikipedia.org/wiki/Susan_Kare) : la graphiste qui a dessiné les premières icônes du Macintosh sur du papier quadrillé.
- [Mémoire d'image](https://fr.wikipedia.org/wiki/M%C3%A9moire_d%27image) : là où l'image se prépare avant d'être montrée.

_D'après la fiche [Afficher du texte sur l'écran](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i10-texte-oled) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Afficher la température à l'écran](/docs/software/micropython/apprendre/premiers-programmes/ecran)
