---
sidebar_position: 3.5
title: 'Modules Jacdac'
description: 'Les modules à brancher sur le connecteur Jacdac de la STeaMi : ceux qui existent et sont pris en charge, et les six modules en projet, avec leur fiche.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore KittenBot Forward Education -->

# Modules Jacdac

Un module Jacdac se branche sur le [connecteur Jacdac](../main-components/connectors/jacdac.md) de la carte et ajoute une mesure ou une action. Les modules se branchent aussi les uns à la suite des autres.

Cette page présente deux familles : les modules du commerce, déjà utilisables, et les modules que le projet STeaMi prévoit de créer.

<TOCInline toc={toc} />

## Modules déjà pris en charge {#existants}

Ces modules s'achètent et disposent d'un pilote. [Où se procurer le matériel](../ou-se-procurer.md#modules-jacdac) indique les fabricants et les boutiques.

| Famille                                 | Exemples                                                | Fiche technique                                                        |
| --------------------------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------- |
| Kit A de KittenBot                      | Boutons, curseur, lumière, aimant, anneau de LED        | [Les modules du kit A](../../design/jacdac/kit-a.md)                   |
| Kit B de KittenBot                      | Température et humidité, distance, relais, alimentation | [Les modules du kit B](../../design/jacdac/kit-b.md)                   |
| Climate Action Kit de Forward Education | Humidité du sol, soleil, distance, ligne                | [Les modules du Climate Action Kit](../../design/jacdac/kit-climat.md) |
| Capteur de pH de Forward Education      | pH d'un liquide                                         | [Mesurer un pH](../../software/arduino/parcours/jacdac/ph.md)          |

## Modules en projet {#en-projet}

Ces modules couvrent des mesures utiles en sciences qu'aucun module déjà pris en charge ne donne. **C'est un travail en cours** : aucun n'est encore disponible, et les fiches décrivent ce qui est prévu. Elles peuvent changer.

| Module                                         | Ce qu'il apporte                           | Étendue prévue                        |
| ---------------------------------------------- | ------------------------------------------ | ------------------------------------- |
| [Voltmètre](./voltmetre.md)                    | La tension entre deux points d'un montage  | ±25 V                                 |
| [Ampèremètre](./amperemetre.md)                | Le courant qui traverse un montage         | ±3 A                                  |
| [Capteur de CO₂](./co2.md)                     | La concentration en CO₂ de l'air           | 400 à 5 000 ppm                       |
| [Balance](./balance.md)                        | La masse d'un objet                        | 0 à 5 kg                              |
| [Capteur de particules fines](./particules.md) | Les poussières en suspension dans l'air    | 0 à 1 000 µg/m³                       |
| [Liaison LoRa](./lora.md)                      | L'envoi de messages à plusieurs kilomètres | Dépend du lieu, du relief et du débit |

## Ce que les modules en projet ont en commun {#en-commun}

### Alimentation

Un module Jacdac fonctionne entre **3,5 et 5,5 V** (norme). La carte est prévue pour fournir **100 mA**, à partager entre tous les modules branchés : voir [Alimentation des modules Jacdac](../../design/jacdac/alimentation.md). Au-delà, il faut un module d'alimentation, comme le Power du kit B.

Objectif proposé : moins de 30 mA en moyenne par module, sauf pour les particules fines et l'émission LoRa.

### Format

Ces choix concernent les modules à fabriquer. La [liaison LoRa](./lora.md) reprend une carte du commerce, avec un câble adaptateur.

- Trous de fixation au pas de 10 mm, comme le format [EC30](https://jacdac.github.io/jacdac-docs/ddk/design/ec30/) des modules Jacdac.
- Deux connecteurs, à gauche et à droite, pour brancher les modules à la suite (proposé).
- Une LED d'état, et le nom du module écrit en français (proposé).

### Logiciel

- Le module s'annonce tout seul : rien à configurer dans le programme.
- L'étalonnage reste dans le module (proposé). Il est donc conservé si le module change de carte.
- Les mesures se liront en MicroPython, en Arduino et avec les blocs de MakeCode, comme pour les modules déjà pris en charge (prévu).

## Voir aussi

- [Connecteur Jacdac](../main-components/connectors/jacdac.md) : brochage et emplacement sur la carte
- [Jacdac en détail](../../design/jacdac/index.md) : fonctionnement de la ligne et des messages
- [Où se procurer le matériel](../ou-se-procurer.md#modules-jacdac)
