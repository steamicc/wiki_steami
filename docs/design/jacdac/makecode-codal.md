---
title: Jacdac sous MakeCode et CODAL
sidebar_position: 9
description: 'Les deux autres piles Jacdac de la STeaMi, reprises du micro:bit : pilote de la ligne, accès au bus, différences avec les bibliothèques MicroPython et Arduino, mesures et défauts connus.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore CODAL Dial duplex Haptic jacdac jdlow Keycap Keycaps MakeCode Mbaud pragma Rotary Sensor Slider Solar streaming -->

# Jacdac sous MakeCode et CODAL

Quatre piles logicielles parlent Jacdac sur la STeaMi. Les pages [MicroPython](./micropython.md) et [Arduino](./arduino.md) décrivent les deux bibliothèques de la carte. Cette page décrit les deux autres, MakeCode et CODAL, qui reprennent le code Jacdac du micro:bit : ce qu'elles partagent, ce qui a été écrit pour le STM32WB55, et ce qui les distingue des bibliothèques sur la ligne.

<TOCInline toc={toc} />

## Quatre piles, deux familles

| Pile        | Dépôt                                            | Accès à la ligne                                      | Niveau des messages                     |
| ----------- | ------------------------------------------------ | ----------------------------------------------------- | --------------------------------------- |
| MicroPython | [micropython-steami-lib][mpylib]                 | écrit pour la carte, voir [la page](./micropython.md) | `jacdac.py`                             |
| Arduino     | [arduino-steami-lib][ardlib]                     | écrit pour la carte, voir [la page](./arduino.md)     | `JacdacBus.cpp`                         |
| MakeCode    | [steamicc/pxt-jacdac][pxtjd], fork de pxt-jacdac | [`jdlow.c`][jdlow] et [`hw-stm32wb.cpp`][hw]          | TypeScript de pxt-jacdac (`routing.ts`) |
| CODAL       | [letssteam/codal-jacdac][cjd]                    | le même `jdlow.c` et [`jd_hw.cpp`][jdhw]              | classe [`codal::Jacdac`][cjh]           |

MakeCode et CODAL forment une famille. Elles ont en commun :

- `jdlow.c`, le fichier du micro:bit qui décide quand écouter et quand émettre, repris sans modification ;
- le pilote de la ligne [`codal::STM32SingleWireSerial`][sws], dans [letssteam/codal-stm32][cstm].

MakeCode n'utilise pas codal-jacdac. Le fork pxt-jacdac apporte son propre fichier matériel, `hw-stm32wb.cpp`, que son `pxt.json` choisit pour la cible `steami` à la place du `hw.cpp` du micro:bit. codal-jacdac ne sert qu'aux programmes CODAL écrits en C++, décrits [en fin de page](#codal).

Le fork ne reçoit pas d'issues : les défauts de Jacdac sous MakeCode se suivent dans [makecode-steami](https://github.com/steamicc/makecode-steami/issues).

L'éditeur déployé sur [makecode.steami.cc](https://makecode.steami.cc) fixe pxt-jacdac à un commit précis. La cible CODAL, elle, est prise sur les branches `main` de codal-core, de codal-stm32 et de codal-stm32-STEAM32_WB55RG le jour de la construction de l'éditeur : le pilote de la ligne n'est pas figé.

## Le pilote de la ligne {#pilote}

[`STM32SingleWireSerial.cpp`][swscpp] pilote l'USART1 à 1 Mbaud. Il a été ajouté par [codal-stm32#118](https://github.com/letssteam/codal-stm32/pull/118).

### Une seule broche

Le pilote met l'USART1 en semi-duplex (`CR3 = HDSEL | ONEBIT`) : PB6 porte les deux sens et PB7 n'est pas utilisée. Les bibliothèques MicroPython et Arduino font autrement : elles émettent sur PB6 et reçoivent sur PB7 (voir [Émettre et recevoir avec la STeaMi](./steami.md)).

Le pilote n'existe qu'en un exemplaire et seulement sur l'USART1. Il accepte PB6 ou PA9 (le TX de l'USART1). Toute autre broche, ou une seconde instance, arrête le programme par `target_panic(DEVICE_HARDWARE_CONFIGURATION_ERROR)`.

