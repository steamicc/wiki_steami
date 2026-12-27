---
title: Coffre-fort
sidebar_position: 3
description: 'Démo Jacdac sur la carte STeaMi en Arduino : trouver un code secret au bouton rotatif en écoutant le buzzer, puis ouvrir le coffre avec un aimant.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac -->

# Coffre-fort

![Un personnage écoute le cadran d'un coffre-fort au stéthoscope ; un autre attend avec un aimant](/img/software/jacdac/demo-coffre-fort-banniere.webp)

Le coffre a un code secret de trois chiffres, tiré au hasard. Le bouton rotatif sert de molette : tourner fait défiler les chiffres de 0 à 9 sur l'écran, et le buzzer fait un petit clic quand la molette passe sur le bon chiffre. Un appui sur la molette valide le chiffre ; une erreur remet tout le code à zéro. Une fois les trois chiffres trouvés, approcher l'aimant, qui sert de clé, du capteur d'aimant : le coffre s'ouvre, avec une animation verte et une mélodie. Un appui sur la molette relance une partie.

<video src="/img/software/jacdac/coffre-fort.webm" poster="/img/software/jacdac/coffre-fort.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : la molette fait défiler les chiffres, une erreur allume l'anneau en rouge, puis les trois chiffres sont trouvés et l'aimant ouvre le coffre"></video>

## Matériel

- [bouton rotatif](../boutons.md) (Rotary Button) ;
- [capteur d'aimant](../aimant.md) (Magnet Sensor) et un aimant ;
- [anneau de LED](../anneau.md) (RGB Ring).

## Montage

[![La carte, le bouton rotatif, le capteur d'aimant et l'anneau de LED sont sur un même câble. Tourner jusqu'au clic, appuyer pour garder le chiffre, recommencer jusqu'au troisième, puis approcher l'aimant : le coffre s'ouvre. Une erreur ramène au premier chiffre](/img/diagrams/jacdac-coffre-fort.svg)](pathname:///img/diagrams/jacdac-coffre-fort.svg)

1. Brancher les trois modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser l'aimant à part, loin du capteur : c'est la clé, elle ne sert qu'à la fin.
3. Lancer le croquis. Si l'écran affiche « Brancher : » et le nom d'un module, vérifier le câble de ce module.

## Jouer

1. Au départ, l'écran affiche « Chiffre 1 » et trois tirets à la place du code. Se mettre au calme : le clic est très court.
2. Tourner la molette lentement. Le chiffre de l'écran change tous les deux crans et une LED orange tourne sur l'anneau. Un petit clic signale le bon chiffre.
3. S'arrêter sur ce chiffre et appuyer sur la molette. Un bip le confirme et il s'inscrit dans le code.
4. Chercher de même les deux autres chiffres. Un chiffre peut revenir plusieurs fois.
5. En cas d'erreur, l'anneau devient rouge, un son grave retentit et le code s'efface de l'écran. Le code secret, lui, reste le même : refaire les chiffres déjà trouvés.
6. Quand l'écran affiche « Approcher la clé », passer l'aimant devant le capteur. L'écran affiche « OUVERT ! » et une mélodie joue. Appuyer sur la molette pour chercher un nouveau code.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-coffre-fort/jacdac-coffre-fort.ino

```

<EssayerExemple id="communication/jacdac-coffre-fort" source="sample" />

## Comment ça marche

- `position()` du bouton rotatif compte les crans depuis le démarrage, 20 par tour. Deux crans font un chiffre : `reste(crans, 20) / 2` reste entre 0 et 9 quel que soit le nombre de tours. En C++, le reste d'un nombre négatif est négatif : la fonction `reste()` le ramène au-dessus de 0, pour une molette tournée à l'envers.
- Le code est tiré au premier geste du joueur, avec l'heure de ce geste comme graine (`randomSeed(micros())`). Au démarrage de la carte, `micros()` varie peu, et le code serait souvent le même.
- Le clic du bon chiffre est un son très court et aigu, `tone(SPEAKER, 3000, 10)` : il faut l'écouter, comme sur un vrai coffre.
- `wasPressed()` du bouton rotatif valide le chiffre. L'appel avant la partie oublie un appui plus ancien.
- `wasDetected()` du capteur d'aimant dit si l'aimant est passé depuis la dernière lecture : il suffit de l'approcher un instant.
- `face(SteamiFace::HAPPY, STEAMI_GREEN)` dessine un visage content sur l'écran à l'ouverture.

:::tip[Sans Jacdac, il faudrait…]

Câbler un codeur rotatif, qui demande deux broches et un suivi de ses impulsions pour compter les crans dans les deux sens, plus une broche pour son bouton, et un capteur à effet Hall sur une entrée analogique. Le bouton rotatif Jacdac compte ses crans lui-même, et le capteur d'aimant dit si l'aimant est passé.

:::

## Pour aller plus loin

- Passer à un code de quatre chiffres : mettre `NB_CHIFFRES` à 4 et ajouter un tiret au texte `Code : _ _ _`.
- Supprimer le clic pour un coffre plus difficile, ou ne le jouer qu'une fois sur deux.
