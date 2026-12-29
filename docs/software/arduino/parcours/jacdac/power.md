---
title: "Le module d'alimentation Jacdac"
sidebar_label: 'Alimentation (Power)'
sidebar_position: 12
description: 'Le module Jacdac Power sur la carte STeaMi en Arduino : alimenter les modules gourmands et détecter une surcharge.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le module d'alimentation Jacdac

![Un cuisinier sert de la soupe dans une marmite en forme de batterie à deux personnages affamés](/img/software/jacdac/jacdac-power-banniere.webp)

Le module Power du kit Jacdac B de KittenBot alimente la chaîne de modules avec un chargeur USB-C. Il est nécessaire avec les servomoteurs, le relais et le ruban de LED, qui demandent plus de courant que la carte n'en donne.

<PhotosJacdac modules={['power']} />

## Le programme

Ce croquis affiche chaque seconde l'état du module, et prévient quand il a coupé le courant parce que les autres modules en demandaient trop.

```cpp file=.external/arduino-steami/examples/JACDAC/PowerModule/PowerModule.ino

```

<EssayerExemple id="JACDAC/PowerModule" />

## Essayer

[![Le chargeur, sur une prise, est relié au port USB-C du module Power, qui alimente la chaîne Jacdac : servomoteur, relais, ruban de LED. Module branché : il alimente la chaîne. Câble Jacdac débranché : module absent](/img/diagrams/module-power.svg)](pathname:///img/diagrams/module-power.svg)

1. Brancher le module Power sur le connecteur Jacdac de la carte. Brancher le chargeur sur une prise et sur le port USB-C du module Power. La carte garde son propre câble USB. Puis lancer le croquis.
2. Lire le moniteur série : une ligne par seconde donne l'état du module. D'habitude, il alimente la chaîne : c'est l'état `POWERING` du tableau plus bas, qui explique aussi les autres.
3. Débrancher le câble Jacdac du module Power, sans toucher au chargeur. Au bout de deux secondes environ, une ligne `J01` s'affiche, puis l'état est celui d'un module absent.
4. Rebrancher le câble. Le module est retrouvé et son état revient, sans relancer le croquis.

## Comment ça marche

`status()` renvoie l'état du module sous forme de texte. `wasOverloaded()` dit si une surcharge a eu lieu depuis le dernier appel, même brève.

## Les états

| État            | Signification                                            |
| --------------- | -------------------------------------------------------- |
| `POWERING`      | le module alimente la chaîne                             |
| `OVERLOAD`      | surcharge : débrancher un servomoteur ou un ruban de LED |
| `OVERPROVISION` | une autre source alimente déjà la chaîne                 |
| `DISALLOWED`    | la sortie est coupée                                     |
| texte vide      | le module est absent                                     |

## Si tous les modules s'éteignent {#chaine-eteinte}

Quand les voyants de tous les modules s'éteignent ensemble, le croquis n'est en général pas en cause. Vérifier la chaîne :

1. **Le chargeur du module Power est-il branché ?** Dans la chaîne sans son chargeur, le module Power éteint aussi les autres modules. Brancher le chargeur, ou retirer le module Power de la chaîne.
2. **Deux modules se touchent-ils ?** Leurs pastilles métalliques ne sont pas protégées. Si elles se touchent, le module Power peut couper le courant. Écarter les modules, puis rallumer le module Power.

Pour éviter ces coupures, poser les modules à quelques centimètres les uns des autres, sur une table en bois, du carton ou du papier, jamais sur du métal.

## Méthodes

| Méthode                   | Rôle                                                      |
| ------------------------- | --------------------------------------------------------- |
| `JacdacPowerModule power` | l'objet du module                                         |
| `status()`                | l'état du module, un mot du tableau ci-dessus             |
| `wasOverloaded()`         | `true` si une surcharge a eu lieu depuis le dernier appel |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, l'état est vide et le croquis continue (voir [Module absent](./index.md#module-absent)).

La bibliothèque ne permet pas d'éteindre le module : quand il alimente seul la chaîne, il se couperait lui-même, jusqu'à ce que son chargeur soit débranché puis rebranché.

## Voir aussi

- [Alimentation des modules Jacdac](../../../../design/jacdac/alimentation.md) : les courants mesurés.