| Moment         | État de PB6                                             |
| -------------- | ------------------------------------------------------- |
| Écoute         | fonction alternative, drain ouvert, tirage vers le haut |
| Émission       | fonction alternative, push-pull, vitesse haute          |
| Hors transfert | entrée avec tirage vers le haut                         |

Hors d'une émission, le pilote ne tient jamais la ligne.

### DMA et priorités

| Ressource    | Usage                      | Priorité d'interruption |
| ------------ | -------------------------- | ----------------------- |
| DMA1 canal 2 | réception                  |                         |
| DMA1 canal 3 | émission, fin de transfert | 0, la plus haute        |
| USART1       | erreurs et fin d'émission  | 2                       |

Le canal 1 est laissé au microphone et le canal 4 au SAI.

### La fin d'une trame

Avec `setBreakAfterDMA(true)`, l'impulsion de fin part de l'interruption du canal DMA d'émission. Cette interruption attend le bit `TC` de l'USART, met la broche à 0 par les registres GPIO pendant la durée de 10 bits, comptée sur le compteur de cycles `DWT`, puis relâche la ligne sans la pousser à 1 : un autre appareil peut déjà la tirer vers le bas. L'attente de `TC` est bornée à la durée de 40 bits. Au-delà, l'impulsion est envoyée plus tard, par la fonction de rappel.

Ce chemin existe à cause d'une mesure : des modules redémarraient quand l'impulsion de fin arrivait 27,5 µs après le dernier octet. Les chiffres sont dans [Ce que tolèrent les vrais modules](./tolerances.md).

**Mesuré** (commentaire de [`STM32SingleWireSerial.h`][sws], conditions non précisées) : la remontée de la ligne, laissée au tirage, allonge l'impulsion de fin d'environ 3 µs sur une STeaMi.

### La réception

Aucune interruption par octet. `receiveDMA()` remplit le tampon. L'interruption d'erreur de l'USART signale l'impulsion de fin de trame (erreur de trame `FE` ou débordement `ORE`) et arrête le canal. Une erreur de bruit seule (`NE`) est effacée et la réception continue : le contrôle de la trame tranchera.

### Compilé en `-O2`

La cible CODAL est construite en `-O0`. Le pilote porte donc `#pragma GCC optimize("O2")`, parce que ses durées se comptent en microsecondes. codal-jacdac force aussi `-O2` sur ses fichiers.

`hw-stm32wb.cpp`, dans pxt-jacdac, ne porte aucun pragma. **Supposé** : le niveau d'optimisation de ce fichier dans l'éditeur déployé n'est pas établi. Une construction locale de l'éditeur, à un commit plus ancien, compile `hw-stm32wb.cpp`, `jdlow.c` et `STM32SingleWireSerial.cpp` en `-O2`.

## Le fichier matériel de MakeCode {#hw}

[`hw-stm32wb.cpp`][hw] fait le lien entre `jdlow.c` et le pilote. `jd_hw.cpp` de codal-jacdac suit la même séquence avec les mêmes constantes.

### Émettre

```text
ligne libre ?      lire PB6 ; si elle est à 0, passer en réception
impulsion de début PB6 à 0, attendre JD_START_PULSE_WAIT_US (9 µs), PB6 à 1
pause              attendre JD_PULSE_GAP_US (30 µs)
octets             sendDMA()
impulsion de fin   envoyée par le pilote, voir plus haut
```

L'USART ouvre son émission par une trame de repos : d'après le commentaire du fichier, le premier octet arrive environ 21 µs après l'appel. L'attente de 30 µs vise donc une pause de 51 µs. Le même commentaire en donne la raison : d'après lui, la norme demande 40 µs au moins, et des modules KittenBot ont été vus redémarrer sur un silence de 60 µs ou plus. La page [La ligne de données](./ligne.md) donne d'autres bornes pour cette pause : les 51 µs visés sont sous le minimum de son tableau.

Les interruptions sont masquées de la lecture de la ligne jusqu'au lancement du transfert DMA.

### Trois écarts avec le `hw.cpp` du micro:bit

- L'impulsion de fin est envoyée par le port série lui-même, juste après le dernier octet.
- La ligne n'est jamais poussée à 1 pour armer l'interruption de front : après une réception, un autre appareil peut déjà envoyer son impulsion de début.
- Une émission dont la fin n'est jamais signalée est abandonnée.

### Ligne tenue basse

