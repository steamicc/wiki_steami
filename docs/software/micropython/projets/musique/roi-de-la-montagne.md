---
title: Une mélodie qui accélère
sidebar_position: 5
description: "« Dans l'antre du roi de la montagne », de plus en plus vite et haut."
---

<!-- cspell:ignore activites projets Edvard -->

# Une mélodie qui accélère

« Dans l'antre du roi de la montagne », d'Edvard Grieg (1875), répète le même air, de plus en plus vite et de plus en plus haut. Le programme ne l'écrit qu'une fois, puis le joue trois fois en changeant deux nombres :

- **la hauteur** : multiplier une fréquence par 2 fait monter d'une octave ;
- **la vitesse** : après chaque phrase, la durée d'une croche est multipliée par 0,87.

![Hauteur des notes au fil du temps, sur 43 secondes : le même dessin revient trois fois, d'abord étalé sur 19 secondes et grave, puis plus haut et plus court, enfin très haut et resserré sur 8 secondes, avant les accords de la fin](/img/diagrams/roi-de-la-montagne.svg)

```python file=.external/micropython-steami-sample/examples/io/roi-de-la-montagne/main.py

```

**Dossier** : <LienSample id="io/roi-de-la-montagne" />.

Le programme s'arrête tout seul au bout de 43 secondes. Pour l'arranger à sa façon, changer `CROCHE_DEBUT` ou `ACCELERATION`, en haut du programme.

**En Arduino** : [Une mélodie qui accélère](/docs/software/arduino/projets/musique/roi-de-la-montagne).

**Pour comprendre** : [Buzzer](/docs/software/micropython/explorer/son/buzzer).
