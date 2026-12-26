---
title: Utiliser ses propres pilotes
sidebar_position: 4
description: "Créer soi-même le pilote d'un composant, sur le bus de la carte."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Utiliser ses propres pilotes

![Un personnage assemble une télécommande sur un établi ; un autre s'en sert pour commander un robot](/img/software/explorer/carte-pilotes-banniere.webp)

Les classes de la bibliothèque créent elles-mêmes les pilotes dont elles ont besoin. Un programme peut aussi créer lui-même le pilote d'un composant, sur le bus de la carte, `Steami.wire()`. Ce pilote peut être une variable globale : `Steami.wire()` crée et démarre le bus I²C interne à son premier appel. Ce programme crée ainsi les pilotes du [fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb), que `SteamiUsbFile` et `Steami.daplinkBridge()` partagent d'ordinaire, et affiche chaque seconde le nom du fichier, sans le modifier :

```cpp file=.external/arduino-steami-sample/examples/carte/mes-drivers/mes-drivers.ino

```

<EssayerExemple id="carte/mes-drivers" source="sample" />

## Essayer

[![Le pilote du fichier passe par le pilote du pont, qui parle au DAPLink, adresse 0x3B, sur le bus I²C interne ; le nom du fichier est lu chaque seconde](/img/diagrams/avance-carte-pilotes.svg)](pathname:///img/diagrams/avance-carte-pilotes.svg)

1. Ouvrir le moniteur série à 115200 bauds : chaque seconde, une ligne donne le nom du fichier, par exemple `Fichier du disque USB : MESURES.CSV`.
2. Si rien ne s'écrit, appuyer sur Reset. Si le moniteur série écrit `DAPLink non détecté`, le pont n'a pas répondu et le croquis s'arrête. S'il reste vide, aucun programme n'a encore nommé le fichier, ou la lecture échoue.
3. Le fichier n'a pas changé. Pour le nommer et y écrire, voir la page [Fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb).

## Comment ça marche

Tous les pilotes I²C de la bibliothèque se créent de la même façon, et tous ses exemples qui utilisent le bus interne passent par `Steami.wire()` (voir [Le bus I²C interne](/docs/software/arduino/explorer/broches/i2c#le-bus-ic-interne)).

Deux objets `TwoWire` sur le bus interne ne fonctionnent pas ensemble : seul le dernier démarré répond, et les échanges de l'autre échouent sans message d'erreur. Un programme ne doit donc pas créer son propre `TwoWire` sur les broches `I2C_INT_SDA` et `I2C_INT_SCL` : il utilise `Steami.wire()`.
