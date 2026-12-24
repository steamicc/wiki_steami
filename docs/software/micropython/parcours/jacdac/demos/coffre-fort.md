---
title: Coffre-fort
sidebar_position: 3
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : trouver un code secret au bouton rotatif en écoutant le buzzer, puis ouvrir le coffre avec un aimant.'
---

<!-- cspell:ignore Jacdac jacdac -->

# Coffre-fort

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Le coffre a un code secret de trois chiffres, tiré au hasard. Le bouton rotatif sert de molette : tourner fait défiler les chiffres de 0 à 9 sur l'écran, et le buzzer fait un petit clic quand la molette passe sur le bon chiffre. Un appui sur la molette valide le chiffre ; une erreur remet tout le code à zéro. Une fois les trois chiffres trouvés, approcher l'aimant, qui sert de clé, du capteur d'aimant : le coffre s'ouvre, avec une animation verte et une mélodie. Un appui sur la molette relance une partie.

<video src="/img/software/jacdac/coffre-fort.webm" poster="/img/software/jacdac/coffre-fort.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : la molette fait défiler les chiffres, une erreur allume l'anneau en rouge, puis les trois chiffres sont trouvés et l'aimant ouvre le coffre"></video>

## Matériel

- [bouton rotatif](../boutons.md) (Rotary Button) ;
- [capteur d'aimant](../aimant.md) (Magnet Sensor) et un aimant ;
- [anneau de LED](../anneau.md) (RGB Ring).

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-coffre-fort/main.py

```

**Dossier** : <LienSample id="communication/jacdac-coffre-fort" />.

## Comment ça marche

- `position()` du bouton rotatif compte les crans depuis le démarrage, 20 par tour. Deux crans font un chiffre : `int(position) // 2 % 10` reste entre 0 et 9 quel que soit le nombre de tours.
- Le clic du bon chiffre est un son très court et aigu, `tone(3000, 10)` : il faut l'écouter, comme sur un vrai coffre.
- `was_pressed()` du bouton rotatif valide le chiffre. L'appel avant la partie oublie un appui plus ancien.
- `was_detected()` du capteur d'aimant dit si l'aimant est passé depuis la dernière lecture : il suffit de l'approcher un instant.
- `face('happy')` dessine un visage content sur l'écran à l'ouverture.

:::tip[Sans Jacdac, il faudrait…]

Câbler un codeur rotatif, qui demande deux broches et un suivi de ses impulsions pour compter les crans dans les deux sens, plus une broche pour son bouton, et un capteur à effet Hall sur une entrée analogique. Le bouton rotatif Jacdac compte ses crans lui-même, et le capteur d'aimant dit si l'aimant est passé.

:::

## Pour aller plus loin

- Passer à un code de quatre chiffres : remplacer par 4 chaque 3 qui compte les chiffres du code.
- Supprimer le clic pour un coffre plus difficile, ou ne le jouer qu'une fois sur deux.
