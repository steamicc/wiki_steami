---
title: Chercher les composants des deux bus
sidebar_position: 1
description: "L'adresse de tout ce qui répond, sur la carte et sur les connecteurs."
---

<!-- cspell:ignore activites projets -->

# Chercher les composants des deux bus

![Un personnage frappe à cinq portes, carnet en main ; deux portes s'ouvrent](/img/software/explorer/broches-i2c-scan-banniere.webp)

Ce programme écrit dans la console la liste des composants qui répondent sur les deux bus I²C de la carte, puis s'arrête.

```python file=.external/micropython-steami-sample/examples/mcp23009e/i2c-scan/main.py

```

**Dossier** : <LienSample id="mcp23009e/i2c-scan" />.

## Essayer

[![Sur une V1c, sept composants sur le bus interne : 0x1E, 0x20, 0x29, 0x3B, 0x55 avec la batterie, 0x6B et 0x76 ; sur le bus externe, aucun composant sans module, un seul avec un module BME280 en 0x77](/img/diagrams/broches-scan.svg)](pathname:///img/diagrams/broches-scan.svg)

1. Lancer le programme : après une seconde, `Scanner I2C - recherche de composants` s'écrit.
2. Lire la liste du **bus interne** (`SDA=PB9 SCL=PB8`) : le nombre de composants, puis l'adresse de chacun, en hexadécimal et en décimal, par exemple `- 0x20 (décimal : 32)`. La comparer à la liste attendue sur la page [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus#adresses-i2c).
3. Lire la liste du **bus externe** (`SDA=PC1 SCL=PC0`) : sans rien de branché, `✗ Aucun composant trouvé sur le bus externe` s'écrit en général. Si des adresses apparaissent quand même, ne pas en tenir compte : sans module, rien ne tire les lignes du bus au 3V3.
4. Débrancher la carte, brancher un module STEMMA QT ou Qwiic sur l'un des deux [connecteurs](/docs/hardware/main-components/connectors/stemma-qwiic) à l'arrière, puis relancer le programme : l'adresse du module doit apparaître sur le bus externe, par exemple `0x77` pour un module BME280.

## Comment ça marche

Le programme ne crée pas de pilote, ni de `Buttons`. Il redémarre l'expandeur à la main, en tenant sa ligne `RST_EXPANDER` au niveau bas pendant une seconde, d'où l'attente du début : cette remise à zéro et le scan des deux bus n'ont pas d'équivalent dans la couche `steami`, d'où `machine.Pin` et `machine.I2C`. Il parcourt ensuite les deux bus de la carte : le bus interne, `Steami.i2c()`, où sont les capteurs, la jauge de batterie et le MCP23009E, et `I2C("I2CEXT")`, le bus externe, celui du [connecteur STEMMA/Qwiic](/docs/hardware/main-components/connectors/stemma-qwiic) et des broches P19 et P20 du [connecteur edge](/docs/hardware/main-components/connectors/edge-connector). `scan()` essaie chaque adresse de 0x08 à 0x77 et renvoie celles où un composant répond. L'adresse 0x20 est suivie de `→ Peut être le MCP23009E (adresse par défaut)`. Une adresse de 0x21 à 0x27 est signalée comme un autre extenseur possible de la famille MCP23xxx. Une erreur sur un bus est écrite (`Erreur pendant le scan du bus`), et le programme passe au bus suivant.
