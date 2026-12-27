---
title: Mémoire, timers et veille
sidebar_position: 12
sidebar_label: Aller plus loin
description: 'Trouver quoi faire quand un programme grossit : mémoire, timers, veille, plusieurs tâches.'
---

import TOCInline from '@theme/TOCInline';
import outils from '@site/outils-arduino.json';

<!-- cspell:ignore newlib mallinfo malloc rodata lightsleep deepsleep delai asyncio -->

# Mémoire, timers et veille

Cette page rassemble ce qui sert quand un croquis grossit : la mémoire vive (RAM) et la mémoire libre, les timers et les interruptions, la durée d'un calcul, l'attente du processeur (`__WFI()`), le chien de garde et plusieurs tâches menées en même temps. La veille et l'horloge temps réel ne sont pas disponibles avec le cœur seul. Elle reprend, sujet par sujet, la page [Mémoire, timers et veille](../../../micropython/explorer/avance/index.md) de MicroPython.

![Chaque besoin mène à une page. « La mémoire manque » : Mémoire. « Agir à intervalle régulier, réagir vite » : Timers et interruptions. « Savoir combien dure un calcul » : mesurer avec micros(). « La batterie se vide trop vite » : Économie d'énergie. « Repartir seul après un blocage » : Chien de garde (watchdog). « Faire plusieurs choses à la fois » : millis().](/img/diagrams/accueil-avance-arduino.svg)

Tout ce qui est décrit ici vient du code du cœur STM32duino {outils.stm32duino} (paquet **STM32 MCU based boards**, variante STeaMi), celui qu'installent l'Arduino IDE et PlatformIO pour la carte (voir [Programmer avec PlatformIO](../../outils/platformio.md)). Les croquis n'utilisent que ce cœur et, pour l'écran, la température et les boutons, la bibliothèque STeaMi : ils tournent sur la V1a, la V1b et la V1c. Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](../../reference/capteurs.md#avant-de-commencer) sur la page Les capteurs : classes et composants.

Les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi et republié sous licence GPL-3.0. Au-dessus de chaque croquis, le bouton **Essayer sur la carte** envoie sur la carte le programme compilé. Chaque programme affiche ses messages dans le moniteur série, à 115200 bauds.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Mémoire

La répartition de la RAM, la mesure de la mémoire libre avec `mallinfo()`, le code rangé dans la flash et les moyens d'économiser la mémoire. Voir [Mémoire](./memoire.md).

## Timers et interruptions

`HardwareTimer`, les interruptions de broche avec `attachInterrupt()` et les règles à suivre dans un callback. Voir [Timers et interruptions](./timers.md).

## Aller plus vite : `native` et `viper`

Sans objet en Arduino, où tout le croquis est déjà compilé en code machine ; mesurer la durée d'un calcul avec `micros()`. Voir [Aller plus vite : native et viper](./native-viper.md).

## Économie d'énergie

`__WFI()`, seul niveau d'attente du cœur, et les veilles qui demandent une bibliothèque en plus. Voir [Économie d'énergie](./energie.md).

## Horloge temps réel (RTC)

L'horloge temps réel du microcontrôleur n'est pas dans le cœur STM32duino : elle vient de la bibliothèque STM32RTC, qui ne fait pas partie des outils de la carte. Pour donner l'heure, un croquis part d'une heure écrite à la main et compte le temps avec `millis()` : l'heure repart de cette valeur à chaque démarrage. C'est ce que fait la montre de la page [Montre](/docs/software/arduino/explorer/ecran/widgets/montre).

## Chien de garde (watchdog)

Redémarrer la carte quand le croquis ne répond plus, avec `IWatchdog`. Voir [Chien de garde (watchdog)](./watchdog.md).

## Plusieurs tâches à la fois avec `millis()`

Mener plusieurs tâches dans `loop()` en regardant l'heure avec `millis()`. Voir [Plusieurs tâches à la fois avec millis()](./taches.md).

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/avance/index.md) et [en blocs](../../../blocs/explorer/avance/index.md).
- [Mémoire, timers et veille en MicroPython](../../../micropython/explorer/avance/index.md) : la page jumelle
- [LED, boutons et pads](../led-boutons/index.md) : les boutons, la LED, les broches du connecteur edge
- [Écran](../ecran/index.md) : `SteamiScreen` et la montre
- [Boutons](/docs/hardware/main-components/buttons-audio) et [LEDs](/docs/hardware/main-components/leds) : les broches utilisées par les exemples
- [STM32WB55](/docs/hardware/main-components/stm32wb55) : le microcontrôleur de la carte
- [Cœur STM32duino](https://github.com/stm32duino/Arduino_Core_STM32) : le code du cœur, de `HardwareTimer` et d'`IWatchdog`
