---
title: LEDs
sidebar_position: 1
description: Allumer, mélanger et faire clignoter les couleurs de la LED de la carte STeaMi en MicroPython.
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

![Trois projecteurs, rouge, vert et bleu, se mélangent au-dessus d'un personnage émerveillé](/img/software/explorer/leds-banniere.webp)

<TOCInline toc={toc} />

La classe `Led` de la couche `steami` pilote la LED RGB, sur les trois releases :

```python file=.external/micropython-steami-lib/lib/steami/examples/led.py

```

## Essayer

[![La LED RGB, sous l'écran, et ses mélanges : rouge et vert donnent du jaune, vert et bleu du cyan, rouge et bleu du magenta, les trois du blanc](/img/diagrams/commandes-leds.svg)](pathname:///img/diagrams/commandes-leds.svg)

1. Lancer le programme. La LED, sous l'écran, s'allume en rouge, en vert puis en bleu, 500 ms chaque fois. La console écrit `red`, `green`, `blue`. La LED est très lumineuse : ne pas la regarder de près.
2. Suivre les mélanges sur le schéma : `yellow` (rouge et vert), `cyan` (vert et bleu), `magenta` (rouge et bleu), puis `white` (les trois).
3. Après le blanc, la LED bleue clignote trois fois, avec `toggle()`, puis tout recommence.
4. Arrêter le programme avec Ctrl+C : la LED s'éteint.

## Comment ça marche

Trois méthodes pilotent les couleurs :

- `on(couleur)` allume une couleur, et laisse les deux autres comme elles sont : deux couleurs allumées ensemble se mélangent (le rouge et le vert donnent du jaune, les trois du blanc) ;
- `off(couleur)` éteint une couleur, et `off()` éteint les trois ;
- `toggle(couleur)` allume une couleur éteinte, ou éteint une couleur allumée.

Les couleurs se nomment `Led.RED`, `Led.GREEN` et `Led.BLUE`, qui valent les textes `"RED"`, `"GREEN"` et `"BLUE"` ; un autre nom lève une erreur `ValueError`. Chaque couleur est allumée ou éteinte, sans intensité. `Led` n'a pas de `begin()` : créer l'objet ne touche pas à la carte, et le premier appel sur une couleur met sa broche en sortie. Tous les objets `Led` pilotent les mêmes trois broches.

## Avec les broches

La LED RGB et la LED bleue Bluetooth se pilotent aussi avec `machine.Pin`, en sortie. Elles sont actives à l'état haut : `value(1)` ou `on()` allume, `value(0)` ou `off()` éteint.

| Nom de broche | LED                  | Broche du STM32WB55 |
| ------------- | -------------------- | ------------------- |
| `LED_RED`     | LED RGB, canal rouge | PC12                |
| `LED_GREEN`   | LED RGB, canal vert  | PC11                |
| `LED_BLUE`    | LED RGB, canal bleu  | PC10                |
| `LED_BLE`     | LED bleue Bluetooth  | PH3                 |

Ce programme fait passer la LED du rouge au vert puis au bleu, et écrit la couleur dans la console :

```python run
# Fait clignoter la LED RGB en rouge, vert puis bleu.
from machine import Pin
from time import sleep_ms

rouge = Pin("LED_RED", Pin.OUT)
vert = Pin("LED_GREEN", Pin.OUT)
bleu = Pin("LED_BLUE", Pin.OUT)

while True:
    rouge.on()
    print("Rouge")
    sleep_ms(500)
    rouge.off()
    vert.on()
    print("Vert")
    sleep_ms(500)
    vert.off()
    bleu.on()
    print("Bleu")
    sleep_ms(500)
    bleu.off()
```

Le programme suivant affiche les sept couleurs que donnent les trois canaux de la LED RGB, allumés ou éteints :

```python file=.external/micropython-steami-sample/examples/io/sept-couleurs/main.py

```

**Dossier** : <LienSample id="io/sept-couleurs" />.

Les broches des LEDs ne sont reliées à aucun canal de timer du STM32WB55 : `machine.PWM` les refuse, et l'intensité de chaque canal ne se règle pas. Le firmware nomme aussi les trois canaux `LED1` (rouge), `LED2` (vert) et `LED3` (bleu) : ce sont les LEDs du module `pyb`, `pyb.LED(1)` à `pyb.LED(3)`, avec `on()`, `off()` et `toggle()`.

Pour faire clignoter une LED pendant que le programme fait autre chose, utiliser un timer : voir l'exemple de [`machine.Timer`](/docs/software/micropython/explorer/avance/timers#machinetimer).

## Allumer les LED une fois {#led-basic-toggle}

Le programme allume les trois LED de la carte l'une après l'autre, une seule fois : bleue, rouge puis verte, une demi-seconde chacune, avec `steami.Led`. Les trois LED sont éteintes à la fin, même si le programme est interrompu. Pour revoir la séquence, relancer le programme, ou appuyer sur RESET quand il est installé sur la carte.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED bleue, rouge et verte s'allument chacune une demi-seconde, puis tout reste éteint. Rien ne s'affiche à l'écran ni dans la console.

`steami.Led` désigne les LED par leur nom (`Led.RED`, `Led.GREEN`, `Led.BLUE`) : en MicroPython, `pyb.LED(1)` est la rouge, alors qu'en Arduino `LED1` est la bleue, et le nom évite la confusion.

```python file=.external/micropython-steami-sample/examples/activites/led-basic-toggle/main.py

```

**Dossier** : <LienSample id="activites/led-basic-toggle" />.

**En Arduino** : [Allumer les LED une fois](/docs/software/arduino/explorer/led-boutons/leds#led-basic-toggle).

## Faire clignoter les LED {#led-blink}

Le programme fait clignoter en boucle chaque LED seule (rouge, verte, bleue), puis chaque paire (rouge et verte, rouge et bleue, verte et bleue), puis les trois ensemble. Chaque étape dure une seconde : une demi-seconde allumée, une demi-seconde éteinte.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche « LED Allumée(s) » et, au centre, la ou les couleurs allumées (« - LED Rouge »…, puis « Toutes les LEDs »). Sur une V1a ou une V1b, « Allumée » s'affiche sans accent.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : LED Allumée(s) au centre et, en dessous, - LED Bleu](/img/software/micropython/activites/led-blink-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : LED Allumée(s) au centre et, en dessous, Toutes les LEDs](/img/software/micropython/activites/led-blink-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/led-blink/main.py

```

**Dossier** : <LienSample id="activites/led-blink" />.

**En Arduino** : [Faire clignoter les LED](/docs/software/arduino/explorer/led-boutons/leds#led-blink).

<a id="pwm-servo-sweep"></a>Le balayage d'un servomoteur branché sur le connecteur edge a sa propre page : [Servomoteur](/docs/software/micropython/apprendre/montages/servomoteur#pwm-servo-sweep).
