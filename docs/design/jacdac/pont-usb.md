---
title: Lire les trames par USB
sidebar_position: 10
description: "Comment une page web lit les trames Jacdac dans la mémoire de la carte STeaMi par la sonde de débogage : tampon d'échange, adresse, poignée de main, différences entre MicroPython, Arduino, MakeCode et CODAL."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Mbaud jacdac mbbridge logq lightsleep -->

# Lire les trames par USB

Le tableau de bord du wiki, l'onglet des modules de l'éditeur STeaMi Python et le panneau de MakeCode montrent les modules branchés pendant que le programme tourne. Aucune de ces pages ne touche à la ligne Jacdac. Elles lisent, par le câble USB, un tampon que le programme de la carte tient dans sa mémoire. Cette page décrit ce tampon, la façon de le trouver et ce que chaque pile y met.

Ce que les pages font ensuite des trames est décrit dans [Analyseur, tableau de bord, simulateurs](./outils-navigateur.md).

<TOCInline toc={toc} />

## Le principe

```text
ligne Jacdac → programme de la carte → tampon d'échange (RAM)
                                              ↓
                       page web ← USB ← sonde de débogage du DAPLink
```

**Conception** ([document de conception][contrat], en anglais) :

- le programme recopie chaque trame de la ligne dans un tampon d'échange, en RAM ;
- la page lit cette RAM par la sonde de débogage du DAPLink, sans arrêter le cœur ;
- le contrat est le même pour MicroPython, Arduino, MakeCode et CODAL : la page n'a pas à savoir quel firmware tourne ;
- le DAPLink n'est pas modifié ;
- le programme n'a rien à ajouter : il suffit qu'il utilise Jacdac. Sans programme qui ouvre le bus, il n'y a pas de tampon et la page ne montre rien.

Le mécanisme vient de MakeCode pour le micro:bit : la disposition du tampon est celle de [`mbbridge.cpp`][mbbridge], dans pxt-jacdac.

## Le tampon d'échange

Disposition en mémoire, petit-boutiste, alignée sur 4 octets. Elle est déclarée dans [`jacdac_bridge.h`][pyh] (MicroPython) et [`JacdacBridge.h`][ardh] (Arduino).

| Décalage | Taille | Contenu                                        |
| -------- | ------ | ---------------------------------------------- |
| 0        | 8      | signature `4A 44 6D 78 E9 C0 A6 B0`            |
| 8        | 1      | numéro de l'interruption que l'ordinateur lève |
| 9        | 3      | zéro                                           |
| 12       | 256    | place de la trame pour l'ordinateur            |
| 268      | 256    | place de la trame pour la carte                |

Chaque place contient une trame entière, telle qu'elle passe sur la ligne (voir [Trames, services et événements](./trames.md)). L'octet 2 d'une trame donne la taille de ses données. Dans la place pour l'ordinateur, il sert aussi d'état :

| Octet 2      | Sens                                                                      |
| ------------ | ------------------------------------------------------------------------- |
| `0xFF`       | le programme vient de démarrer, personne n'a encore lu : rien n'est gardé |
| `0`          | la place est libre                                                        |
| autre valeur | une trame attend d'être lue                                               |

