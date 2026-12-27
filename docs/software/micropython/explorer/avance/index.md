---
title: Mémoire, timers et veille
sidebar_position: 12
sidebar_label: Aller plus loin
description: 'Trouver quoi faire quand un programme grossit : mémoire, timers, veille, plusieurs tâches.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore asyncio aioble onewire bytearray readinto readfrom memoryview deinit etat blit lightsleep deepsleep powerctrl delai -->

# Mémoire, timers et veille

Cette page rassemble ce qui sert quand un programme MicroPython grossit : la mémoire vive (RAM) disponible et le code gelé dans le firmware, les timers et les interruptions, le code natif pour aller plus vite, la mise en veille, l'horloge temps réel, le chien de garde et `asyncio`.

![Chaque besoin mène à une page. « La mémoire manque » : Mémoire. « Agir à intervalle régulier, réagir vite » : Timers et interruptions. « Un calcul est trop lent » : native et viper. « La batterie se vide trop vite » : Économie d'énergie. « Donner la date et l'heure » : Horloge temps réel (RTC). « Repartir seul après un blocage » : Chien de garde (watchdog). « Faire plusieurs choses à la fois » : asyncio. « Tourner sur toutes les cartes » : Reconnaître la carte.](/img/diagrams/accueil-avance.svg)

Tout ce qui est décrit ici a été vérifié dans le code du firmware de la carte : le fork [steamicc/micropython-steami](https://github.com/steamicc/micropython-steami/tree/stm32-steami-rev1d-final) (branche `stm32-steami-rev1d-final`, carte `STEAM32_WB55RG`, MicroPython 1.29) et la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) qui y est gelée. Les chiffres valent pour la release v0.38.5 du firmware. Le firmware est le même sur les V1a, V1b et V1c : les programmes de cette page tournent sur les trois, sauf mention contraire.

Les programmes marqués d'un bouton **Essayer sur la carte** se lancent depuis la page (voir [Premier essai pas à pas](../../demarrer/premier-essai.md)). Les autres, qui redémarrent la carte ou ne s'arrêtent pas d'eux-mêmes, sont à enregistrer sur la carte avec [Thonny](../../outils/thonny/index.md) ou [mpremote](../../outils/mpremote/index.md).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Mémoire

La répartition de la RAM, la mesure de la mémoire libre avec `gc`, le code gelé dans le firmware et les moyens d'économiser la mémoire. Voir [Mémoire](./memoire.md).

## Timers et interruptions

`machine.Timer`, les interruptions de broche avec `Pin.irq` et les règles à suivre dans un callback. Voir [Timers et interruptions](./timers.md).

## Aller plus vite : `native` et `viper`

Compiler une fonction en code machine avec `@micropython.native` ou `@micropython.viper`, et mesurer le gain. Voir [Aller plus vite : native et viper](./native-viper.md).

## Économie d'énergie

Les trois niveaux d'attente, `idle()`, `lightsleep()` et `deepsleep()`, et ce qui réveille la carte. Voir [Économie d'énergie](./energie.md).

## Horloge temps réel (RTC)

Lire et régler la date et l'heure avec `machine.RTC`. Voir [Horloge temps réel (RTC)](./rtc.md).

## Chien de garde (watchdog)

Redémarrer la carte quand le programme ne répond plus, avec `machine.WDT`. Voir [Chien de garde (watchdog)](./watchdog.md).

## `asyncio` : plusieurs tâches à la fois

Faire tourner plusieurs tâches dans un même programme avec `asyncio`. Voir [asyncio : plusieurs tâches à la fois](./taches.md).

## Voir aussi

- La même page [en Arduino](../../../arduino/explorer/avance/index.md) et [en blocs](../../../blocs/explorer/avance/index.md).
- [Premier essai pas à pas](../../demarrer/premier-essai.md) : lancer les programmes de cette page depuis le wiki
- [Conventions de l'API des pilotes](../../reference/conventions.md) : `power_off()`, lectures et réveil des capteurs
- [Boutons](/docs/hardware/main-components/buttons-audio) et [LEDs](/docs/hardware/main-components/leds) : les broches utilisées par les exemples
- [STM32WB55](/docs/hardware/main-components/stm32wb55) : le microcontrôleur de la carte
- [Pile radio Bluetooth](../../../preparer/pile-radio/index.md) : la pile du cœur radio, qui se sert de SRAM2
- [Fork du firmware](https://github.com/steamicc/micropython-steami/tree/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG) : la configuration de la carte `STEAM32_WB55RG`
