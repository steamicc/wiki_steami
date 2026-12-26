---
title: 'Baguette magique'
sidebar_label: 'Baguette magique'
sidebar_position: 33
description: "Démo Jacdac sur la carte STeaMi en MicroPython : pencher ou secouer un accéléromètre change les effets d'une bande de LED."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall comete etincelles -->

# Baguette magique

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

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

Régler `LONGUEUR` sur le nombre de LED de la bande, 75 au plus.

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
