---
title: Capacité, santé et temps restant
sidebar_position: 2
description: "La capacité restante, l'usure et l'autonomie estimées par la jauge."
---

<!-- cspell:ignore activites projets -->

# Capacité, santé et temps restant

![Un médecin écoute une batterie au stéthoscope ; un autre personnage regarde un sablier](/img/software/explorer/batterie-sante-banniere.webp)

La jauge estime ce qui reste dans la batterie, son usure et le temps restant. Cet exemple de la bibliothèque écrit ces valeurs chaque seconde. Il se trouve dans **Fichier → Exemples → STeaMi → STEAMI_BOARD → Battery** dans l'Arduino IDE, et écrit ses messages en anglais :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Battery/Battery.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/batterie-son/batterie), qui le présente en détail.

## Essayer

[![Batterie neuve : 650 mAh. Pleine aujourd'hui : 624 mAh, soit 96 % de santé. Il reste 512 mAh, soit 82 % de charge, et 10 heures 40 à 48 mA](/img/diagrams/batterie-sante.svg)](pathname:///img/diagrams/batterie-sante.svg)

1. Batterie et câble USB branchés, téléverser l'exemple et ouvrir le moniteur série : `Battery gauge: BQ27441` s'écrit, puis une ligne par seconde.
2. Lire une ligne, par exemple `82 %, 3.99 V, 120 mA (charging), 512 / 624 mAh, health 96 %, 24.5 C, -1 min left` : la charge, la tension, le courant, la capacité restante sur la capacité pleine, la santé, la température et le temps restant.
3. Diviser la capacité restante par la capacité pleine : le résultat est proche de la charge affichée.
4. Regarder la fin de la ligne : `-1 min left` veut dire que la batterie ne se décharge pas. C'est normal avec le câble USB. Le [tableau de bord de charge](/docs/software/arduino/explorer/batterie/tableau-de-bord) montre le temps restant à l'écran, câble débranché.

## Comment ça marche

Ces valeurs viennent de `SteamiBattery` :

- `capacity()` donne la capacité restante, en mAh, et `fullCapacity()` la capacité de la batterie pleine, telle que la jauge l'a apprise ;
- `health()` donne l'état de santé, en % : `fullCapacity()` comparée à la capacité d'une batterie neuve ;
- `temperature()` donne la température de la batterie, en °C, mesurée par la jauge ;
- `minutesLeft()` estime le nombre de minutes avant que la batterie soit vide, au courant moyen du moment : `capacity()` divisée par le courant, fois 60, jusqu'à 32767. Il vaut `-1` quand la batterie ne se décharge pas : en charge, pleine sur l'USB, ou sans jauge.

Sans jauge, `capacity()`, `fullCapacity()` et `health()` renvoient `0`, et `temperature()` renvoie `NAN`.
