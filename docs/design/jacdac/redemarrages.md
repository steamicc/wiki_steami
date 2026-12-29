---
title: Modules qui redémarrent
sidebar_position: 14
description: 'Les causes établies des redémarrages de modules Jacdac sur la STeaMi, ce qui reste inexpliqué, ce que les bibliothèques rattrapent et la méthode pour chercher.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Keycap Haptic MakeCode CODAL Vittascience -->

# Modules qui redémarrent

Un module peut redémarrer en plein programme, sans qu'on le débranche. Cette page rassemble les causes trouvées, la piste en cours et la méthode pour chercher.

<TOCInline toc={toc} />

## Ce qu'on voit

- Le voyant du module fait un éclat long au milieu des éclats brefs.
- Un appui long compte pour deux : le module redémarré envoie un nouvel « appui ».
- La position d'un Rotary Button saute.
- Un anneau s'éteint ou reprend sa luminosité de départ, jusqu'à ce qu'il soit réglé de nouveau.

Les bibliothèques reconnaissent le redémarrage au [compteur des annonces](./trames.md#compteur) et règlent le module à nouveau. Elles ne peuvent pas rendre un appui perdu. Le détail est dans [Ce que les bibliothèques rattrapent](#rattrapage).

## Causes établies

Toutes cinq venaient de la façon dont la carte émettait. Elles sont corrigées dans les bibliothèques, et valent pour tout nouveau pilote.

| Cause                                                    | Mesure avant et après correction                      | Correctif                                                              |
| -------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------- |
| Pauses de la trame hors de la norme                      | 29 puis 9 redémarrages, 4 essais de 25 s              | [micropython-steami-lib#846][mpy846]                                   |
| Aucune annonce de la carte                               | 21 en 130 s, puis 1 en 174 s                          | [micropython-steami-lib#848][mpy848], [arduino-steami-lib#592][ard592] |
| Vide de 63 µs avant l'impulsion de fin                   | 23 en 30 s de lectures, puis 0                        | [micropython-steami-lib#850][mpy850]                                   |
| Silence de 60 µs ou plus dans une trame d'arrière-plan   | Slider : 6 et 9 en 60 s sous charge, puis 1 et 1      | [micropython-steami-lib#919][mpy919], [arduino-steami-lib#657][ard657] |
| Deux trames de la carte à moins de 1 ms l'une de l'autre | Slider : jusqu'à 47 en 60 s, puis 0 avec 1 ms d'écart | [micropython-steami-lib#920][mpy920], [arduino-steami-lib#662][ard662] |

La première et la troisième ne concernaient que MicroPython. La première venait de `sleep_us()`, qui ne dure presque rien quand les interruptions sont coupées. La troisième touchait surtout un Slider. Les deux premières ont été mesurées avec un Rotary Button et un Magnet Sensor, la première et la troisième sur une V1b.

Les deux dernières ont été trouvées en mesurant ce que les modules supportent, durée par durée. Les chiffres et les conditions sont dans [Ce que tolèrent les vrais modules](./tolerances.md), seule page qui les porte.

Ces cinq corrections n'ont pas changé le rythme des Keycap Button ni celui du vibreur du kit B. **Mesuré** (kit A de douze modules sur une V1c, 5 min de repos puis 5 min de lectures, MicroPython) : 290 puis 244 redémarrages de Keycap Button avant les deux derniers correctifs, 285 puis 255 après.

:::note Outils en retard d'une version
Un outil qui embarque une bibliothèque plus ancienne n'a pas forcément ces cinq correctifs. C'est le cas de la branche de l'éditeur Vittascience relue pour cette page : sa bibliothèque est antérieure à [micropython-steami-lib#919][mpy919] et à [micropython-steami-lib#920][mpy920]. L'état de l'éditeur en ligne est à confirmer. Voir [Analyseur, tableau de bord, simulateurs](./outils-navigateur.md).
:::

## Combien de temps dure un redémarrage {#duree}

**Mesuré** (kit A sur une V1c et kit B sur une V1b, bibliothèque Arduino, 1 min de repos puis 7 min de lectures à 10 Hz). Le silence est le temps entre la dernière annonce d'avant le redémarrage et la première d'après. Un module annonce toutes les 500 ms.

| Module               | Redémarrages | Silence le plus court | Médiane    | Le plus long |
| -------------------- | ------------ | --------------------- | ---------- | ------------ |
| Vibreur `3d6a`       | 58           | 300 ms                | 600 ms     | 1 100 ms     |
| Keycap Button `a687` | 206          | 300 ms                | 500 ms     | 1 100 ms     |
| Keycap Button `5bed` | 147          | 300 ms                | 900 ms     | 2 080 ms     |
| Keycap Button `2b0e` | 69           | 299 ms                | 500 ms     | 900 ms       |
| Rotary Button `f096` | 24           | 342 ms                | 876 ms     | 1 100 ms     |
| Slider `73f2`        | 2            | 600 ms                | sans objet | 800 ms       |

Sur 456 redémarrages du kit A, 412 silences durent moins de 1 s, 36 de 1 à 1,5 s et 8 de 1,5 à 2,1 s.

D'après le [firmware public](./tolerances.md#firmware), une erreur interne rendrait un module muet 4,7 s ou plus. Aucun silence n'atteint cette durée : ce sont des remises à zéro simples, le module repart en moins d'une seconde. Les silences de 1,5 à 2 s de `5bed` ressemblent à deux remises à zéro de suite. La cause est donc **supposée** électrique : l'alimentation ou la broche de remise à zéro du module.

Pour le programme, un redémarrage coûte d'une demi-seconde à deux secondes sans ce module.

## Piste en cours : des modules sensibles au 5 V de la carte {#alimentation}

Ces corrections faites, les redémarrages qui restent viennent surtout des Keycap Button. Un Rotary Button et un Slider redémarrent aussi, bien plus rarement. Dans le kit B, seul le vibreur redémarre régulièrement (voir [Les modules du kit B](./kit-b.md#haptic)). Les redémarrages dépendent de l'exemplaire et de ce qui alimente la ligne.

### Changer d'alimentation

Un module Power du kit B, relié à un chargeur, a été ajouté à la chaîne. Il peut l'alimenter avec la carte, ou seul si le câble qui part de la carte n'a pas de conducteur 5 V. **Mesuré** sur une V1c, en MicroPython. Le tableau donne le nombre de redémarrages en 90 s pour quatre Keycap Button, désignés par le début de leur identifiant :

| Alimentation de la chaîne                      | `910e` | `a687` | `5bed` | `2b0e` |
| ---------------------------------------------- | ------ | ------ | ------ | ------ |
| Carte seule                                    | absent | 45     | 17     | 5      |
| Carte et module Power                          | absent | 38     | 22     | 6      |
| Module Power seul                              | absent | 12     | 0      | 0      |
| Carte et module Power, retour au premier câble | absent | 41     | 17     | 1      |
| Carte et module Power, autre câble             | 42     | 40     | 20     | 1      |
| Module Power seul                              | 47     | 11     | 0      | 0      |
| Carte et module Power                          | retiré | retiré | 20     | 0      |
| Module Power seul                              | retiré | retiré | 0      | 0      |

[![Nombre de redémarrages en 90 secondes de trois Keycap Button. a687 : 45 avec la carte seule, 38 avec la carte et un module Power, 12 avec le module Power seul. 5bed : 17, 22 et 0. 2b0e : 5, 6 et 0. Sans le 5 V de la carte, ils redémarrent beaucoup moins. Un quatrième bouton, 910e, redémarre autant dans les deux cas.](/img/diagrams/jacdac-redemarrages-alimentation.svg)](pathname:///img/diagrams/jacdac-redemarrages-alimentation.svg)

Pour la ligne « Carte seule », le module Power est resté dans la chaîne, coupé par son registre `0x001`. Le premier essai « Module Power seul » a une réserve : le chargeur venait d'être débranché puis rebranché.

Aucun des autres modules (curseurs, bouton rotatif, aimants, capteur de lumière, anneau) n'a redémarré pendant ces essais de 90 s. Des essais plus longs en ont montré deux autres : voir [Une carte qui se tait](#muette).

### Un seul module

**Mesuré** sur une V1c : branché seul sur la carte, `5bed` redémarre encore, 10 fois en 90 s, et 3 fois en 48 s quand la carte n'envoie aucune trame. Dans les mêmes conditions, `2b0e` n'a pas redémarré.

Cette mesure de 90 s était trop courte. Des essais plus longs montrent que `2b0e`, seul sur la carte et lu 20 fois par seconde, redémarre environ 2 fois par minute :

| Bibliothèque                   | Son (`tone()`) | Durée  | Redémarrages | Par minute |
| ------------------------------ | -------------- | ------ | ------------ | ---------- |
| MicroPython                    | non            | 16 min | 32           | 2,0        |
| Arduino, avant l'envoi par DMA | non            | 16 min | 27           | 1,7        |
| Arduino, avant l'envoi par DMA | oui            | 15 min | 33           | 2,2        |
| Arduino, envoi par DMA         | oui            | 15 min | 33           | 2,2        |

Les écarts sont trop faibles pour mettre en cause une bibliothèque ou le son. Avec 100 lectures par seconde, les deux versions Arduino donnent 39 et 34 redémarrages en 15 min : lire plus souvent ne change pas nettement le rythme. L'envoi par DMA est devenu le fonctionnement normal de la bibliothèque Arduino ([arduino-steami-lib#598][ard598]).

Le rythme d'un même bouton change beaucoup d'un jour et d'une chaîne à l'autre. **Mesuré** trois jours plus tard, dans une chaîne de douze modules sur une V1c : `2b0e` redémarre 65 fois en 5 min au repos, soit 13 fois par minute, et 40 fois en 5 min de lectures.

### Une carte qui se tait {#muette}

Pour savoir si les trames de la carte sont en cause, un programme témoin écoute les annonces sans jamais rien envoyer. Il a été comparé à deux versions de la bibliothèque Arduino, qui lisent les modules et jouent un son. La chaîne comptait onze modules : trois Keycap Button, un Rotary Button, deux Sliders, deux Magnet Sensors, un Light Sensor, un RGB Ring et un module Power. Les programmes se sont succédé en alternance sur la même V1c, sans toucher au montage. Le tableau donne le nombre de redémarrages, et entre parenthèses le nombre par minute :

| Module               | Arduino avant le DMA, 12 min | Arduino avec DMA, 12 min | Carte muette, 8 min |
| -------------------- | ---------------------------- | ------------------------ | ------------------- |
| Keycap Button `a687` | 353 (29,4)                   | 336 (28,0)               | 126 (15,8)          |
| Keycap Button `5bed` | 170 (14,2)                   | 176 (14,7)               | 167 (20,9)          |
| Keycap Button `2b0e` | 56 (4,7)                     | 45 (3,8)                 | 8 (1,0)             |
| Rotary Button `f096` | 17 (1,4)                     | 14 (1,2)                 | 62 (7,8)            |
| Slider `73f2`        | 1 (0,1)                      | 0                        | 15 (1,9)            |

Le module Power a redémarré une fois, les cinq autres jamais.

Les cinq modules du tableau redémarrent encore quand la carte se tait : ses trames ne sont donc pas la seule cause. Elles changent pourtant le rythme, dans les deux sens. `a687` et `2b0e` redémarrent moins avec une carte muette, `5bed`, le Rotary Button et le Slider davantage.

Un second essai, sans son, a rétabli l'annonce et les lectures séparément. Quatre programmes se sont succédé dans un ordre équilibré, 4 min chacun au total, sur la même chaîne. Nombre de redémarrages :

| Module               | Carte muette | Annonce seule | Lectures seules | Annonce et lectures |
| -------------------- | ------------ | ------------- | --------------- | ------------------- |
| Rotary Button `f096` | 26           | 4             | 86              | 3                   |
| Slider `73f2`        | 9            | 0             | 16              | 0                   |
| Slider `c0a4`        | 0            | 0             | 2               | 0                   |
| Keycap Button `5bed` | 92           | 81            | 8 à 23          | 61                  |
| Keycap Button `a687` | 62           | 119           | 81              | 107                 |
| Keycap Button `2b0e` | 8            | 20            | 11              | 19                  |

Pendant les lectures seules, `5bed` a disparu du bus 15 fois. Son compte est donc incertain.

Le Rotary Button et les Sliders redémarrent quand la carte ne s'annonce pas, et des lectures sans annonce aggravent le défaut. Avec l'annonce, les Sliders ne redémarrent plus et le Rotary Button presque plus. C'est l'une des [causes établies](#causes-établies), et les bibliothèques envoient cette annonce. Un seul Rotary Button a été essayé. Les Keycap Buttons ne suivent pas cette règle : leur défaut a une autre origine, encore inconnue.

Le kit B se comporte autrement. **Mesuré** (kit B sur une V1b, carte muette pendant 75 s) : aucun redémarrage.

### La pile logicielle ne change rien {#pile}

Les mêmes kits ont été comptés le même jour, sur les mêmes cartes, sous quatre piles. **Mesuré** (kit A de douze modules sur une V1c, modules alimentés par la carte) :

| Programme sur la carte             | Durée    | Redémarrages des modules | Par minute  |
| ---------------------------------- | -------- | ------------------------ | ----------- |
| MakeCode                           | 300 s    | 179                      | 36 au moins |
| CODAL en C++                       | 4 × 90 s | 86, 90, 83 et 102        | 55 à 68     |
| MicroPython, au repos              | 300 s    | 280                      | 56          |
| MicroPython, en lisant les modules | 300 s    | 244                      | 49          |
| Arduino, au repos                  | 300 s    | 344                      | 69          |
| Arduino, en lisant les modules     | 300 s    | 282                      | 56          |

Sous MakeCode et CODAL, le comptage passe par la sonde de la carte et voit environ une trame sur deux : ces deux lignes sont des minimums. La répartition est la même partout. Sous MakeCode : `a687` 71, `5bed` 58, `2b0e` 30, `f096` 17.

Sur le kit B (V1b), le vibreur est le seul à redémarrer sous MakeCode comme sous MicroPython : 12 fois en 300 s sous MakeCode, de 37 à 40 fois en 600 s sous MicroPython.

En croisant avec les essais sur l'adaptateur Jacdac d'un micro:bit, les redémarrages suivent la colonne, pas la ligne :

| Qui commande           | Modules alimentés par l'adaptateur du micro:bit                                        | Modules alimentés par la STeaMi |
| ---------------------- | -------------------------------------------------------------------------------------- | ------------------------------- |
| MakeCode               | micro:bit : 0 en 60 s, `a687` et `5bed` compris                                        | STeaMi : 179 en 300 s au moins  |
| MicroPython ou Arduino | STeaMi sous MicroPython, câble sans 5 V : 0 en 180 s, puis 0 en 90 s et 2 679 lectures | STeaMi : 244 à 344 en 300 s     |

Trois cases n'ont pas été essayées : un micro:bit qui commande des Keycap Button alimentés par la STeaMi, MakeCode sur la STeaMi avec des modules alimentés par l'adaptateur, et le même programme MakeCode construit pour les deux cartes. Le détail des piles MakeCode et CODAL est dans [Jacdac sous MakeCode et CODAL](./makecode-codal.md).

### Ce qu'on peut en dire

- **La surcharge du rail 5 V n'explique pas ces redémarrages.** Un bouton seul suffit à les voir, et ajouter du courant ne les réduit pas.
- **Le 5 V de la carte les provoque ou les aggrave.** Le retirer les a fait baisser à chaque essai, sauf pour `910e`. Son défaut n'est pas connu : une ondulation est **supposée**, pas mesurée.
- **Les Keycap Button sont inégaux.** `910e` redémarre quelle que soit l'alimentation. `5bed` seulement avec celle de la carte. `a687` dans les deux cas, environ quatre fois plus avec celle de la carte. `2b0e` n'a pas redémarré en trois essais de 90 s sur le module Power, alors que son rythme sur la carte en laissait attendre environ huit.
- **Les trames de la carte ne suffisent pas à expliquer les redémarrages.** Ils continuent quand elle n'envoie rien.
- **La pile logicielle non plus.** MakeCode et CODAL donnent des comptes du même ordre.
- **Ce sont des remises à zéro simples**, pas des erreurs du firmware des modules : voir [Combien de temps dure un redémarrage](#duree).

Sur l'adaptateur Jacdac d'un micro:bit, huit modules, dont `a687` et `5bed`, n'ont pas redémarré en 180 s. L'adaptateur de référence de Jacdac fournit 4,1 V au lieu de 5 V ; la tension de celui du kit n'a pas été mesurée. Le rôle de cette différence reste à vérifier.

Le suivi est dans [micropython-steami-lib#784](https://github.com/steamicc/micropython-steami-lib/issues/784), et celui des Keycap Button dans [micropython-steami-lib#855](https://github.com/steamicc/micropython-steami-lib/issues/855).

### Cinq modules du kit B d'un coup {#groupe}

**Mesuré**, trois fois (une fois en Arduino, deux fois en MicroPython, kit B sur une V1b) : cinq modules du kit B redémarrent ensemble en une demi-seconde, avec un silence de 1,7 à 2,1 s et de 55 à 62 lectures manquées. L'événement n'a pas pu être reproduit à la demande. Deux explications sont **supposées** : une chute du 5 V de la ligne, ou le 5 V de l'USB partagé pendant qu'une autre carte du même concentrateur était programmée.

## Ce que les bibliothèques rattrapent, et ce qu'elles perdent {#rattrapage}

Un redémarrage se reconnaît au compteur d'annonces qui redescend, ou qui reste le même sous 15 : un module qui redémarre de nouveau entre sa première et sa deuxième annonce dit deux fois le compteur 1. Les deux bibliothèques oublient alors ce qu'elles savaient du module. Elles réécrivent d'elles-mêmes, en arrière-plan et sans attendre un appel, ce que les pilotes lui avaient écrit. Au prochain appel d'une de ses méthodes, elles le règlent de nouveau et lui rendent sa dernière image ou son dernier angle, avec accusé de réception cette fois.

| Réglage ou état                                            | MicroPython                                                                                                                                                                                      | Arduino                                                                                                                                                                                                                                                               |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Luminosité et plafond de courant d'un anneau ou d'un ruban | Réécrits en arrière-plan, puis au prochain appel                                                                                                                                                 | Réécrits en arrière-plan, puis au prochain appel                                                                                                                                                                                                                      |
| Longueur d'un ruban                                        | Réécrite en premier, si un appel du programme avait dû l'écrire                                                                                                                                  | Réécrite en premier, si un appel du croquis avait dû l'écrire : le croquis en a déclaré une et le module en rendait une autre                                                                                                                                         |
| Image d'un anneau ou d'un ruban                            | La dernière image affichée par `fill()`, `clear()` ou `show()` est réécrite après le plafond, en arrière-plan puis au prochain appel. Les pixels changés depuis par `set_pixel()` ne le sont pas | La dernière image affichée par `fill()`, `clear()` ou `show()` est réécrite après le plafond, en arrière-plan puis au prochain appel, où elle attend l'accusé du plafond. Les pixels changés depuis par `setPixel()` ne le sont pas                                   |
| Angle et activation d'un servomoteur                       | Le dernier angle, puis l'activation, sont réécrits pour chaque sortie, seulement si le module avait accusé réception des deux avant de redémarrer                                                | En arrière-plan : le dernier angle, puis l'activation, pour chaque sortie, seulement si le module avait accusé réception des deux avant de redémarrer. Au prochain appel : l'angle, puis l'activation une fois l'angle accusé, sur le module qui avait reçu cet angle |
| Réveil d'un [capteur qui dort](./kit-b.md#sommeil)         | Refait en arrière-plan, puis au prochain appel, qui dure alors environ 0,2 s                                                                                                                     | Refait en arrière-plan, puis au prochain appel, qui dure alors environ 0,2 s                                                                                                                                                                                          |
| Abonnements aux événements                                 | Gardés                                                                                                                                                                                           | Gardés                                                                                                                                                                                                                                                                |
| Relais                                                     | Rouvert, jamais refermé par la bibliothèque, ni en arrière-plan ni au prochain appel : il fermerait un circuit sans que le programme le demande                                                  | Rouvert, jamais refermé par la bibliothèque, ni en arrière-plan ni au prochain appel                                                                                                                                                                                  |
| Vibration en cours                                         | Perdue, jamais rejouée                                                                                                                                                                           | Perdue, jamais rejouée, ni en arrière-plan ni au prochain appel                                                                                                                                                                                                       |

### En MicroPython : la réécriture en arrière-plan {#arriere-plan}

D'après le [README de la bibliothèque](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/README.md) et `jacdac.py`. **Conception** : ces durées sont celles du code, elles n'ont pas été mesurées sur de vrais modules.

- **Ordre.** Les trames partent dans l'ordre de leur première écriture : la longueur d'un ruban, la luminosité, le plafond de courant, puis l'image ; pour un servomoteur, l'angle puis l'activation. Les pixels ne partent jamais sans le plafond avant eux, ni l'activation sans l'angle.
- **Délais.** La première trame part 50 à 150 ms après que la bibliothèque a lu l'annonce du redémarrage, puis une trame toutes les 50 ms. Un anneau retrouve son image 100 ms après la première trame.
- **Sans accusé.** Ces trames ne demandent pas d'accusé de réception : une trame perdue n'est pas renvoyée avant le prochain appel de l'objet. Ce prochain appel réécrit tout, avec accusé cette fois : le module reçoit alors deux fois la même image ou le même angle, sans effet visible.
- **Une fois toutes les 2 s au plus par module.** Un module qui redémarre de nouveau dans ce délai reçoit toutes ses trames, depuis la première, une fois les 2 s passées.
- **Trois fois de suite au plus.** Après trois réécritures, la bibliothèque attend un appel du programme dont toutes les écritures gardées sont accusées, puis compte de nouveau. Un ruban qui redémarre parce que son image demande trop de courant est ainsi essayé trois fois, à 2 s d'écart, puis laissé éteint.
- **Écriture du programme sans accusé.** Une écriture qu'un anneau, un ruban ou un capteur n'accuse pas après trois essais est réécrite une fois en arrière-plan, environ 50 ms plus tard, avec toute la liste et dans le même ordre. Jamais pour un servomoteur : un angle ou une activation sans accusé est oublié, et la sortie reste coupée jusqu'au prochain appel.
- **Seulement le module qui les avait reçues.** Un module branché à la place d'un autre ne reçoit rien avant le prochain appel de son objet. `release()` fait tout oublier pour le module de l'objet.
- **Image ou angle demandé pendant que le module est débranché.** Il est perdu et l'ancien est oublié : rien n'est affiché ni déplacé au retour du module, jusqu'au prochain `fill()`, `show()` ou `set_angle()`. Un anneau reçoit quand même sa luminosité et son plafond.
- **Après la fin du programme.** La réécriture continue tant que la carte n'est pas remise à zéro (Ctrl-D ou bouton RESET) : un anneau débranché puis rebranché se rallume. `clear()` ou `release()` en fin de programme l'évitent.

Risque qui reste, d'après le README : si la trame d'angle rejouée se perd et que celle d'activation arrive, le servomoteur est alimenté à l'angle de départ de son module.

Limites connues : un redémarrage n'est vu qu'à une annonce du module, deux fois par seconde. Deux redémarrages sans annonce entre eux comptent pour un seul, et un redémarrage dont les premières annonces sont perdues n'est pas vu si la suivante porte un compteur plus grand que le dernier lu : il n'est alors suivi d'aucune réécriture. Un module qui redémarre au milieu des trames rejouées n'en reçoit que la fin (les pixels sans leur plafond) jusqu'à ce que son annonce soit lue ; toute la liste repart alors, et le prochain appel de son objet réécrit tout. Le mécanisme est détaillé dans [La bibliothèque MicroPython en détail](./micropython.md#rejeu).

### En Arduino : la réécriture en arrière-plan, puis au prochain appel {#arduino-prochain-appel}

D'après le [README de la bibliothèque](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/README.md), `JacdacBus.cpp`, `JacdacPixels.cpp`, `JacdacRgbStrip.cpp`, `JacdacServo.cpp`, `JacdacSensorModule.cpp` et leurs tests natifs. **Conception** : ces durées sont celles du code, elles n'ont pas été mesurées sur de vrais modules. La réécriture en arrière-plan a été essayée sur l'[émulateur](./emulateur.md), pas sur de vrais modules ([arduino-steami-lib#725](https://github.com/steamicc/arduino-steami-lib/pull/725)).

En arrière-plan, sans appel du croquis (un anneau rempli une seule fois dans `setup()`, un croquis en attente dans `delay()`) :

- **Déclenchement.** L'annonce d'un module dont le compteur est redescendu ou resté le même sous 15, ou le retour d'un module oublié après 2 s sans annonce. Tant que le croquis n'appelle rien, la carte lit cette annonce au plus tard 0,5 s après son arrivée, en même temps qu'elle envoie la sienne.
- **Contexte.** Les trames partent de l'interruption du DMA de réception, à la priorité la plus basse, levée par le tic système. Aucune ne part tant qu'une méthode tient le bus (classe `Guard`), ni pendant qu'une trame arrive. `fill()`, `clear()`, `show()`, `setPixel()`, `setBrightness()` et `setAngle()` le tiennent du début à la fin, entre deux de leurs échanges aussi. La lecture de l'Env Sensor, de l'accéléromètre, du capteur à ultrasons ou d'un capteur du kit climat le tient aussi du début à la fin. La lecture d'un autre capteur ou la commande d'un relais le tient pendant la recherche et le réglage du module (`bind()`), puis pendant son échange, et le lâche entre les deux : d'après le code, une trame réécrite peut partir à cet endroit. Le mécanisme est détaillé dans [La bibliothèque Arduino en détail](./arduino.md#reecriture-arriere-plan).
- **Ordre.** Toute la liste, depuis sa première écriture : la longueur d'un ruban s'il y a lieu, la luminosité, le plafond de courant, puis l'image ; pour un servomoteur, l'angle puis l'activation ; pour un capteur qui dort, le réveil. Les pixels ne partent jamais sans le plafond avant eux, ni l'activation sans l'angle.
- **Dernières valeurs demandées.** La dernière image affichée, le dernier angle, la dernière luminosité, même donnée pendant que le module était débranché. Le plafond de courant est la part actuelle du budget.
- **Délais.** Une trame toutes les 50 ms, la première 50 ms au plus tôt après la lecture de l'annonce. D'après le README, un anneau retrouve son image 0,2 à 0,7 s après l'annonce de son redémarrage.
- **Sans accusé.** Ces trames ne demandent pas d'accusé de réception : une trame perdue n'est pas renvoyée avant le prochain appel de l'objet. Seule exception, une trame dont la pause de départ a été allongée par une interruption, que les vrais modules ignorent : elle repart une fois de plus, 50 ms plus tard. Un plafond perdu alors que l'image arrive laisse l'image au plafond du module jusqu'à cet appel.
- **Contrôle avant chaque trame.** Le module doit être sur la ligne et annoncer le même service au même index. Sinon, ce qui était gardé pour lui est oublié jusqu'au prochain appel de l'objet.
- **2 s entre deux réécritures.** Un module qui redémarre de nouveau moins de 2 s après une réécriture reçoit toute la liste 2 s après la dernière de ces trames. Un redémarrage vu au milieu d'une réécriture l'arrête, et toute la liste repart 2 s plus tard.
- **Trois fois de suite au plus.** Après trois réécritures, le module est laissé tel quel jusqu'à un appel de l'objet dont il accuse toutes les écritures : les réglages et l'image d'un anneau ou d'un ruban, le réveil d'un capteur, l'angle et l'activation d'un servomoteur. Un module qui redémarre chaque fois qu'il reçoit son image, faute de courant, n'est donc pas relancé sans fin.
- **Écriture du croquis sans accusé.** Ce qu'un anneau, un ruban ou un capteur n'accuse pas pendant un appel est réécrit en arrière-plan 50 ms plus tard, avec ou sans redémarrage : toute la liste, dans le même ordre, sans attendre les 2 s. Cette réécriture compte parmi les trois. Jamais pour un servomoteur : un angle ou une activation sans accusé n'est pas réécrit en arrière-plan, la sortie reste coupée, et le prochain appel de l'objet essaie de nouveau.
- **Jamais le relais ni le vibreur**, quoi que le croquis ait fait avant.
- **Seulement le module qui les avait reçues.** Un module branché à la place d'un autre ne reçoit rien avant le prochain appel de son objet. Un anneau ou un ruban débranché pendant qu'un appel repartageait le budget de courant entre les autres ne reçoit rien non plus à son retour : il attend le prochain appel de son objet.
- **Nouvelle image ou nouvel angle après le redémarrage.** Il l'emporte : ce qui restait à réécrire de l'ancien est abandonné, même au milieu de la liste.
- **Image ou angle demandé pendant que le module est débranché.** Il est perdu et l'ancien est oublié : rien n'est affiché ni déplacé au retour du module, jusqu'au prochain `fill()`, `show()` ou `setAngle()`. Un anneau reçoit quand même sa luminosité et son plafond.
- **Objet détruit.** Tout ce qui était gardé pour lui est oublié : un objet local qui sort de sa portée emporte son image ou son angle. Un objet qui rend son module par un nouveau `choose()` ne laisse rien non plus à l'arrière-plan.
- **Deux objets sur le même module.** Un seul état est gardé par service : seuls l'image ou l'angle demandés en dernier sont réécrits, une fois. L'objet dont l'image ou l'angle a été remplacé l'oublie : son prochain appel après un redémarrage réécrit les réglages, pas son ancienne image, et ne déplace pas le bras.

Au prochain appel d'une méthode de l'objet, n'importe laquelle, `isConnected()` comprise :

- **Tout est réécrit de nouveau, avec accusé.** La bibliothèque ne sait pas si les trames de l'arrière-plan sont arrivées : le module reçoit une seconde fois ses réglages, son image ou son angle, sans effet visible. Les pixels ne partent qu'une fois le plafond accusé, et l'activation qu'une fois l'angle accusé. Ce que le module n'accuse pas est réécrit à l'appel suivant.
- **Nouvelle image ou nouvel angle en premier.** `fill()`, `clear()`, `show()` et `setAngle()` envoient la nouvelle image ou le nouvel angle seul, sans l'ancien avant. Toute autre méthode appelée en premier après le redémarrage, `setPixel()` comprise, réécrit l'ancien : un croquis qui appelle `setPixel()` puis `show()` envoie l'ancienne image, puis la nouvelle.
- **Seulement le module qui les avait reçus.** L'angle n'est réécrit que sur le module qui l'avait reçu, aussi après un débranchement : le bras d'un module branché à sa place ne bouge pas avant le prochain `setAngle()`. L'image suit l'objet vers un autre module seulement s'il a le même nombre de LED.
- **Sans borne.** Ni les 2 s ni la limite de trois réécritures ne valent pour cet appel : un croquis qui appelle l'objet en boucle réécrit l'image ou l'angle à chaque redémarrage.

Risque qui reste, d'après le README : si la trame d'angle réécrite en arrière-plan se perd et que celle d'activation arrive, le servomoteur est alimenté à l'angle de départ de son module, jusqu'au prochain appel.

Limites connues :

- un redémarrage n'est vu qu'à une annonce du module. Deux redémarrages sans annonce entre eux comptent pour un seul, et un redémarrage dont les premières annonces sont perdues n'est pas vu si la suivante porte un compteur plus grand que le dernier lu : il n'est alors suivi d'aucune réécriture, en arrière-plan comme au prochain appel ;
- entre le redémarrage d'un module et son annonce, les trames qui restaient d'une réécriture en cours vont à un module qui a oublié les premières. L'annonce arrête cette réécriture, et toute la liste repart 2 s plus tard ;
- le second envoi d'une trame à la pause allongée n'est pas accusé non plus, et il n'y en a qu'un. Ce cas vient de la lecture du code : aucune trame allongée n'a été comptée sur une carte ([arduino-steami-lib#781](https://github.com/steamicc/arduino-steami-lib/pull/781)) ;
- avec deux objets sur le même module, trois cas relevés dans arduino-steami-lib#725 : un angle perdu, puis remplacé par celui d'un autre objet et accusé, est réécrit par le premier objet à son prochain appel ; un objet créé à chaque passage de `loop()` remet à zéro le compte de trois ; un second objet de ruban, créé plus tard avec une autre longueur, écrit quand même la sienne.

Ce qui diffère de MicroPython : la carte lit l'annonce d'un redémarrage jusqu'à 0,5 s après son arrivée quand le croquis n'appelle rien, au lieu de 50 ms ; aucune trame réécrite ne part tant qu'une méthode tient le bus ; et la réécriture ne vit pas plus longtemps que l'objet, alors que MicroPython la continue après la fin du programme et pour un objet abandonné sans `release()`.

### Entre le redémarrage et l'annonce {#avant-annonce}

Entre le redémarrage d'un module et sa première annonce, la bibliothèque ne sait pas encore qu'il a redémarré. Le module, lui, répond déjà : il compte ses événements depuis 1, et un capteur dort. Les deux bibliothèques traitent cette fenêtre de la même façon.

| Cas                                                         | Ce que font les deux bibliothèques                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Appui, aimant ou geste envoyé dans cette fenêtre            | Compté, quel que soit son compteur, si le bus a été lu plus de 200 ms après le dernier événement entendu du même service, avant la lecture qui le trouve. Sinon il est jugé à son compteur (en MicroPython, après l'annonce, à la fenêtre de 400 ms), et il peut passer pour une vieille copie                         |
| Capteur lu dans cette fenêtre                               | Un 0 n'est rendu qu'après lecture de l'état du capteur (registre `0x103`). Le capteur mesure : c'est un vrai 0. Il dort : il est réveillé, ce qui dure environ 0,2 s, puis relu. Il dort encore, ou son état ne répond pas : `nan`. Un capteur qui n'a jamais dit son état est cru, et rien ne lui est demandé de plus |
| Second redémarrage entre la première annonce et la deuxième | Vu : le module annonce deux fois le compteur 1. Il est réglé de nouveau et reçoit ses réécritures, en arrière-plan puis au prochain appel                                                                                                                                                                              |

La règle du 0 vaut pour l'Env Sensor, l'accéléromètre, le capteur à ultrasons et les capteurs du kit climat (Moisture, Solar, Sonar, Line et pH Sensor). Pour l'accéléromètre, trois zéros d'un module qui mesure sont une chute libre, et son état est demandé même s'il ne l'a jamais dit. L'annonce qui suit ne réveille pas le capteur une seconde fois s'il mesure déjà.

Ce qui a été essayé, le 2026-12-29 :

- sur un module émulé (V1c à tester, V1b [émulateur](./emulateur.md), annonce retenue de 300 ms à 1 s) : un appui fait avant l'annonce est compté une fois ; un anneau et un servomoteur redémarrés deux fois au même compteur reçoivent deux fois leurs réglages, leur image ou leur angle ; un capteur de distance lu toutes les 100 ms à travers quatre ou cinq redémarrages ne donne aucun 0. Les scénarios sont listés dans [Essayer la bibliothèque](./essais.md#annonce-retardee) ;
- **Mesuré** en MicroPython sur le kit B, avec une V1b : à un anneau redémarré deux fois à 1 s d'écart, sans appel, la carte envoie de nouveau la luminosité, le plafond et l'image ; la luminosité relue ensuite est celle du programme, les LED n'ont pas été regardées ([micropython-steami-lib#985][mpy985]). L'Env Sensor, redémarré 5 fois et lu toutes les 100 ms, donne 175 lectures sans aucun 0, dont 29 `nan` ; lu toutes les 10 ms, 1 000 lectures sans aucun 0, dont 70 `nan`. Lu sans le contrôle de l'état, ce vrai capteur ne donne pas de 0 non plus : le 0 n'a été reproduit que sur un capteur émulé ([micropython-steami-lib#986][mpy986]) ;
- pas essayé : l'appui fait avant l'annonce d'un vrai module, et aucun de ces cas en Arduino sur de vrais modules ([micropython-steami-lib#984][mpy984], [arduino-steami-lib#775][ard775]).

## Pistes écartées

| Piste                                      | Pourquoi elle ne tient pas                                                                                                                                                                                                                                                                                                        |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Le contenu des trames                      | Des trames adressées à un appareil inexistant provoquaient autant de redémarrages : 9 en 30 s, contre 10 à 11 avec de vraies lectures                                                                                                                                                                                             |
| Des collisions entre la carte et un module | 1 441 trames envoyées après vérification de la ligne : aucune ligne occupée, même résultat. Regarder la ligne 100 µs avant chaque trame, comme le font maintenant les bibliothèques, ne change pas non plus les redémarrages du vibreur (0 et 38, 1 et 54 sans ; 1 et 25, 0 et 38 avec, en 5 min de repos puis 5 min de lectures) |
| Le trafic en lui-même                      | 1 856 lectures en 60 s par un micro:bit : aucun redémarrage                                                                                                                                                                                                                                                                       |
| La surcharge du rail 5 V                   | Un Keycap Button seul sur la carte redémarre, et un module Power ajouté à la chaîne ne change rien                                                                                                                                                                                                                                |
| Un câble défectueux                        | Deux câbles complets différents donnent le même résultat                                                                                                                                                                                                                                                                          |
| Les interruptions coupées pendant l'envoi  | L'envoi par DMA, interruptions actives, donne 67 redémarrages de `2b0e` en 30 min contre 72 avant                                                                                                                                                                                                                                 |
| Trop de lectures                           | Réutiliser une réponse pendant 50 ms ne réduit les redémarrages ni des Keycap Button ni du vibreur                                                                                                                                                                                                                                |
| La pile logicielle                         | MakeCode et CODAL donnent des comptes du même ordre : voir [La pile logicielle ne change rien](#pile)                                                                                                                                                                                                                             |
| Une erreur du firmware des modules         | Elle rendrait le module muet 4,7 s ou plus ; aucun silence ne dépasse 2,1 s                                                                                                                                                                                                                                                       |

**Un module qui redémarre sur une carte n'est pas forcément en panne** : l'essayer avec une autre alimentation avant de conclure.

## Le déroulé de l'enquête {#enquete}

Les essais de décembre 2026, dans l'ordre. Chacun compte les redémarrages d'après les annonces des modules.

| Question                                    | Essai                                                                         | Résultat                                                                   | Conclusion                                                                           |
| ------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Le langage ou la version de la carte ?      | Même boucle de lecture, 45 s                                                  | V1c en MicroPython : 33 ; V1c en Arduino : 27 ; V1b en Arduino : 27        | Ni l'un ni l'autre                                                                   |
| Le trafic ?                                 | Mêmes modules lus par un micro:bit, 60 s                                      | 0                                                                          | Quelque chose est propre à la STeaMi                                                 |
| La forme des trames ?                       | Trames captées, puis envoyées avec les durées d'un module                     | 12 et 14, puis 6 et 7 en 45 s                                              | Une cause, pas la seule                                                              |
| Moins de trames, avec l'envoi automatique ? | 3 × 45 s d'écoute, de lectures, d'envoi automatique                           | 6, 56 et 57                                                                | Aucun gain sur cette ligne                                                           |
| La carte ou le module ?                     | Un Rotary Button passe d'une V1c à une V1b                                    | Les redémarrages le suivent ; un second exemplaire en a dix fois moins     | Exemplaires inégaux ; module jugé en panne, trop vite                                |
| Un module gêne-t-il son voisin ?            | Ce Rotary Button retiré de la V1c, même trafic                                | Le Slider voisin passe de 32 redémarrages à 1                              | Oui, par l'alimentation ou les connecteurs, sans que ce soit tranché                 |
| Que fait le micro:bit de plus ?             | Voyants comparés, puis annonce de client ajoutée                              | De 21 en 130 s à 1 en 174 s                                                | Deuxième cause                                                                       |
| Que font ses trames de différent ?          | Trames du micro:bit captées par une STeaMi                                    | 10 µs de vide avant la fin, contre 63 µs                                   | Troisième cause                                                                      |
| Est-ce fini ?                               | 3 × 3 × 45 s avec six modules, puis sept et huit                              | Avec sept et huit modules, des redémarrages reviennent                     | Il reste une cause liée à la ligne ou à l'alimentation                               |
| La forme de l'annonce ?                     | Aucune annonce, puis quatre variantes, 20 s chacune                           | Un Keycap Button redémarre même sans aucune trame                          | Pour ce module, les trames ne sont pas en cause                                      |
| L'alimentation ?                            | Mêmes modules, alimentés par le micro:bit puis par la STeaMi                  | 0, puis 60 en 180 s                                                        | L'alimentation joue un rôle                                                          |
| Un manque de courant ?                      | Module Power ajouté, puis seul ; un bouton seul sur la carte                  | Aucun gain avec la carte, forte baisse sans elle ; `5bed` redémarre seul   | Pas une surcharge : [5 V de la carte et exemplaires](#alimentation)                  |
| Un Keycap Button est-il épargné ?           | `2b0e` seul sur la carte, 16 min en MicroPython et 16 min en Arduino          | 32 et 27                                                                   | Non : 90 s ne suffisaient pas à le voir                                              |
| Les trames sont-elles en cause ?            | Tout le kit A, carte muette 8 min, puis deux versions Arduino 12 min chacune  | Cinq modules redémarrent, même carte muette                                | Pas la seule cause ; Rotary Button et Slider sont touchés aussi                      |
| Annonce ou lectures ?                       | Mêmes modules, quatre programmes de 4 min : muet, annonce, lectures, les deux | Rotary Button : 26, 4, 86 et 3 redémarrages                                | L'annonce manquante explique le Rotary Button et les Sliders, pas les Keycap Buttons |
| Que supportent vraiment les modules ?       | Trames déformées exprès, une durée à la fois, 60 s par essai                  | Redémarrages dès 60 µs de silence, et sous 1 ms entre deux trames          | Quatrième et cinquième causes : [tolérances](./tolerances.md)                        |
| Remise à zéro ou erreur du firmware ?       | Durée du silence à chaque redémarrage, 8 min                                  | De 0,3 à 2,1 s, jamais 4,7 s                                               | Remises à zéro simples : [durée](#duree)                                             |
| La pile logicielle ?                        | Mêmes kits sous MakeCode et CODAL, le même jour                               | 179 en 300 s au moins sous MakeCode, 244 à 344 sous MicroPython et Arduino | Non : [la pile ne change rien](#pile)                                                |

### Les conclusions corrigées en route

- **« L'annonce de client ne change rien. »** C'était le résultat du premier essai : 25 redémarrages avec, 20 sans. La forme des trames en provoquait alors tant que l'effet de l'annonce ne se voyait pas. Quand plusieurs causes se superposent, une correction sans effet visible peut être utile : la réessayer après chaque autre correction.
- **« Ces modules sont en panne. »** Quatre modules ont été mis de côté. Deux Keycap Button se sont révélés sains avec une autre alimentation. Un troisième, `910e`, redémarre aussi sur le module Power. Le Rotary Button n'a pas encore été réessayé.
- **« La carte manque de courant. »** Le calcul du [courant disponible](./alimentation.md#courant) rendait cette explication plausible. Deux essais simples l'ont écartée : brancher un seul bouton, et ajouter une alimentation.
- **« Ce bouton est sain. »** `2b0e` n'avait pas redémarré en 90 s, seul sur la carte. À 2 redémarrages par minute, un essai aussi court peut n'en montrer aucun.
- **« Ce bouton est le plus calme. »** `2b0e` redémarrait 2 fois par minute seul sur la carte, puis 13 fois par minute trois jours plus tard dans une chaîne de douze modules. Un rythme ne vaut que pour le jour et le montage où il a été mesuré.
- **« Seuls les Keycap Button redémarrent. »** Les essais de 90 s le laissaient croire. En 12 minutes, un Rotary Button et un Slider ont redémarré aussi.
- **« Le problème est réglé. »** Six modules sans redémarrage ne garantissaient rien pour huit. Essayer la ligne la plus longue qu'on compte utiliser.

Deux observations ont fait avancer l'enquête sans aucun appareil : la durée des éclats des voyants, plus longue sur la STeaMi que sur le micro:bit, et l'absence de décrochage des mêmes Keycap Button sur le micro:bit.

### Les essais qui restent

La liste suit [micropython-steami-lib#855](https://github.com/steamicc/micropython-steami-lib/issues/855). Aucun n'est fait à ce jour.

1. Observer le 5 V à l'oscilloscope sur D25, sans module, puis avec le Keycap Button `5bed`. Les points de mesure sont sur la [photo de la carte](./alimentation.md#mesurer-le-rail).
2. Observer le 3,3 V à l'intérieur d'un Keycap Button pendant qu'il redémarre.
3. Brancher `5bed`, puis `910e`, seuls sur l'adaptateur du micro:bit, et `910e` seul sur le module Power.
4. Laisser `2b0e` seul sur le module Power pendant 15 min.
5. Échanger `a687` et `2b0e` dans la chaîne : le défaut suit-il le module ou la place ?
6. Comparer les circuits d'un Keycap Button qui redémarre souvent et d'un autre qui redémarre peu.
7. Réessayer le Rotary Button mis de côté.
8. Reprendre l'essai des quatre programmes en ajoutant le son, puis avec un autre Rotary Button.
9. Faire commander par un micro:bit des Keycap Button alimentés par la STeaMi.
10. Kit B : débrancher le vibreur, relancer les lectures et écouter, pour confirmer que le bruit de moteur entendu est le sien (voir [Les modules du kit B](./kit-b.md#haptic)).
11. Demander à KittenBot si le défaut est connu.

Le capteur à ultrasons du kit B, qui s'éteint sur la carte, a sa propre liste dans [micropython-steami-lib#866](https://github.com/steamicc/micropython-steami-lib/issues/866) : voir [Les modules du kit B](./kit-b.md#ultrasons).

## Trier les Keycap Button {#trier}

Avant un atelier, brancher chaque Keycap Button **seul** sur la carte, avec le câble qui servira, puis lancer le programme ci-dessous. Il compte pendant 5 minutes : en une seule, un bouton comme `2b0e` peut passer pour bon.

Chaque redémarrage peut faire perdre un appui ou le compter deux fois. Les quatre exemplaires essayés redémarrent tous sur la carte, de 2 à 30 fois par minute environ : garder ceux qui redémarrent le moins et écarter les autres. Le rythme d'un bouton seul ne prédit pas celui qu'il aura dans une longue chaîne.

## Compter les redémarrages

Regarder les voyants ne suffit pas, car un redémarrage dure moins d'une seconde. Ce programme MicroPython écoute la ligne pendant 5 minutes et compte. Il lit des attributs internes de la bibliothèque, qui peuvent changer :

```python norun
import jacdac
from time import sleep_ms, ticks_diff, ticks_ms

bus = jacdac.get_bus()
dernier = {}  # identifiant -> dernier compteur d'annonces
total = {}

DUREE_MS = 5 * 60_000

debut = ticks_ms()
while ticks_diff(ticks_ms(), debut) < DUREE_MS:
    for module in bus.devices():
        nom = module.id.hex()[:4]
        if module.restarts < dernier.get(nom, 0):
            total[nom] = total.get(nom, 0) + 1
            print(nom, "a redémarré")
        dernier[nom] = module.restarts
    sleep_ms(50)

for nom in sorted(dernier):
    print(nom, ":", total.get(nom, 0), "redémarrage(s)")
```

Un module nouvellement branché repart de 1, comme après un redémarrage : ne toucher à rien pendant la mesure. Deux redémarrages à moins d'une seconde d'écart peuvent n'en compter qu'un.

### Les pièges du comptage

- Un module muet plus de 2 s est oublié par le bus. S'il revient ensuite, son redémarrage n'est pas compté par un programme qui ne suit que les modules présents.
- En MicroPython, le bus crée un nouvel objet pour le module à chaque redémarrage. Un programme qui garde l'ancien objet le croit muet pour toujours : relire `bus.devices()` à chaque tour, comme ci-dessus.
- Ne pas programmer une autre carte du même concentrateur USB pendant un comptage : voir [Cinq modules du kit B d'un coup](#groupe).
- Pour mesurer des durées de lecture, juger sur un histogramme. Une lecture reprise une fois dure 35 à 36 ms : un seuil à 35 ms coupe ce pic en deux et fait croire à un changement.
- Pour charger le processeur par une interruption pendant un essai, choisir une période qui n'est pas un multiple de 1 ms, par exemple 937 µs. Sinon la charge reste synchrone avec les attentes du programme et l'essai passe à tort.
- Sous MakeCode et CODAL, un comptage par la sonde de la carte voit environ une trame sur deux : il donne un minimum.

## Chercher la cause

1. **Regarder les voyants.** Un clignotement lent et régulier signale l'absence d'annonce, pas un redémarrage.
2. **Compter sans lire les modules**, puis en les lisant. Un module qui redémarre sans trafic ne souffre pas des trames.
3. **Retirer des modules**, un par un. Des redémarrages qui disparaissent avec un module de moins font soupçonner l'alimentation ou un connecteur.
4. **Échanger deux modules de place** : le défaut suit-il le module ou la position ?
5. **Changer d'alimentation**, sans changer de programme.
6. **Répéter.** Le même essai, refait à l'identique, a donné de 6 à 24 redémarrages : une seule mesure courte ne prouve rien.

Ne changer qu'une chose à la fois, et noter la durée de chaque essai.

### Deux cartes sur une même ligne

Pour comparer deux émetteurs ou capter les trames d'un autre, relier les deux lignes par un câble Jacdac **sans son conducteur 5 V** : deux alimentations ne doivent pas se retrouver l'une contre l'autre. Données et masse suffisent. La seconde carte peut alors mesurer les durées sur PB7 : l'[émulateur de modules](./emulateur.md) sait le faire.

Une capture passive, à deux cartes sur le câble et sans aucun module, peut donner des durées fausses. **Mesuré** sur les trames de MakeCode : une impulsion de fin de 17,75 à 18 µs en capture passive, de 12,5 à 12,75 µs avec l'émulateur comme instrument. La cause est **supposée** : une remontée lente de la ligne. Le contenu des trames, lui, ne dépend pas de l'instrument.

## Voir aussi

- [Ce que tolèrent les vrais modules](./tolerances.md) : les durées que les modules acceptent ou refusent.
- [Alimentation](./alimentation.md) : le rail 5 V et ses limites.
- [Émettre et recevoir avec la STeaMi](./steami.md) : les durées d'une trame.
- [Les modules du kit A](./kit-a.md) : le comportement normal des modules.

[mpy846]: https://github.com/steamicc/micropython-steami-lib/pull/846
[mpy848]: https://github.com/steamicc/micropython-steami-lib/pull/848
[mpy850]: https://github.com/steamicc/micropython-steami-lib/pull/850
[mpy919]: https://github.com/steamicc/micropython-steami-lib/pull/919
[mpy920]: https://github.com/steamicc/micropython-steami-lib/pull/920
[mpy984]: https://github.com/steamicc/micropython-steami-lib/pull/984
[mpy985]: https://github.com/steamicc/micropython-steami-lib/pull/985
[mpy986]: https://github.com/steamicc/micropython-steami-lib/pull/986
[ard592]: https://github.com/steamicc/arduino-steami-lib/pull/592
[ard598]: https://github.com/steamicc/arduino-steami-lib/pull/598
[ard657]: https://github.com/steamicc/arduino-steami-lib/pull/657
[ard662]: https://github.com/steamicc/arduino-steami-lib/pull/662
[ard775]: https://github.com/steamicc/arduino-steami-lib/pull/775
