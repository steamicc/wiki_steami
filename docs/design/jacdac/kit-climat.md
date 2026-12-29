---
title: Les modules du Climate Action Kit
sidebar_position: 13
description: 'Les sept modules du Climate Action Kit de Forward Education et le capteur de pH : classes, services et registres tirés de la norme, hypothèses des bibliothèques et essais à faire sur les vrais modules.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Forward Moisture Sonar Keycap Breakout -->

# Les modules du Climate Action Kit et le capteur de pH

Les bibliothèques MicroPython et Arduino prennent en charge les sept modules du Climate Action Kit de Forward Education, et le capteur de pH du même fabricant, vendu hors du kit. Cette page donne ce que les pilotes supposent de ces modules.

:::warning Rien n'est mesuré sur les vrais modules
Tout ce qui suit vient de la norme et du catalogue Jacdac, ou du code des bibliothèques. Aucun de ces modules n'a encore été lu sur une STeaMi : les pilotes n'ont fonctionné qu'avec des modules [émulés](./emulateur.md). Les mesures des pages [kit A](./kit-a.md), [kit B](./kit-b.md) et [Ce que tolèrent les vrais modules](./tolerances.md) concernent des modules KittenBot et ne disent rien de ceux-ci. Suivi des essais : [micropython-steami-lib#883](https://github.com/steamicc/micropython-steami-lib/issues/883) et [arduino-steami-lib#608](https://github.com/steamicc/arduino-steami-lib/issues/608).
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

**Norme** (catalogue des modules Jacdac), non essayé :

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

