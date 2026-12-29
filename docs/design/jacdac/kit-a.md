---
title: Les modules du kit A
sidebar_position: 11
description: 'Services, registres, événements et comportements relevés sur les six modules du kit A de KittenBot.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Keycap keycap Forward -->

# Les modules du kit A de KittenBot

Ce que répondent les six modules du kit A, relevé sur la ligne avec un à trois exemplaires de chacun. Le catalogue de Jacdac décrit tout ce qu'un service peut proposer ; un module n'en fournit qu'une partie.

<TOCInline toc={toc} />

<PhotosJacdac
modules={[
'keycap-button',
'rotary-button',
'slider',
'light-sensor',
'magnet-sensor',
'rgb-ring',
]}
/>

## Services

| Module        | N° 1                           | N° 2                | Numéro de produit |
| ------------- | ------------------------------ | ------------------- | ----------------- |
| Keycap Button | bouton `0x1473A263`            |                     | 926152985         |
| Rotary Button | encodeur rotatif `0x10FA29C9`  | bouton `0x1473A263` | 984959466         |
| Slider        | potentiomètre `0x1F274746`     |                     | 1054684252        |
| Light Sensor  | niveau de lumière `0x17DC9A1C` |                     | 1017391393        |
| Magnet Sensor | champ magnétique `0x12FE180F`  |                     | 1018441315        |
| RGB Ring      | LED `0x1609D4F0`               |                     | 924243657         |

Un programme qui cherche un bouton simple doit écarter le Rotary Button, qui a lui aussi un service bouton.

