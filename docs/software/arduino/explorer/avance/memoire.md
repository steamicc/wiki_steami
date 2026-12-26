---
title: Mémoire
sidebar_position: 1
description: "Mesurer la mémoire libre et l'économiser."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';
import outils from '@site/outils-arduino.json';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore ecran newlib mallinfo malloc rodata -->

# Mémoire

![Des boîtes remplissent une étagère ; un personnage en apporte une de plus et cherche la place](/img/software/explorer/memoire-banniere.webp)

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce que contient la RAM

Le STM32WB55RG a 256 Ko de SRAM, en trois blocs : SRAM1 (192 Ko), SRAM2a et SRAM2b (32 Ko chacun). Le cœur radio (Cortex-M0+) se sert de SRAM2 : le croquis n'y a que 10 Ko au début de SRAM2a (zone `RAM_SHARED`), pour les échanges avec lui. Tout le reste du croquis vit dans SRAM1, de l'adresse `0x20000004` à l'adresse `0x20030000`, découpée ainsi par le <a href={`https://github.com/stm32duino/Arduino_Core_STM32/blob/${outils.stm32duino}/variants/STM32WBxx/WB55R(C-E-G)V/ldscript.ld`}>script d'édition de liens</a> de la variante :

| Zone de SRAM1                              | Contenu                                                                                  |
| ------------------------------------------ | ---------------------------------------------------------------------------------------- |
| Variables globales, au début de la RAM     | Variables globales et `static` du croquis, des bibliothèques et du cœur                  |
| Tas, qui monte depuis la fin des variables | Blocs réservés pendant l'exécution : `malloc()`, `new`, les `String`, l'image de l'écran |
| Pile, qui descend depuis la fin de la RAM  | Variables locales et appels de fonctions, à partir de `_estack = 0x20030000`             |

À la fin de la compilation, l'Arduino IDE affiche la mémoire dynamique prise par les variables globales, et PlatformIO la ligne `RAM:`, sur un maximum de 196 608 octets (192 Ko). Compilés avec PlatformIO, les croquis de cette page en prennent environ 1,4 Ko sans la bibliothèque STeaMi, et environ 5,7 Ko avec l'écran. Le reste est partagé entre le tas et la pile, qui grandissent l'un vers l'autre.

Le script d'édition de liens demande au moins 512 octets de tas (`_Min_Heap_Size`) et 1 Ko de pile (`_Min_Stack_Size`) : ce n'est qu'une vérification au moment de la compilation, pas une limite. Pendant l'exécution, la fonction `_sbrk()` du cœur, qui agrandit le tas pour `malloc()`, fait deux vérifications : il refuse de dépasser la position actuelle de la pile, et de monter dans le dernier Ko de la RAM, sous `_estack`, gardé pour la pile par `_Min_Stack_Size` (<a href={`https://github.com/stm32duino/Arduino_Core_STM32/blob/${outils.stm32duino}/libraries/SrcWrapper/src/syscalls.c`}>syscalls.c</a>). La pile, elle, n'est pas surveillée : une pile qui descend trop bas (grand tableau local, appels qui s'imbriquent sans fin) écrase le tas, sans message, et le croquis se comporte alors de façon imprévisible.

Il n'y a pas de ramasse-miettes : `free()` et `delete` rendent un bloc tout de suite. Les variables globales et locales elles-mêmes ne sont pas dans le tas : seuls les blocs réservés pendant l'exécution y vont.

## Mesurer la mémoire libre

Le cœur n'a pas de fonction qui donne la mémoire libre, comme `gc.mem_free()` en MicroPython. Ce croquis la calcule avec deux fonctions de la bibliothèque C du compilateur (newlib) et une de CMSIS :

