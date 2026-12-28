---
title: 'Barrière de parking'
sidebar_label: 'Barrière de parking'
sidebar_position: 26
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : un servomoteur lève une barrière, et un capteur de lumière compte les voitures qui passent.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall Keycap keycap -->

# Barrière de parking

![Une barrière rouge et blanche se lève devant une petite voiture ; un personnage tient un compteur](/img/software/jacdac/demo-barriere-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un appui sur le bouton carré lève la barrière et l'anneau passe du rouge au vert. Le capteur de lumière, posé au sol sous la barrière, voit passer la voiture, qui lui cache la lumière. La barrière redescend ensuite et l'écran compte une voiture de plus. Si une voiture s'arrête dessous, la barrière attend ; si elle arrive pendant la descente, la barrière remonte. Sans voiture, la barrière se referme au bout de 8 secondes.

<video src="/img/software/jacdac/barriere.webm" poster="/img/software/jacdac/barriere.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la barrière se lève, l'anneau passe au vert, une voiture cache le capteur de lumière, puis la barrière redescend et le compte augmente"></video>

## Matériel

- [bouton carré](../boutons.md) (Keycap Button) ;
- [capteur de lumière](../lumiere.md) (Light Sensor) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [module Servo](../servo.md) et un servomoteur sur sa sortie 1 ;
- [module Power](../power.md) avec son chargeur ;
- un bras en carton et une petite voiture.

Garder le capteur bien éclairé. Régler les angles `FERMEE` et `OUVERTE` selon le montage.

## Montage

:::warning Module Power obligatoire

Le connecteur de la carte ne fournit pas assez de courant pour un servomoteur. Brancher le module Power sur la chaîne Jacdac, et son chargeur sur une prise, avant de lancer le programme (voir [Alimentation](../index.md#alimentation)). Si le module Power manque, le message `J05` s'affiche dans la console.

:::

[![La carte, le bouton carré, le capteur de lumière, l'anneau de LED, le module Servo avec un servomoteur sur la sortie 1 et le module Power sont sur un même câble. La barrière est fermée, le capteur de lumière est au sol. Après un appui, elle monte et la voiture cache la lumière du capteur. La voiture passée, elle descend et le compteur augmente de 1](/img/diagrams/jacdac-barriere.svg)](pathname:///img/diagrams/jacdac-barriere.svg)

1. Brancher les cinq modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Brancher le servomoteur sur la **sortie 1** du module Servo, et le chargeur sur le module Power.
3. Lancer le programme **sans rien accrocher** au servomoteur, et garder les doigts loin de lui. Il rejoint l'angle 0 : c'est la barrière fermée.
4. Fixer alors le bras en carton, à l'horizontale, sans forcer. Vérifier avec un appui qu'il se lève sans rien toucher.
5. Poser le capteur de lumière au sol, sur le chemin de la voiture, dans un endroit bien éclairé.

## Essayer

1. Placer la voiture devant la barrière, mais pas sur le capteur.
2. Appuyer sur le bouton carré : la barrière monte, l'anneau devient vert et l'écran affiche « Passez ».
3. Faire passer la voiture sur le capteur, sans s'arrêter. La barrière redescend une demi-seconde après, et le compteur augmente de 1.
4. Recommencer en arrêtant la voiture sur le capteur : la barrière attend qu'elle parte.
5. Passer la main sur le capteur pendant la descente : un son grave se fait entendre et la barrière remonte.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-barriere/main.py

```

**Dossier** : <LienSample id="communication/jacdac-barriere" />.

## Comment ça marche

- `voiture_dessous()` est vrai quand la lumière tombe sous 60 % (`OMBRE`) de la lumière habituelle. Celle-ci est mesurée barrière fermée, en attendant un appui.
- `ouvrir()` et `fermer()` tournent le servomoteur de 5 degrés toutes les 30 ms (`PAS`) : la barrière se déplace peu à peu.
- `attendre_passage()` attend que la voiture soit arrivée puis repartie. Si aucune n'est venue au bout de `ATTENTE_MS`, elle renvoie `False` et rien n'est compté.
- `fermer()` surveille le capteur pendant la descente : si une voiture arrive, un son retentit, la barrière remonte, la compte, puis redescend.
- Au repos, le programme répète l'angle et la couleur : un module rebranché les reprend. Capteur débranché, la mesure vaut `nan` et aucune voiture n'est vue.

## Pour aller plus loin

- Mettre `PAS` à 1 pour une barrière plus lente.
- Faire un parking de cinq places : n'ouvrir que si `voitures` est inférieur à 5, et afficher « Complet » sinon.
