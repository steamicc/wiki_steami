---
title: 'Bras robot'
sidebar_label: 'Bras robot'
sidebar_position: 28
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : conduire un bras à deux servomoteurs, puis lui faire refaire le geste tout seul.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall Slider Keycap keycap -->

# Bras robot

![Un personnage lève le bras ; un bras articulé fait le même geste en soulevant un cube, et un autre applaudit](/img/software/jacdac/demo-bras-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un bras à deux servomoteurs se conduit à la main : le curseur commande le premier, le bouton rotatif le second. Le bouton carré change de mode, dans cet ordre :

1. LIBRE (anneau bleu) : conduire le bras ;
2. APPREND (anneau rouge) : la carte retient les mouvements, pendant 10 secondes au plus ;
3. REJOUE (anneau vert) : le bras refait le geste en boucle, tout seul.

C'est ainsi que l'on programme certains robots d'usine : en leur montrant le geste.

<video src="/img/software/jacdac/bras.webm" poster="/img/software/jacdac/bras.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : le curseur et le bouton rotatif conduisent le bras, puis l'anneau passe au rouge pendant l'apprentissage et au vert quand le bras rejoue le geste"></video>

## Matériel

- [curseur](../curseur.md) (Slider) ;
- [bouton rotatif](../boutons.md) (Rotary Button) et bouton carré (Keycap Button) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [module Servo](../servo.md) et deux servomoteurs, sur les sorties 1 et 2 ;
- [module Power](../power.md) avec son chargeur ;
- un bras en carton.

:::warning Éloigner les doigts

Au retour en mode LIBRE, le bras peut bouger d'un coup.

:::

## Montage

:::warning Module Power obligatoire

Le connecteur de la carte ne fournit pas assez de courant pour deux servomoteurs. Brancher le module Power sur la chaîne Jacdac, et son chargeur sur une prise, avant de lancer le programme (voir [Alimentation](../index.md#alimentation)). Si le module Power manque, le message `J05` s'affiche dans la console.

:::

[![La carte, le curseur, le bouton rotatif, le bouton carré, l'anneau de LED, le module Servo avec deux servomoteurs et le module Power sont sur un même câble. Mode LIBRE, en bleu : conduire le bras. Un appui passe en mode APPREND, en rouge : le bras retient le geste. Un appui, ou 10 secondes, passe en mode REJOUE, en vert : il refait le geste tout seul. Un appui ramène au mode LIBRE](/img/diagrams/jacdac-bras.svg)](pathname:///img/diagrams/jacdac-bras.svg)

1. Brancher les six modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Brancher le servomoteur de la base sur la **sortie 1** du module Servo, celui du bout du bras sur la **sortie 2**, et le chargeur sur le module Power.
3. Mettre le curseur au milieu et lancer le programme **sans rien accrocher** aux servomoteurs. Ils rejoignent 90 degrés, le milieu de leur course.
4. Fixer alors le bras, droit, sans forcer. Bouger lentement le curseur puis le bouton rotatif, pour vérifier que rien ne bloque.

## Essayer

1. **LIBRE**, anneau bleu : bouger le curseur et tourner le bouton rotatif pour conduire le bras. L'écran affiche les deux angles.
2. Placer le bras au début du geste, puis appuyer sur le bouton carré.
3. **APPREND**, anneau rouge : faire le geste. Appuyer sur le bouton carré pour finir ; au bout de 10 secondes, le bras passe tout seul au mode suivant.
4. **REJOUE**, anneau vert : le bras refait le geste, encore et encore.
5. Éloigner les doigts, puis appuyer sur le bouton carré : le bras revient en mode LIBRE, et le premier servomoteur rejoint d'un coup la position du curseur.

Finir le geste près de son point de départ : le bras n'aura pas à sauter d'un bout à l'autre quand il recommence.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-bras/main.py

```

**Dossier** : <LienSample id="communication/jacdac-bras" />.

## Comment ça marche

- `lire_commandes()` transforme la position du curseur en un angle de 0 à 180 degrés. Chaque cran du bouton rotatif ajoute ou retire 9 degrés (`DEGRES_PAR_CRAN`) à l'autre angle.
- En mode APPREND, les deux angles sont rangés dans `geste1` et `geste2` toutes les 100 ms (`PERIODE_MS`). Après 100 positions (`N`), le programme passe seul en mode REJOUE.
- Si rien n'a été retenu, le mode REJOUE est sauté.
- L'instant du tour suivant est fixé à l'avance : un tour trop long est rattrapé par les suivants, et le geste garde son rythme.
- L'écran est redessiné à chaque changement de mode, puis deux fois par seconde au plus.
- Une commande débranchée laisse son angle tel qu'il est.

## Pour aller plus loin

- Mettre `N` à 200 pour retenir un geste de 20 secondes.
- Rejouer le geste deux fois plus vite, en avançant `rang` de deux positions à chaque tour en mode REJOUE.
