---
title: Calibrer le microphone
sidebar_position: 4
description: "Comparer le niveau à celui d'un sonomètre."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Calibrer le microphone

Comparer le niveau du microphone à celui d'un sonomètre, corriger l'écart, puis vérifier : c'est la [démarche](/docs/software/arduino/parcours/calibrer#demarche) commune aux quatre capteurs. Le croquis des élèves n'écrit rien sur la carte : la correction disparaît quand il s'arrête (voir [Calibrer les capteurs](/docs/software/arduino/parcours/calibrer)).

**Ce que mesure le capteur** : le microphone IMP34DT05 donne une estimation du niveau sonore, en dB SPL, calculée d'après la sensibilité de sa fiche technique, sans étalonnage (voir [Ce que vaut l'estimation](/docs/software/arduino/explorer/son/microphone/niveau#ce-que-vaut-lestimation)).

**Pourquoi il se trompe** : la sensibilité réelle d'un microphone s'écarte de quelques dB de celle de la fiche technique.

**La référence** : un sonomètre ; une application de téléphone suffit, souvent en dB(A).

![Un haut-parleur joue un son devant la carte et un sonomètre, posés l’un contre l’autre. La carte lit 86 dB en moyenne, le sonomètre 82 dB : l’écart est de 4 dB. Avec un son plus fort, la carte lit 96 dB et affiche 96 − 4 = 92 dB.](/img/diagrams/parcours-calibrer-microphone.svg)

**Matériel** : une carte, V1a, V1b ou V1c, un sonomètre et un haut-parleur qui joue un bruit filtré sur un tiers d'octave autour de 1 kHz (un générateur de bruit en ligne en produit). Autour de 1 kHz, la pondération A du sonomètre change ce son de moins de 1 dB. Éviter un son pur : les réflexions de la salle changent son niveau de plusieurs dB à quelques centimètres près. Le son doit dépasser d'au moins 15 dB le bruit de la salle, et le téléphone doit être tout contre le microphone de la carte.

## Mesurer un son de référence {#microphone-mesurer}

Le croquis affiche le niveau toutes les 200 ms. Jouer le son, puis appuyer sur **MENU** : le croquis fait la moyenne du niveau pendant 5 secondes, sans changer le son. L'écran propose ensuite cette moyenne, que **A** (−1 dB) et **B** (+1 dB) amènent au niveau lu sur le sonomètre ; **MENU** le valide. Le croquis affiche l'écart, mesure − référence.

**En MicroPython** : [Calibrer le microphone](/docs/software/micropython/parcours/calibrer/microphone).

```cpp file=.external/arduino-steami-sample/examples/activites/calibration-microphone/calibration-microphone.ino

```

<EssayerExemple id="activites/calibration-microphone" source="sample" />

## Corriger le niveau {#microphone-corriger}

L'écran affiche ensuite en continu le niveau mesuré et le niveau corrigé, mesure − écart. **MENU** refait la mesure.

## Vérifier avec un autre son {#microphone-verifier}

Changer le volume du haut-parleur, de 10 à 20 dB : le niveau corrigé doit suivre le sonomètre. Un son grave ou aigu s'en écarte davantage, à cause de la pondération A du sonomètre et de la réponse du microphone. Les niveaux restent des estimations : ils ne remplacent pas un sonomètre étalonné.

:::tip Au lycée

L'échelle des décibels est logarithmique : 20 dB de plus, c'est une pression acoustique 10 fois plus grande, et 6 dB de plus, à peu près 2 fois plus grande. Un écart constant en dB correspond donc à un facteur constant sur la pression : c'est bien un gain, que le logarithme transforme en décalage.

:::

## Un exemple mesuré {#microphone-exemple}

Sur une V1c, un étalonnage fait le 2 décembre 2026 a pris pour référence le sonomètre d'un téléphone, réglé en dB(A) et posé à côté du microphone. La source était un bruit blanc filtré en bande de tiers d'octave autour de 1 kHz, joué par un haut-parleur : dans cette bande, la pondération A change le niveau de moins de 1 dB, et les dB(A) du sonomètre se comparent donc aux dB SPL non pondérés de la carte. Avant l'étalonnage, la carte lisait de 86,5 à 86,8 dB SPL pour 82,5 dB(A) au sonomètre : elle surestimait le niveau d'environ 4 dB. Un décalage de −3,95 dB, l'écart entre la référence et la moyenne mesurée pendant l'étalonnage, a été enregistré comme [calibration `mi`](/docs/software/arduino/explorer/son/microphone/reglages#le-décalage-et-la-calibration). À la vérification, après relecture de la zone de configuration, la carte lisait 82,2 dB SPL pour 82,5 dB(A).

Lors de cet étalonnage, un son pur de 1 kHz a donné un écart faux de 9 dB, à cause des réflexions de la pièce. Un bruit large bande, comme un bruit rose, ne convient pas non plus avec un sonomètre réglé en dB(A) : la pondération A en atténue les graves, que la carte compte en entier.

## Enregistrer la calibration du microphone {#microphone-enseignant}

Pour l'enseignant : l'exemple [`calibrate_microphone`](/docs/software/arduino/reference/exemples/steami-config/calibrations#calibrate_microphone) de la bibliothèque STeaMi fait la même mesure pendant 5 secondes et enregistre l'écart sur la carte (clé `mi`). Le niveau lu sur le sonomètre s'écrit dans le croquis avant de le téléverser. La classe `SteamiMicrophone` applique ensuite cette correction d'elle-même.
