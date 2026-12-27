---
title: Toutes les classes
sidebar_position: 2.5
description: 'Les dix-sept classes par fonction : leurs méthodes communes, le composant utilisé sur chaque carte et la valeur renvoyée quand il manque.'
---

<!-- cspell:ignore dbfs readinto -->

# Toutes les classes

Dix-sept classes lisent ou pilotent une fonction de la carte sans que le programme choisisse le composant : `Temperature`, `Humidity`, `Pressure`, `Distance`, `Proximity`, `Battery`, `Accelerometer`, `Gyroscope`, `Magnetometer`, `Compass`, `Light`, `Color`, `Gesture`, `Buttons`, `Pad`, `UsbFile` et `Microphone`. Pour s'en servir, commencer par [Un programme pour toutes les cartes](./toutes-les-cartes.md).

`Led` pilote la LED RGB sans `begin()` : la LED est sur trois broches du microcontrôleur, il n'y a pas de composant à chercher. `Screen` choisit de même l'écran de la carte (voir [Écran](/docs/software/micropython/explorer/ecran)), et `Radio` a la même forme commune (voir [Radio et Bluetooth](/docs/software/micropython/explorer/radio)).

## La forme commune

![La méthode begin cherche le composant de la fonction et le démarre. S’il répond, read donne la mesure, par exemple 23,1 °C. S’il manque ou ne répond pas, un message s’affiche, le programme continue et read donne une valeur neutre, par exemple nan, qui signale l’absence de mesure.](/img/diagrams/pratique-classes-carte.svg)

Les dix-sept classes ont les mêmes méthodes :

| Méthode          | Rôle                                                                                                                                                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `begin()`        | cherche le composant de la fonction et le démarre ; renvoie `False`, avec un message, s'il ne répond pas. Les appels suivants ne refont rien                                                                                                                       |
| `is_available()` | `True` si `begin()` a réussi                                                                                                                                                                                                                                       |
| `status()`       | l'état de la fonction : `Status.NOT_STARTED` avant `begin()`, puis `Status.OK`, `Status.NOT_RESPONDING`, ou `Status.NOT_ON_THIS_BOARD` quand la release n'a pas la fonction (lumière, couleur et gestes sur une V1c) ; `Status.NO_MEMORY` aussi pour le microphone |
| `error()`        | un court texte en anglais qui explique l'état : `"not started"`, `"no answer"`, `"not on this board"` ou `"no memory"` ; `""` (texte vide) quand tout va bien                                                                                                      |
| `chip()`         | le composant utilisé : `"BME280"`, `"WSEN-HIDS"`… ; `""` si aucun                                                                                                                                                                                                  |

Créer l'objet d'une classe ne touche pas au matériel. Une lecture faite avant `begin()` appelle `begin()`.

Les exemples de la bibliothèque pour chaque classe sont présentés dans [Exemples STEAMI](/docs/software/micropython/reference/exemples/steami-board).

## Quel composant pour quelle fonction

| Classe          | Mesure                  | V1a / V1b                                                   | V1c                   |
| --------------- | ----------------------- | ----------------------------------------------------------- | --------------------- |
| `Temperature`   | température             | WSEN-HIDS, sinon WSEN-PADS                                  | BME280                |
| `Humidity`      | humidité                | WSEN-HIDS                                                   | BME280                |
| `Pressure`      | pression, altitude      | WSEN-PADS                                                   | BME280                |
| `Distance`      | distance                | VL53L1X                                                     | VL53L1X               |
| `Proximity`     | proximité               | VL53L1X                                                     | VL53L1X               |
| `Battery`       | batterie                | BQ27441                                                     | BQ27441               |
| `Accelerometer` | accélération            | ISM330DL                                                    | ISM330DL              |
| `Gyroscope`     | vitesse de rotation     | ISM330DL                                                    | ISM330DL              |
| `Magnetometer`  | champ magnétique        | LIS2MDL                                                     | LIS2MDL               |
| `Compass`       | cap                     | LIS2MDL                                                     | LIS2MDL               |
| `Light`         | lumière ambiante        | APDS-9960                                                   | aucun (message `E20`) |
| `Color`         | couleur                 | APDS-9960                                                   | aucun (message `E20`) |
| `Gesture`       | gestes de la main       | APDS-9960                                                   | aucun (message `E20`) |
| `Buttons`       | boutons                 | A, B et MENU sur le microcontrôleur, D-PAD sur le MCP23009E | idem                  |
| `Pad`           | pads P24, P25, P28, P29 | MCP23009E                                                   | MCP23009E             |
| `UsbFile`       | fichier du disque USB   | pont I²C du DAPLink                                         | pont I²C du DAPLink   |
| `Microphone`    | son                     | IMP34DT05                                                   | IMP34DT05             |

