---
title: Les modules du Climate Action Kit
sidebar_position: 13
description: 'Les sept modules du Climate Action Kit de Forward Education et le capteur de pH : classes, services et registres, comportement relevé sur les vrais modules, Breakout Board et essais qui restent.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Forward Moisture Sonar Keycap Breakout -->

# Les modules du Climate Action Kit et le capteur de pH

Les bibliothèques MicroPython et Arduino prennent en charge les sept modules du Climate Action Kit de Forward Education, et le capteur de pH du même fabricant, vendu hors du kit. Cette page donne ce que les pilotes attendent de ces modules et ce que les vrais modules ont montré.

:::info Ce qui est mesuré
Les sept modules du kit ont été essayés le 29 décembre 2026 sur une V1c, en MicroPython et en Arduino, avec deux modules Power de KittenBot dans la chaîne. Aucune lecture n'a manqué tant que les modules étaient branchés, et aucun module n'a redémarré de lui-même. Un seul exemplaire de chaque a été essayé. Le détail et les essais qui restent sont dans [micropython-steami-lib#883](https://github.com/steamicc/micropython-steami-lib/issues/883) et [arduino-steami-lib#608](https://github.com/steamicc/arduino-steami-lib/issues/608). Le pH Sensor n'a pas encore été essayé.
:::

<TOCInline toc={toc} />

<PhotosJacdac
modules={[
'moisture-sensor',
'solar-sensor',
'sonar-sensor',
'line-sensor',
'dial-button',
'touch-sensor',
'led-lights',
'ph-sensor',
]}
/>

## Modules, classes et services {#modules}

**Norme** (catalogue des modules Jacdac). **Mesuré** : les sept modules du kit sont nommés par les bibliothèques.

| Module          | Classe MicroPython | Classe Arduino         | Services                                             | Numéro de produit |
| --------------- | ------------------ | ---------------------- | ---------------------------------------------------- | ----------------- |
| Moisture Sensor | `MoistureSensor`   | `JacdacMoistureSensor` | humidité du sol `0x1D4AA3B3`                         | 870361737         |
| Solar Sensor    | `SolarSensor`      | `JacdacSolarSensor`    | niveau de lumière `0x17DC9A1C`                       | 1005257879        |
| Sonar Sensor    | `SonarSensor`      | `JacdacSonarSensor`    | distance `0x141A6B8A`                                | 926591985         |
| Line Sensor     | `LineSensor`       | `JacdacLineSensor`     | lumière réfléchie `0x126C4CB2`, trois fois           | 1000568338        |
| Dial Button     | `RotaryButton`     | `JacdacRotaryButton`   | encodeur rotatif `0x10FA29C9` et bouton `0x1473A263` | 932148851         |
| Touch Sensor    | `KeycapButton`     | `JacdacKeycapButton`   | bouton `0x1473A263`                                  | 1064434129        |
| LED Lights      | `RgbRing`          | `JacdacRgbRing`        | LED `0x1609D4F0`                                     | 1054009247        |
| pH Sensor       | `PhSensor`         | `JacdacPhSensor`       | acidité `0x1E9778C5`                                 | 931094303         |

Les numéros de produit servent seulement à nommer les modules dans `jacdac.devices()` (MicroPython) et `Jacdac.printDevices(Serial)` (Arduino). Ils sont lus dans le registre `0x181` du service de contrôle. Un produit inconnu est listé par son numéro et par ses classes de service.

## Registres de lecture {#lectures}

Chaque capteur se lit dans le registre `0x101` de son service. Les formats sont ceux du [catalogue des services](https://jacdac.github.io/jacdac-docs/services/) (**Norme**) ; la dernière colonne dit ce que rendent les bibliothèques.

| Service           | Format de `0x101` | Méthode                               | Valeur rendue                            |
| ----------------- | ----------------- | ------------------------------------- | ---------------------------------------- |
| Humidité du sol   | u0.16             | `moisture()`                          | pour cent, de 0 (sec) à 100 (mouillé)    |
| Niveau de lumière | u0.16             | `light_level()`, `lightLevel()`       | pour cent, de 0 à 100                    |
| Distance          | u16.16, en mètres | `distance()`                          | centimètres                              |
| Lumière réfléchie | u0.16             | `read()`, `is_bright()`, `isBright()` | pour cent, de 0 (sombre) à 100 (clair)   |
| Acidité           | u4.12             | `ph()`                                | pH : 7 neutre, moins acide, plus basique |

En MicroPython, les classes de service faites d'une seule lecture sont générées depuis une copie du catalogue par `scripts/jacdac_services.py`, dans des blocs marqués « do not edit » : par exemple `SoilMoistureService` dans [`jacdac_moisturesensor.py`][moisture].

## Modules pris par les classes des kits A et B {#memes-classes}

Les bibliothèques reconnaissent un module à ses classes de service, jamais à son numéro de produit. Plusieurs modules de Forward Education annoncent les mêmes services que des modules KittenBot :

| Module Forward Education | Module KittenBot          | Classes qui acceptent les deux      |
| ------------------------ | ------------------------- | ----------------------------------- |
| Solar Sensor             | Light Sensor (kit A)      | `SolarSensor` et `LightSensor`      |
| Sonar Sensor             | Ultrasonic Sensor (kit B) | `SonarSensor` et `UltrasonicSensor` |
| Dial Button              | Rotary Button (kit A)     | `RotaryButton`                      |
| Touch Sensor             | Keycap Button (kit A)     | `KeycapButton`                      |
| LED Lights               | RGB Ring (kit A)          | `RgbRing`                           |

Les noms Arduino sont les mêmes avec le préfixe `Jacdac`.

Avec les deux modules d'une ligne sur le bus, chaque objet prend le premier module libre, dans l'ordre des identifiants. Pour savoir lequel est retenu, comparer `device_id()` (`deviceId()` en Arduino) à la liste de `jacdac.devices()`, qui nomme chaque module d'après son numéro de produit.

Les LED Lights comptent comme un anneau dans le partage des 60 mA décrit dans [Les modules du kit A](./kit-a.md#budget). Le Solar Sensor et le Sonar Sensor passent par la base des capteurs qui dorment, ce que `LightSensor` ne fait pas : voir [Capteurs qui dorment](#sommeil).

## Line Sensor : trois services d'une même classe {#ligne}

Le Line Sensor annonce trois services « lumière réfléchie », un par point de mesure. Une classe de module retrouve d'ordinaire un service par sa classe ; ici les trois ont la même. `LineSensor` relève donc la place de chacun dans l'annonce du module, puis numérote les points 1, 2 et 3 dans cet ordre ([`jacdac_linesensor.py`][line], `JacdacLineSensor` en Arduino).

- `read()` rend les trois valeurs en pour cent. En Arduino, c'est un `JacdacLineSpots` avec les champs `spot1`, `spot2` et `spot3`.
- `is_bright(spot)` est vrai à partir de 50 % de lumière renvoyée : une surface claire, pas une ligne noire.
- Sans module, `read()` rend trois `nan` et `is_bright()` rend faux. En MicroPython, un numéro de point autre que 1, 2 ou 3 lève `ValueError`.

**Mesuré** sur le vrai module :

- Il ne répond que 0 ou 100 % : 100 devant une surface claire, 0 devant du noir **ou sans rien devant**. Un capteur soulevé voit donc du noir partout.
- Vus de dessus, capteurs vers l'avant, les points 1, 2 et 3 vont de gauche à droite. Le circuit les nomme autrement : `IR2`, `IR1` et `IR3`.

Sous MakeCode, la même particularité demande trois rôles liés au rang du service dans le module : voir [Jacdac sous MakeCode et CODAL](./makecode-codal.md).

## Capteurs qui dorment {#sommeil}

Comme ceux du kit B ([Capteurs qui dorment](./kit-b.md#sommeil)), plusieurs capteurs de Forward Education dorment après la mise sous tension. **Mesuré**, avant toute autre lecture :

| Module                                       | Réponse au registre d'état `0x103` |
| -------------------------------------------- | ---------------------------------- |
| Moisture Sensor, Sonar Sensor et Line Sensor | 3 : le capteur dort                |
| Solar Sensor, Touch Sensor et Dial Button    | aucune                             |

Endormi, le Sonar Sensor ne répond pas à une demande de lecture ; le Moisture Sensor et le Line Sensor répondent 0.

Les classes `MoistureSensor`, `SolarSensor`, `SonarSensor`, `LineSensor` et `PhSensor` passent par la même base ([`jacdac_sensor.py`][pysensor], `JacdacSensorModule` en Arduino), qui convient aux deux cas :

- elle écrit 1 dans le registre `0x001` de chaque service, puis lit le registre d'état `0x103` ;
- un capteur qui ne répond pas à `0x103` est tenu pour prêt ;
- un capteur qui répond « pas prêt » pendant plus de 0,5 s donne `nan`, et sera réveillé de nouveau à l'appel suivant.

Le premier appel d'une méthode dure donc environ 0,2 s. Les capteurs endormis se réveillent à la première lecture.

Le contrôle du 0 des capteurs du kit B vaut aussi ici : un 0 lu sur un capteur qui a dit son état n'est rendu que si le capteur mesure, et un capteur redémarré est réveillé avant d'être relu ([Les modules du kit B](./kit-b.md#sommeil)). **Conception** : ce contrôle n'a été essayé que sur le Sonar Sensor de l'[émulateur](./emulateur.md) MicroPython.

## Ce que donnent les vrais modules {#pieges}

**Mesuré** sur un exemplaire de chaque module :

| Module          | Comportement                                                                                                                                 |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Moisture Sensor | Suit la hauteur de lame mouillée, sans lui être proportionnel : 0 % au quart, environ 59 % à la moitié, 67 % aux trois quarts, 70 % au trait |
| Solar Sensor    | 18 % couvert, 81 % à la lumière de la pièce, 98 % sous la lampe d'un téléphone                                                               |
| Sonar Sensor    | Saute d'une lecture à l'autre : de 42 à 54 cm pour une boîte à 50 cm, le plus souvent de 49 à 51 cm                                          |
| Sonar Sensor    | Sans rien devant : 139, 152, 191 ou 204 cm ; quelques lectures à 822 cm, sans doute sans écho                                                |
| Sonar Sensor    | Juste après un branchement : environ 1 651 cm pendant une demi-seconde                                                                       |
| Dial Button     | Un tour complet dans le sens horaire ajoute 20 ; quatre appuis en comptent quatre ; la position repart de 0 après un débranchement           |
| Touch Sensor    | Trois touchers en comptent trois                                                                                                             |
| LED Lights      | Huit LED, numérotées dans le sens horaire, couleurs justes                                                                                   |

Conséquences dans un programme :

- **Moisture Sensor** : enfoncer la lame jusqu'au trait à chaque mesure. Le pourcentage n'est pas une teneur en eau ; le comparer à des valeurs lues dans la même terre.
- **Sonar Sensor** : lire plusieurs fois et garder la valeur du milieu. `distance()` rend des centimètres, l'extension MakeCode du kit des mètres.
- **pH Sensor** (non essayé) : la bibliothèque n'étalonne pas la sonde. Contrôler `ph()` dans une solution tampon de pH connu.

Débranchés puis rebranchés, les capteurs d'humidité, solaire et de distance et le Dial Button donnent `nan`, puis leurs valeurs reviennent seules.

## La Breakout Board {#breakout}

La Breakout Board porte les prises des moteurs et de la pompe du kit. Elle a sa propre batterie et s'annonce sur le bus comme un module à quatre services : trois servomoteurs (`0x12FC9103`) et un relais (`0x183FE656`) pour la pompe.

:::danger Deux branchements à éviter

- **Ne pas insérer la STeaMi dans le connecteur de la Breakout Board.** D'après le schéma de la V1b, le 3,3 V de ce connecteur est relié directement à celui de la carte : les deux alimentations se retrouveraient face à face. La liaison Jacdac n'y passe pas non plus, car la Breakout Board l'attend sur la broche P12 et la STeaMi l'a sur ses deux connecteurs Jacdac.
- **Ne pas brancher les servomoteurs du kit sur la chaîne Jacdac.** Leur prise y entre, mais ce sont des servomoteurs ordinaires, sans circuit Jacdac. L'un d'eux s'est agité dans tous les sens sans qu'aucun programme ne le commande. La bibliothèque ne peut pas le signaler : il n'annonce rien.

:::

La relier par un câble Jacdac **sans fil 5 V**, chaque carte gardant sa propre alimentation. **Mesuré** ainsi, sur une V1b en MicroPython :

| Sortie                 | Résultat                                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Prise L (sortie 1)     | Le servomoteur gris prend les angles demandés ; le noir, à rotation continue, s'arrête à 135° et tourne d'un côté ou de l'autre |
| Prise M (sortie 2)     | Non essayée                                                                                                                     |
| Prise R (sortie 3)     | Obéit à une commande envoyée directement, sans passer par la classe `Servo`                                                     |
| Pompe (classe `Relay`) | Trois cycles, état relu juste à chaque fois, sans pompe branchée                                                                |

Les servomoteurs annoncent une course de 0 à 270°.

Dans un programme, les prises L, M et R sont les sorties 1, 2 et 3, et la pompe se commande comme le relais du kit B :

| Prise   | MicroPython                           | Arduino                                   |
| ------- | ------------------------------------- | ----------------------------------------- |
| L, M, R | `Servo(output=1)` à `Servo(output=3)` | `JacdacServo(0, 1)` à `JacdacServo(0, 3)` |
| Pompe   | `Relay()`                             | `JacdacRelay`                             |

Les deux bibliothèques affichent « Breakout Board » dans la liste des modules. Elles ne demandent pas le module Power (message `J05`) pour cette carte, qui a sa propre alimentation : un module à quatre services ou plus n'est pas concerné par ce message. Ces points ont été ajoutés après les mesures du tableau et n'ont été vérifiés que sur un module simulé. En Arduino, rien n'a encore été essayé sur la vraie carte.

## Ce que jouent les émulateurs {#emulateurs}

Les deux [émulateurs](./emulateur.md) jouent les sept modules du kit et la Breakout Board (`breakout`) d'après les registres lus sur les vrais : quels capteurs dorment, ce qu'ils répondent endormis, l'ordre des services du Dial Button et les réponses 0 ou 100 % du Line Sensor. Le pH Sensor, jamais essayé, dort dans l'émulateur MicroPython et pas dans l'autre : chaque bibliothèque rencontre ainsi les deux cas.

Deux choses ne sont pas reproduites : les sauts du Sonar Sensor et sa première distance fausse après un branchement. Les 100 ms que les capteurs mettent à se réveiller sont inventés.

## Essais qui restent {#essais}

| Module          | Essai                                                                                                   |
| --------------- | ------------------------------------------------------------------------------------------------------- |
| Les capteurs    | Démarrage à froid : module débranché 5 s puis rebranché, la première valeur est une vraie mesure, pas 0 |
| Moisture Sensor | En terre sèche, puis en terre arrosée                                                                   |
| Sonar Sensor    | Un panneau plat à 10 et 200 cm, contrôlé à la règle ; à moins de 2 cm ; cinq minutes sans se taire      |
| Line Sensor     | Débranché pendant une lecture                                                                           |
| Breakout Board  | Prise R avec la classe `Servo`, prise M, vraie pompe, et le tout en Arduino                             |
| pH Sensor       | Contrôle dans une solution tampon                                                                       |

Les suites de tests matériels n'ont pas encore tourné avec ces modules, et rien n'a été essayé sous MakeCode sur une STeaMi. Les suites sont décrites dans [Essayer la bibliothèque](./essais.md).

## Voir aussi

- [Les modules du kit A](./kit-a.md) et [Les modules du kit B](./kit-b.md) : les modules KittenBot, mesurés.
- [De la norme au code](./implementation.md) : ajouter un module, et ce que les bibliothèques ne reprennent pas de la norme.
- [Jacdac en MicroPython](../../software/micropython/parcours/jacdac/index.md) et [Modules Jacdac en Arduino](../../software/arduino/parcours/jacdac/index.md) : ces modules dans un programme.
- [Catalogue des modules Jacdac](https://github.com/microsoft/jacdac/tree/main/devices) : les fiches d'où viennent services et numéros de produit.

[moisture]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_moisturesensor.py
[line]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_linesensor.py
[pysensor]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_sensor.py
