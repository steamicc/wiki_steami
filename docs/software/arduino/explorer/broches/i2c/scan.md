---
title: Chercher les composants des deux bus
sidebar_position: 1
description: "L'adresse de tout ce qui répond, sur la carte et sur les connecteurs."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Chercher les composants des deux bus

![Un personnage frappe à cinq portes, carnet en main ; deux portes s'ouvrent](/img/software/explorer/broches-i2c-scan-banniere.webp)

Ce croquis écrit dans le moniteur série la liste des composants qui répondent sur les deux bus I²C de la carte, puis ne fait plus rien.

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/i2c-scan/i2c-scan.ino

```

<EssayerExemple id="mcp23009e/i2c-scan" source="sample" />

## Essayer

[![Sur une V1c, sept composants sur le bus interne : 0x1E, 0x20, 0x29, 0x3B, 0x55 avec la batterie, 0x6B et 0x76 ; sur le bus externe, aucun composant sans module, un seul avec un module BME280 en 0x77](/img/diagrams/broches-scan.svg)](pathname:///img/diagrams/broches-scan.svg)

1. Lancer le croquis, moniteur série ouvert : après une seconde, `Scanner I2C - recherche de composants` s'écrit.
2. Lire la liste du **bus interne** (`SDA=PB9 SCL=PB8`) : le nombre de composants, puis l'adresse de chacun, en hexadécimal et en décimal, par exemple `- 0x20 (décimal : 32)`. La comparer à la liste attendue sur la page [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus#adresses-i2c).
3. Lire la liste du **bus externe** (`SDA=PC1 SCL=PC0`) : sans rien de branché, `✗ Aucun composant trouvé sur le bus externe` s'écrit.
4. Débrancher la carte, brancher un module STEMMA QT ou Qwiic sur l'un des deux [connecteurs](/docs/hardware/main-components/connectors/stemma-qwiic) à l'arrière, puis rebrancher la carte et appuyer sur le bouton Reset pour relancer le balayage : l'adresse du module doit apparaître sur le bus externe, par exemple `0x77` pour un module BME280 (à confirmer sur la carte).

## Comment ça marche

Tout se passe dans `setup()`, et `loop()` est vide. Le programme ne crée pas de pilote : il redémarre l'extenseur à la main, en tenant sa ligne `RST_EXPANDER` au niveau bas pendant une seconde, d'où l'attente du début (`begin()` du pilote le fait en 5 ms). Il parcourt ensuite les deux bus de la carte (voir [Le bus I²C interne](/docs/software/arduino/explorer/broches/i2c#le-bus-ic-interne)) : `Steami.wire()`, le bus interne, où sont les capteurs, la jauge de batterie et le MCP23009E, et `Wire`, le bus externe, celui des connecteurs I²C externes et du connecteur de bord, que `Wire.begin()` démarre.

Pour chaque adresse de `0x08` à `0x77`, `beginTransmission(adresse)` puis `endTransmission()` envoient l'adresse seule, sans donnée : un résultat `0` signifie qu'un composant a répondu. C'est le même test que fait `begin()` du pilote pour vérifier que l'extenseur répond. Les adresses en dehors de cette plage, réservées par la norme I²C, ne sont pas essayées. L'adresse `0x20` est suivie de `→ Peut être le MCP23009E (adresse par défaut)`, et une adresse de `0x21` à `0x27`, de `→ Peut être un MCP23xxx`. Les adresses trouvées sont gardées dans le tableau `found`, puis écrites une à une ; `printHex()` ajoute le `0` de tête des adresses inférieures à `0x10`.

Le programme MicroPython de la page [Chercher les composants des deux bus](/docs/software/micropython/explorer/broches/i2c/scan) écrit les mêmes messages principaux.