Un module sans alimentation ou un court-circuit peut tenir la ligne à 0. Après une erreur, la ligne est relâchée sans être pilotée, et si elle lit 0 le drapeau `lineStuck` fait ignorer les fronts jusqu'à ce qu'elle remonte. Sans cela, chaque tentative attendrait 1 ms avec les interruptions masquées. Une émission est refusée tant que la ligne lit 0.

### Chien de garde d'émission

À chaque émission, un minuteur est armé pour la durée des octets (10 µs par octet) plus 2 000 µs. S'il expire, le transfert DMA est annulé, `tx lost` est écrit dans le journal `DMESG` et la ligne est relâchée.

### Les minuteries

Les délais de `jdlow.c` passent par les événements du minuteur système de CODAL (`system_timer_event_after_us()`, avec une écoute immédiate). Aucun minuteur matériel n'est réservé à Jacdac. Un délai demandé ne descend jamais sous 20 µs.

### Désactiver Jacdac dans un programme

```typescript
namespace userconfig {
  export const PIN_JACK_TX = 0xdead;
}
```

`DMESG` contient alors `Jacdac SWS disabled`.

## L'accès au bus : `jdlow.c` {#jdlow}

### Avant d'émettre

`jdlow.c` applique le délai aléatoire de la norme, que les bibliothèques MicroPython et Arduino remplacent par un regard sur la ligne (voir [De la norme au code](./implementation.md)). Dès que la ligne est libre et qu'une trame attend, il arme un minuteur de `jd_random_around(150)` µs, soit 87 à 214 µs tirés au hasard, moins une correction fixe pour le temps d'exécution.

Si la ligne est déjà basse au moment de prendre la parole, la carte passe en réception, compte l'incident dans `bus_lo_error` et réessaiera.

Ce délai est plus court que la milliseconde que les bibliothèques MicroPython et Arduino laissent entre deux de leurs trames ([Ce que tolèrent les vrais modules](./tolerances.md)). **Mesuré** sur l'éditeur déployé, sans module : entre l'annonce et la trame `reset_in` qui la suit, il s'écoule 2,3 à 2,5 ms sur la STeaMi (198 trames) et 0,7 à 0,9 ms sur un micro:bit (66 trames).

### En réception

| Étape                                                            | Délai                           | En cas de dépassement                     |
| ---------------------------------------------------------------- | ------------------------------- | ----------------------------------------- |
| Attendre que la ligne remonte                                    | 1 000 lectures de la broche     | réception abandonnée, `bus_timeout_error` |
| Recevoir le début de la trame (les 8 premiers octets encore à 0) | 250 µs                          | `bus_timeout_error`                       |
| Recevoir la trame entière                                        | taille de la trame × 12 + 60 µs | `bus_timeout_error`                       |

Une trame dont le drapeau `0x80` est à 1 est refusée : `jdlow.c` le réserve à une future version de la norme.

### Files d'attente

Sous MakeCode, [`app.cpp`][app] garde 11 trames en réception et 11 en émission : la limite de 10 compte les maillons après le premier. La douzième est jetée. En réception, elle est comptée dans `packets_dropped`. En émission, MakeCode la jette sans la compter ; CODAL la compte dans `sendFailureCount()` et `sendPacket()` rend `DEVICE_NO_RESOURCES`. `jdlow.c` reçoit dans deux tampons qu'il alterne.

### Compteurs de diagnostic

| Compteur            | Ce qu'il compte                      |
| ------------------- | ------------------------------------ |
| `bus_lo_error`      | ligne déjà basse au moment d'émettre |
| `bus_uart_error`    | trame trop courte ou contrôle faux   |
| `bus_timeout_error` | délai de réception dépassé           |
| `packets_sent`      | trames émises                        |
| `packets_received`  | trames reçues                        |
| `packets_dropped`   | trames reçues jetées, file pleine    |

**Mesuré** (notes de la session CODAL, kits A et B réels) : environ 2 `bus_uart_error` par seconde avec les vrais kits. Elles viennent de l'annonce du module Power, coupée exprès par ce module, et ne signalent pas un défaut.

## Ce qui change sur le fil {#messages}

À forme de trame égale, les piles n'envoient pas les mêmes messages.

