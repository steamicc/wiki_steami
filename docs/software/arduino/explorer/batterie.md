---
title: Batterie
sidebar_position: 8
---

import TOCInline from '@theme/TOCInline';

import EssayerExemple from '@site/src/components/EssayerExemple';

# Batterie

Les croquis de cette page, sauf l'exemple **Battery**, viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

<TOCInline toc={toc} />

## Lire la charge, la tension et le courant

```cpp file=.external/arduino-steami-sample/examples/batterie/niveau/niveau.ino

```

<EssayerExemple id="batterie/niveau" source="sample" />

`percent()` donne la charge en %, `voltage()` la tension en volts et `current()` le courant en mA. `isCharging()` vaut `true` quand `current()` est positif, c'est-à-dire pendant la charge.

La jauge est alimentée par la batterie : sans batterie (carte alimentée par l'USB seul), elle ne répond pas, `begin()` renvoie `false` et le message `E10` demande de brancher une batterie puis d'appuyer sur Reset. Les lectures renvoient alors `0`, `NAN`, `0` et `false` : une fonction qui a échoué n'est réessayée qu'au redémarrage de la carte. `voltage()` renvoie aussi `NAN` quand la jauge mesure 0 mV.

## Capacité, santé et temps restant

Cet exemple de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → Battery** dans l'Arduino IDE, écrit ses messages en anglais :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Battery/Battery.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](../reference/exemples/steami-board/batterie-son/batterie.md), qui le présente en détail.

La jauge estime aussi ce qui reste dans la batterie et son usure :

- `capacity()` donne la capacité restante, en mAh, et `fullCapacity()` la capacité de la batterie pleine, telle que la jauge l'a apprise ;
- `health()` donne l'état de santé, en % : `fullCapacity()` comparée à la capacité d'une batterie neuve ;
- `temperature()` donne la température de la batterie, en °C, mesurée par la jauge ;
- `minutesLeft()` estime le nombre de minutes avant que la batterie soit vide, au courant moyen du moment : `capacity()` divisée par le courant, fois 60, jusqu'à 32767. Il vaut `-1` quand la batterie ne se décharge pas : en charge, pleine sur l'USB, ou sans jauge.

Sans jauge, `capacity()`, `fullCapacity()` et `health()` renvoient `0`, et `temperature()` renvoie `NAN`.

## Avec le driver BQ27441

Composant BQ27441, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/batterie/driver-bq27441/driver-bq27441.ino

```

<EssayerExemple id="batterie/driver-bq27441" source="sample" />

Sans batterie branchée, la jauge ne répond pas et ce programme affiche « BQ27441 non détecté ». Brancher la batterie, puis appuyer sur le bouton Reset de la carte.

Exemples à essayer sur la carte : [Exemples BQ27441](../reference/exemples/bq27441.md).

## Voir aussi

- La même page [en MicroPython](../../micropython/explorer/batterie.md) et [en blocs](../../blocs/explorer/batterie.md).
