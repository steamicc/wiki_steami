---
title: Plusieurs cartes
sidebar_position: 4.5
description: 'Simuler deux cartes STeaMi qui se parlent par radio dans MakeCode : une seconde carte sous la première, ou deux éditeurs côte à côte pour une démonstration.'
---

import TOCInline from '@theme/TOCInline';

# Plusieurs cartes

Deux cartes simulées se parlent par radio, sans carte ni câble. Si elles ont le même programme, l'éditeur suffit. Pour deux programmes différents, il existe une page à deux éditeurs.

<TOCInline toc={toc} />

## Le même programme sur deux cartes {#meme-programme}

Quand un programme envoie **et** reçoit par radio, une seconde carte s'ouvre sous la première dès le premier message. Elle a le même programme, et les deux cartes s'entendent.

Pour essayer avec [la patate chaude](../../projets/plusieurs/patate-chaude.md) :

1. Ouvrir [le programme dans MakeCode](https://makecode.steami.cc/#example:/examples/projets-patate-chaude) et attendre la seconde carte.
2. Cliquer sur le bouton **A** de la première carte : la patate part chez l'autre.
3. Cliquer sur le bouton **A** de la seconde : la patate revient.

![Les deux cartes simulées, mises ici côte à côte : STeaMi-0000 affiche Ouf… Chez 51A0, et STeaMi-51A0 affiche le grand disque jaune de la patate et A : passer !](/img/software/makecode/deux-cartes.webp)

Sous chaque carte, on lit :

- son **nom** et son **groupe** : `STeaMi-0000` pour la première, `STeaMi-51A0` pour la seconde ;
- ce qu'elle **envoie** ou annonce ;
- le curseur du **signal** : le baisser éloigne l'autre carte. Tout à gauche, elle n'est plus entendue.

Un programme qui envoie sans jamais écouter reste seul : sa jumelle n'entendrait rien.

## Deux programmes différents {#deux-editeurs}

La [page à deux éditeurs](https://makecode.steami.cc/multi) montre deux éditeurs côte à côte, chacun avec son programme et sa carte simulée. Les deux cartes s'entendent.

Pour essayer avec le [premier scénario](../../parcours/scenarios/index.md), ouvrir [le capteur et le relais côte à côte](https://makecode.steami.cc/multi#example:/examples/activites-scenario-1-peripheral-1:|:example:/examples/activites-scenario-1-relay) : la carte de gauche annonce une distance, celle de droite allume sa LED en vert jusqu'à 300 mm, en rouge au-delà.

![Deux éditeurs côte à côte, avec les blocs du capteur à gauche et ceux du relais à droite ; dans le coin de chacun, une petite carte simulée](/img/software/makecode/deux-editeurs.webp)

Pour ses propres programmes, créer ou ouvrir un projet de chaque côté. Prendre deux projets différents : le même projet, modifié des deux côtés, risque de perdre des changements.

### Montrer les deux cartes en grand {#en-grand}

Pour une démonstration, chaque simulateur peut remplir sa moitié de l'écran :

1. Mettre la fenêtre du navigateur en plein écran, avec <kbd>F11</kbd>.
2. À côté de chaque petite carte, cliquer sur **Lancer en plein écran**, le bouton aux deux flèches.
3. Déplacer le curseur de distance de la carte de gauche : la LED de celle de droite change de couleur.

![Les deux cartes en grand, côte à côte : à gauche, STeaMi-S mesure 200 mm ; à droite, STeaMi-R a reçu 200 et sa LED est verte](/img/software/makecode/deux-editeurs-grand.webp)

Le même bouton ramène les blocs.

:::tip[Le bouton n'apparaît pas]

La fenêtre est trop étroite : il faut environ 1 600 pixels de large. Réduire le zoom de la page avec <kbd>Ctrl</kbd> + <kbd>−</kbd> jusqu'à ce que le bouton apparaisse des deux côtés.

:::

## Une seule carte simulée {#une-seule-carte}

Tant que la carte est seule, une ligne sous le dessin joue le rôle d'une autre carte. Y écrire un message, puis valider avec **Entrée** :

| Message écrit | Ce que la carte reçoit                          |
| ------------- | ----------------------------------------------- |
| `Bonjour`     | un texte                                        |
| `12`          | un nombre                                       |
| `temp=21`     | la valeur 21, avec le nom `temp`                |
| `Porte=1`     | la même chose, ou l'annonce de la carte `Porte` |

Cette ligne disparaît dès qu'une autre carte simulée est entendue.

## Avec de vraies cartes

- Le simulateur ne montre que deux cartes. À partir de trois, il faut de vraies cartes.
- Aucun message ne se perd par hasard dans le simulateur. En vrai, les murs et les autres cartes en font perdre.
- Chaque éditeur garde son bouton **Télécharger**, pour envoyer son programme sur sa propre carte.

## Voir aussi

- [Messages radio](../../explorer/radio/messages-radio.md) et [Annonces et proximité](../../explorer/radio/annonces-radio.md) : les blocs de la radio
- [Projets à plusieurs cartes](../../projets/plusieurs/index.md)
- [Le simulateur](./simulateur.md) : les curseurs et le pas à pas
