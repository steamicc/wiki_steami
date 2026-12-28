---
title: 'Chasse au trésor avec des modules Jacdac'
sidebar_label: Chasse au trésor
sidebar_position: 9
description: "Démo Jacdac sur la carte STeaMi en MicroPython : trouver un aimant caché sous des gobelets avec le capteur d'aimant comme sonde, guidé par l'anneau de LED et le buzzer."
---

<!-- cspell:ignore Jacdac jacdac Keycap tresor -->

# Chasse au trésor avec des modules Jacdac

![Un personnage passe un détecteur au-dessus de trois gobelets retournés ; des étincelles brillent sur celui du milieu](/img/software/jacdac/demo-chasse-tresor-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un joueur cache un aimant sous l'un de plusieurs gobelets retournés, pendant que l'autre ne regarde pas. Le chercheur promène le capteur d'aimant au-dessus des gobelets, au bout de son câble, comme une sonde : plus l'aimant est proche, plus l'anneau de LED se remplit, du vert au rouge, plus la jauge de l'écran monte et plus les bips du buzzer se rapprochent. À partir de 80 %, le trésor est trouvé. Éloigner alors la sonde de l'aimant : un appui sur le bouton carré relance une chasse.

<video src="/img/software/jacdac/chasse-tresor.webm" poster="/img/software/jacdac/chasse-tresor.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : plus l'aimant approche, plus la jauge monte et plus l'anneau se remplit, jusqu'au trésor trouvé"></video>

## Matériel

- [capteur d'aimant](../aimant.md) (Magnet Sensor), un aimant et quelques gobelets opaques ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [bouton carré](../boutons.md) (Keycap Button).

Le capteur ignore les champs faibles : sa force vaut 0 en dessous d'environ 12 %. Le trésor se cherche donc de près, à quelques centimètres.

## Montage

[![La carte, le capteur d'aimant, l'anneau de LED et le bouton carré sont sur un même câble. La sonde passe au-dessus de trois gobelets. Loin de l'aimant : anneau éteint et silence. Plus près : trois LED et des bips. Juste au-dessus : l'anneau presque plein, le trésor est trouvé](/img/diagrams/jacdac-chasse-tresor.svg)](pathname:///img/diagrams/jacdac-chasse-tresor.svg)

1. Brancher les trois modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre. Garder le câble le plus long pour le capteur d'aimant : c'est la sonde.
2. Lancer le programme et faire un essai : poser l'aimant sous un gobelet, puis la sonde dessus. L'écran doit afficher « Trouvé ! Appuyer ». Sinon, prendre un gobelet plus bas ou un aimant plus fort.
3. Écarter la sonde et appuyer sur le bouton carré : la chasse peut commencer.
4. Retourner les gobelets sur la table, espacés d'une largeur de main.

## Jouer

1. Le chercheur ferme les yeux. L'autre joueur cache l'aimant sous un gobelet.
2. Le chercheur promène la sonde lentement, juste au-dessus des gobelets. Loin de l'aimant, l'anneau est éteint et le buzzer se tait. L'écran affiche « Cherche l'aimant ».
3. Au premier bip, ralentir : l'aimant est tout près. Aller du côté où l'anneau se remplit et où les bips s'accélèrent.
4. Quand la force atteint 80 %, l'écran affiche « Trouvé ! Appuyer » et une mélodie joue. Soulever le gobelet pour vérifier.
5. Écarter la sonde, échanger les rôles et cacher l'aimant. Appuyer ensuite sur le bouton carré pour lancer la nouvelle chasse.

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