Quand la release est inconnue (message `E01`), la classe essaie chaque composant possible : pour la température, le BME280, puis le WSEN-HIDS, puis le WSEN-PADS ; pour la lumière, la couleur et les gestes, l'APDS-9960.

Plusieurs classes partagent un composant : `Accelerometer` et `Gyroscope` utilisent le même ISM330DL, `Magnetometer` et `Compass` le même LIS2MDL, `Distance` et `Proximity` le même VL53L1X, `Buttons` et `Pad` le même MCP23009E, `Light`, `Color` et `Gesture` le même APDS-9960. Le pilote de ce composant n'est créé qu'une fois.

## Quand une fonction manque

Si le composant ne répond pas, ou si la release n'a pas la fonction, `begin()` renvoie `False`, un message s'affiche (voir [Les messages](/docs/software/micropython/explorer/avance/carte/messages)), et les lectures, sans lever d'erreur, renvoient une valeur qui signale l'absence de mesure :

| Classe          | Lectures                                                                                                         | Valeur si la fonction manque                                                          |
| --------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `Temperature`   | `read()` en °C                                                                                                   | `nan`                                                                                 |
| `Humidity`      | `read()` en % d'humidité relative, `dew_point()` en °C                                                           | `nan`                                                                                 |
| `Pressure`      | `read()` en hPa, `altitude()` en mètres                                                                          | `nan`                                                                                 |
| `Distance`      | `read()` en mm, `cm()` en cm                                                                                     | `-1`, et `nan` pour `cm()`                                                            |
| `Proximity`     | `read()`, de 0 à 255, `is_near()`                                                                                | `0`, `False`                                                                          |
| `Battery`       | `percent()` en %, `capacity()` et `full_capacity()` en mAh, `voltage()` en V, `current()` en mA, `is_charging()` | `0`, `0`, `nan`, `0`, `False`                                                         |
|                 | `health()` en %, `temperature()` en °C, `minutes_left()`                                                         | `0`, `nan`, `-1`                                                                      |
| `Accelerometer` | `read()` en g (les trois axes), `x()`, `y()`, `z()`, `strength()` en g, `is_shaken()`, `is_falling()`            | `nan`, et `False` pour `is_shaken()` et `is_falling()`                                |
|                 | `orientation()`                                                                                                  | `""`                                                                                  |
| `Gyroscope`     | `read()` en degrés par seconde (les trois axes), `x()`, `y()`, `z()`                                             | `nan`                                                                                 |
| `Magnetometer`  | `read()` en µT (les trois axes), `x()`, `y()`, `z()`, `strength()` en µT                                         | `nan`                                                                                 |
| `Compass`       | `heading()` en degrés, `direction()`                                                                             | `nan`, `""`                                                                           |
| `Light`         | `read()`, nombre brut du capteur                                                                                 | `0`                                                                                   |
| `Color`         | `read()`, qui renvoie `(r, g, b)`, `red()`, `green()`, `blue()`, nombres bruts                                   | `(0, 0, 0)`, `0`                                                                      |
| `Gesture`       | `read()`, le geste vu                                                                                            | `Gesture.NONE`                                                                        |
| `Buttons`       | `is_pressed()`, `was_pressed()`, `was_released()`, `wait_for_press()`                                            | les flèches du D-PAD restent relâchées (`False`) ; A, B et MENU fonctionnent toujours |
| `Pad`           | `set_input()`, `set_output()`, `read()`, `write()`                                                               | `read()` renvoie `0` ; les autres appels ne font rien                                 |
| `UsbFile`       | `set_name()`, `write_line()`, `clear()`                                                                          | `False`                                                                               |
| `Microphone`    | `read()` en dB SPL, `dbfs()`, `peak()`, `is_loud()`, `frequency()` en Hz, `readinto()`                           | `nan`, `nan`, `0`, `False`, `nan`, `0`                                                |

`read()` des classes du mouvement et du magnétomètre renvoie un `Vector`, qui regroupe les trois axes : `v = acceleration.read()`, puis `v.x`, `v.y` et `v.z`. Si la fonction manque, les trois valent `nan`.

`nan` (« not a number », pas de valeur) s'affiche `nan` dans la console ; `math.isnan(valeur)` le teste dans le programme.

Une fonction qui a échoué n'est pas réessayée avant un redémarrage du programme : ses lectures renvoient aussitôt leur valeur d'absence, sans nouveau message. Seul le microphone fait exception (voir [Microphone](/docs/software/micropython/explorer/son/microphone#la-mémoire-et-larrêt)). Après avoir branché une batterie, par exemple, relancer le programme.

Le détail de chaque classe est dans sa page d'[Explorer la carte](/docs/software/micropython/explorer).