| Sujet                | MicroPython et Arduino      | MakeCode                                                    | CODAL                                   |
| -------------------- | --------------------------- | ----------------------------------------------------------- | --------------------------------------- |
| Période de l'annonce | 500 ms                      | 499 à 501 ms, tirée au hasard                               | 499 à 501 ms, tirée au hasard           |
| Contenu de l'annonce | aucun service               | drapeaux `0x0F0F`, puis la liste des services de la carte   | `{compteur, 0x0E, 1, 0}`, aucun service |
| `reset_in`           | pas envoyé                  | diffusé après chaque annonce, 2 s                           | pas envoyé                              |
| Lecture des capteurs | registre lu à la demande    | envoi automatique (streaming), toutes les 100 ms par défaut | registre lu à la demande                |
| Module oublié        | après 2 000 ms sans annonce | après 2 000 ms sans annonce                                 | après 2 000 ms sans annonce             |

Précisions, lues dans `routing.ts` et `sensor/client.ts` de pxt-jacdac :

- L'annonce de MakeCode porte les drapeaux client, accusés, diffusion et trames multiples, plus le compteur de redémarrages. Les services annoncés sont ceux du programme, dont le gestionnaire de rôles et le journal. **Mesuré** sans module : la trame commence par `0f0f0000`, suivi de trois classes de service.
- `reset_in` part dès que le gestionnaire de rôles tourne. Le paquet vaut `043d802080841e00` : une écriture du registre `0x80` du service de contrôle, avec la valeur 2 000 000 µs. **Mesuré** sur les kits A et B : tous les modules appliquent cet ordre, et chacun redémarre une fois quand il cesse d'arriver (détail dans [Ce que tolèrent les vrais modules](./tolerances.md)).
- Un client de capteur demande 255 échantillons à la fois dans `streaming_samples`. Une lecture de registre est abandonnée après 750 ms. Un bloc qui lit un capteur absent attend deux fois ce délai, 1,5 s, puis rend `NaN`.
- L'annonce de CODAL porte les drapeaux client, diffusion et trames multiples, sans celui des accusés : la carte n'en envoie pas. Le commentaire de [`CodalJacdac.h`][cjh] qui dit le contraire est périmé.

### L'identifiant de la carte

Une même carte n'a pas le même identifiant Jacdac selon la pile. MakeCode le tire de `control.deviceLongSerialNumber()`, un mélange des trois mots de l'identifiant unique du processeur. L'exemple CODAL prend les deux premiers mots tels quels, comme les bibliothèques MicroPython et Arduino d'après son commentaire. Un outil qui repère la carte par son identifiant la voit donc changer quand le programme passe de MakeCode à une autre pile.

## Durées mesurées {#durees}

Toutes ces mesures sont faites sans vrai module sur la ligne. Les valeurs de la norme sont dans [La ligne de données](./ligne.md).

| Durée                                 | CODAL, cœur à 32 MHz | MakeCode, cœur à 64 MHz    | micro:bit sous MakeCode |
| ------------------------------------- | -------------------- | -------------------------- | ----------------------- |
| Impulsion de début                    | 13,25 à 13,5 µs      | 11,75 à 12,0 µs            | 14,75 à 16,0 µs         |
| Pause avant le premier octet          | environ 51 µs        | 45,75 à 46,25 µs (réserve) | 52,0 µs                 |
| Vide entre le dernier octet et la fin | 1,75 à 2 µs          | non mesuré                 | 10,25 µs                |
| Impulsion de fin                      | 12,5 à 12,75 µs      | 12,5 à 12,75 µs            | 12,25 µs                |

**Mesuré**, conditions de chaque colonne :

