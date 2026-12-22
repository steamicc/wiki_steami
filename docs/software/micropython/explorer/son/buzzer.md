---
title: Buzzer
sidebar_position: 1
---

<!-- cspell:ignore frequence duree -->

Le buzzer de la carte (un transducteur électromagnétique, sur la broche `SPEAKER`) se pilote avec deux fonctions de la couche `steami`, les mêmes qu'en Arduino :

- `tone(frequence)` joue un signal carré à cette fréquence, en hertz, jusqu'au prochain `tone()` ou `no_tone()` ;
- `tone(frequence, duree_ms)` s'arrête seul au bout de cette durée, en millisecondes, **sans bloquer** : le programme continue pendant le son ;
- `no_tone()` coupe le son ; une fréquence de 0 ou moins le coupe aussi.

Un nouveau `tone()` remplace le son en cours et sa durée. Pour enchaîner des notes, attendre la fin de chacune avec `sleep_ms()` avant la suivante :

```python file=.external/micropython-steami-sample/examples/io/au-clair-de-la-lune/main.py

```

**Dossier** : <LienSample id="io/au-clair-de-la-lune" />.

Le bloc `try` … `finally` coupe le buzzer même si le programme est interrompu par Ctrl-C ou par **Arrêter**. Depuis la PR [#506](https://github.com/steamicc/micropython-steami-lib/pull/506) de micropython-steami-lib, l'arrêt d'une note jouée avec une durée ne coupe jamais la note suivante, même s'il arrive en retard (voir [Les règles des callbacks](/docs/software/micropython/explorer/avance/timers#les-règles-des-callbacks)).

Le simulateur de STeaMi Python fait entendre le buzzer sans carte (voir [Écouter le buzzer](../../outils/steami-python/simulateur/capteurs-boutons.md#écouter-le-buzzer)).

## Une mélodie qui accélère {#roi-de-la-montagne}

« Dans l'antre du roi de la montagne », d'Edvard Grieg (1875), répète le même air, de plus en plus vite et de plus en plus haut. Le programme ne l'écrit qu'une fois, puis le joue trois fois en changeant deux nombres :

- **la hauteur** : multiplier une fréquence par 2 fait monter d'une octave ;
- **la vitesse** : après chaque phrase, la durée d'une croche est multipliée par 0,87.

![Hauteur des notes au fil du temps, sur 43 secondes : le même dessin revient trois fois, d'abord étalé sur 19 secondes et grave, puis plus haut et plus court, enfin très haut et resserré sur 8 secondes, avant les accords de la fin](/img/diagrams/roi-de-la-montagne.svg)

```python file=.external/micropython-steami-sample/examples/io/roi-de-la-montagne/main.py

```

**Dossier** : <LienSample id="io/roi-de-la-montagne" />.

Le programme s'arrête tout seul au bout de 43 secondes. Pour l'arranger à sa façon, changer `CROCHE_DEBUT` ou `ACCELERATION`, en haut du programme.

**En Arduino** : [Une mélodie qui accélère](../../../arduino/explorer/son/buzzer.md#roi-de-la-montagne).

## Le timer du buzzer

Le buzzer est piloté en PWM par le canal 4 du timer 1 du microcontrôleur, créé au premier `tone()` (voir [buzzer.py](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/steami/buzzer.py)). Les broches P7 et P11 du connecteur passent par le même timer : ne pas utiliser `tone()` en même temps qu'un PWM sur ces broches (voir [Sortie PWM](/docs/software/micropython/explorer/broches/connecteur#sortie-pwm)).
