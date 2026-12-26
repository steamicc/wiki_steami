---
title: Interrupteur à claquement
sidebar_position: 7
description: "Taper dans les mains allume la LED, recommencer l'éteint."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Interrupteur à claquement

Allumer et éteindre une lumière en tapant dans ses mains.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance l'interrupteur dans la page.

## Essayer

[![Un claquement dépasse 80 dB : la LED s'allume. Pendant 0,3 seconde, le bruit est ignoré : l'écho ne compte pas. Le claquement suivant éteint la LED](/img/diagrams/projet-claquement.svg)](pathname:///img/diagrams/projet-claquement.svg)

1. Taper une fois dans ses mains, près de la carte : la LED bleue s'allume.
2. Taper encore : elle s'éteint.
3. S'éloigner peu à peu. Jusqu'à quelle distance la carte entend-elle ?

## À l'écran

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CLAQUEMENTS en haut, OFF en grands caractères gris, puis Nombre : 0 et Applaudir en gris](/img/software/micropython/activites/clap-led-v1b.webp)

</Release>
<Release releases="v1c">

<video src="/img/software/micropython/projets/clap-led-video.webm" poster="/img/software/micropython/projets/clap-led-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : quatre claquements de mains ; à chacun, la LED bleue change d'état, ON ou OFF s'affiche et le nombre augmente"></video>

</Release>
</ReleaseTabs>

ON ou OFF, selon l'état de la LED, et le nombre de claquements entendus.

## Le programme

```python file=.external/micropython-steami-sample/examples/activites/clap-led/main.py simuler consigne="Appuyer sur Taper dans les mains : la LED s'allume. Recommencer pour l'éteindre."

```

## Comprendre le programme

- **Comment la carte reconnaît-elle un claquement ?** Elle mesure le bruit par tranches très courtes, de 10 millisecondes. Une tranche de plus de 80 dB (`CLAP_DB`) compte comme un claquement.
- **Pourquoi ignorer le bruit ensuite ?** L'écho d'un claquement peut dépasser 80 dB lui aussi. Pendant 0,3 seconde (`HOLD_OFF_MS`), le bruit est ignoré : un claquement ne compte qu'une fois.
- **La LED change toute seule ?** La pièce est bruyante : augmenter `CLAP_DB`. **Elle ne réagit pas ?** Se rapprocher, ou diminuer `CLAP_DB`.

**Dossier** : <LienSample id="activites/clap-led" />.

**En Arduino** : [Interrupteur à claquement](/docs/software/arduino/projets/objets/clap-led).

**Pour comprendre** : [Compter des claquements](/docs/software/micropython/explorer/son/microphone/claquements).