Les bibliothèques reconnaissent un module à ses services, pas à son numéro de produit. Trois modules du Climate Action Kit de Forward Education ont les mêmes services que des modules du kit A et sont donc pris par les mêmes classes : le Dial Button comme un Rotary Button, le Touch Sensor comme un Keycap Button, les LED Lights comme un RGB Ring. Voir [Les modules du Climate Action Kit](./kit-climat.md#memes-classes).

## Valeurs

| Module        | Registre `0x101`                  | Remarque                                               |
| ------------- | --------------------------------- | ------------------------------------------------------ |
| Keycap Button | 0 ou 65535                        | Tout ou rien (registre `0x180` à 0)                    |
| Rotary Button | entier signé de 32 bits, en crans | 20 crans par tour (registre `0x180`)                   |
| Slider        | 0 à 65535                         | Seuls les 8 bits de poids fort varient : 256 positions |
| Light Sensor  | 0 à 65535                         |                                                        |
| Magnet Sensor | −32768 à 32767                    | Zéro au-dessous d'environ 12 % de l'échelle            |

Pour le RGB Ring :

| Registre | Contenu                    | Valeur au démarrage |
| -------- | -------------------------- | ------------------- |
| `0x001`  | luminosité demandée        | 100 sur 255         |
| `0x002`  | couleurs, 3 octets par LED | éteint              |
| `0x007`  | courant maximal            | 75 mA               |
| `0x180`  | luminosité appliquée       | 100 sur 255         |
| `0x182`  | nombre de LED              | 8                   |

L'anneau réduit de lui-même la luminosité appliquée pour respecter son courant maximal. Les 75 mA de départ dépassent à eux seuls le courant [calculé](./alimentation.md#courant) pour la carte. La consommation réelle de l'anneau n'a pas été mesurée.

### Ce que les bibliothèques règlent {#budget}

Avant d'allumer un anneau, les deux bibliothèques changent ces valeurs de départ ([`jacdac_rgbring.py`][pyring], [`JacdacPixels.cpp`][pixels]) :

- la luminosité demandée passe à 26 sur 255, soit environ 10 % ;
- le courant maximal est pris dans une enveloppe de 60 mA, commune à toutes les lumières de la ligne (anneaux, et rubans du [kit B](./kit-b.md#strip)). Elle est divisée à parts égales : 60 mA pour une lumière seule, 30 mA chacune pour deux ;
- chaque lumière reçoit sa part dans le registre `0x007`, par une écriture avec accusé de réception. La part n'est tenue pour acquise qu'une fois l'accusé reçu ; sinon elle est réécrite à l'appel suivant.

Les parts sont recalculées quand une lumière arrive sur la ligne ou la quitte. Ces 60 mA sont un choix des bibliothèques, pas une mesure de ce que la carte peut fournir.

Après le redémarrage d'un anneau, les deux bibliothèques ne font pas la même chose :

- en MicroPython, la luminosité, le courant maximal puis la dernière image affichée par `fill()`, `clear()` ou `show()` sont réécrits en arrière-plan, sans appel du programme : un anneau rempli une seule fois se rallume. Les pixels changés depuis par `set_pixel()` ne sont pas renvoyés. Le premier appel d'une méthode réécrit ensuite le tout, avec accusé de réception ;
- en Arduino, la luminosité, le courant maximal puis la dernière image affichée par `fill()`, `clear()` ou `show()` sont réécrits au premier appel d'une méthode de l'objet, n'importe laquelle, `isConnected()` comprise. L'image attend l'accusé de réception du courant maximal, et les pixels changés depuis par `setPixel()` ne sont pas renvoyés. Sans appel, rien n'est réécrit : un anneau rempli une seule fois reste éteint tant que le croquis n'appelle pas son objet. Le renvoi en arrière-plan est en cours ([arduino-steami-lib#725](https://github.com/steamicc/arduino-steami-lib/pull/725)).

Délais et bornes sont dans [Modules qui redémarrent](./redemarrages.md#rattrapage).

## Événements

| Code   | Bouton                           | Magnet Sensor  |
| ------ | -------------------------------- | -------------- |
| `0x01` | appui                            | aimant détecté |
| `0x02` | relâchement, avec la durée en ms | aimant parti   |
| `0x81` | maintien, avec la durée en ms    |                |

Relevé sur le Rotary Button :

- les trois copies partent à 0, 21 et 123 ms ;
- le maintien commence à 500 ms et revient toutes les 500 ms. Sa durée est mise à jour dans chaque copie : 500, 520 puis 620 ;
- un nouvel événement annule la dernière copie du précédent.

## Annonces et envoi automatique

- Une annonce part toutes les 523 ms (500 ms dans la norme).
- Les modules ignorent la demande d'annonce prévue par la norme : après la mise en route du programme, il faut attendre leur prochaine annonce.
- En envoi automatique, une valeur part toutes les 102 ms, quel que soit l'intervalle demandé, et l'envoi s'arrête après le nombre de valeurs écrit dans `0x003`, 255 au plus. Soit environ 26 secondes : le client doit réécrire ce registre avant la fin.
- Un module qui redémarre arrête son envoi automatique jusqu'à la relance suivante. **Mesuré** sur une carte V1c avec une chaîne de 12 modules, pendant 300 s, l'envoi étant relancé toutes les 10 s : sur 2 900 valeurs attendues, les Keycap Button qui redémarrent n'en ont donné que 427 à 1 474. Les causes de ces redémarrages sont dans [Modules qui redémarrent](./redemarrages.md).
- Les registres de version du firmware et de durée de fonctionnement restent sans réponse.

Les bibliothèques MicroPython et Arduino n'utilisent pas l'envoi automatique : elles lisent chaque valeur à la demande. Ce que ces modules supportent mal dans les trames de la carte (silences, trames trop rapprochées) est mesuré dans [Ce que tolèrent les vrais modules](./tolerances.md).

## Le voyant {#voyant}

[![Trois rythmes du voyant sur quatre secondes. Un éclat bref toutes les 500 ms : le module entend l'annonce de la carte. Allumé une seconde puis éteint une seconde : il n'entend aucun client. Un éclat long parmi des éclats brefs : il vient sans doute de redémarrer.](/img/diagrams/jacdac-voyant.svg)](pathname:///img/diagrams/jacdac-voyant.svg)

| Voyant                               | Signification                            |
| ------------------------------------ | ---------------------------------------- |
| Éclat bref toutes les 500 ms         | Le module entend l'annonce d'un client   |
| Allumé 1 s, éteint 1 s               | Le module n'entend aucun client          |
| Un éclat long parmi des éclats brefs | Le module vient sans doute de redémarrer |

Regarder le voyant suffit pour un premier diagnostic, sans programme ni appareil de mesure.

Les deux premiers rythmes se retrouvent dans [jacdac-c](https://github.com/microsoft/jacdac-c), l'implémentation de référence : un module qui reçoit une annonce portant le drapeau « client » fait un éclat bref, et passe à une seconde allumé, une seconde éteint après environ 2 s sans en recevoir. Le firmware réellement installé dans les modules de KittenBot n'est pas connu ; le relevé montre seulement que les modules du kit se comportent de la même façon.

## Voir aussi

- [Les modules du kit B](./kit-b.md) : capteurs, actionneurs et module d'alimentation.
- [Les modules du Climate Action Kit](./kit-climat.md) : les modules de Forward Education, dont trois servis par les classes du kit A.
- [Trames, services et événements](./trames.md) : le rôle des classes, registres et événements.
- [Émulateur de modules](./emulateur.md) : ces six modules joués par une seconde STeaMi.
- [Jacdac en MicroPython](../../software/micropython/parcours/jacdac/index.md) : ces modules dans un programme.
- [Catalogue des services Jacdac](https://jacdac.github.io/jacdac-docs/services/).

[pyring]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_rgbring.py
[pixels]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacPixels.cpp
