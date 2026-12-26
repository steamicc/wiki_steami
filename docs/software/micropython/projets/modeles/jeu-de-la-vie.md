---
title: Le jeu de la vie
sidebar_position: 3
description: 'Deux règles simples, des formes imprévues.'
---

<!-- cspell:ignore activites projets -->

# Le jeu de la vie

Faire naître des formes surprenantes à partir de deux règles très simples. Ce « jeu » sans joueur a été imaginé par le mathématicien John Conway : une grille de cases vides ou vivantes évolue toute seule.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le jeu dans la page.

## Essayer

[![Une case vivante survit avec 2 ou 3 voisines vivantes. Une case vide prend vie avec exactement 3 voisines. Une case vivante meurt avec 0 ou 1 voisine, et avec 4 voisines ou plus](/img/diagrams/projet-jeu-de-la-vie.svg)](pathname:///img/diagrams/projet-jeu-de-la-vie.svg)

Chaque case a huit voisines, diagonales comprises. À chaque étape, appelée **génération**, la carte applique à toutes les cases les règles du schéma.

1. Démarrer le programme : trois cases sur dix environ sont vivantes, au hasard.
2. Observer : certaines formes s'éteignent, d'autres restent immobiles, d'autres clignotent.
3. Appuyer sur le **bouton B** pour mettre en pause et regarder une forme de près, puis de nouveau pour continuer.
4. Appuyer sur le **bouton A** pour recommencer avec une nouvelle grille.

## À l'écran

<video src="/img/software/micropython/projets/jeu-de-la-vie-video.webm" poster="/img/software/micropython/projets/jeu-de-la-vie-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : des cellules vertes naissent et disparaissent d'une génération à l'autre ; le bouton A tire une nouvelle grille"></video>

Chaque carré vert est une case vivante. Le nombre en bas est celui des générations calculées.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/jeu-de-la-vie/main.py simuler consigne="Regarder les cellules évoluer. A tire une nouvelle grille, B met en pause."

```

## Comprendre le programme

- **Compter à l'envers** : au lieu de regarder les huit voisines de chaque case, le programme part des cases vivantes. Chacune ajoute 1 au compte de ses huit voisines.
- **Tout change d'un coup** : il compte d'abord pour toute la grille, et applique les règles ensuite. Changer une case trop tôt fausserait le compte de ses voisines.
- **Une grille sans bord** : ce qui sort à droite revient à gauche, et ce qui sort en bas revient en haut.

**Défi** : faire apparaître un **planeur** avec le bouton du haut de la croix. Ces cinq cellules se déplacent en diagonale : (1, 0), (2, 1), (0, 2), (1, 2) et (2, 2), en (colonne, ligne).

<details>
<summary>Une solution</summary>

Partir d'une grille vide, puis y poser les cinq cellules. Ajouter 6 les éloigne du bord de l'écran rond :

```python norun
    if boutons.was_pressed('UP'):
        vivantes = bytearray(COTE * COTE)
        for colonne, ligne in ((1, 0), (2, 1), (0, 2), (1, 2), (2, 2)):
            vivantes[(ligne + 6) * COTE + colonne + 6] = 1
        numero = 0
```

</details>

**Dossier** : <LienSample id="projets/jeu-de-la-vie" />.

**En Arduino** : [Le jeu de la vie](/docs/software/arduino/projets/modeles/jeu-de-la-vie).

**Pour comprendre** : [Les formes](/docs/software/micropython/explorer/ecran/dessiner/formes).
