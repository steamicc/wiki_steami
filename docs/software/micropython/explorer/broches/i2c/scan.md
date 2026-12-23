---
title: Chercher les composants des deux bus
sidebar_position: 1
description: "L'adresse de tout ce qui répond, sur la carte et sur les connecteurs."
---

<!-- cspell:ignore activites projets -->

# Chercher les composants des deux bus

**Ce qu'on observe** : la liste des composants qui répondent sur les deux bus I²C de la carte. Le programme attend d'abord une seconde, puis la console écrit `Scanner I2C - recherche de composants`. Pour le bus interne, elle écrit `Scan du bus I2C interne...`, ses broches (`Configuration : SDA=PB9 SCL=PB8`), le nombre de composants trouvés, puis l'adresse de chacun, en hexadécimal et en décimal, par exemple `- 0x20 (décimal : 32)`. L'adresse `0x20` est suivie de `→ Peut être le MCP23009E (adresse par défaut)`. Le bus externe suit, avec ses broches (`SDA=PC1 SCL=PC0`) : sans rien de branché, la console écrit `✗ Aucun composant trouvé sur le bus externe`. La console termine par `Scan terminé !` et quelques remarques sur les adresses, et **le programme s'arrête**. La liste attendue sur chaque release est sur la page [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus#adresses-i2c).

```python file=.external/micropython-steami-sample/examples/mcp23009e/i2c-scan/main.py

```

**Dossier** : <LienSample id="mcp23009e/i2c-scan" />.

**Comment ça marche** : le programme ne crée pas de pilote, ni de `Buttons`. Il redémarre l'expandeur à la main, en tenant sa ligne `RST_EXPANDER` au niveau bas pendant une seconde, d'où l'attente du début : cette remise à zéro et le scan des deux bus n'ont pas d'équivalent dans la couche `steami`, d'où `machine.Pin` et `machine.I2C`. Il parcourt ensuite les deux bus de la carte : le bus interne, `Steami.i2c()`, où sont les capteurs, la jauge de batterie et le MCP23009E, et `I2C("I2CEXT")`, le bus externe, celui du [connecteur STEMMA/Qwiic](/docs/hardware/main-components/connectors/stemma-qwiic) et des broches P19 et P20 du [connecteur edge](/docs/hardware/main-components/connectors/edge-connector). `scan()` essaie chaque adresse de 0x08 à 0x77 et renvoie celles où un composant répond. Une adresse de 0x21 à 0x27 est signalée comme un autre extenseur possible de la famille MCP23xxx. Une erreur sur un bus est écrite (`Erreur pendant le scan du bus`), et le programme passe au bus suivant.
