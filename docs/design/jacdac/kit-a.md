---
title: Les modules du kit A
sidebar_position: 6
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Keycap keycap -->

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

L'anneau réduit de lui-même la luminosité appliquée pour respecter son courant maximal. Les 75 mA de départ dépassent à eux seuls le courant [calculé](./alimentation.md#courant) pour la carte. La bibliothèque abaisse ce maximum à 60 mA et la luminosité à environ 10 %. La consommation réelle de l'anneau n'a pas été mesurée.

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

- Une annonce part toutes les **523 ms** (500 ms dans la norme).
- Les modules **ignorent la demande d'annonce** prévue par la norme : après la mise en route du programme, il faut attendre leur prochaine annonce.
- En envoi automatique, une valeur part toutes les **102 ms**, quel que soit l'intervalle demandé, et l'envoi s'arrête après le nombre de valeurs écrit dans `0x003`, 255 au plus. Soit environ 26 secondes : le client doit réécrire ce registre avant la fin.
- Les registres de version du firmware et de durée de fonctionnement restent sans réponse.

## Le voyant {#voyant}

[![Trois rythmes du voyant sur quatre secondes. Un éclat bref toutes les 500 ms : le module entend l'annonce de la carte. Allumé une seconde puis éteint une seconde : il n'entend aucun client. Un éclat long parmi des éclats brefs : il vient sans doute de redémarrer.](/img/diagrams/jacdac-voyant.svg)](pathname:///img/diagrams/jacdac-voyant.svg)

| Voyant                               | Signification                            |
| ------------------------------------ | ---------------------------------------- |
| Éclat bref toutes les 500 ms         | Le module entend l'annonce d'un client   |
| Allumé 1 s, éteint 1 s               | Le module n'entend aucun client          |
| Un éclat long parmi des éclats brefs | Le module vient sans doute de redémarrer |

Regarder le voyant suffit donc pour un premier diagnostic, sans programme ni appareil de mesure.

## Voir aussi

- [Les modules du kit B](./kit-b.md) : capteurs, actionneurs et module d'alimentation.
- [Trames, services et événements](./trames.md) : le rôle des classes, registres et événements.
- [Jacdac en MicroPython](/docs/software/micropython/parcours/jacdac) : ces modules dans un programme.
- [Catalogue des services Jacdac](https://jacdac.github.io/jacdac-docs/services/).
