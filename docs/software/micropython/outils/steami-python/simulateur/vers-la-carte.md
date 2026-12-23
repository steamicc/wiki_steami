---
title: Du simulateur à la carte
sidebar_position: 5
description: 'Passer du simulateur de STeaMi Python à la vraie carte STeaMi, savoir où tourne le programme et ce que le simulateur ne fait pas.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore onewire -->

# Du simulateur à la carte

Un programme mis au point dans le simulateur tourne sur la carte sans rien changer. Quelques différences sont bonnes à connaître.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Passer sur la carte

Le même programme tourne sur la carte, sans rien changer :

1. Arrêter la simulation, puis brancher et [connecter la carte](../carte.md#connecter-la-carte). Le choix passe seul sur **Carte**.
2. Cliquer sur **Essayer**.
3. Refaire les mêmes essais. La carte chauffe un peu : elle mesure quelques degrés de plus que l'air de la pièce, et un seuil réglé dans le simulateur peut être à ajuster.
4. Quand tout marche, cliquer sur **Envoyer** pour que la carte garde le programme.

Un programme qui marche dans le simulateur reste à essayer sur la carte :

- **les mesures** réelles varient sans cesse ;
- **la mémoire** de la carte est plus petite que celle d'un ordinateur ;
- **la vitesse** n'est pas la même : mettre à jour l'écran avec `show()` prend environ 75 ms sur la carte, presque rien dans le simulateur. Une animation sans `sleep()` y va donc beaucoup trop vite.

## Simulateur ou carte

Le choix **Simulateur / Carte**, à gauche d'**Essayer**, dit où le programme va tourner :

- sans carte connectée, **Simulateur** est choisi ;
- dès qu'une carte est connectée, le choix passe sur **Carte**. Il y reste quand elle est débranchée ou déconnectée : **Essayer** la reconnecte, en ouvrant au besoin la fenêtre de choix de la carte. Pour revenir au simulateur, cliquer sur **Simulateur** ;
- un clic change de choix à tout moment.

La console et les courbes montrent la sortie du choix en cours. Celles du simulateur et de la carte ne se mélangent pas.

L'[analyseur logique](../analyseur.md) suit lui aussi ce choix : le simulateur et la carte ont chacun leurs réglages et leur capture.

La ligne de commande `>>>` suit aussi ce choix (voir [Taper une commande](../console.md#taper-une-commande)). **Envoyer** et les fichiers de la carte concernent toujours la vraie carte.

En [mode Présentation](../presentation.md#montrer-la-carte-sur-lécran), le simulateur suit aussi la carte : le programme lancé sur la carte tourne en même temps dans le simulateur, pour que la classe le voie à l'écran.

## Ce qui n'est pas simulé

| Fonction                                                                          | Dans le simulateur                                                                                                                       |
| --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Appairage Bluetooth                                                               | pas encore simulé ; les annonces, les connexions, le téléphone et le thermomètre Xiaomi le sont                                          |
| Analyseur logique                                                                 | boutons A et B seulement, sans rebonds                                                                                                   |
| Composants branchés en I2C ou en SPI sur le connecteur                            | aucun ne répond, comme sur une carte où rien n'est branché                                                                               |
| UART du connecteur, hors ligne Jacdac                                             | pas encore simulé                                                                                                                        |
| `input()` et `sys.stdin`                                                          | pas encore simulés                                                                                                                       |
| Modules `stm`, `dht`, `onewire`                                                   | pas simulés                                                                                                                              |
| `RTC`, `WDT` et `I2S` de `machine` ; `Switch`, `UART`, `I2C` et `ExtInt` de `pyb` | pas simulés                                                                                                                              |
| Code `native` ou `viper`                                                          | tourne en Python ordinaire ; la console le signale                                                                                       |
| Son du buzzer                                                                     | joué une fois le son activé (voir [Écouter le buzzer](./capteurs-boutons.md#écouter-le-buzzer)) ; son timbre n'est pas celui de la carte |
| Lumière, couleur, geste                                                           | absents, comme sur la carte V1c (voir [Révisions](../../../../../hardware/revisions.md))                                                 |
| Fichiers écrits par le programme                                                  | gardés jusqu'à la fin de l'essai ; le suivant repart des seuls fichiers du projet                                                        |

Quand le programme utilise une fonction qui n'est pas simulée, il s'arrête, et la console indique la ligne :

![Un programme qui utilise le module dht, arrêté dans le simulateur : le message « Ligne 1 : le module dht n'existe pas dans le simulateur. Le programme est juste, mais il lui faut une vraie carte », avec les boutons Voir la ligne 1 de main.py et Essayer sur la carte](/img/software/steami-python/simulateur-absent.webp)

**Essayer sur la carte** lance alors le même programme sur la carte branchée.