Les LED Lights comptent comme un anneau dans le partage des 60 mA décrit dans [Les modules du kit A](./kit-a.md#budget). Le Solar Sensor et le Sonar Sensor passent par la base des capteurs qui dorment, ce que `LightSensor` ne fait pas : voir [Un sommeil supposé](#sommeil).

## Line Sensor : trois services d'une même classe {#ligne}

D'après le catalogue, le Line Sensor annonce trois services « lumière réfléchie », un par point de mesure. Une classe de module retrouve d'ordinaire un service par sa classe ; ici les trois ont la même. `LineSensor` relève donc la place de chacun dans l'annonce du module, puis numérote les points 1, 2 et 3 dans cet ordre ([`jacdac_linesensor.py`][line], `JacdacLineSensor` en Arduino).

- `read()` rend les trois valeurs en pour cent. En Arduino, c'est un `JacdacLineSpots` avec les champs `spot1`, `spot2` et `spot3`.
- `is_bright(spot)` est vrai à partir de 50 % de lumière renvoyée : une surface claire, pas une ligne noire.
- Sans module, `read()` rend trois `nan` et `is_bright()` rend faux. En MicroPython, un numéro de point autre que 1, 2 ou 3 lève `ValueError`.

**À confirmer** sur le vrai module : que les trois services sont bien annoncés dans l'ordre des points imprimés sur le module.

Sous MakeCode, la même particularité demande trois rôles liés au rang du service dans le module : voir [Jacdac sous MakeCode et CODAL](./makecode-codal.md).

## Un sommeil supposé {#sommeil}

Les capteurs du kit B dorment après la mise sous tension (**Mesuré**, voir [Capteurs qui dorment](./kit-b.md#sommeil)). Rien ne dit que ceux de Forward Education en font autant. Les classes `MoistureSensor`, `SolarSensor`, `SonarSensor`, `LineSensor` et `PhSensor` passent pourtant par la même base ([`jacdac_sensor.py`][pysensor], `JacdacSensorModule` en Arduino), qui convient aux deux cas :

- elle écrit 1 dans le registre `0x001` de chaque service, puis lit le registre d'état `0x103` ;
- un capteur qui ne répond pas à `0x103` est tenu pour prêt ;
- un capteur qui répond « pas prêt » pendant plus de 0,5 s donne `nan`, et sera réveillé de nouveau à l'appel suivant.

Conséquence à surveiller au premier essai : le premier appel d'une méthode dure environ 0,2 s, et un module dont le registre `0x103` ne dirait jamais « prêt » ne donnerait que des `nan`. Les registres `0x001` et `0x103` sont facultatifs dans la norme ; la réponse des vrais modules est le premier point de la liste d'essais.

Le contrôle du 0 des capteurs du kit B vaut aussi ici : un 0 lu sur un capteur qui a dit son état n'est rendu que si le capteur mesure, et un capteur redémarré est réveillé avant d'être relu ([Les modules du kit B](./kit-b.md#sommeil)). **Conception** : essayé seulement sur le Sonar Sensor de l'[émulateur](./emulateur.md) MicroPython, dont le sommeil est supposé.

## Pièges connus avant tout essai {#pieges}

| Module          | Piège                                                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Sonar Sensor    | `distance()` rend des centimètres, comme `UltrasonicSensor`. L'extension MakeCode du kit rend des mètres.                |
| Moisture Sensor | Le pourcentage est l'échelle du capteur, pas une teneur en eau : le comparer à des valeurs lues dans la même terre.      |
| Dial Button     | Le sens de rotation est à vérifier. L'extension MakeCode du kit prend une position qui baisse pour le sens horaire.      |
| pH Sensor       | La bibliothèque n'étalonne pas la sonde : contrôler `ph()` dans une solution tampon de pH connu.                         |
| Sonar Sensor    | L'Ultrasonic Sensor de KittenBot, de même service, se tait sur la STeaMi ([détail](./kit-b.md#ultrasons)). À surveiller. |

Tous sont **supposés** ou tirés du code : aucun n'a été observé.

## Ne pas brancher la Breakout Board {#breakout}

La Breakout Board du kit a sa propre batterie. Rien ne dit encore que son alimentation peut être mise en commun avec le 5 V que la STeaMi fournit en permanence sur le connecteur : ne pas la brancher sur la carte. La consigne vient de la documentation des bibliothèques, pas d'une mesure. Les modules se branchent directement sur le connecteur Jacdac de la STeaMi ; voir [Alimentation](./alimentation.md).

## Ce que supposent les émulateurs {#emulateurs}

Les deux [émulateurs](./emulateur.md) jouent ces huit modules. Faute de relevé, ils prennent exprès des hypothèses opposées, pour que chaque bibliothèque rencontre les deux comportements :

| Émulateur   | Hypothèse                                                                                                                    |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Arduino     | Les modules ne dorment jamais, n'ont pas de registre d'état, et leurs lectures partent de 0                                  |
| MicroPython | Les modules dorment après la mise sous tension, répondent des zéros jusqu'à 100 ms après le réveil, puis 50 %, 50 cm ou pH 7 |

Les 100 ms sont inventés. Un test réussi sur l'émulateur prouve donc que la bibliothèque traite les deux cas, pas qu'elle fonctionne avec le vrai module.

## Essais à faire sur les vrais modules {#essais}

Il n'existe qu'un kit. Les essais se font un module à la fois, en gardant au sec l'électronique du Moisture Sensor.

| Module            | Essai                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------- |
| Tous              | `jacdac.devices()` nomme chaque module                                                                         |
| Tous les capteurs | Réponse aux registres facultatifs `0x103`, `0x001`, `0x102` et `0x104` à `0x107`, avant toute autre lecture    |
| Tous les capteurs | Démarrage à froid : module débranché 5 s puis rebranché, la première valeur est une vraie mesure, pas 0        |
| Tous les capteurs | Débranché pendant une lecture : `nan`, puis les valeurs reviennent                                             |
| Moisture Sensor   | Dans l'air, dans l'eau jusqu'au repère, en terre sèche, en terre arrosée                                       |
| Solar Sensor      | Couvert, à la lumière de la pièce, sous une lampe proche                                                       |
| Sonar Sensor      | Un panneau plat à 10, 50 et 200 cm, contrôlé à la règle ; à moins de 2 cm ; sans rien devant                   |
| Sonar Sensor      | Cinq minutes sans se taire                                                                                     |
| Line Sensor       | Papier blanc, ligne noire épaisse sous le point du milieu, tout noir, soulevé de 1 cm ; ordre des trois points |
| Dial Button       | Un tour complet dans le sens horaire donne +20 ; trois appuis en comptent trois                                |
| Touch Sensor      | Trois touchers en comptent trois                                                                               |
| LED Lights        | Huit LED, numérotées dans le sens horaire                                                                      |

Les essais du capteur de pH ne sont pas encore listés dans une issue ; le premier est le contrôle dans une solution tampon. Sous MakeCode, ces modules n'ont pas non plus été essayés sur une STeaMi.

Une fois ces essais faits, les émulateurs et cette page sont à corriger d'après ce qui aura été vu. Les suites de tests sont décrites dans [Essayer la bibliothèque](./essais.md).

## Voir aussi

- [Les modules du kit A](./kit-a.md) et [Les modules du kit B](./kit-b.md) : les modules KittenBot, mesurés.
- [De la norme au code](./implementation.md) : ajouter un module, et ce que les bibliothèques ne reprennent pas de la norme.
- [Jacdac en MicroPython](../../software/micropython/parcours/jacdac/index.md) et [Modules Jacdac en Arduino](../../software/arduino/parcours/jacdac/index.md) : ces modules dans un programme.
- [Catalogue des modules Jacdac](https://github.com/microsoft/jacdac/tree/main/devices) : les fiches d'où viennent services et numéros de produit.

[moisture]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_moisturesensor.py
[line]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_linesensor.py
[pysensor]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_sensor.py
