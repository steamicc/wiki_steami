---
title: Un programme pour toutes les cartes
sidebar_position: 2
description: 'Le même programme sur V1a, V1b et V1c.'
---

<!-- cspell:ignore activites projets -->

# Un programme pour toutes les cartes

![Trois musiciens jouent la même partition au violon, au tambour et à la flûte](/img/software/explorer/carte-toutes-les-cartes-banniere.webp)

Ce programme écrit la révision dans la console et sur l'écran, puis dit si la carte mesure la distance :

<Blocs sample="carte/version" alt="Programme en blocs : au démarrage, effacer l'écran, écrire la version de la carte dans la console, afficher la version en titre, si la carte a la fonction distance, afficher le sous-titre « distance : oui », sinon « distance : non »" />

## Essayer

[![Le même programme lit la température avec le BME280 sur une V1c, avec le WSEN-HIDS sur une V1a ou une V1b](/img/diagrams/avance-carte-toutes.svg)](pathname:///img/diagrams/avance-carte-toutes.svg)

1. Lancer le programme. Sur une V1c, la console écrit la ligne `[STeaMi] Board V1c (…)`, au démarrage de l'écran, puis `V1c`.
2. Regarder l'écran : la version est en titre, avec « distance : oui » en dessous.
3. Dans le bloc <Selon vittascience="[STeaMi] la carte a la fonction …" makecode="la carte a la fonction …" />, choisir **lumière** au lieu de **distance**, et changer de même les deux textes, puis relancer. Sur une V1c, l'écran affiche « non » : elle n'a pas de capteur de lumière.

Au premier lancement, l'écran d'une V1c montre :

![Écran rond de 240 pixels d'une V1c : V1c en titre, « distance : oui » en bas](/img/software/blocs/carte-version-v1c.webp)

## La forme commune

Un bloc de capteur démarre de lui-même sa fonction à sa première lecture. <Selon vittascience="[Capteur] démarrer …" makecode="démarrer : …" /> la démarre à l'avance, et <Selon vittascience="[Capteur] … : prêt" makecode="… : prêt" /> la démarre aussi, puis renvoie vrai si son composant a répondu, faux sinon : un programme peut ainsi tester une fonction avant de s'en servir. Ces deux blocs, dans <Selon vittascience="Capteurs › STeaMi" makecode="Capteurs › plus" />, correspondent à `begin()` des classes MicroPython (voir [La forme commune en MicroPython](/docs/software/micropython/explorer/avance/carte/classes#la-forme-commune)).

## Quel composant pour quelle fonction

<Vittascience>

Les blocs des capteurs affichent le nom du composant de la carte pour laquelle l'éditeur est ouvert : **[BME280] humidité** pour une V1c, **[WSEN_HIDS] humidité** pour une V1a ou une V1b. L'éditeur s'ouvre pour une V1c ; pour une V1a ou une V1b, ouvrir [l'éditeur pour une V1a](https://vittascience.steami.cc/steami/?board=v1a) ou [pour une V1b](https://vittascience.steami.cc/steami/?board=v1b). Les blocs du capteur de lumière, de couleur et de gestes (**[APDS9960] …**) n'apparaissent que pour ces deux révisions. Le programme, lui, ne dépend pas de ce choix : le même bloc lit le bon capteur sur les trois révisions. Le tableau des composants utilisés pour chaque fonction et chaque révision est dans [Quel composant pour quelle fonction](/docs/software/micropython/explorer/avance/carte/classes#quel-composant-pour-quelle-fonction), en MicroPython.

</Vittascience>

<MakeCode>

Les blocs des capteurs portent le nom de la mesure, pas celui du composant : **humidité relative (%)** lit le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b. Les blocs de lumière, de couleur et de gestes sont dans **Capteurs › plus**, et ne servent que sur ces deux révisions. Le tableau des composants utilisés pour chaque fonction et chaque révision est dans [Quel composant pour quelle fonction](/docs/software/micropython/explorer/avance/carte/classes#quel-composant-pour-quelle-fonction), en MicroPython.

</MakeCode>

## Quand une fonction manque

Un bloc de capteur absent de la carte n'arrête pas le programme : il renvoie 0, et la console l'explique une fois, en anglais.

<Vittascience>

Un programme écrit pour une V1a ou une V1b avec le bloc **[APDS9960] lumière ambiante** écrit, lancé sur une V1c :

```text
[STeaMi] Light: this STeaMi is a V1c, it has no light sensor (APDS-9960 is on V1a/V1b only). read() will return 0. (E20)
```

</Vittascience>

<MakeCode>

Un programme écrit pour une V1a ou une V1b avec le bloc **lumière ambiante** écrit, lancé sur une V1c :

```text
[STeaMi] SteamiLight: this STeaMi is a V1c, it has no light sensor (APDS-9960 is on V1a/V1b only). read() will return 0. (E20)
```

</MakeCode>

Pour ne pas afficher ce 0 comme une vraie mesure, tester d'abord <Selon vittascience="[STeaMi] la carte a la fonction lumière" makecode="la carte a la fonction lumière" />.

## Aller plus loin : les drivers partagés

Les blocs couvrent l'usage courant de chaque capteur. Une mesure ou un réglage qu'ils n'offrent pas, comme la plage de mesure du gyroscope, passe par le pilote du composant, en MicroPython : voir [Aller plus loin : les drivers partagés](/docs/software/micropython/explorer/avance/carte/pilotes-partages).
