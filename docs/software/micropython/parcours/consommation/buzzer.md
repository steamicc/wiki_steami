---
title: La consommation du buzzer
sidebar_position: 2
description: 'Un son coûte-t-il cher ? Cinq fréquences et trois durées.'
---

<!-- cspell:ignore activites projets -->

# La consommation du buzzer

Le programme mesure un témoin, buzzer muet, puis, pour 5 fréquences (de 200 à 4000 Hz) et 3 durées (200, 500 et 1000 ms), le courant moyen et l'écart au témoin (10 mesures, une toutes les 0,5 s, après 2 s de stabilisation). Pendant tout un essai, le buzzer joue des bips de la durée choisie, séparés d'autant de silence ; `steami.tone()` joue le son avec un timer matériel sans bloquer, et le programme mesure pendant que le son joue, stabilisation comprise.

La mesure ne vaut que sur batterie, **câble USB débranché**. Installer le programme sur la carte, la redémarrer, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/micropython/parcours/consommation)).

![Le témoin est mesuré buzzer muet. Le programme joue ensuite cinq fréquences, 200, 500, 1000, 2000 et 4000 hertz, chacune avec trois durées de bip : 200, 500 et 1000 millisecondes. Les bips alternent avec autant de silence. L’écart est la moyenne du cas moins celle du témoin.](/img/diagrams/parcours-consommation-buzzer.svg)

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : une série de bips de hauteurs et de durées différentes ; chaque résultat reste 2 s à l'écran et part sur la console. Un seul passage dure environ 2 min 45.

```python file=.external/micropython-steami-sample/examples/activites/battery-buzzer/main.py

```

**Dossier** : <LienSample id="activites/battery-buzzer" />.

**En Arduino** : [La consommation du buzzer](/docs/software/arduino/parcours/consommation/buzzer).