- `mallinfo()` décrit le tas : `arena` est sa taille actuelle, `uordblks` les octets occupés, `fordblks` les octets des blocs libérés qui restent dans le tas ;
- `sbrk(0)` donne l'adresse du haut du tas, et `__get_MSP()` la position actuelle de la pile. Le tas peut encore grandir jusqu'à la plus basse de deux limites, celles que vérifie `_sbrk()` : la pile, et le début du dernier Ko de la RAM (`_estack` moins `_Min_Stack_Size`, deux symboles du script d'édition de liens).

La mémoire libre est la somme des deux. Le croquis la mesure avant et après le `begin()` de l'écran, qui réserve son image :

```cpp file=.external/arduino-steami-sample/examples/avance/memoire-libre/memoire-libre.ino

```

<EssayerExemple id="avance/memoire-libre" source="sample" />

### Essayer

[![Sur une V1c, 189 888 octets libres au départ ; après ecran.begin(), l'écran en occupe 115 532 et il en reste 74 356](/img/diagrams/avance-memoire-arduino.svg)](pathname:///img/diagrams/avance-memoire-arduino.svg)

1. Ouvrir le moniteur série à 115200 bauds, puis appuyer sur le bouton Reset de la carte : la ligne `Libre au départ` donne la mémoire libre avant l'écran, 189 888 octets sur la V1c de l'essai.
2. Lire la ligne `Libre après ecran.begin()` : il ne restait plus que 74 356 octets.
3. Lire la ligne `Pris par l'écran` : 115 532 octets, soit les 115 200 de l'image et 332 de plus, que la bibliothèque réserve en démarrant la carte. Sur une V1a ou une V1b, l'image ne fait que 8 192 octets.
4. La dernière ligne donne la taille du tas : 115 632 octets, dont 115 532 occupés.

### Comment ça marche

La taille de l'image dépend de la release (voir [Économiser la mémoire](#économiser-la-mémoire)).

La mémoire libre affichée est un plafond. La pile descend plus bas pendant les appels de fonctions, ce qui réduit d'autant la place du tas. Et un bloc d'un seul tenant ne trouve pas toujours sa place : un tas morcelé par des blocs libérés au milieu peut refuser un gros `malloc()` alors que la mémoire libre annoncée est plus grande. `mallinfo()` ne donne pas la taille du plus grand bloc libre, contrairement à `micropython.mem_info()`. Un `malloc()` qui échoue renvoie `NULL`, sans autre message : le vérifier avant d'utiliser le bloc.

## Le code gelé dans le firmware

Il n'y a rien à geler en Arduino : pas d'interpréteur ni de bytecode. Le compilateur traduit tout le croquis, avec les bibliothèques et le cœur, en code machine, et le téléversement l'écrit dans la mémoire flash. Le programme a droit à 512 Ko de flash (`maximum_size` du fichier <a href={`https://github.com/steamicc/arduino-steami-lib/blob/${outils.STeaMi}/boards/steami.json`}>`boards/steami.json`</a> de la bibliothèque STeaMi) ; la fin de la compilation affiche la place prise.

Le code et les constantes restent dans la flash : le script d'édition de liens y range la section `.rodata`, qui contient les chaînes écrites entre guillemets et les tableaux de nombres déclarés `const`. Ils sont lus directement dans la flash, sans copie en RAM : la macro `F("…")` des cartes Arduino à microcontrôleur AVR est acceptée, mais ne change rien ici.

## Économiser la mémoire

- **Démarrer l'écran en premier.** L'image de l'écran est le plus gros bloc d'un croquis courant, et il lui faut un bloc d'un seul tenant. Appeler le `begin()` de l'écran au tout début de `setup()`, avant que le tas ne se morcelle. Si l'image ne trouve pas sa place, le message `E31` s'affiche dans le moniteur série et les dessins ne font rien (voir [Si l'écran ne démarre pas](../ecran/index.md#si-lécran-ne-démarre-pas)).
- **Éviter les `String` dans une boucle.** Chaque concaténation réserve un nouveau bloc dans le tas et en libère un autre : à la longue, le tas se morcelle. Préférer un tableau `char` réservé une fois et `snprintf()`, ou plusieurs `Serial.print()` à la suite.
- **Réserver une fois.** Un tampon créé au démarrage, en variable globale, sert tout le programme ; un `malloc()` ou un `new` dans `loop()` morcelle le tas.
- **Les gros tableaux en variables globales.** Un tableau local va sur la pile, qui n'est pas surveillée ; un tableau global est compté à la compilation, qui échoue s'il ne tient pas dans la RAM.
- **`const` pour les tables de valeurs.** Une table déclarée `const` reste dans la flash et ne prend pas de RAM.

La taille de l'image de l'écran dépend de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

Écran SSD1327 de 128 × 128 pixels, 16 niveaux de gris : l'image fait **8 192 octets** (deux pixels par octet).

</Release>
<Release releases="v1c">

Écran GC9A01 de 240 × 240 pixels, en couleurs RGB565 (deux octets par pixel) : l'image fait **115 200 octets**, plus de la moitié de SRAM1.

</Release>
</ReleaseTabs>
