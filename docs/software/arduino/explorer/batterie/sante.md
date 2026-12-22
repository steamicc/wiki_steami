---
title: Capacité, santé et temps restant
sidebar_position: 2
description: "La capacité restante, l'usure et l'autonomie estimées par la jauge."
---

<!-- cspell:ignore activites projets -->

# Capacité, santé et temps restant

La jauge estime ce qui reste dans la batterie, son usure et le temps restant. Cet exemple de la bibliothèque écrit ces valeurs chaque seconde. Il se trouve dans **Fichier → Exemples → STeaMi → STEAMI_BOARD → Battery** dans l'Arduino IDE, et écrit ses messages en anglais :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Battery/Battery.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/batterie-son/batterie), qui le présente en détail.

Ces valeurs viennent de `SteamiBattery` :

- `capacity()` donne la capacité restante, en mAh, et `fullCapacity()` la capacité de la batterie pleine, telle que la jauge l'a apprise ;
- `health()` donne l'état de santé, en % : `fullCapacity()` comparée à la capacité d'une batterie neuve ;
- `temperature()` donne la température de la batterie, en °C, mesurée par la jauge ;
- `minutesLeft()` estime le nombre de minutes avant que la batterie soit vide, au courant moyen du moment : `capacity()` divisée par le courant, fois 60, jusqu'à 32767. Il vaut `-1` quand la batterie ne se décharge pas : en charge, pleine sur l'USB, ou sans jauge.

Sans jauge, `capacity()`, `fullCapacity()` et `health()` renvoient `0`, et `temperature()` renvoie `NAN`.
