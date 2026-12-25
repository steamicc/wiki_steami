---
title: 'Barrière de parking'
sidebar_label: 'Barrière de parking'
sidebar_position: 26
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : un servomoteur lève une barrière, et un capteur de lumière compte les voitures qui passent.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall Keycap keycap -->

# Barrière de parking

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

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
