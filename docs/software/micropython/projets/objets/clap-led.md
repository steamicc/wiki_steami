---
title: Interrupteur à claquement
sidebar_position: 7
description: "Taper dans les mains allume la LED, recommencer l'éteint."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Interrupteur à claquement

Chaque claquement de mains allume ou éteint la LED bleue. Le microphone mesure le son sur des fenêtres courtes de 10 ms : un claquement, son fort de quelques millisecondes, ressort du bruit de fond. Une fenêtre plus forte que 80 dB SPL (`CLAP_DB`, testé avec `is_loud()`) compte comme un claquement. Ensuite, le programme ignore le son pendant 300 ms (`HOLD_OFF_MS`), pour que l'écho du même claquement ne compte pas deux fois.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : un claquement de mains près de la carte allume la LED bleue, le suivant l'éteint. L'écran montre ON ou OFF et le nombre de claquements. Dans une pièce bruyante, monter `CLAP_DB` ; pour un claquement lointain, le baisser.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CLAQUEMENTS en haut, OFF en grands caractères gris, puis Nombre : 0 et Applaudir en gris](/img/software/micropython/activites/clap-led-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CLAQUEMENTS en haut, OFF en grands caractères gris, puis Nombre : 0 et Taper des mains en gris](/img/software/micropython/activites/clap-led-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/clap-led/main.py

```

**Dossier** : <LienSample id="activites/clap-led" />.

**En Arduino** : [Interrupteur à claquement](/docs/software/arduino/projets/objets/clap-led).

**Pour comprendre** : [Compter des claquements](/docs/software/micropython/explorer/son/microphone/claquements).
