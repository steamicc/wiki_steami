---
title: Interrupteur à claquement
sidebar_position: 7
description: "Taper dans les mains allume la LED, recommencer l'éteint."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Interrupteur à claquement

Allumer et éteindre une lumière en tapant dans ses mains.

**Matériel** : la carte seule.

## Essayer

[![Un claquement dépasse 80 dB : la LED s'allume. Pendant 0,3 seconde, le bruit est ignoré : l'écho ne compte pas. Le claquement suivant éteint la LED](/img/diagrams/projet-claquement.svg)](pathname:///img/diagrams/projet-claquement.svg)

1. Taper une fois dans ses mains, près de la carte : la LED bleue s'allume.
2. Taper encore : elle s'éteint.
3. S'éloigner peu à peu. Jusqu'à quelle distance la carte entend-elle ?

## À l'écran

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CLAQUEMENTS en haut, OFF en grands caractères, puis Nombre : 0 et Taper des mains](/img/software/arduino/activites/clap-led-v1c.webp)

</Release>
</ReleaseTabs>

ON ou OFF, selon l'état de la LED, et le nombre de claquements entendus.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/activites/clap-led/clap-led.ino

```

<EssayerExemple id="activites/clap-led" source="sample" />

## Comprendre le croquis

- **Comment la carte reconnaît-elle un claquement ?** Elle mesure le bruit par tranches très courtes, de 10 millisecondes. Une tranche de plus de 80 dB (`CLAP_DB`) compte comme un claquement.
- **Pourquoi ignorer le bruit ensuite ?** L'écho d'un claquement peut dépasser 80 dB lui aussi. Pendant 0,3 seconde (`HOLD_OFF_MS`), le bruit est ignoré : un claquement ne compte qu'une fois.
- **La LED change toute seule ?** La pièce est bruyante : augmenter `CLAP_DB`. **Elle ne réagit pas ?** Se rapprocher, ou diminuer `CLAP_DB`.

**En MicroPython** : [Interrupteur à claquement](/docs/software/micropython/projets/objets/clap-led).

**Pour comprendre** : [Compter des claquements](/docs/software/arduino/explorer/son/microphone/claquements).
