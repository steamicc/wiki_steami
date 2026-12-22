---
title: Utiliser ses propres drivers
sidebar_position: 4
description: "Créer soi-même le driver d'un composant, sur le bus de la carte."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Utiliser ses propres drivers

Les classes de la bibliothèque créent elles-mêmes les drivers dont elles ont besoin. Un programme peut aussi créer lui-même le driver d'un composant, sur le bus de la carte, `Steami.wire()`. Ce driver peut être une variable globale : `Steami.wire()` crée et démarre le bus I²C interne à son premier appel. Ce programme crée ainsi les drivers du [fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb), que `SteamiUsbFile` et `Steami.daplinkBridge()` partagent d'ordinaire, et affiche chaque seconde le nom du fichier, sans le modifier :

```cpp file=.external/arduino-steami-sample/examples/carte/mes-drivers/mes-drivers.ino

```

<EssayerExemple id="carte/mes-drivers" source="sample" />

Tous les drivers I²C de la bibliothèque se créent de la même façon, et tous ses exemples qui utilisent le bus interne passent par `Steami.wire()` (voir [Le bus I²C interne](/docs/software/arduino/demarrer/installation#le-bus-ic-interne)).

Deux objets `TwoWire` sur le bus interne ne fonctionnent pas ensemble : seul le dernier démarré répond, et les échanges de l'autre échouent sans message d'erreur. Un programme ne doit donc pas créer son propre `TwoWire` sur les broches `I2C_INT_SDA` et `I2C_INT_SCL` : il utilise `Steami.wire()`.
