---
title: Mémoire
sidebar_position: 1
description: "Mesurer la mémoire libre et l'économiser."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore asyncio aioble onewire bytearray readinto readfrom memoryview -->

# Mémoire

![Des boîtes remplissent une étagère ; un personnage en apporte une de plus et cherche la place](/img/software/explorer/memoire-banniere.webp)

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce que contient la RAM

Le STM32WB55RG a 256 Ko de SRAM, en trois blocs : SRAM1 (192 Ko), SRAM2a et SRAM2b (32 Ko chacun). Le cœur radio (Cortex-M0+) se sert de SRAM2 : MicroPython n'y place que les tampons d'échange avec lui, 10 Ko dans chaque bloc. Tout le reste du programme vit dans SRAM1, découpée ainsi par le [script d'édition de liens](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/stm32wb55xg_steami.ld) de la carte :

| Zone de SRAM1                                    | Taille         |
| ------------------------------------------------ | -------------- |
| Données du firmware (code C), au début de la RAM | 19 212 octets  |
| Tas de MicroPython                               | 156 908 octets |
| Pile                                             | 16 384 octets  |
| Cache du système de fichiers, à la fin de la RAM | 4 096 octets   |
| Réserve au-dessus de la pile                     | 8 octets       |
| **Total**                                        | 196 608 octets |

Le tas reçoit tous les objets Python : variables, listes, chaînes, modules importés, tampons de l'écran. Le ramasse-miettes y garde ses propres tables : il reste **153 280 octets** pour les objets. Ce chiffre est la somme `gc.mem_free() + gc.mem_alloc()` : il est calculé à partir du firmware (adresses de fin des variables et de la pile lues dans le binaire, puis découpage du tas fait par `gc_init()`). Le même calcul donne 155 328 octets pour le firmware plus ancien des mesures ci-dessous.

Une partie du tas est déjà prise au démarrage, puis chaque import et chaque objet en prend un peu plus. Sur une V1c, la [PR #447](https://github.com/steamicc/micropython-steami-lib/pull/447) de micropython-steami-lib a mesuré ces valeurs de `gc.mem_free()`, après `gc.collect()`. Le firmware de ces mesures, plus ancien, ne contenait pas encore le paquet `steami` : `steami` et `daplink_bridge` étaient **copiés sur la carte** en fichiers `.py`, donc non gelés.

| Situation                                                      | Octets libres   |
| -------------------------------------------------------------- | --------------- |
| Avant tout import                                              | 153 920         |
| Après `from steami import Temperature` et une lecture          | 130 672         |
| Les 13 classes de `steami` importées                           | 121 984         |
| Exemple Bluetooth `ble/beacon` en marche, lisant `Temperature` | environ 102 750 |

Aucune de ces lignes ne vaut telle quelle pour le firmware actuel. La première vient d'un tas un peu plus grand que celui d'aujourd'hui. Les trois autres comptent en plus la compilation de `steami` dans la RAM (voir [Le code gelé dans le firmware](#le-code-gelé-dans-le-firmware)) : maintenant que `steami` est gelé, un import coûte moins que ce que montre ce tableau. Le programme de [Mesurer la mémoire libre](#mesurer-la-mémoire-libre) donne la valeur sur la carte.

La [PR #454](https://github.com/steamicc/micropython-steami-lib/pull/454) a mesuré 91 808 octets libres avec l'exemple `ble/beacon` en marche et l'écran de la V1c démarré par `Screen().begin()`, sur un firmware construit pour l'essai où `gc9a01`, `steami` et `steami_screen` étaient gelés : l'écran et le Bluetooth tiennent ensemble.

## Mesurer la mémoire libre

Le module `gc` donne l'état du tas :

- `gc.collect()` lance le ramasse-miettes : il libère les objets que plus rien n'utilise. L'appeler juste avant une mesure, sinon `gc.mem_free()` compte encore ces objets comme occupés ;
- `gc.mem_free()` donne le nombre d'octets libres du tas, `gc.mem_alloc()` le nombre d'octets occupés ;
- `micropython.mem_info()` affiche un résumé : pile utilisée, tas occupé et libre, plus grand bloc libre d'un seul tenant.

```python file=.external/micropython-steami-sample/examples/avance/memoire-libre/main.py

```

**Dossier** : <LienSample id="avance/memoire-libre" />.

### Essayer

[![Le tas d'une V1c, 153 280 octets : presque tout est libre au départ ; l'écran en prend 28 800 pour son image et 7 680 pour convertir ses couleurs](/img/diagrams/avance-memoire.svg)](pathname:///img/diagrams/avance-memoire.svg)

1. Lancer le programme : la première ligne écrit `Tas pour les objets : 153280 octets`.
2. Comparer `Libre au départ` et `Libre après l'écran` : sur une V1c, l'écran a pris au moins 36 480 octets (28 800 + 7 680).
3. Lire ensuite `Libre après Temperature` : la classe et le pilote du capteur ont pris encore un peu de place.
4. À la fin, `micropython.mem_info()` écrit son résumé. Chercher `max free sz` et multiplier ce nombre par 16 : c'est la taille du plus grand bloc libre, en octets.

### Comment ça marche

Le programme démarre l'écran juste après la première mesure, comme le conseille [Économiser la mémoire](#économiser-la-mémoire) : son image est le plus gros objet du programme. Les octets libres dépendent de ce que la carte a déjà chargé : mesurer au début du programme, puis après chaque import, pour voir ce que coûte chacun.

Un tas plein donne l'erreur `MemoryError: memory allocation failed, allocating N bytes`. Elle peut arriver alors que `gc.mem_free()` annonce plus que `N` octets libres : un objet a besoin d'un bloc d'un seul tenant, et un tas morcelé par beaucoup de petits objets n'en a plus d'assez grand. `micropython.mem_info()` donne la taille du plus grand bloc libre (`max free sz`, comptée en blocs de 16 octets).

## Le code gelé dans le firmware

Les pilotes de la carte et le paquet `steami` sont **gelés** dans le firmware : compilés en bytecode au moment de la construction du firmware et rangés dans la mémoire flash. Le [manifeste de la carte](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/manifest.py) gèle :

- 14 paquets de micropython-steami-lib, dont `steami`, `steami_screen`, `ssd1327`, `gc9a01` et les pilotes des capteurs de la V1c (la liste est dans le [tableau des pilotes](/docs/software/micropython/reference/pilotes#drivers-disponibles)). Le pilote du microphone, `im34dt05`, en fait partie : son module en C, `_im34dt05`, est compilé dans le firmware. Les pilotes des capteurs propres aux V1a et V1b, `apds9960`, `wsen_hids` et `wsen_pads`, ne sont pas gelés : ils s'installent en `.mpy` dans `/flash/lib` sur ces cartes seulement, et prennent alors 19 à 23 Ko de tas de plus que gelés ;
- `asyncio` et `aioble` (Bluetooth), et les modules `time`, `dht` et `onewire` de micropython-lib.

Importer un module gelé ne coûte que les objets qu'il crée (fonctions, classes, constantes) : son bytecode reste dans la flash. Un fichier `.py` copié sur la carte, au contraire, est compilé dans la RAM à chaque import, et le compilateur a lui-même besoin de mémoire pendant ce temps. C'est ce qui arrivait dans le problème [#175](https://github.com/steamicc/micropython-steami-lib/issues/175) de micropython-steami-lib : les pilotes étaient alors lus depuis l'ordinateur (`mpremote mount`) et compilés dans la RAM de la carte, et l'import de `lis2mdl`, après cinq autres pilotes, échouait avec une `MemoryError`. Gelés, ils ne passent plus par cette compilation.

Les modules gelés sont compilés avec l'option `-O3` de `mpy-cross` ([mpconfigboard.mk](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/mpconfigboard.mk)) : leurs `assert` sont retirés. La zone de la flash réservée au firmware fait 560 Ko ; le système de fichiers de la carte (`/flash`) a 240 Ko.

L'ordre de recherche des modules est `sys.path` : `['', '.frozen', '/flash', '/flash/lib']`, où `''` désigne le dossier courant, `/flash` au démarrage. Un module posé à la racine de `/flash` passe donc **avant** la version gelée, ce qui permet d'essayer une version modifiée d'un pilote ; dans `/flash/lib`, il serait ignoré, car la version gelée est trouvée d'abord.

La plupart des pilotes sont des paquets de plusieurs fichiers, et non un fichier unique : `steami_screen`, par exemple, en a huit (`__init__.py`, `device.py`, `gc9a01.py`, `ssd1327.py`, `fonts.py`, `spleen.py`, `colors.py`, `const.py`). Pour en essayer une version modifiée, copier **tout le dossier du paquet**, ici [`lib/steami_screen/steami_screen/`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/steami_screen), à la racine de `/flash`, pour obtenir `/flash/steami_screen/`. Un fichier `steami_screen.py` seul masquerait tout le paquet gelé : ses sous-modules ne seraient plus trouvés, et `steami.Screen`, qui importe `steami_screen`, ne marcherait plus. Pour revenir à la version gelée, supprimer le dossier.

Pour un gros programme personnel, deux moyens d'économiser la RAM de compilation :

- le précompiler en `.mpy` sur l'ordinateur avec `mpy-cross`, dans la même version que le firmware (MicroPython 1.29), puis copier le `.mpy` sur la carte à la place du `.py` : l'import charge le bytecode sans compiler ;
- le geler dans un firmware personnel : ajouter le module au manifeste, puis reconstruire le firmware avec la cible `make micropython-firmware` du dépôt [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/blob/main/Makefile).

## Économiser la mémoire

- **N'importer que ce qui sert.** Le paquet `steami` charge ses modules à la demande : `from steami import Temperature` ne charge que la carte, les constantes et la température, avec le pilote du capteur de la carte. `from steami import *` n'importe rien : nommer les classes voulues.
- **Réserver les gros tampons en premier.** L'image de l'écran est le plus gros objet d'un programme courant, et il lui faut un bloc d'un seul tenant. `steami.Screen()` ne réserve rien ; `begin()`, ou le premier dessin, réserve l'image. Appeler `screen.begin()` au tout début du programme, avant que le tas ne se morcelle. Si l'image ne trouve pas sa place, le message d'erreur E31 s'affiche sur la console et les dessins ne font rien.
- **Réutiliser les tampons.** Créer un `bytearray` une fois, puis le remplir avec les méthodes `readinto()` (SPI, UART, fichiers) ou `readfrom_mem_into()` (I²C) au lieu de créer un nouvel objet à chaque lecture ; découper un tampon avec `memoryview(tampon)[a:b]` plutôt qu'avec `tampon[a:b]`, qui copie.
- **Éviter les objets créés en boucle.** Une concaténation de chaînes ou une f-string crée une nouvelle chaîne ; un nombre à virgule (`float`) est lui aussi un objet du tas, créé à chaque calcul.
- **Nommer les constantes avec `const()`.** `_SEUIL = const(100)`, avec un nom qui commence par `_`, est remplacé par sa valeur à la compilation et ne prend pas de place dans le module.
- **Lancer `gc.collect()` avant une grosse allocation**, pour lui laisser la plus grande place possible.

La taille de l'image de l'écran dépend de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

Écran SSD1327 de 128 × 128 pixels, 16 niveaux de gris : l'image fait **8 192 octets** (deux pixels par octet). Voir le [README de ssd1327](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/ssd1327/README.md).

</Release>
<Release releases="v1c">

Écran GC9A01 de 240 × 240 pixels : l'image fait **28 800 octets**, avec 16 couleurs (deux pixels par octet). Le pilote y ajoute une bande de conversion de 7 680 octets, réservée en même temps. Une image en couleurs complètes (RGB565) ferait 115 200 octets et ne tiendrait pas à côté du Bluetooth. Voir la section Memory du [README de gc9a01](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/gc9a01/README.md#memory).

</Release>
</ReleaseTabs>

Le programme de [Mesurer la mémoire libre](#mesurer-la-mémoire-libre) démarre l'écran de cette façon, juste après la première mesure, et affiche la mémoire libre qui reste ensuite (`Libre après l'écran`).
