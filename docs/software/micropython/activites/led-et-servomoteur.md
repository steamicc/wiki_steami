---
title: LED et servomoteur
sidebar_position: 1
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites -->

# LED et servomoteur

Trois petits programmes sans bibliothèque de capteur : les LED de la carte et un servomoteur branché sur le connecteur edge.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Allumer les LED une fois {#led-basic-toggle}

Le programme allume les trois LED de la carte l'une après l'autre, une seule fois : bleue, rouge puis verte, une demi-seconde chacune, avec `steami.Led`. Les trois LED sont éteintes à la fin, même si le programme est interrompu. Pour revoir la séquence, relancer le programme, ou appuyer sur RESET quand il est installé sur la carte.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED bleue, rouge et verte s'allument chacune une demi-seconde, puis tout reste éteint. Rien ne s'affiche à l'écran ni dans la console.

`steami.Led` désigne les LED par leur nom (`Led.RED`, `Led.GREEN`, `Led.BLUE`) : en MicroPython, `pyb.LED(1)` est la rouge, alors qu'en Arduino `LED1` est la bleue, et le nom évite la confusion (voir [LEDs](../io#leds)).

```python file=.external/micropython-steami-sample/examples/activites/led-basic-toggle/main.py

```

**Dossier** : <LienSample id="activites/led-basic-toggle" />.

**En Arduino** : [Allumer les LED une fois](../../arduino/activites/led-et-servomoteur#led-basic-toggle).

## Faire clignoter les LED {#led-blink}

Le programme fait clignoter en boucle chaque LED seule (rouge, verte, bleue), puis chaque paire (rouge et verte, rouge et bleue, verte et bleue), puis les trois ensemble. Chaque étape dure une seconde : une demi-seconde allumée, une demi-seconde éteinte.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche « LED Allumée(s) » et, au centre, la ou les couleurs allumées (« - LED Rouge »…, puis « Toutes les LEDs »). Sur une V1a ou une V1b, « Allumée » s'affiche sans accent.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : LED Allumée(s) au centre et, en dessous, - LED Bleu](/img/software/micropython/activites/led-blink-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : LED Allumée(s) au centre et, en dessous, Toutes les LEDs](/img/software/micropython/activites/led-blink-v1c.png)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/led-blink/main.py

```

**Dossier** : <LienSample id="activites/led-blink" />.

**En Arduino** : [Faire clignoter les LED](../../arduino/activites/led-et-servomoteur#led-blink).

## Balayage d'un servomoteur {#pwm-servo-sweep}

Le programme balaie le servomoteur de −90° à +90° par pas de 10° (0,3 s entre deux angles), revient à −90° et le ramène au centre (0°). Un servomoteur standard attend une impulsion toutes les 20 ms (50 Hz) : 1 ms pour −90°, 1,5 ms pour 0° et 2 ms pour +90°. P0 n'a pas de canal de timer, et le Timer 1 sert au buzzer : le module `servo.py`, à côté de `main.py`, produit les impulsions par interruptions du Timer 2, sur n'importe quelle broche, comme la bibliothèque `Servo` d'Arduino. Le servomoteur est relâché à la fin, même si le programme est interrompu. Le test tourne une fois : relancer le programme, ou appuyer sur RESET, pour le rejouer.

**Matériel** : une carte (V1a, V1b ou V1c), un servomoteur et une alimentation 5 V externe pour le servomoteur. Signal sur P0 (`SERVO_BROCHE` dans `main.py`) ; la masse du servomoteur et celle de l'alimentation sont reliées au GND de la carte. Le [connecteur edge](/docs/hardware/pin-mapping/edge-connector) ne fournit que du 3,3 V (3V3), trop peu pour la plupart des servomoteurs.

**Ce qu'on observe** : la console donne chaque angle et son rapport cyclique (`Angle :  -90° (rapport cyclique : 5.0 %)`, de 5,0 % à 10,0 %), puis `✓ Test réussi!`. Le servomoteur tourne d'un bout à l'autre, revient, puis se centre.

En cas de servomoteur immobile ou tremblant, vérifier l'alimentation 5 V (un servomoteur tire des pointes de courant), la masse commune et le câblage du signal.

```python file=.external/micropython-steami-sample/examples/activites/pwm-servo-sweep/main.py

```

**Dossier** : <LienSample id="activites/pwm-servo-sweep" />.

**En Arduino** : [Balayage d'un servomoteur](../../arduino/activites/led-et-servomoteur#pwm-servo-sweep).
