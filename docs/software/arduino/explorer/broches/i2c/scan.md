---
title: Chercher les composants des deux bus
sidebar_position: 1
description: "L'adresse de tout ce qui répond, sur la carte et sur les connecteurs."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Chercher les composants des deux bus

**Ce qu'on observe** : la liste des composants qui répondent sur les deux bus I²C de la carte. Le programme attend d'abord une seconde, puis la console écrit `Scanner I2C - recherche de composants`, entre deux lignes de `=`. Pour le bus interne, elle écrit `Scan du bus I2C interne...`, ses broches (`Configuration : SDA=PB9 SCL=PB8`), le nombre de composants trouvés, puis l'adresse de chacun, en hexadécimal et en décimal, par exemple `- 0x20 (décimal : 32)`. L'adresse `0x20` est suivie de `→ Peut être le MCP23009E (adresse par défaut)`, et une adresse de `0x21` à `0x27`, de `→ Peut être un MCP23xxx`. Le bus externe suit, avec ses broches (`SDA=PC1 SCL=PC0`) : sans rien de branché, la console écrit `✗ Aucun composant trouvé sur le bus externe`. La console termine par `Scan terminé !` et `Remarques :` suivi de trois rappels sur les adresses, puis le programme ne fait plus rien : pour relancer le balayage, appuyer sur le bouton Reset de la carte. La liste attendue sur chaque release est sur la page [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus#adresses-i2c).

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/i2c-scan/i2c-scan.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme ne crée pas de driver : il redémarre l'extenseur à la main, en tenant sa ligne `RST_EXPANDER` au niveau bas pendant une seconde, d'où l'attente du début (`begin()` du driver le fait en 5 ms). Il parcourt ensuite les deux bus de la carte (voir [Le bus I²C interne](/docs/software/arduino/demarrer/installation#le-bus-ic-interne)) : `Steami.wire()`, le bus interne, où sont les capteurs, la jauge de batterie et le MCP23009E, et `Wire`, le bus externe, celui des connecteurs I²C externes et du connecteur de bord, que `Wire.begin()` démarre.

Pour chaque adresse de `0x08` à `0x77`, `beginTransmission(adresse)` puis `endTransmission()` envoient l'adresse seule, sans donnée : un résultat `0` signifie qu'un composant a répondu. C'est le même test que fait `begin()` du driver pour vérifier que l'extenseur répond. Les adresses en dehors de cette plage, réservées par la norme I²C, ne sont pas essayées. Les adresses trouvées sont gardées dans le tableau `found`, puis écrites une à une ; `printHex()` ajoute le `0` de tête des adresses inférieures à `0x10`.

Le programme MicroPython de la page [Chercher les composants des deux bus](/docs/software/micropython/explorer/broches/i2c/scan) écrit les mêmes messages principaux.

<EssayerExemple id="mcp23009e/i2c-scan" source="sample" />
