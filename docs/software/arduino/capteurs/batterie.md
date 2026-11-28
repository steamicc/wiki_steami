---
title: Batterie
sidebar_position: 6
---

import EssayerExemple from '@site/src/components/EssayerExemple';

# Batterie

Les croquis de cette page viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Téléverser** sous un croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/capteurs#avant-de-commencer) sur la page Capteurs.

```cpp file=.external/arduino-steami-sample/examples/CAPTEURS/Batterie/Batterie.ino

```

<EssayerExemple id="CAPTEURS/Batterie" source="sample" />

`percent()` donne la charge en %, `voltage()` la tension en volts et `current()` le courant en mA. `isCharging()` vaut `true` quand `current()` est positif, c'est-à-dire pendant la charge.

La jauge est alimentée par la batterie : sans batterie (carte alimentée par l'USB seul), elle ne répond pas, `begin()` renvoie `false` et le message `E10` demande de brancher une batterie puis d'appuyer sur Reset. Les lectures renvoient alors `0`, `NAN`, `0` et `false` : une fonction qui a échoué n'est réessayée qu'au redémarrage de la carte. `voltage()` renvoie aussi `NAN` quand la jauge mesure 0 mV.

## Avec le driver BQ27441

Composant BQ27441, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/CAPTEURS/BatterieDriverBq27441/BatterieDriverBq27441.ino

```

<EssayerExemple id="CAPTEURS/BatterieDriverBq27441" source="sample" />

Sans batterie branchée, la jauge ne répond pas et ce programme affiche « BQ27441 non détecté ». Brancher la batterie, puis appuyer sur le bouton Reset de la carte.

Exemples à essayer sur la carte : [Exemples BQ27441](../exemples/bq27441).
