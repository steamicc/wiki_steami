---
title: Économie d'énergie
sidebar_position: 4
description: 'Faire attendre le processeur pour économiser la batterie.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore lightsleep deepsleep -->

# Économie d'énergie

![Un personnage court et sa batterie se vide ; un autre dort dans un hamac près d'un réveil, et la sienne reste pleine](/img/software/explorer/energie-banniere.webp)

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Le cœur STM32duino n'offre qu'un niveau d'attente :

| Moyen                          | Ce qui s'arrête                                  | Ce qui réveille                                              | Après le réveil       |
| ------------------------------ | ------------------------------------------------ | ------------------------------------------------------------ | --------------------- |
| `__WFI()`                      | Le processeur, jusqu'à la prochaine interruption | N'importe quelle interruption, dont celle de 1 ms du système | Le programme continue |
| Veille légère, veille profonde | Pas de fonction dans le cœur                     | sans objet                                                   | sans objet            |

`__WFI()` (_Wait For Interrupt_) est une instruction du processeur, que le cœur rend disponible par CMSIS : c'est l'équivalent de `machine.idle()`. Le processeur s'arrête, puis repart à la prochaine interruption, au plus tard celle de 1 ms qui fait avancer `millis()`. `delay()`, lui, n'arrête pas le processeur : il relit l'horloge en boucle jusqu'à la fin du délai.

```cpp file=.external/arduino-steami-sample/examples/avance/attente/attente.ino

```

<EssayerExemple id="avance/attente" source="sample" />

## Essayer

[![En dormant, le processeur s'arrête entre deux interruptions de 1 ms, environ 1 000 tours par seconde ; en tournant, il travaille sans arrêt pour la même attente](/img/diagrams/avance-energie.svg)](pathname:///img/diagrams/avance-energie.svg)

1. Ouvrir le moniteur série à 115200 bauds, puis appuyer sur le bouton Reset de la carte : il écrit `Une seconde avec __WFI(), puis une seconde sans`.
2. Attendre deux secondes : la ligne `Réveils avec __WFI() :` donne environ 1 000 sur une V1c, un réveil par interruption système.
3. Comparer avec la ligne `Tours sans __WFI() :` : plus d'un million sur une V1c, pour la même seconde d'attente. Ce nombre dépend de la fréquence du processeur.
4. Le croquis est terminé. Appuyer sur Reset pour recommencer.

## Comment ça marche

`Serial.flush()` attend la fin de l'envoi du message : sans lui, les interruptions de la liaison série réveilleraient aussi le processeur.

Seul le microcontrôleur STM32WB55 s'arrête : l'écran, les capteurs et le DAPLink restent alimentés. Pour économiser vraiment, éteindre aussi ce qui peut l'être, par exemple avec la méthode `powerOff()` des pilotes de capteurs (voir [Alimentation](../../reference/conventions.md#alimentation) dans les conventions des pilotes). Le wiki ne donne pas de consommation mesurée.

## Veille légère

Le cœur STM32duino n'a pas de fonction de veille légère (mode Stop du microcontrôleur, `lightsleep()` en MicroPython). Elle vient de la bibliothèque STM32LowPower, avec STM32RTC pour le réveil à heure fixe : ces deux bibliothèques sont distinctes du cœur et ne font pas partie des outils de la carte. Cette page n'a donc pas de programme de veille légère.

## Veille profonde

De même, la veille profonde (mode Standby, `deepsleep()` en MicroPython) passe par STM32LowPower et STM32RTC, qui ne font pas partie des outils de la carte. Cette page n'a pas de programme de veille profonde.
