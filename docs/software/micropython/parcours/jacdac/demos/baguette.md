---
title: 'Baguette magique'
sidebar_label: 'Baguette magique'
sidebar_position: 33
description: "Démo Jacdac sur la carte STeaMi en MicroPython : pencher ou secouer un accéléromètre change les effets d'une bande de LED."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall comete etincelles -->

# Baguette magique

![Un magicien agite sa baguette ; elle laisse une traînée d'étincelles bleues, vertes et roses](/img/software/jacdac/demo-baguette-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

L'accéléromètre, au bout d'une baguette, commande une bande de LED. Le tenir à plat, composants vers le haut et texte lisible, puis faire un geste. L'effet continue jusqu'au geste suivant, et l'écran en donne le nom.

| Geste                                  | Effet                                           |
| -------------------------------------- | ----------------------------------------------- |
| pencher à gauche                       | une comète bleue file vers le début de la bande |
| pencher à droite                       | une comète verte file vers la fin               |
| baisser le bord du bas (côté du corps) | un soleil se lève au milieu                     |
| secouer                                | des étincelles                                  |
| baisser le bord du haut                | tout s'éteint                                   |

<video src="/img/software/jacdac/baguette.webm" poster="/img/software/jacdac/baguette.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : le module se penche ou se secoue, et la bande montre une comète, un soleil ou des étincelles"></video>

## Matériel

- [accéléromètre](../accelerometre.md) (Accelerometer) ;
- [module RGB Strip](../bande.md) et une bande de LED ;
- [module Power](../power.md) avec son chargeur ;
- une baguette.

## Montage

:::warning Module Power obligatoire

Le connecteur de la carte ne fournit pas assez de courant pour une bande de LED. Brancher le module Power sur la chaîne Jacdac, et son chargeur sur une prise, avant de lancer le programme (voir [Alimentation](../index.md#alimentation)). Si le module Power manque, le message `J05` s'affiche dans la console.

:::

[![La carte, l'accéléromètre, le module RGB Strip et le module Power sont sur un même câble. Pencher à gauche : une comète bleue file vers le début de la bande. Pencher à droite : une comète verte file vers la fin. Baisser le bord du bas : un soleil part du milieu. Secouer : des étincelles. Baisser le bord du haut : tout s'éteint](/img/diagrams/jacdac-baguette.svg)](pathname:///img/diagrams/jacdac-baguette.svg)

1. Brancher les trois modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Brancher la bande de LED sur le module RGB Strip, et le chargeur sur le module Power.
3. Fixer l'accéléromètre à plat au bout de la baguette, composants vers le haut. Son texte doit être lisible pour la personne qui tient la baguette.
4. Compter les LED de la bande. S'il n'y en a pas 30, écrire leur nombre dans `LONGUEUR`, au début du programme (32 au plus).

## Essayer

1. Tenir la baguette à plat. La bande est éteinte.
2. Faire un geste du tableau, puis revenir à plat avant le suivant.

| Geste                                 | Effet sur la bande                           |
| ------------------------------------- | -------------------------------------------- |
| pencher à gauche                      | une comète bleue file vers le début          |
| pencher à droite                      | une comète verte file vers la fin            |
| baisser le bord du bas, côté du corps | un soleil part du milieu et grandit          |
| secouer                               | des étincelles blanches s'allument au hasard |
| baisser le bord du haut               | tout s'éteint                                |

À chaque changement, un son court se fait entendre et l'écran affiche le nom de l'effet. Refaire le même geste ne change rien.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-baguette/main.py

```

**Dossier** : <LienSample id="communication/jacdac-baguette" />.

## Comment ça marche

- `lire_geste()` interroge `was_gesture()` pour les cinq gestes. La secousse passe en premier, car secouer penche aussi le module. Les autres gestes sont lus quand même, pour être oubliés.
- Un nouvel effet s'annonce par un bip, plus aigu ou plus grave selon l'effet.
- `comete()` dessine une tête brillante suivie de `QUEUE` LED de plus en plus sombres. La tête avance de `PAS` LED à chaque image.
- `soleil()` allume en orange les LED proches du milieu, sur un rayon qui grandit d'une LED par image. Dans `etincelles()`, chaque éclat garde les quatre cinquièmes de sa lumière d'une image à la suivante, et une LED tirée au hasard s'allume.
- La boucle vise une image toutes les 100 ms (`PERIODE_MS`). Le bloc `finally` éteint la bande quand le programme s'arrête.

## Pour aller plus loin

- Mettre `PAS` à 1 et `QUEUE` à 16 pour une comète deux fois plus lente et deux fois plus longue.
- Changer la couleur `(255, 120, 0)` de `soleil()` pour un lever de lune.
