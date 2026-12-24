---
title: 'Chasse au trésor avec des modules Jacdac'
sidebar_label: Chasse au trésor
sidebar_position: 9
description: "Démo Jacdac sur la carte STeaMi en MicroPython : trouver un aimant caché sous des gobelets avec le capteur d'aimant comme sonde, guidé par l'anneau de LED et le buzzer."
---

<!-- cspell:ignore Jacdac jacdac Keycap tresor -->

# Chasse au trésor avec des modules Jacdac

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Un joueur cache un aimant sous l'un de plusieurs gobelets retournés, pendant que l'autre ne regarde pas. Le chercheur promène le capteur d'aimant au-dessus des gobelets, au bout de son câble, comme une sonde : plus l'aimant est proche, plus l'anneau de LED se remplit, du vert au rouge, plus la jauge de l'écran monte et plus les bips du buzzer se rapprochent. À partir de 80 %, le trésor est trouvé. Éloigner alors la sonde de l'aimant : un appui sur le bouton carré relance une chasse.

<video src="/img/software/jacdac/chasse-tresor.webm" poster="/img/software/jacdac/chasse-tresor.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : plus l'aimant approche, plus la jauge monte et plus l'anneau se remplit, jusqu'au trésor trouvé"></video>

## Matériel

- [capteur d'aimant](../aimant.md) (Magnet Sensor), un aimant et quelques gobelets opaques ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [bouton carré](../boutons.md) (Keycap Button).

Le capteur ignore les champs faibles : sa force vaut 0 en dessous d'environ 12 %. Le trésor se cherche donc de près, à quelques centimètres.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-chasse-tresor/main.py

```

**Dossier** : <LienSample id="communication/jacdac-chasse-tresor" />.

## Comment ça marche

- `strength()` donne la force du champ magnétique, en pourcentage. `round(force * 8 / 100)` donne le nombre de LED à allumer.
- La couleur de chaque LED glisse du vert au rouge avec son numéro : les dernières LED, rouges, ne s'allument que tout près de l'aimant.
- Le délai entre deux bips vaut `1000 - force * 9` ms : environ un bip par seconde quand l'aimant est à peine détecté, environ trois par seconde juste avant de le trouver. La note monte aussi avec la force.
- `ticks_add()` et `ticks_diff()` programment le bip suivant sans arrêter la boucle : l'anneau suit la sonde entre deux bips.

:::tip[Sans Jacdac, il faudrait…]

Rallonger les fils d'un capteur à effet Hall pour le promener loin de la carte, en gardant un signal analogique propre au bout du fil. Ici, le capteur est un module au bout d'un câble Jacdac, qui envoie sa mesure déjà convertie.

:::

## Pour aller plus loin

- Compter le temps de recherche et l'afficher quand le trésor est trouvé.
- Cacher deux aimants, et compter les trésors trouvés.
