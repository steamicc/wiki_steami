---
title: Conventions de l'API des pilotes
sidebar_label: Conventions de l'API des pilotes
sidebar_position: 4
description: 'Retrouver les règles de nommage communes à tous les pilotes.'
---

# Conventions de l'API des pilotes Arduino

Les pilotes de [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib) partagent des conventions de nommage, reprises de la [bibliothèque MicroPython](../../micropython/reference/conventions.md) pour faciliter le passage d'un langage à l'autre. Elles ne sont pas encore appliquées de façon uniforme : cette page indique, pour chaque convention, les pilotes qui la suivent.

Chaque pilote est une classe `Steami<Composant>` déclarée dans l'en-tête du même nom : `SteamiWsenHids` dans `<SteamiWsenHids.h>`, `SteamiBME280` dans `<SteamiBME280.h>`… Le préfixe `Steami` évite les conflits avec les bibliothèques du gestionnaire qui portent le nom du composant (BME280, VL53L1X…).

Les exemples de la bibliothèque, sauf l'exemple BleRssiProximity, incluent en plus `<STeaMi.h>`, juste avant leur premier `#include <Steami…h>` : `<STeaMi.h>` charge toute la bibliothèque, et les `#include <Steami…h>` qui suivent nomment les classes et les pilotes que l'exemple utilise (voir [Les pilotes des composants](./pilotes.md#les-drivers-des-composants)).

Les exemples passent aux pilotes le bus I²C interne de la carte, `Steami.wire()` (voir [Le bus I²C interne](../explorer/broches/i2c/index.md#le-bus-ic-interne)) :

```cpp
#include <SteamiBoard.h>  // déclare Steami.wire()
```

## Construction et initialisation

Les capteurs I²C se construisent avec le bus, puis l'adresse, qui est optionnelle : la valeur par défaut correspond au câblage de la carte.

```cpp
SteamiWsenHids sensor(Steami.wire());
```

Exceptions :

| Pilote            | Construction                                                                                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SteamiMCP23009E` | `SteamiMCP23009E dpad(Steami.wire(), RST_EXPANDER, MCP23009_I2C_ADDR);` (broche de reset ; sans `INT_EXPANDER`, qui partage la ligne EXTI 0 avec le bouton MENU), ou `Steami.mcp23009e()` |
| `SteamiBQ27441`   | `SteamiBQ27441 batterie(Steami.wire());` accepte en plus la capacité de la batterie en mAh                                                                                                |
| `SteamiSSD1327`   | `SteamiSSD1327 oled;` : écran SPI des V1a et V1b, aucun paramètre                                                                                                                         |
| `SteamiGC9A01`    | `SteamiGC9A01 affichage;` : écran SPI de la V1c, aucun paramètre                                                                                                                          |
| `SteamiIMP34DT05` | `SteamiIMP34DT05 micro;` : microphone, aucun paramètre ; `begin()` accepte la fréquence d'échantillonnage                                                                                 |

`begin()` initialise le composant et renvoie `false` s'il ne répond pas (pour l'écran de la V1c, si la mémoire manque pour l'image). `Steami.wire()` démarre le bus à son premier appel : `setup()` n'appelle que le `begin()` du pilote.

```cpp
void setup() {
  Serial.begin(115200);
  if (!sensor.begin()) {
    Serial.println("Capteur non détecté");
    while (true) {}
  }
}
```

## Identification

`deviceId()` lit l'identifiant matériel du composant, utile pour le diagnostic. Sa taille dépend du composant : `uint8_t` pour la plupart, `uint16_t` pour `SteamiBQ27441` et `SteamiVL53L1X`. Avec `auto`, le type n'a pas à être connu :

```cpp
auto id = sensor.deviceId();
Serial.print("Identifiant : 0x");
Serial.println(id, HEX);
```

`SteamiMCP23009E`, `SteamiIMP34DT05` et les écrans (`SteamiSSD1327`, `SteamiGC9A01`) n'ont pas de `deviceId()`.

## Alimentation

`powerOn()` et `powerOff()` réveillent ou mettent en veille le composant, pour réduire la consommation. Tous les pilotes du [récapitulatif](#récapitulatif) les fournissent.

## Lecture des mesures

### Nom et unité

[![pressureHpa() se lit en deux parties : la grandeur, la pression, puis l'unité, l'hectopascal. De même, distanceMm() donne des millimètres, voltageMv() donne des millivolts, accelerationG() des g. temperature() n'a pas de suffixe : elle donne l'unité usuelle, le degré Celsius.](/img/diagrams/reference-nom-unite-arduino.svg)](pathname:///img/diagrams/reference-nom-unite-arduino.svg)

Le nom de la méthode est celui de la grandeur. Quand l'unité n'est pas l'unité usuelle, elle est ajoutée en suffixe :

| Méthode                                | Unité                     |
| -------------------------------------- | ------------------------- |
| `temperature()`, `humidity()`          | °C, % d'humidité relative |
| `pressureHpa()`                        | hectopascal               |
| `distanceMm()`                         | millimètre                |
| `voltageMv()`                          | millivolt                 |
| `accelerationG()`, `accelerationMs2()` | g, m/s²                   |
| `gyroscopeDps()`, `gyroscopeRads()`    | degré/s, radian/s         |
| `magneticFieldUt()`                    | microtesla                |

### Deux styles de lecture

Selon le pilote, une mesure est **renvoyée** par la méthode, ou **écrite dans une variable** passée en paramètre ; la méthode renvoie alors `true` si la lecture a réussi.

| Style                        | Exemple                                                      | Pilotes                                                                                               |
| ---------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| valeur renvoyée              | `float t = sensor.temperature();`                            | `SteamiWsenHids`, `SteamiWsenPads`, `SteamiBME280`, `SteamiVL53L1X`, `SteamiBQ27441`, `SteamiLIS2MDL` |
| variable passée en paramètre | `SteamiISM330DL::Vector3 a; if (imu.accelerationG(a)) { … }` | `SteamiISM330DL`, `SteamiAPDS9960`                                                                    |

### Lecture complète

`read()` renvoie toutes les mesures du capteur en une fois, dans une structure dont le contenu dépend du composant :

```cpp
auto data = humidite.read();
Serial.println(data.temperature);
Serial.println(data.humidity);
```

Disponible sur `SteamiWsenHids` (`temperature`, `humidity`), `SteamiWsenPads` (`pressure`, `temperature`) et `SteamiBME280` (`temperature`, `humidity`, `pressure`). Sur `SteamiVL53L1X`, `read()` renvoie simplement la distance en millimètres. Sur `SteamiIMP34DT05`, `read(samples, count)` remplit un tableau d'échantillons sonores.

## Disponibilité des données

`dataReady()` indique qu'une nouvelle mesure est prête. Tous les capteurs le fournissent. Certains précisent la grandeur : `temperatureReady()`, `humidityReady()`, `pressureReady()`, `accelReady()`, `gyroReady()`.

Le BME280 fait exception : il ne signale pas les nouvelles mesures. Sur `SteamiBME280`, `dataReady()` indique seulement qu'aucune mesure n'est en cours (après `triggerOneShot()`, que cette mesure est terminée), et `read()` n'en a pas besoin : capteur en veille, il lance une mesure et en attend le résultat ; en mesure continue, il renvoie la dernière mesure.

```cpp
if (sensor.dataReady()) {
  auto data = sensor.read();
}
```

## Mesure continue ou ponctuelle

[![setContinuous() : le capteur mesure à son rythme et le programme lit quand il veut. triggerOneShot() : une mesure est lancée et le programme continue pendant ce temps, puis lit le résultat. readOneShot() : une mesure est lancée, le programme attend et reçoit le résultat.](/img/diagrams/reference-continu-ponctuel-arduino.svg)](pathname:///img/diagrams/reference-continu-ponctuel-arduino.svg)

Les capteurs d'environnement et le magnétomètre ont deux modes :

| Méthode            | Rôle                                                   |
| ------------------ | ------------------------------------------------------ |
| `setContinuous(…)` | mesures répétées à la fréquence indiquée               |
| `triggerOneShot()` | lance une mesure unique sans attendre le résultat      |
| `readOneShot()`    | lance une mesure unique, attend et renvoie le résultat |

Pilotes concernés : `SteamiWsenHids`, `SteamiWsenPads`, `SteamiBME280` et `SteamiLIS2MDL`. Le paramètre de `setContinuous()` est une constante propre au pilote (par exemple `WSEN_HIDS_ODR_1_HZ`, ou pour le BME280 l'attente entre deux mesures, comme `BME280_STANDBY_1000_MS`), sauf pour `SteamiLIS2MDL` qui attend une fréquence en hertz.

Le capteur de distance n'a pas de mesure ponctuelle. Il utilise `startRanging()` et `stopRanging()`, et son `setContinuous()` prend la durée d'une mesure et le temps entre deux mesures, en millisecondes (voir [les exemples VL53L1X](exemples/vl53l1x.md#le-driver-en-bref)).

## Calibration de la température

Les pilotes qui mesurent une température permettent de la corriger :

```cpp
sensor.setTemperatureOffset(-0.5f);              // décalage simple, en °C
sensor.calibrateTemperature(20.0f, 20.8f,        // référence, mesure (point bas)
                            40.0f, 41.3f);       // référence, mesure (point haut)
```

Pilotes concernés : `SteamiWsenHids`, `SteamiWsenPads`, `SteamiBME280`, `SteamiISM330DL` et `SteamiLIS2MDL`. La correction s'applique après la calibration d'usine.

## Récapitulatif

Les noms de colonnes omettent le préfixe `Steami`.

| Méthode                      | APDS9960 | BME280 | BQ27441 | GC9A01 | IMP34DT05 | ISM330DL | LIS2MDL | MCP23009E | SSD1327 | VL53L1X | WsenHids | WsenPads |
| ---------------------------- | :------: | :----: | :-----: | :----: | :-------: | :------: | :-----: | :-------: | :-----: | :-----: | :------: | :------: |
| `begin()`                    |    ✅    |   ✅   |   ✅    |   ✅   |    ✅     |    ✅    |   ✅    |    ✅     |   ✅    |   ✅    |    ✅    |    ✅    |
| `deviceId()`                 |    ✅    |   ✅   |   ✅    |        |           |    ✅    |   ✅    |           |         |   ✅    |    ✅    |    ✅    |
| `powerOn()` / `powerOff()`   |    ✅    |   ✅   |   ✅    |   ✅   |    ✅     |    ✅    |   ✅    |    ✅     |   ✅    |   ✅    |    ✅    |    ✅    |
| `dataReady()`                |    ✅    |   ✅   |   ✅    |        |    ✅     |    ✅    |   ✅    |           |         |   ✅    |    ✅    |    ✅    |
| `read()`                     |          |   ✅   |         |        |    ✅     |          |         |           |         |   ✅    |    ✅    |    ✅    |
| `setContinuous()` / one-shot |          |   ✅   |         |        |           |          |   ✅    |           |         |         |    ✅    |    ✅    |
| calibration de température   |          |   ✅   |         |        |           |    ✅    |   ✅    |           |         |         |    ✅    |    ✅    |

La documentation complète de chaque pilote se trouve dans son README, dans le dossier `lib/<driver>/` du [dépôt](https://github.com/steamicc/arduino-steami-lib).