Derrière la place, la carte tient une file de 10 trames de 252 octets au plus (12 d'en-tête, 240 de paquets). Cette file ne fait pas partie du contrat : la page ne la lit pas.

## Où trouver le tampon

La page ne connaît pas l'adresse du tampon. Elle la lit dans un mot de la RAM, à une adresse fixe.

| Adresse du mot | Qui l'écrit                                                   | Emplacement                                          |
| -------------- | ------------------------------------------------------------- | ---------------------------------------------------- |
| `0x200327FC`   | MicroPython, Arduino, CODAL, MakeCode                         | dernier mot des 10 Ko de SRAM2A ouverts au programme |
| `0x2002FFFC`   | MakeCode seulement, y compris les programmes les plus anciens | dernier mot de la SRAM1, sous la pile                |

**Conception** : la seconde adresse est celle des programmes MakeCode compilés avant l'adresse commune ([makecode-steami#143](https://github.com/steamicc/makecode-steami/issues/143), [pxt-jacdac#7](https://github.com/steamicc/pxt-jacdac/pull/7)). Les autres firmwares ne peuvent pas s'en servir : ce mot appartient au cache d'écriture du système de fichiers en MicroPython, et au sommet de la pile en Arduino.

Dans le code :

- MicroPython : `ADDRESS_WORD` dans [`jacdac_bridge_mod.c`][pymod]. Le script de liaison du firmware réserve ce mot ([micropython-steami#144](https://github.com/steamicc/micropython-steami/pull/144)).
- Arduino : `BRIDGE_ADDRESS_WORD` dans [`JacdacUartPort.cpp`][ardport]. Si le script de liaison a déjà rempli la mémoire jusqu'à ce mot (`_eMB_MEM2` au-delà), le pont ne démarre pas.
- MakeCode : `COMMON_ADDRESS_WORD` dans [`mbbridge.cpp`][mbbridge], avec la même garde sur `_eMB_MEM2`. L'adresse est aussi écrite sous la pile.
- CODAL : `ADDRESS_WORD` dans [`JacdacBridge.cpp`][codalbridge] de codal-jacdac.

Côté page, [`jacdac-lien.mjs`][lien] regarde les deux mots, le commun d'abord. Une adresse n'est retenue que si elle est multiple de 4, si le tampon entier tient entre `0x20000000` et `0x20032800`, et si la signature s'y trouve.

### Une mémoire que rien n'efface {#memoire}

La SRAM2A n'est pas remise à zéro au démarrage, et la RAM survit à un reset comme à un nouveau programme. Deux conséquences :

- chaque pile écrit tous les champs du tampon à son démarrage (`jacdac_bridge_init()`, `JacdacBridge::begin()`) ;
- une page peut trouver le tampon du programme précédent, avec sa signature intacte. La page relit donc la signature à chaque prise, et passe à l'autre mot quand un tampon reste muet 3 s.

Un programme MakeCode ancien n'écrit pas le mot commun : après un autre firmware, ce mot peut encore désigner un tampon mort. La recherche à tour de rôle dans les deux mots couvre ce cas.

À confirmer : que la pile radio n'utilise pas la SRAM2A jusqu'à `0x20032800`. **Mesuré** en MicroPython sur une V1c avec le kit A, pendant un scan BLE : 4 315 trames lues, aucune fausse, adresse inchangée ([micropython-steami-lib#957](https://github.com/steamicc/micropython-steami-lib/pull/957), un essai). Côté Arduino, la PR [arduino-steami-lib#754](https://github.com/steamicc/arduino-steami-lib/pull/754) relève 5,9 Ko occupés sur 10 avec la bibliothèque Bluetooth.

## La poignée de main

```text
carte : écrit les mots 1 à n de la trame dans la place
carte : écrit le mot 0 en dernier        → la trame est là
page  : lit le début du tampon (14 mots, un paquet USB), puis le reste si la trame est longue
page  : écrit 0 dans le mot 0            → la place est libre
page  : lève l'interruption par NVIC_ISPR
carte : dans l'interruption, met la trame suivante de la file dans la place
```

- Le premier mot d'une trame contient l'octet de taille. La carte l'écrit en dernier : la page ne voit jamais une trame à moitié copiée (`put()` dans [`jacdac_bridge.c`][pyc], `JacdacBridge::next()`).
- L'interruption est celle de l'afficheur LCD à segments (`LCD_IRQn`, numéro 49), un périphérique que la carte n'a pas. MicroPython, Arduino et MakeCode définissent `LCD_IRQHandler()` ; CODAL se sert de la même interruption. Sur le micro:bit, c'est `TEMP_IRQn`.
- La page lit le numéro de l'interruption dans le tampon, puis écrit un bit dans `NVIC_ISPR` (`0xE000E200`). **Calculé** pour le numéro 49 : bit 17 du mot `0xE000E204`.
- L'interruption a la priorité la plus basse dans toutes les piles : la ligne Jacdac ne doit pas attendre.

### Quand une trame est perdue {#pertes}

`jacdac_bridge_log()` et `JacdacBridge::log()` jettent la trame dans quatre cas :

- personne n'a lu depuis le démarrage du programme (octet de taille à `0xFF`) ;
- la file de 10 trames est pleine ;
- la longueur donnée ne vaut pas 12 plus l'octet de taille ;
- la trame fait moins de 16 octets ou plus de 252.

Tant qu'aucune page n'a lu, le pont ne coûte donc qu'un test par trame. **Mesuré** en MicroPython (V1c, kit A, lecture par USB avec pyocd) : `Bus.poll()` dure 688 µs sans lecteur et 689 µs avec ([micropython-steami-lib#957](https://github.com/steamicc/micropython-steami-lib/pull/957)).

## Dans chaque pile

| Pile        | Où est le tampon                     | Trames recopiées                                                       | Sens            | Retirer le pont                                  |
| ----------- | ------------------------------------ | ---------------------------------------------------------------------- | --------------- | ------------------------------------------------ |
| MicroPython | SRAM2A, section `.bss.jacdac_bridge` | celles que `poll()` rend, et celles que `send()` a envoyées            | carte vers page | pas de réglage                                   |
| Arduino     | SRAM2A, section `MB_MEM1`            | toute trame entière décodée sur la ligne, celles de la carte comprises | carte vers page | `STEAMI_JACDAC_NO_USB_BRIDGE`                    |
| MakeCode    | tas du programme                     | trames émises et reçues                                                | les deux        | pont présent seulement avec une extension Jacdac |
| CODAL       | SRAM2A, section `MB_MEM1`            | trames émises et reçues                                                | carte vers page | `JACDAC_USB_BRIDGE` à 0                          |

Dans MicroPython, Arduino et CODAL, le tampon ne prend rien à la mémoire du programme.

### MicroPython

Le pont est le module C privé `_jacdac_bridge` ([`jacdac_bridge_mod.c`][pymod]), dans le firmware avec la base de la bibliothèque. Il a deux fonctions : `start()` et `log(buf, n)`.

- `Port.start()` appelle `_jacdac_bridge.start()` ; `Port.poll()` et `Port.send()` appellent `log()` ([`jacdac_port_stm32wb.py`][pyport]). `jacdac.py` ne sait rien du pont.
- La carte n'entend pas ses propres trames, parce que ses interruptions sont coupées pendant l'envoi : le port donne lui-même au pont chaque trame envoyée. Une trame que la ligne a refusée (`send()` rend `False`) n'est pas recopiée.
- `log()` ne retient que les interruptions de la priorité la plus basse pendant la copie. L'USART de la ligne n'a pas de file : à 1 Mbaud, il perdrait un octet en 10 µs.
- `start()` met aussi `DBGMCU_CR_DBG_SLEEP`, pour que la sonde lise la RAM quand le cœur dort.
- Après un redémarrage logiciel (Ctrl-D), le tampon reste valide et muet jusqu'à ce que le programme utilise `jacdac`.
- Sans le module C (firmware plus ancien, simulateur), l'import échoue en silence et rien d'autre ne change.

**Mesuré** sur une V1c avec le kit A, le 2026-12-28 : 74 118 trames lues en 10 minutes, aucune fausse ; les trames continuent pendant l'écriture d'un fichier de 8 Ko, après Ctrl-C, après Ctrl-D et après l'arrêt puis la reprise du lecteur ([micropython-steami-lib#957](https://github.com/steamicc/micropython-steami-lib/pull/957)).

### Arduino

Le tampon est la structure `JacdacBridge` ([`JacdacBridge.h`][ardh]), sans matériel, testée sur ordinateur. Le reste est dans [`JacdacUartPort.cpp`][ardport].

- `JacdacBus::scan()` remet chaque trame entière à `JacdacPort::heard()`, une fois, avant de trier ses paquets. La carte entend ses propres trames : elles passent par le même chemin. Une trame au drapeau `0x80` est écartée avant.
- `LCD_IRQHandler()` note l'heure de la prise et avance la file. Une page est tenue pour présente tant que sa dernière prise date de moins de 2 s (`BRIDGE_GONE_MS`).
- Tant qu'une page est présente, l'anneau de réception est relu toutes les 5 ms (`BRIDGE_POLL_MS`) depuis l'interruption de DMA1 canal 2. Sans cela, un croquis dans un long `delay()` donnerait plus de 10 trames d'un coup à une file qui en tient 10. Conséquence : les gestionnaires d'événements du croquis tournent alors plus souvent en interruption.
- `STEAMI_JACDAC_NO_USB_BRIDGE` (dans `build_opt.h` ou `build_flags`) retire le pont et `LCD_IRQHandler()`.

**Mesuré** ([arduino-steami-lib#754](https://github.com/steamicc/arduino-steami-lib/pull/754)), sur une V1b avec le kit B (8 modules) et une V1c avec le kit A (12 modules) : tous les modules sur le tableau de bord en moins de 1,5 s, mêmes valeurs que sur le port série, page fermée puis rouverte, carte relancée. Sur la V1c, pendant un `delay(5000)`, un module branché apparaît tout de suite et ses valeurs attendent la lecture suivante du croquis. Coût relevé pour un croquis : environ 500 octets de flash et 8 octets de RAM.

### MakeCode

Le tampon est alloué dans le tas par `mbbridge_init()` ([`mbbridge.cpp`][mbbridge]). C'est la seule pile où la place « pour la carte » sert : `logq_poke()` remet au programme une trame écrite par l'ordinateur, puis libère la place.

L'éditeur MakeCode ne lit que l'ancien mot, `0x2002FFFC` (`jacdac.ts` de makecode-steami). Il cherche le tampon toutes les secondes et lit toutes les 10 ms au repos.

Le reste de la pile est décrit dans [Jacdac sous MakeCode et CODAL](./makecode-codal.md).

### CODAL

Le pont est dans [`JacdacBridge.cpp`][codalbridge] de codal-jacdac ([codal-jacdac#6](https://github.com/letssteam/codal-jacdac/pull/6)). Il n'existe que sur le STM32WB55. **Mesuré** (essais de cette PR) : V1c avec le kit A (12 modules) et V1b avec le kit B (8 modules), 2 minutes, tous les modules sur le tableau de bord en moins de 1,5 s, aucune trame perdue.

À confirmer : les exemples de codal-steami-samples épinglent une version de codal-jacdac. Le relevé du 2026-12-29 la donne antérieure au pont : un exemple compilé avec ce jeu de versions n'aurait pas de tampon.

## Côté page

Le tableau de bord du wiki et l'éditeur STeaMi Python partagent le même code, [`jacdac-lien.mjs`][lien], qui ne fait que lire.

| Situation                          | Délai avant le tour suivant                              |
| ---------------------------------- | -------------------------------------------------------- |
| une trame vient d'être prise       | aucun                                                    |
| la place est vide                  | 10 ms                                                    |
| aucun tampon trouvé                | 100 ms                                                   |
| erreur de la sonde, tampon connu   | 250 ms                                                   |
| erreur de la sonde, tampon inconnu | 1 s                                                      |
| aucune trame depuis 3 s            | le tampon est oublié, la recherche reprend à l'autre mot |

- La recherche est rapide (100 ms) parce que la carte jette ses trames tant que personne n'a lu, et qu'un programme peut n'écrire une valeur qu'une fois.
- Les 3 s viennent du rythme des annonces : modules et carte s'annoncent toutes les 500 ms, un tampon vivant ne reste donc pas muet.
- La première lecture fait 14 mots : le début du tampon et une trame courte, soit un seul paquet USB.
- Une page qui trouve un tampon ignore les 11 premières trames qu'elle y lit : 10 peuvent attendre dans la file et 1 dans la place depuis la fermeture d'une page précédente. Elle n'ignore rien si l'octet de taille vaut `0xFF` (le programme vient de démarrer), et cesse d'ignorer dès qu'elle trouve la place vide.
- La lecture de mémoire passe par le même port USB que la console série, qui attend pendant chaque accès. Des caractères de la console se perdent parfois quand le tableau de bord est connecté ([micropython-steami-editor#662](https://github.com/steamicc/micropython-steami-editor/issues/662), ouverte).

## Limites

- Lecture seule, hors MakeCode. Dans MicroPython, Arduino et CODAL, la place « pour la carte » n'est ni lue ni vidée. Une page ne peut pas commander un module. C'est un choix : une commande de la page pourrait contredire le programme.
- Seulement ce qui passe sur la ligne. Les bibliothèques MicroPython et Arduino lisent un capteur quand le programme le demande : une valeur que le programme ne lit pas n'existe pas pour la page. Pendant un `delay()` ou un `sleep()`, les modules restent visibles par leurs annonces et les valeurs attendent.
- Trames perdues quand la file est pleine. La page prend les trames une par une, et chaque prise demande une lecture et deux écritures par la sonde.
- Sommeil. Avec `DBGMCU_CR_DBG_SLEEP`, la sonde lit la RAM pendant que le cœur dort. Pendant un `lightsleep()`, la lecture peut tout de même échouer : la page continue après l'erreur.
- Redémarrages de modules. Le pont ne les change pas. **Mesuré** sur une V1c avec le kit A : 54 redémarrages par minute sans lecteur et 56 avec en MicroPython ; 129 en 2 minutes sans page et 134 avec en Arduino (PR citées plus haut, un essai chacune). Voir [Modules qui redémarrent](./redemarrages.md).
- Outils en retard. L'éditeur Vittascience (branche `feat/steami-functional-blocks` de steamicc/interfaces) embarque un firmware et une bibliothèque antérieurs au pont ([micropython-steami-lib#957](https://github.com/steamicc/micropython-steami-lib/pull/957)). **Supposé**, non essayé : un programme envoyé depuis cet éditeur ne montre rien sur le tableau de bord.

## Chercher une panne

| Symptôme                                                      | Cause probable                                                                                                                                                                                 |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| La page ne trouve aucun programme                             | Le programme n'utilise pas Jacdac, ou le firmware ou la bibliothèque sont antérieurs au pont (voir [Quel programme sur la carte](../../software/preparer/tableau-de-bord-jacdac.md#programme)) |
| Même chose avec un croquis Arduino à jour                     | Croquis compilé avec `STEAMI_JACDAC_NO_USB_BRIDGE`, ou script de liaison qui remplit la SRAM2A jusqu'au mot d'adresse                                                                          |
| Les modules sont là, les valeurs ne bougent pas               | Le programme ne lit pas ces modules, ou il est dans une longue pause                                                                                                                           |
| Les valeurs se figent sous le programme universel             | Fichier compilé avant [makecode-steami#136](https://github.com/steamicc/makecode-steami/pull/136) (voir [Jacdac sous MakeCode et CODAL](./makecode-codal.md))                                  |
| « Le programme ne lit plus les modules » après Ctrl-C         | MicroPython continue d'annoncer la carte : des trames arrivent, mais plus aucune demande                                                                                                       |
| Quelques trames du programme précédent au moment de connecter | Tampon resté en RAM ; la page en ignore 11 au plus, puis change de mot après 3 s de silence                                                                                                    |
| Rien pendant un `lightsleep()`                                | La sonde ne lit pas toujours la RAM dans ce mode                                                                                                                                               |
| La console perd des caractères                                | Partage du port USB avec la lecture de mémoire ([micropython-steami-editor#662](https://github.com/steamicc/micropython-steami-editor/issues/662))                                             |

## Voir aussi

- [Analyseur, tableau de bord, simulateurs](./outils-navigateur.md) : ce que chaque page fait des trames.
- [Tableau de bord Jacdac](../../software/preparer/tableau-de-bord-jacdac.md) : le mode d'emploi.
- [La bibliothèque MicroPython en détail](./micropython.md) et [La bibliothèque Arduino en détail](./arduino.md) : le port qui alimente le pont.
- [Document de conception du pont][contrat] (en anglais).

[contrat]: https://github.com/steamicc/micropython-steami-lib/blob/main/docs/superpowers/specs/2026-12-28-jacdac-usb-bridge-design.md
[pyh]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/cmod/jacdac_bridge.h
[pyc]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/cmod/jacdac_bridge.c
[pymod]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/cmod/jacdac_bridge_mod.c
[pyport]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_port_stm32wb.py
[ardh]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacBridge.h
[ardport]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacUartPort.cpp
[mbbridge]: https://github.com/steamicc/pxt-jacdac/blob/master/mbbridge.cpp
[codalbridge]: https://github.com/letssteam/codal-jacdac/blob/main/source/JacdacBridge.cpp
[lien]: https://github.com/steamicc/micropython-steami-editor/blob/main/packages/board-connection/src/jacdac-lien.mjs