- CODAL à 32 MHz : une V1c, 34 trames lues par un [émulateur](./emulateur.md) ([codal-stm32#118](https://github.com/letssteam/codal-stm32/pull/118)).
- MakeCode à 64 MHz : une V1c avec le programme de l'éditeur déployé, 307 trames lues par l'émulateur Arduino pour les deux impulsions. La pause vient d'une capture passive de 198 trames par une V1b branchée sur le câble.
- micro:bit : une micro:bit V2 sous MakeCode, 66 trames, capture passive.

Réserve sur la capture passive : faite à deux cartes sans module, elle a donné pour la même STeaMi une impulsion de fin de 17,75 à 18 µs et un début de 10,75 µs, que l'émulateur ne retrouve pas. La pause de 45,75 à 46,25 µs vient de cette même capture et reste à confirmer avec l'émulateur. Le contenu des trames ne dépend pas de l'instrument.

Le cœur CODAL tourne à 64 MHz depuis [codal-stm32#136](https://github.com/letssteam/codal-stm32/pull/136). À cette fréquence l'impulsion de début est proche du minimum de 11 µs de la norme. Le commentaire de `JD_START_PULSE_WAIT_US` date encore de 32 MHz.

## Comparaison avec le micro:bit {#microbit}

### Les mêmes trames

**Mesuré** le 2026-12-27, sans module : MakeCode sur la STeaMi et MakeCode sur un micro:bit émettent les mêmes trames, octet pour octet. Une annonce toutes les 500 ms, puis la diffusion `reset_in` de 2 s. La couche TypeScript et `jdlow.c` sont les mêmes ; seuls le fichier matériel et la forme des impulsions changent (tableau ci-dessus).

### Les redémarrages suivent l'alimentation

**Mesuré** les 2026-12-23 et 2026-12-27, avec un kit A de 12 modules, une V1c et une micro:bit V2 :

| Qui commande                         | Modules alimentés par l'adaptateur du micro:bit                                      | Modules alimentés par la STeaMi |
| ------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------- |
| MakeCode                             | micro:bit : 0 redémarrage en 60 s                                                    | STeaMi : au moins 179 en 300 s  |
| Bibliothèques MicroPython et Arduino | STeaMi en MicroPython, câble sans 5 V : 0 en 180 s, puis 0 en 90 s et 2 679 lectures | STeaMi : 244 à 344 en 300 s     |

Les redémarrages changent d'une colonne du tableau à l'autre, et non d'une ligne à l'autre. Sous MakeCode, les 179 se répartissent entre deux Keycap Button (71 et 58), le Rotary Button (30) et un Slider (17). Le comptage sous MakeCode et CODAL ne voit qu'environ une trame sur deux : ces nombres sont des minimums.

Dans les mêmes conditions, un programme CODAL compte 83 à 102 redémarrages par passe de 90 s (4 passes). Avec le kit B sur une V1b, MakeCode en compte 12 en 300 s, tous du Haptic.

Les mesures côté bibliothèques datent du jour de l'essai et ne valent pas pour les bibliothèques actuelles. L'enquête et son état sont dans [Modules qui redémarrent](./redemarrages.md).

Non essayé :

- un micro:bit qui commande des modules alimentés par la STeaMi ;
- MakeCode sur la STeaMi avec des modules alimentés par l'adaptateur du micro:bit ;
- le même programme MakeCode construit pour les deux cartes.

## Le programme universel {#universel}

« Programme universel » et « Explorer les modules Jacdac » désignent le même programme : un seul bloc, `modules.showOnScreen()`, de l'extension [`jacdac-explorer`][explorer]. Son usage est décrit dans [Voir ses modules Jacdac sur l'écran](../../software/blocs/parcours/jacdac/index.md).

### Les services reconnus

[`kinds.ts`][kinds] décrit 28 classes de service. Un service d'une autre classe n'a pas de page à l'écran.

| Sorte         | Format de la lecture   | Affichage                 |
| ------------- | ---------------------- | ------------------------- |
| Bouton        | `u0.16`                | relâché ou appuyé         |
| Lumière       | `u0.16`                | 0 à 100 %                 |
| Potentiomètre | `u0.16`                | 0 à 100 %                 |
| Molette       | `i32`                  | crans                     |
| Température   | `i22.10`               | 0 à 50 °C                 |
| Humidité      | `u22.10`               | 0 à 100 %                 |
| Pression      | `u22.10`               | 950 à 1 050 hPa           |
| CO2 estimé    | `u22.10`               | 400 à 2 000 ppm           |
| Polluants     | `u22.10`               | 0 à 1 000 ppb             |
| Accélération  | `i12.20 i12.20 i12.20` | norme, 0 à 3 g            |
| Distance      | `u16.16`               | 0 à 200 cm                |
| Aimant        | `i1.15`                | -100 à 100 %              |
| Réflexion     | `u0.16`                | 0 à 100 %                 |
| Eau du sol    | `u0.16`                | 0 à 100 %                 |
| Niveau d'eau  | `u0.16`                | 0 à 100 %                 |
| Éclairement   | `u22.10`               | 0 à 1 000 lux             |
| Indice UV     | `u16.16`               | 0 à 12                    |
| Bruit         | `u0.16`                | 0 à 100 %                 |
| Acidité       | `u4.12`                | pH de 0 à 14              |
| Flexion       | `i1.15`                | -100 à 100 %              |
| Interrupteur  | `u8`                   | ouvert ou fermé           |
| Mouvement     | `u8`                   | rien ou détecté           |
| LED           | aucun                  | A : couleur, B : éteindre |
| Ruban de LED  | aucun                  | A : couleur, B : éteindre |
| Servomoteur   | aucun                  | A : tourner, B : relâcher |
| Relais        | aucun                  | A : fermer, B : ouvrir    |
| Vibreur       | aucun                  | A : vibrer                |
| Buzzer        | aucun                  | A : note                  |

### Des valeurs par envoi automatique

Le programme ne lit pas les registres à la demande. Il écrit 255 dans `streaming_samples` (registre `0x003`) à l'arrivée d'un module, puis de nouveau toutes les 6 annonces de la carte, soit 3 s. C'est l'inverse des bibliothèques MicroPython et Arduino, qui n'utilisent pas l'envoi automatique.

La relance compte les annonces de la carte, l'événement `SELF_ANNOUNCE`. Une première version comptait `DEVICE_ANNOUNCE`, que pxt-jacdac ne lève qu'à l'arrivée ou au redémarrage d'un module : les valeurs se figeaient environ 25 s après le branchement ([makecode-steami#135](https://github.com/steamicc/makecode-steami/issues/135), corrigé par [makecode-steami#136](https://github.com/steamicc/makecode-steami/pull/136)). Le correctif n'a pas été essayé sur carte avant sa fusion.

Le fichier `.hex` prêt à l'emploi que distribue le wiki a été compilé avant ce correctif. Jusqu'à sa recompilation, il a le défaut ; le programme construit depuis l'éditeur ne l'a pas.

### Commandes envoyées aux actionneurs

| Module       | Ce que le programme envoie                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------------------------- |
| LED          | intensité à 0,1, puis le registre de valeur, 3 octets par pixel ; nombre de pixels lu dans `0x182`, borné de 1 à 64 |
| Ruban de LED | commande `0x81` avec le programme lumineux `D0 C1 r g b D5 00`                                                      |
| Servomoteur  | angles limites lus dans `0x110` et `0x111` ; angle écrit dans `0x002`, puis intensité à 1 (B la remet à 0)          |
| Relais       | intensité à 1 ou à 0                                                                                                |
| Vibreur      | commande `0x80` : 50 pas de 8 ms à 80 %                                                                             |
| Buzzer       | commande `0x81` : une note, volume 0,2, 300 ms                                                                      |

### Règles d'affichage

- Un module qui redémarre garde sa page 3 s (`GONE_MS`).
- Les pages sont triées par sorte puis par identifiant : même ordre à chaque démarrage.
- Une page passe devant quand sa mesure bouge de plus de 15 % de son cadran, sauf pendant les 3 s qui suivent un appui.

### Ce qui a été essayé

**Mesuré** ([makecode-steami#99](https://github.com/steamicc/makecode-steami/pull/99)) : une V1c avec le kit A (11 pages) et une V1b avec le kit B (8 pages), 3 minutes sans redémarrage de la carte. Non essayé sur carte : appuyer ou tourner de vrais modules, commander le vrai relais, les servomoteurs, le vibreur et le buzzer, regarder les vraies LED.

## Les extensions de l'éditeur {#extensions}

L'éditeur embarque 18 bibliothèques Jacdac : le noyau `jacdac`, 16 services et `jacdac-explorer`. Leur liste et leur usage sont dans [Extensions](../../software/blocs/outils/makecode/extensions.md). Trois points intéressent qui modifie l'éditeur :

- Les sources sont lues dans le paquet pxt-jacdac. Rien n'est copié dans makecode-steami.
- Les extensions de service ne contiennent pas de C++. L'éditeur est un site statique sans service de compilation : le C++ est compilé d'avance en trois binaires (cœur, cœur avec `settings`, cœur avec `jacdac`). Ajouter un jeu de sources C++ change ce nombre, et la CI refuse de publier s'il en manque un.
- pxt-jacdac dépend de la bibliothèque `settings`, qui garde les rôles Jacdac dans 32 Ko de flash interne à partir de `0x08080000` ([makecode-steami#24](https://github.com/steamicc/makecode-steami/pull/24)). Le DAPLink efface toute la flash à chaque dépôt : les réglages survivent à un redémarrage, pas à un nouveau programme.

Deux adaptations du fork concernent des modules ([pxt-jacdac#4](https://github.com/steamicc/pxt-jacdac/pull/4)) :

- L'accéléromètre KittenBot ne lève aucun événement tant que sa lecture n'est pas envoyée automatiquement. Le fork active cet envoi dès qu'un gestionnaire d'événement est enregistré.
- Le Line Sensor annonce trois services de lumière réfléchie. Le fork ajoute `reflectedLight2` et `reflectedLight3`, liés au rang du service dans le module. Sans ce rang, l'ordre des trois dépendait de l'ordre d'exécution des blocs.

Le module Power n'a pas de blocs dans pxt-jacdac.

Le panneau de l'éditeur qui montre les vrais modules lit les trames par USB : voir [Lire les trames par USB](./pont-usb.md).

## Défauts connus et questions ouvertes {#defauts}

### Ouverts

- Un programme ralentit quand un module manque ([makecode-steami#85](https://github.com/steamicc/makecode-steami/issues/85)). **Mesuré** sur une V1c : un tour de boucle dure 1,1 s avec les trois modules du programme, 2,6 s sans le capteur de lumière, 4,1 s sans le capteur de lumière ni le potentiomètre. C'est le délai de 1,5 s par capteur absent. Après un débranchement, la dernière valeur reste environ 2,5 s, puis la lecture rend `NaN`.
- Un bloc « changed » attend son capteur avant d'enregistrer les blocs suivants : un capteur absent retarde le démarrage de 1,5 s. `jacdac.start()` attend aussi 1 s l'énumération des modules.
- Un bloc « disconnected » s'exécute une fois au démarrage, tant que son module n'est pas trouvé.
- Avec une carte Jacdac branchée en USB, le simulateur de l'éditeur devient un relais et n'exécute plus le programme. C'est le comportement de pxt-jacdac, le même que sur micro:bit.
- Pendant l'essai de [makecode-steami#144](https://github.com/steamicc/makecode-steami/pull/144), la ligne d'une V1c est restée à 0 après le chargement d'un programme MakeCode, puis avec tous les programmes essayés ensuite. La cause n'est pas connue. Le kit A n'a donc pas été essayé avec l'éditeur déployé sur cette carte.
- Aucune durée n'a été mesurée sur la ligne avec de vrais modules.

### Corrigés dans le fork

| Défaut                                                                                   | Correctif                                                                   |
| ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Carte sourde au démarrage quand des modules parlent déjà                                 | [pxt-jacdac#5](https://github.com/steamicc/pxt-jacdac/pull/5)               |
| Blocs « connected » et « disconnected » jamais exécutés pour un module arrivé après coup | [pxt-jacdac#3](https://github.com/steamicc/pxt-jacdac/pull/3)               |
| Valeurs du programme universel figées après 25 s                                         | [makecode-steami#136](https://github.com/steamicc/makecode-steami/pull/136) |

Le premier défaut existe aussi dans le pxt-jacdac d'origine. La couche physique reçoit dès le chargement, mais l'événement « données prêtes » n'est levé que pour la première trame. S'il part avant que le gestionnaire soit enregistré, la file se remplit et tout est jeté jusqu'au redémarrage de la carte. Signature : la différence entre trames reçues et trames jetées reste à 11.

**Mesuré** avant correctif : 4 démarrages sourds sur 8 (kit A réel, V1c), 1 sur 7 (kit B réel, V1b), 6 sur 9 (13 modules simulés). Après : 0 sur 20 dans les trois cas.

### Essais faits

- **Mesuré** ([pxt-jacdac#1](https://github.com/steamicc/pxt-jacdac/pull/1)) : une V1c avec le kit A, 80 s. 12 modules vus, 397 trames émises, 2 452 reçues, aucun délai dépassé, aucune trame jetée. Bouton simulé par une autre carte : 20 appuis de 0,5 s, 5 de 0,1 s et un de 3 s, aucun manqué ni compté deux fois.
- **Mesuré** ([makecode-steami#32](https://github.com/steamicc/makecode-steami/pull/32)) : une heure sur deux cartes, sans redémarrage de la carte ni défaut, avec le kit A réel sur l'une et 352 retraits de modules simulés sur l'autre.

Restent à essayer sous MakeCode avec de vrais modules : appuis et gestes faits à la main, relais et servomoteur, Ultrasonic Sensor, Climate Action Kit. La liste commune aux piles est dans [Essais](./essais.md).

## Programmes CODAL en C++ {#codal}

Un programme CODAL sans MakeCode utilise la classe [`codal::Jacdac`][cjh] de [codal-jacdac][cjd]. La carte y est un client : elle s'annonce, tient la table des modules et lit leurs registres.

| Limite              | Valeur                                                                   |
| ------------------- | ------------------------------------------------------------------------ |
| Modules suivis      | 16                                                                       |
| Services par module | 8 avec le service de contrôle, soit 7 utiles ; les suivants sont ignorés |
| Files de trames     | 11 en réception, 11 en émission                                          |
| Module oublié       | après 2 000 ms sans annonce                                              |
| `readRegister()`    | 3 essais de 50 ms                                                        |

Un paquet dont la taille dépasse celle de sa trame est jeté. Une fonction donnée à `onPacket()` ne doit pas attendre une réponse du bus.

Avant de créer le bus, le programme doit appeler `setBreakAfterDMA(true)` sur le port série, sans quoi l'impulsion de fin part trop tard (voir [La fin d'une trame](#pilote)).

### L'exemple

L'exemple `JACDAC_MODULES_SAMPLE` de [codal-steami-samples](https://github.com/steamicc/codal-steami-samples/tree/main/samples/communication/jacdac-modules) rejoint le bus et imprime chaque seconde, à 115 200 bauds : les modules, leurs services, la lecture `0x101` des capteurs, les appuis de bouton et les compteurs d'erreurs.

**Mesuré** (notes de la session CODAL) : une V1c avec le kit A, 12 modules sur 12 ; une V1b avec le kit B, 8 sur 8 ; aucune trame jetée. Les deux Keycap Button et le Rotary Button redémarrent à peu près aussi souvent que sous Arduino. L'exemple n'a pas été essayé avec quelqu'un au banc ([codal-steami-samples#30](https://github.com/steamicc/codal-steami-samples/issues/30)).

Deux pièges du dépôt d'exemples :

- Son jeu de versions figé (`target-locked.json`) fixe codal-jacdac à un commit antérieur à la lecture des trames par USB ([codal-jacdac#6](https://github.com/letssteam/codal-jacdac/pull/6)). Seule une construction sur les branches `main` alimente le [tableau de bord](./pont-usb.md).
- L'écran « Jacdac » de la démonstration CODAL n'est pas du Jacdac : il utilise le fil du connecteur comme un port série à 115 200 bauds entre deux cartes.

La page [CODAL](../../software/reference/codal.md) décrit le reste de la cible.

[mpylib]: https://github.com/steamicc/micropython-steami-lib/tree/main/lib/jacdac
[ardlib]: https://github.com/steamicc/arduino-steami-lib/tree/main/lib/jacdac
[pxtjd]: https://github.com/steamicc/pxt-jacdac
[cjd]: https://github.com/letssteam/codal-jacdac
[cstm]: https://github.com/letssteam/codal-stm32
[jdlow]: https://github.com/steamicc/pxt-jacdac/blob/master/jdlow.c
[hw]: https://github.com/steamicc/pxt-jacdac/blob/master/hw-stm32wb.cpp
[app]: https://github.com/steamicc/pxt-jacdac/blob/master/app.cpp
[jdhw]: https://github.com/letssteam/codal-jacdac/blob/main/source/jd_hw.cpp
[cjh]: https://github.com/letssteam/codal-jacdac/blob/main/inc/CodalJacdac.h
[sws]: https://github.com/letssteam/codal-stm32/blob/main/inc/STM32SingleWireSerial.h
[swscpp]: https://github.com/letssteam/codal-stm32/blob/main/source/STM32SingleWireSerial.cpp
[explorer]: https://github.com/steamicc/makecode-steami/tree/main/pxt-steami/libs/jacdac-explorer
[kinds]: https://github.com/steamicc/makecode-steami/blob/main/pxt-steami/libs/jacdac-explorer/kinds.ts
