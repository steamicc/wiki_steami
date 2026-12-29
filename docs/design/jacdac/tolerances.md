---
title: Ce que tolèrent les vrais modules
sidebar_position: 5
description: 'Les durées de trame que les modules des kits A et B de KittenBot acceptent ou refusent, mesurées sur la carte, et les règles que les bibliothèques en tirent.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Keycap Haptic MakeCode CODAL -->

# Ce que tolèrent les vrais modules

Le tableau des durées de la norme ne suffit pas pour écrire un pilote. Sur certains points, les modules des kits A et B de KittenBot sont plus stricts que lui, sur d'autres plus souples. Cette page rassemble les mesures de tolérance et les règles que les bibliothèques MicroPython et Arduino en ont tirées. Les autres pages y renvoient.

Ces mesures portent sur quelques exemplaires de deux kits, alimentés par la carte. Elles ne disent rien des modules d'autres fabricants, ni du Climate Action Kit, dont les modules fonctionnent avec la carte mais dont les tolérances n'ont pas été mesurées (voir [Les modules du kit climat](./kit-climat.md)).

<TOCInline toc={toc} />

## Comment les mesures sont faites {#methode}

Un redémarrage se compte au [compteur des annonces](./trames.md#compteur) du module, qui repart de 1. Sauf mention contraire, les essais de cette page se font dans ces conditions :

- kit A de douze modules sur une V1c, kit B de huit modules sur une V1b, tous alimentés par le 5 V de la carte ;
- bibliothèque MicroPython dans son état d'avant les correctifs [micropython-steami-lib#919][mpy919] et [micropython-steami-lib#920][mpy920], pour pouvoir fabriquer des trames déformées ;
- un essai dure 60 s : la carte envoie 120 trames d'annonce, toutes déformées de la même façon ;
- le relais et les servomoteurs du kit B ne sont jamais commandés.

Les modules sont désignés par le début de leur identifiant :

| Identifiant            | Module           | Kit |
| ---------------------- | ---------------- | --- |
| `73f2`, `c0a4`         | Slider           | A   |
| `f096`                 | Rotary Button    | A   |
| `e031`                 | Light Sensor     | A   |
| `a687`, `5bed`, `2b0e` | Keycap Button    | A   |
| `3d6a`                 | Vibreur (Haptic) | B   |

Certains modules redémarrent d'eux-mêmes sur la carte, sans aucune trame déformée : les Keycap Button plusieurs fois par minute, `f096` de 3 à 6 fois par minute, le vibreur surtout pendant que la carte lit les modules (voir [Modules qui redémarrent](./redemarrages.md)). Un compte ne prouve quelque chose que s'il dépasse nettement ce fond.

## Vue d'ensemble

| Point                                           | Norme                                        | Mesuré sur les kits A et B                                            | Règle des bibliothèques                                        |
| ----------------------------------------------- | -------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| [Silence dans une trame](#silence)              | 0 à 80 µs                                    | Des modules redémarrent dès 60 µs ; rien à 20 ni à 40 µs              | Aucun trou : rien ne s'insère entre les octets ni avant la fin |
| [Impulsion de fin](#fin)                        | 11 à 15 µs                                   | Sans elle, le kit B ne répond pas ; le kit A répond                   | Toujours envoyée, juste après le dernier octet                 |
| [Écart entre deux trames de la carte](#ecart)   | 200 µs de silence au moins                   | Redémarrages de 60 à 500 µs, aucun à 1 000 µs                         | 1 ms entre la fin d'une trame de la carte et la suivante       |
| [Impulsion de début sans octets](#debut-seul)   | Cas absent du tableau                        | Tous les modules redémarrent, sauf le module Power                    | Une impulsion de début est toujours suivie de ses octets       |
| [Pause après l'impulsion de début](#pause)      | 60 à 89 µs                                   | De 15 à 100 µs : aucun redémarrage. Vers 170 à 210 µs : trame ignorée | Pause tenue, ou trame renvoyée si elle a été allongée          |
| [Ligne tenue basse](#basse)                     | Cas absent du tableau                        | Après 75 s, chaque module du kit B redémarre une fois, sauf le Power  | Sans objet                                                     |
| [`reset_in`](#reset-in)                         | Remise à zéro si l'ordre n'est pas renouvelé | Tous les modules des deux kits l'appliquent                           | Jamais envoyé                                                  |
| [Attente après une trame d'un module](#vibreur) | Aucune exigence                              | De 0,3 à 2 ms d'attente : le vibreur redémarre trois fois plus        | Aucune attente après une trame lue                             |

## Un silence de 60 µs dans une trame {#silence}

**Norme** : jusqu'à 80 µs de vide entre deux octets, et entre le dernier octet et l'impulsion de fin.

**Mesuré** (conditions [ci-dessus](#methode), un silence ajouté exprès à un endroit de chaque trame, nombre de redémarrages en 60 s) :

| Silence ajouté                                    | `73f2` | `f096` | `e031` | `3d6a` |
| ------------------------------------------------- | ------ | ------ | ------ | ------ |
| 20 µs avant le dernier octet ou avant la fin      | 0      | 0      | 0      | 0      |
| 40 µs avant l'impulsion de fin                    | 0      | 0      | 0      | 0      |
| 60 µs avant l'impulsion de fin                    | 54     | 10     | 15     | 1      |
| 60 µs avant le dernier octet                      | 56     | 43     | 53     | 29     |
| 60 µs avant le dixième octet d'une trame de vingt | 7      | 20     | 0      | 3      |
| 100 µs avant le dernier octet                     | 51     | 40     | 9      | 1      |

Le silence n'a pas besoin d'être en fin de trame : un trou entre deux octets a le même effet. Avec une impulsion de fin retardée davantage, les redémarrages continuent (`73f2` : 46 à 200 µs, 14 à 400 µs, 9 à 800 µs). Le détail est dans [micropython-steami-lib#916][mpy916].

Ce silence apparaît tout seul quand une interruption s'exécute pendant qu'une trame part. **Mesuré** avec l'[émulateur](./emulateur.md), qui échantillonne la ligne à 4 MHz : sur 300 trames envoyées en arrière-plan par MicroPython pendant qu'une interruption occupait le processeur 150 µs toutes les millisecondes, 108 avaient un silence de plus de 80 µs entre deux octets, 28 une pause de début trop longue, 17 une impulsion de fin en retard, et 151 étaient illisibles. Après le correctif, les quatre comptes sont à 0.

Les deux bibliothèques ferment ce trou chacune à sa manière :

- MicroPython envoie toute la trame avec les interruptions coupées. Pour une trame d'arrière-plan, seule l'interruption de la console série reste active ([micropython-steami-lib#919][mpy919]). Détail dans [La bibliothèque MicroPython](./micropython.md).
- Arduino fait envoyer les octets par DMA, puis l'impulsion de fin par l'USART lui-même ([arduino-steami-lib#657][ard657]). Détail dans [La bibliothèque Arduino](./arduino.md).

**Mesuré** sur les vrais modules, 600 trames d'arrière-plan en 60 s sous la même charge d'interruptions, deux passes : `73f2` redémarrait 6 et 9 fois avant le correctif MicroPython, 1 et 1 fois après ; `e031` 3 et 3 fois, puis 0.

### Le premier relevé : 63 µs avant la fin {#vide}

Le défaut a d'abord été vu sur un seul cas, le vide entre le dernier octet et l'impulsion de fin. **Mesuré** (un Slider `73f2`, avec un Rotary Button et un Magnet Sensor sur la même ligne, sur une V1b, 17 annonces par passe, trames par ailleurs identiques) :

| Vide avant la fin | Redémarrages du Slider    |
| ----------------- | ------------------------- |
| 0 µs              | 0                         |
| 10 µs             | 0                         |
| 63 µs             | de 5 à 9 selon les passes |

Quelques appels Python entre l'envoi des octets et l'impulsion suffisaient à créer ce vide ([micropython-steami-lib#849][mpy849]). Deux points restent sans explication :

- le même Slider ne redémarrait pas quand l'adaptateur Jacdac d'un micro:bit alimentait les modules, même avec les trames à 63 µs. Les tolérances de cette page valent donc pour des modules alimentés par la carte ;
- sous CODAL, sur une V1c avec le kit A, un vide de 27,5 µs faisait redémarrer le Slider de 7 à 15 fois et le Light Sensor de 1 à 4 fois en 90 s, et plus du tout à 2 µs (cinq passes de 90 s, [letssteam/codal-stm32#118][codal118]). L'essai MicroPython ci-dessus ne voit rien à 40 µs. Les deux mesures ne sont pas faites dans les mêmes conditions, et le seuil exact n'est pas connu : enchaîner l'impulsion de fin tout de suite reste la seule règle sûre.

## L'impulsion de fin est obligatoire pour le kit B {#fin}

**Norme** : une trame finit par une impulsion de 11 à 15 µs.

**Mesuré** (100 questions de lecture par module, avec puis sans impulsion de fin) :

| Module                                        | Réponses avec impulsion de fin | Réponses sans impulsion de fin |
| --------------------------------------------- | ------------------------------ | ------------------------------ |
| Kit A : Sliders, Magnet Sensors, Light Sensor | 98 à 100                       | 98 à 100                       |
| Kit B : accéléromètre                         | 98 à 100                       | 2                              |
| Kit B : température et humidité               | 98 à 100                       | 0                              |

Une trame sans impulsion de fin ne provoque aucun redémarrage : le module du kit B l'ignore. Un pilote essayé sur le seul kit A peut donc paraître juste et rester muet avec le kit B.

## 1 ms entre deux trames de la carte {#ecart}

**Norme** : au moins 200 µs de silence après une trame.

**Mesuré** (120 paires de trames en 60 s, la seconde commencée un temps fixé après la fin de la première, nombre de redémarrages) :

| Écart entre les deux trames | Slider `73f2` | Rotary Button `f096` |
| --------------------------- | ------------- | -------------------- |
| 60 µs                       | 8             | non relevé           |
| 100 µs                      | 47            | non relevé           |
| 150 µs                      | 6             | 30                   |
| 200 µs                      | 14            | non relevé           |
| 300 µs                      | 9             | 27                   |
| 500 µs                      | 4             | non relevé           |
| 1 000 µs                    | 0             | non relevé           |

Les 200 µs de la norme ne suffisent donc pas à ces deux modules. Le vibreur du kit B ne réagit pas à cet essai (0 ou 1 redémarrage partout).

Les deux bibliothèques laissent 1 ms entre la fin d'une trame émise par la carte et le début de la suivante ([micropython-steami-lib#920][mpy920], [arduino-steami-lib#662][ard662]). La valeur est `_APART_US` dans [`jacdac.py`][py] et `JACDAC_APART_US` dans [`SteamiJacdac_const.h`][const]. La règle ne compte que depuis les trames de la carte : voir [La fenêtre fragile du vibreur](#vibreur).

**Mesuré** avant et après le correctif MicroPython, sur les deux kits :

| Mesure                                          | Avant         | Après |
| ----------------------------------------------- | ------------- | ----- |
| Kit A : trames à moins de 1 ms de la précédente | 84 sur 112    | 0     |
| Kit A, pendant des lectures : idem              | 194 sur 2 036 | 0     |
| Kit B : trames à moins de 1 ms de la précédente | 78 sur 113    | 0     |
| Kit B, pendant des lectures : idem              | 69 sur 643    | 0     |
| Kit A : lecture la plus longue                  | 95 ms         | 39 ms |
| Kit B : lecture la plus longue                  | 41 ms         | 36 ms |

L'[émulateur](./emulateur.md) confirme côté Arduino : le plus petit écart entre deux trames de commande passe de 66 µs à 1 004,5 µs.

Le délai aléatoire que MakeCode attend avant d'émettre, de 87 à 214 µs, tombe dans la zone qui fait redémarrer ces deux modules quand la carte les alimente (voir [Jacdac sous MakeCode et CODAL](./makecode-codal.md)).

## Une impulsion de début sans octets {#debut-seul}

**Mesuré** (une impulsion de début, puis une impulsion de fin 900 µs plus tard, sans aucun octet entre les deux, toutes les 500 ms pendant 75 s) :

| Kit | Redémarrages en 75 s                                                                                                             |
| --- | -------------------------------------------------------------------------------------------------------------------------------- |
| A   | RGB Ring 12, Magnet Sensor 12, Light Sensor 12, Slider `73f2` 6, Slider `c0a4` 3, Rotary Button `f096` 16, Keycap Button 10 à 21 |
| B   | ruban de LED 14, accéléromètre 14, servomoteur 14, température et humidité 14, relais 17, vibreur 21, module Power 0 et 0        |

C'est la seule forme de trame qui fait redémarrer tous les modules, y compris ceux que rien d'autre ne dérange. Une impulsion seule, sans impulsion de fin, toutes les 500 ms, ne fait rien au kit B et presque rien au kit A (`73f2` : 3).

Un port ne doit jamais laisser partir une impulsion de début sans les octets qui la suivent, par exemple en abandonnant une trame après avoir vu la ligne occupée.

## La pause après l'impulsion de début {#pause}

**Norme** : 60 à 89 µs.

**Mesuré** pour les redémarrages (120 annonces en 60 s, pause réglée) : de 15 à 100 µs, aucun effet. De 200 à 500 µs, `73f2` redémarre de 2 à 5 fois.

**Mesuré** pour les réponses (kit A de douze modules sur une V1c, bibliothèque Arduino, croquis dont une interruption occupe le processeur 150 µs toutes les 937 µs) : la pause, réglée à 60 µs, s'allonge de la durée de l'interruption et atteint 169 à 210 µs dans environ 7 % des trames. Les modules ne répondent pas à ces trames, mais ne redémarrent pas. Le détail est dans [arduino-steami-lib#660][ard660].

Les modules acceptent donc une pause plus courte que la norme, mais pas une pause deux à trois fois trop longue. Les deux bibliothèques traitent ce cas différemment (voir [La bibliothèque Arduino](./arduino.md)) :

- MicroPython coupe les interruptions pendant la trame : la pause ne peut pas s'allonger ;
- Arduino les laisse actives, pour ne pas dégrader `tone()`, mesure la pause réelle et renvoie la trame quand elle a été allongée et que le module n'a pas répondu ([arduino-steami-lib#748][ard748]).

## Ligne tenue basse, carte muette {#basse}

**Mesuré** (75 s par essai) :

| Essai                        | Kit A                                                | Kit B                                           |
| ---------------------------- | ---------------------------------------------------- | ----------------------------------------------- |
| Ligne tenue à 0 par la carte | presque aucun redémarrage                            | chaque module redémarre une fois, sauf le Power |
| Carte muette, ligne au repos | `2b0e` 12, `5bed` 26, `a687` 26, `f096` 19, `73f2` 7 | aucun redémarrage                               |

Les redémarrages du kit A avec une carte muette ne viennent pas des trames : ils sont traités dans [Modules qui redémarrent](./redemarrages.md#muette).

## `reset_in` {#reset-in}

**Norme** : le registre `0x80` du service de contrôle arme un chien de garde. Le module se remet à zéro si l'ordre n'est pas renouvelé avant le délai donné.

**Mesuré** (ordre de 2 s diffusé toutes les 500 ms pendant 120 s, sur les deux kits) : pas plus de redémarrages qu'au repos pendant la diffusion. À l'arrêt de l'ordre, chaque module des deux kits redémarre une fois. Tous l'appliquent donc.

Les bibliothèques MicroPython et Arduino n'envoient pas `reset_in`. MakeCode l'envoie après chaque annonce (voir [Jacdac sous MakeCode et CODAL](./makecode-codal.md)). Un programme qui l'enverrait puis s'arrêterait ferait redémarrer tous les modules deux secondes plus tard.

## Le délai de réponse d'un module

**Mesuré** : un module répond environ 1,8 ms après la question. C'est un ordre de grandeur, cité dans [arduino-steami-lib#659][ard659] sans le détail de l'essai.

D'après le [code public](#firmware), un module attend de 77 à 204 µs après une réception avant d'émettre.

Les bibliothèques attendent une réponse 30 ms, puis réessaient deux fois (voir [Émettre et recevoir avec la STeaMi](./steami.md)).

## La fenêtre fragile du vibreur {#vibreur}

La première version de la règle de 1 ms attendait aussi après une trame lue d'un module. Le vibreur du kit B ne le supporte pas.

**Mesuré** (kit B sur une V1b, bibliothèque Arduino, 5 min de lectures à 10 Hz, un seul exemplaire de vibreur) :

| Attente de la carte après une trame lue d'un module      | Redémarrages du vibreur en 5 min |
| -------------------------------------------------------- | -------------------------------- |
| Aucune                                                   | 16 à 29 (six passes)             |
| 0,3 ms                                                   | 66                               |
| 1 ms                                                     | 71, 81 et 90                     |
| 2 ms                                                     | 75                               |
| 5 ms                                                     | 29                               |
| Règle retenue : 1 ms après les seules trames de la carte | 24 à 29                          |

Une trame de la carte qui commence de 0,3 à 2 ms environ après la fin d'une trame de module triple les redémarrages de ce vibreur. La cause n'est pas connue. En MicroPython, la même attente ne change rien de mesurable (45, 32 et 35 redémarrages avec, 29, 35 et 40 sans) ; la règle y a été alignée quand même ([micropython-steami-lib#941][mpy941]).

Le reste de ce qui est relevé sur ce module est dans [Les modules du kit B](./kit-b.md#haptic).

## Les modules qui ne réagissent pas

Aux essais de silence dans la trame et d'écart entre deux trames, les modules suivants n'ont jamais redémarré : le Slider `c0a4`, le RGB Ring, les Magnet Sensors, le module Power, et tout le kit B sauf le vibreur.

Deux exemplaires du même module peuvent se comporter différemment : le Slider `73f2` est le plus sensible de tous, le Slider `c0a4` ne réagit à rien. Un pilote qui passe sur un exemplaire n'est pas validé pour autant.

## Ce que dit le firmware public {#firmware}

Le code lu est celui de [jacdac-c](https://github.com/microsoft/jacdac-c) (`source/jd_physical.c`) et de [jacdac-stm32x0](https://github.com/microsoft/jacdac-stm32x0) (`stm32/uart.c`, `stm32/exti.c`). Les copies publiques de KittenBot sont identiques à celles de Microsoft. Le firmware réellement installé dans les modules n'est pas connu.

D'après ce code :

- sur un silence trop long, une seconde trame trop proche ou une impulsion de début seule, la réception est abandonnée ou la trame perdue, sans remise à zéro ;
- une trame sans impulsion de fin n'est jamais livrée, ce que fait le kit B et pas le kit A ;
- un module sans client ne se remet pas à zéro : seul son voyant change après 2 s. Le chien de garde logiciel n'existe qu'après une écriture de `reset_in` ;
- une erreur interne (`JD_PANIC`) rendrait le module muet au moins 4,7 s.

Aucun des redémarrages mesurés sur cette page ne s'explique donc par le code public. Leur durée, de 0,3 à 2,1 s, écarte aussi une erreur interne (voir [Modules qui redémarrent](./redemarrages.md#duree)). Deux explications restent **supposées** : un firmware KittenBot différent du code public, ou une cause électrique que la forme des trames aggrave.

## Règles pour un pilote ou un nouveau port {#regles}

1. Envoyer les octets d'une trame sans trou : aucune interruption, aucun appel lent entre deux octets ni avant l'impulsion de fin.
2. Envoyer l'impulsion de fin, tout de suite après le dernier octet.
3. Laisser 1 ms entre la fin d'une trame émise et le début de la suivante.
4. Ne pas attendre après une trame reçue d'un module avant d'émettre.
5. Ne jamais émettre une impulsion de début sans ses octets.
6. Tenir la pause de début sous 100 µs, ou savoir qu'une trame à la pause allongée restera sans réponse.
7. Ne pas envoyer `reset_in` sans le renouveler tant que le programme tourne.
8. Mesurer la forme des trames après chaque changement du code d'émission : l'[émulateur](./emulateur.md) le fait, et [Essayer la bibliothèque](./essais.md) décrit les suites.
9. Essayer sur plusieurs exemplaires et sur les deux kits.

## Voir aussi

- [La ligne de données](./ligne.md) : le tableau des durées de la norme.
- [Modules qui redémarrent](./redemarrages.md) : les redémarrages qui ne viennent pas des trames.
- [Émettre et recevoir avec la STeaMi](./steami.md) : les durées des trames de la carte.

[mpy849]: https://github.com/steamicc/micropython-steami-lib/issues/849
[mpy916]: https://github.com/steamicc/micropython-steami-lib/issues/916
[mpy919]: https://github.com/steamicc/micropython-steami-lib/pull/919
[mpy920]: https://github.com/steamicc/micropython-steami-lib/pull/920
[mpy941]: https://github.com/steamicc/micropython-steami-lib/pull/941
[ard657]: https://github.com/steamicc/arduino-steami-lib/pull/657
[ard659]: https://github.com/steamicc/arduino-steami-lib/issues/659
[ard660]: https://github.com/steamicc/arduino-steami-lib/issues/660
[ard662]: https://github.com/steamicc/arduino-steami-lib/pull/662
[ard748]: https://github.com/steamicc/arduino-steami-lib/pull/748
[codal118]: https://github.com/letssteam/codal-stm32/pull/118
[py]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac.py
[const]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/SteamiJacdac_const.h
