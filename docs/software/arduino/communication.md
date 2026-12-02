---
title: Communication
sidebar_label: Communication
sidebar_position: 5.35
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore STEMMA Qwiic LPUART USART SparkFun Adafruit Jacdac jacdac voisins Uart -->

# Communication : Bluetooth, I2C, SPI et UART

Cette page présente les liaisons de la carte STeaMi en Arduino : le Bluetooth Low Energy, les bus I2C et SPI, et les liaisons série (UART). Le STM32WB55 est le même sur les trois releases : les noms de bus et de broches de cette page valent pour la V1a, la V1b et la V1c. Seuls changent les composants du bus I2C interne et le type des connecteurs STEMMA/Qwiic, présentés en onglets.

La bibliothèque STeaMi ([arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib)) se charge des bus internes : les classes par fonction (`SteamiTemperature`, `SteamiDistance`…) et l'écran (`SteamiScreen`, `SteamiDisplay`) ouvrent eux-mêmes le bus I2C interne et le bus SPI de l'écran. Les liaisons externes (Bluetooth, I2C des connecteurs STEMMA/Qwiic, SPI et UART) s'utilisent avec les objets standard d'Arduino : `BLE` de la bibliothèque STM32duinoBLE, `Wire`, `SPI` et la classe `Uart` du cœur STM32.

Les croquis de cette page sont complets : les copier dans l'Arduino IDE ou dans un Codespace, téléverser, puis ouvrir le moniteur série à 115200 bauds. Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](./capteurs#avant-de-commencer) sur la page Capteurs.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Les liaisons de la carte

La variante de la carte dans le cœur STM32 (`variant_STEAM32_WB55RG.h`) place les objets globaux d'Arduino sur les liaisons externes : `Wire` est le bus I2C externe et `SPI` le bus SPI externe. Le bus I2C interne a son propre objet, `Steami.wire()`, fourni par la bibliothèque STeaMi.

| Liaison       | Périphérique du STM32WB55 | Usage                                                 | Broches                        | En Arduino                                     |
| ------------- | ------------------------- | ----------------------------------------------------- | ------------------------------ | ---------------------------------------------- |
| Bluetooth LE  | Radio du second cœur      | Échanges avec un téléphone ou une autre carte         | —                              | `BLE` (bibliothèque STM32duinoBLE)             |
| I2C interne   | I2C1                      | Capteurs, expandeur, jauge de batterie, pont DAPLink  | SCL PB8, SDA PB9               | `Steami.wire()` (`<SteamiBoard.h>`)            |
| I2C externe   | I2C3                      | Connecteurs STEMMA/Qwiic J3 et J4, broches P19 et P20 | SCL PC0, SDA PC1               | `Wire`                                         |
| SPI interne   | SPI1                      | Écran (réservé)                                       | SCK PA1, MOSI PB5              | `SteamiScreen`, `SteamiDisplay`                |
| SPI externe   | SPI2                      | Connecteur edge, broches P13 à P15 (P16 pour CS)      | SCK PB13, MISO PB14, MOSI PB15 | `SPI`                                          |
| UART Jacdac   | USART1                    | Connecteur Jacdac                                     | TX PB6, RX PB7                 | `Uart jacdac(JACDAC_DATA_RX, JACDAC_DATA_TX);` |
| Console série | LPUART1                   | Moniteur série, `Serial.print()`                      | TX PB11, RX PB10               | `Serial`                                       |

La variante donne aussi un nom à chaque broche de ces bus, à passer à `pinMode()`, `digitalWrite()` ou à un constructeur : `I2C_INT_SCL`, `I2C_INT_SDA`, `I2C_EXT_SCL`, `I2C_EXT_SDA`, `SPI_EXT_SCK`, `SPI_EXT_MISO`, `SPI_EXT_MOSI`, `JACDAC_DATA_TX`, `JACDAC_DATA_RX`, ainsi que `P0` à `P16` pour les broches du [connecteur edge](/docs/hardware/pin-mapping/edge-connector).

Sur le connecteur edge, la broche P19 porte SCL (PC0) et P20 porte SDA (PC1), comme sur le micro:bit : ce sont les broches du bus `Wire`.

## Bluetooth Low Energy

Le Bluetooth Low Energy s'utilise avec la bibliothèque **STM32duinoBLE**, proposée automatiquement à l'installation de STeaMi. Elle déclare l'objet `BLE` : recherche d'appareils, annonces, services GATT, connexions. Il suffit d'inclure `<STM32duinoBLE.h>`.

### La pile radio

La radio est pilotée par le second cœur du STM32WB55, qui exécute une pile radio installée à part. Sans elle, le Bluetooth ne démarre pas : `BLE.begin()` renvoie `0`. Dans ce cas, vérifier la pile et l'installer au besoin : voir [Pile radio Bluetooth](../pile-radio). Téléverser un croquis n'efface pas la pile radio.

### Chercher les appareils voisins

Ce croquis écoute les annonces Bluetooth pendant 5 secondes, puis affiche chaque appareil trouvé, du plus proche au plus lointain d'après la force du signal (RSSI, en dBm). La recherche recommence toutes les 10 secondes :

```cpp sample=communication/ble-voisins
// Cherche les appareils Bluetooth voisins pendant 5 secondes, puis les affiche
// du signal le plus fort au plus faible (RSSI, en dBm), avec leur adresse et
// leur nom. La recherche recommence toutes les 10 secondes.

#include <STM32duinoBLE.h>

const unsigned long DUREE_MS = 5000;
const int MAX_APPAREILS = 32;  // les suivants sont ignorés

struct Appareil {
  char adresse[18];  // aa:bb:cc:dd:ee:ff
  char nom[21];      // vide si l'appareil n'annonce pas de nom
  int rssi;
};

Appareil appareils[MAX_APPAREILS];
int nombre = 0;

// Ajoute l'appareil au tableau, ou met à jour son nom et son RSSI
void noter(BLEDevice& appareil) {
  char adresse[18];
  appareil.address().toCharArray(adresse, sizeof(adresse));

  int i = 0;
  while (i < nombre && strcmp(appareils[i].adresse, adresse) != 0) {
    i++;
  }
  if (i == nombre) {
    if (nombre == MAX_APPAREILS) {
      return;
    }
    nombre++;
    strcpy(appareils[i].adresse, adresse);
    appareils[i].nom[0] = '\0';
  }
  // Le nom arrive souvent dans la réponse de scan, pas dans l'annonce
  if (appareil.hasLocalName()) {
    appareil.localName().toCharArray(appareils[i].nom, sizeof(appareils[i].nom));
  }
  appareils[i].rssi = appareil.rssi();
}

// Tri par insertion, du signal le plus fort au plus faible
void trier() {
  for (int i = 1; i < nombre; i++) {
    Appareil courant = appareils[i];
    int j = i - 1;
    while (j >= 0 && appareils[j].rssi < courant.rssi) {
      appareils[j + 1] = appareils[j];
      j--;
    }
    appareils[j + 1] = courant;
  }
}

void setup() {
  Serial.begin(115200);
  if (!BLE.begin()) {
    Serial.println("Bluetooth indisponible : vérifier la pile radio");
    while (true) {
    }
  }
}

void loop() {
  Serial.println("Recherche pendant 5 secondes...");
  nombre = 0;
  BLE.scan(true);  // true : chaque annonce reçue est remontée, pas seulement la première
  unsigned long debut = millis();
  while (millis() - debut < DUREE_MS) {
    BLEDevice appareil = BLE.available();
    if (appareil) {
      noter(appareil);
    }
  }
  BLE.stopScan();

  trier();
  for (int i = 0; i < nombre; i++) {
    Serial.print(appareils[i].adresse);
    Serial.print(" ");
    Serial.print(appareils[i].rssi);
    Serial.print(" dBm ");
    Serial.println(appareils[i].nom[0] != '\0' ? appareils[i].nom : "?");
  }
  Serial.print(nombre);
  Serial.println(" appareils trouvés");
  Serial.println();
  delay(10000);
}
```

Un RSSI proche de −40 dBm signale un appareil tout près ; vers −90 dBm, il est loin ou derrière un obstacle. Un appareil qui n'annonce pas de nom s'affiche avec « ? ». STM32duinoBLE fait toujours une recherche active : elle demande à chaque appareil sa réponse de scan, qui contient souvent le nom. Sur une V1c, la liste arrive 5 secondes après la ligne `Recherche pendant 5 secondes...`, triée du signal le plus fort au plus faible, avec les noms des appareils qui en annoncent un, puis le nombre d'appareils trouvés ; une nouvelle recherche part toutes les 15 secondes environ (5 s de recherche, puis 10 s d'attente). Le tableau garde les 32 premiers appareils.

### Publier une mesure

Ce croquis fait de la carte un thermomètre Bluetooth. Il annonce le nom `STeaMi-temp` et le service standard **Environmental Sensing** (0x181A), dont la caractéristique **Temperature** (0x2A6E) contient la température en centièmes de degré. Une application de test Bluetooth, comme nRF Connect ou LightBlue, s'y connecte et lit la valeur, ou s'y abonne pour la recevoir chaque seconde (comportement côté téléphone à confirmer).

La température vient de `SteamiTemperature`, qui choisit le capteur de la carte : le BME280 sur une V1c, le WSEN-HIDS ou le WSEN-PADS sur une V1a ou une V1b. Le même croquis tourne donc sur les trois releases.

```cpp sample=communication/ble-temperature
// Thermomètre Bluetooth : la carte annonce le nom STeaMi-temp et le service
// standard Environmental Sensing (0x181A). Sa caractéristique Temperature
// (0x2A6E) contient la température en centièmes de degré, mise à jour chaque
// seconde. Une application de test Bluetooth (nRF Connect, LightBlue…) peut la
// lire ou s'y abonner.

#include <STM32duinoBLE.h>
#include <SteamiTemperature.h>

// Service et caractéristique définis par le Bluetooth SIG
BLEService service("181A");                                          // Environmental Sensing
BLEShortCharacteristic caracteristique("2A6E", BLERead | BLENotify);  // Temperature

SteamiTemperature temperature;  // BME280 sur V1c, WSEN-HIDS ou WSEN-PADS sur V1a/V1b
unsigned long derniereMesure = 0;

void connexion(BLEDevice appareil) {
  Serial.print("Connexion de ");
  Serial.println(appareil.address());
}

void deconnexion(BLEDevice appareil) {
  Serial.println("Déconnexion");
}

void setup() {
  Serial.begin(115200);
  if (!BLE.begin()) {
    Serial.println("Bluetooth indisponible : vérifier la pile radio");
    while (true) {
    }
  }

  BLE.setLocalName("STeaMi-temp");
  BLE.setAdvertisedService(service);
  service.addCharacteristic(caracteristique);
  BLE.addService(service);
  BLE.setEventHandler(BLEConnected, connexion);
  BLE.setEventHandler(BLEDisconnected, deconnexion);

  BLE.setAdvertisingInterval(400);  // 400 × 0,625 ms : une annonce toutes les 250 ms
  BLE.advertise();                  // l'annonce reprend seule après une déconnexion
  Serial.println("Annonce de STeaMi-temp");
}

void loop() {
  BLE.poll();  // traite les échanges Bluetooth

  if (millis() - derniereMesure >= 1000) {
    derniereMesure = millis();
    float t = temperature.read();
    if (!isnan(t)) {  // NAN si le capteur ne répond pas
      // Entier signé de 16 bits, en centièmes de degré
      caracteristique.writeValue((short)lroundf(t * 100));
      Serial.print("Température : ");
      Serial.print(t, 2);
      Serial.println(" °C");
    }
  }
}
```

`BLE.poll()` doit être appelé souvent : `loop()` ne contient donc pas de `delay()`, et la mesure part quand une seconde s'est écoulée, d'après `millis()`. Le croquis ne gère qu'un appareil connecté à la fois : d'après le code de STM32duinoBLE, l'annonce reprend d'elle-même après la déconnexion.

Sur une V1c, le moniteur affiche d'abord `Annonce de STeaMi-temp`, puis, à la première mesure, la ligne `[STeaMi] Board V1c (…)` de la bibliothèque STeaMi, qui reconnaît alors la carte, puis une ligne `Température : … °C` chaque seconde.

### Aller plus loin

Les exemples de la bibliothèque STeaMi sont dans **Fichier → Exemples → STeaMi → BLE** : jeu du chaud-froid (**BleHotCold**), estimation de distance par la force du signal (**BleRssiProximity**)… L'exemple **BleBeacon** diffuse la mesure du capteur WSEN-HIDS : il ne fonctionne que sur V1a et V1b. Le croquis **ReferenceXiaomi** compare la température et l'humidité de la carte à celles d'un thermomètre Xiaomi LYWSD03MMC reçues dans ses annonces.

Exemples à essayer sur la carte : [Exemples BLE](./exemples/ble).

## Bus I2C

La carte a deux bus I2C : le bus interne I2C1, qui relie les composants de la carte, et le bus externe I2C3, pour les modules branchés sur la carte. Le STM32WB55 en est le maître. Le cœur STM32 pilote ces bus avec les périphériques I2C du STM32WB55, à 100 kHz par défaut. Les adresses sont au format 7 bits, celui de `beginTransmission()` et des constructeurs des drivers.

Pour savoir si un composant répond à une adresse, un croquis lui envoie un message vide : `beginTransmission(adresse)`, puis `endTransmission()`, qui renvoie `0` quand le composant a répondu. Les deux croquis suivants passent ainsi en revue les adresses 1 à 126.

### Bus interne (I2C1)

Les capteurs, l'expandeur des boutons, la jauge de batterie et le pont du DAPLink partagent l'I2C1. Les classes de la bibliothèque STeaMi l'ouvrent elles-mêmes, et `Steami.wire()` renvoie ce même bus : un croquis qui crée aussi un driver doit lui passer `Steami.wire()`. Ne jamais créer un second `TwoWire` sur `I2C_INT_SDA` et `I2C_INT_SCL` (voir [Le bus I²C interne](./installation#le-bus-ic-interne)).

Ce croquis affiche la release de la carte, puis les adresses qui répondent sur le bus interne :

```cpp sample=communication/i2c-interne
// Affiche la release de la carte, puis les adresses qui répondent sur le bus
// I2C interne (I2C1), toutes les 5 secondes.

#include <SteamiBoard.h>

void setup() {
  Serial.begin(115200);
  // L'expandeur MCP23009E (0x20) ne répond qu'une fois sorti de son reset
  pinMode(RST_EXPANDER, OUTPUT);
  digitalWrite(RST_EXPANDER, HIGH);
  delay(10);
}

void loop() {
  // La première détection écrit aussi une ligne [STeaMi] Board …
  const char* release = Steami.releaseName();  // V1c, ou V1a/V1b
  Serial.print("Carte : ");
  Serial.println(release);

  TwoWire& bus = Steami.wire();  // le bus I2C1, partagé avec les classes STeaMi
  Serial.print("Adresses :");
  for (uint8_t adresse = 1; adresse < 127; adresse++) {
    bus.beginTransmission(adresse);
    if (bus.endTransmission() == 0) {  // 0 : le composant a répondu
      char texte[6];
      snprintf(texte, sizeof(texte), " 0x%02x", adresse);
      Serial.print(texte);
    }
  }
  Serial.println();
  delay(5000);
}
```

`Steami.releaseName()` détecte la release en interrogeant les capteurs (ou en lisant la zone de configuration du DAPLink), et affiche d'abord une ligne `[STeaMi] Board …` qui dit comment elle a été trouvée (voir [Reconnaître la carte](./carte#comment-la-carte-est-reconnue)). Sur une V1c, le moniteur affiche toutes les 5 secondes `Carte : V1c`, puis `Adresses : 0x1e 0x20 0x29 0x3b 0x55 0x6b 0x76` (0x55 seulement avec la batterie branchée). Les adresses attendues dépendent de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

| Adresse | Composant                             |
| ------- | ------------------------------------- |
| 0x1e    | LIS2MDL, magnétomètre                 |
| 0x20    | MCP23009E, expandeur (D-PAD)          |
| 0x29    | VL53L1X, distance                     |
| 0x39    | APDS-9960, lumière, couleur et gestes |
| 0x3b    | Pont DAPLink (STM32F103)              |
| 0x55    | BQ27441, jauge (batterie branchée)    |
| 0x5d    | WSEN-PADS, pression                   |
| 0x5f    | WSEN-HIDS, humidité et température    |
| 0x6b    | ISM330DL, accéléromètre et gyroscope  |

Sur la V1a, le pont DAPLink (0x3b) peut ne pas répondre : le bus arrive sur d'autres broches du STM32F103 que celles du firmware DAPLink (voir [Liaisons avec le STM32F103](/docs/hardware/main-components/stm32wb55#liaisons-avec-le-stm32f103)).

</Release>
<Release releases="v1c">

| Adresse | Composant                                 |
| ------- | ----------------------------------------- |
| 0x1e    | LIS2MDL, magnétomètre                     |
| 0x20    | MCP23009E, expandeur (D-PAD)              |
| 0x29    | VL53L1X, distance                         |
| 0x3b    | Pont DAPLink (STM32F103)                  |
| 0x55    | BQ27441, jauge (batterie branchée)        |
| 0x6b    | ISM330DL, accéléromètre et gyroscope      |
| 0x76    | BME280, pression, humidité et température |

</Release>
</ReleaseTabs>

La page [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus#adresses-i2c) détaille ces composants. Ne rien écrire à l'adresse 0x3b sans passer par les drivers `SteamiDaplinkBridge`, `SteamiDaplinkFlash` ou `SteamiConfig` : le pont DAPLink garde la zone de configuration de la carte et le fichier du disque USB **STeaMi**.

### Bus externe (I2C3) : STEMMA QT et Qwiic

L'I2C3 sort sur les deux connecteurs STEMMA/Qwiic J3 et J4, câblés en parallèle, et sur les broches P19 (SCL) et P20 (SDA) du connecteur edge. En Arduino, c'est l'objet `Wire`. Le type des connecteurs dépend de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

Connecteurs JST PH 4 broches au pas de 2 mm : un module STEMMA QT ou Qwiic demande un câble adaptateur JST PH vers JST SH.

</Release>
<Release releases="v1c">

Connecteurs JST SH 4 broches au pas de 1 mm : un câble STEMMA QT ou Qwiic s'y branche directement.

</Release>
</ReleaseTabs>

La carte n'a pas de résistance de tirage (pull-up) sur l'I2C3, et le cœur STM32 n'active pas celles du STM32WB55 : ce sont les modules STEMMA QT et Qwiic qui tirent SDA et SCL au 3V3. Un composant nu, branché sur P19 et P20, demande deux résistances de 4,7 kΩ vers le 3V3. Le brochage des connecteurs est sur la page [STEMMA/Qwiic](/docs/hardware/main-components/connectors/stemma-qwiic).

Ce croquis cherche les modules branchés sur l'I2C3 :

```cpp sample=communication/i2c-externe
// Cherche les modules branchés sur le bus I2C externe (I2C3) : connecteurs
// STEMMA QT/Qwiic et broches P19 (SCL) et P20 (SDA). Recommence toutes les
// 2 secondes.

#include <Wire.h>

void setup() {
  Serial.begin(115200);
  Wire.begin();  // Wire est le bus externe I2C3
}

void loop() {
  Serial.print("Modules :");
  for (uint8_t adresse = 1; adresse < 127; adresse++) {
    Wire.beginTransmission(adresse);
    if (Wire.endTransmission() == 0) {  // 0 : le module a répondu
      char texte[6];
      snprintf(texte, sizeof(texte), " 0x%02x", adresse);
      Serial.print(texte);
    }
  }
  Serial.println();
  delay(2000);
}
```

Brancher le module avant de lancer le croquis. Sans module, les lignes ne sont tirées nulle part : sur une V1c, le moniteur affiche alors `Modules :` sans aucune adresse, toutes les 2 secondes, et chaque passage en revue dure une dizaine de millisecondes au plus. Avec un module STEMMA QT ou Qwiic branché, son adresse doit apparaître (à confirmer).

Les drivers de la bibliothèque prennent le bus en premier paramètre ([conventions](./conventions#construction-et-initialisation)) : ils marchent aussi sur l'I2C3, avec `Wire` à la place de `Steami.wire()`. Par exemple, un module BME280 STEMMA QT ou Qwiic (Adafruit, SparkFun…), à l'adresse 0x77, se lit avec le driver `SteamiBME280` de la bibliothèque STeaMi :

```cpp sample=communication/bme280-externe
// Lit un module BME280 STEMMA QT ou Qwiic, branché sur le bus I2C externe
// (I2C3), à l'adresse 0x77. Une mesure par seconde.

#include <Wire.h>
#include <SteamiBME280.h>

SteamiBME280 capteur(Wire, 0x77);  // 0x76 si le module le permet

void setup() {
  Serial.begin(115200);
  Wire.begin();  // Wire est le bus externe I2C3
  if (!capteur.begin()) {
    Serial.println("BME280 externe non détecté à l'adresse 0x77");
  }
}

void loop() {
  SteamiBME280::ReadResult mesure = capteur.readOneShot();
  Serial.print(mesure.temperature, 1);
  Serial.print(" °C  ");
  Serial.print(mesure.pressure, 1);
  Serial.print(" hPa  ");
  Serial.print(mesure.humidity, 0);
  Serial.println(" %");
  delay(1000);
}
```

Contrairement à `Steami.wire()`, `Wire` ne démarre pas tout seul : le croquis appelle `Wire.begin()` avant le `begin()` du driver. Sans module, sur une V1c, le croquis écrit `BME280 externe non détecté à l'adresse 0x77` au démarrage, puis `nan °C  nan hPa  nan %` chaque seconde. Lecture avec un module branché : à confirmer.

## Bus SPI

### Bus interne (SPI1) : l'écran

Le SPI1 relie l'écran : SSD1327 sur les V1a et V1b, GC9A01 sur la V1c. `SteamiScreen` et `SteamiDisplay` ouvrent eux-mêmes ce bus, sur les broches `SPI_INT_*`, et choisissent le driver de la release. Ne pas créer de `SPIClass` sur ces broches dans un croquis qui affiche : voir [Écran](./ecran).

### Bus externe (SPI2) : P13 à P16

Le SPI2 sort sur le connecteur edge : P13 (SCK), P14 (MISO) et P15 (MOSI). En Arduino, c'est l'objet `SPI`. Le croquis gère la broche de sélection (CS) avec une broche libre, en général P16, mise à l'état bas pendant chaque échange.

Ce croquis vérifie le bus sans module : relier P14 (MISO) à P15 (MOSI) par un fil, puis le lancer. Chaque octet envoyé revient alors sur MISO :

```cpp sample=communication/spi2
// Vérifie le bus SPI externe (SPI2) sans module : relier P14 (MISO) à P15
// (MOSI) par un fil. Chaque octet envoyé revient alors sur MISO. Un échange
// toutes les 2 secondes.

#include <SPI.h>

const uint8_t ENVOI[] = {'S', 'T', 'e', 'a', 'M', 'i'};
const size_t TAILLE = sizeof(ENVOI);

void afficher(const char* titre, const uint8_t* octets) {
  Serial.print(titre);
  for (size_t i = 0; i < TAILLE; i++) {
    // Un octet qui n'est pas une lettre s'affiche « . »
    Serial.print(isPrintable(octets[i]) ? (char)octets[i] : '.');
  }
  Serial.println();
}

void setup() {
  Serial.begin(115200);
  pinMode(P16, OUTPUT);  // CS, active à l'état bas
  digitalWrite(P16, HIGH);
  SPI.begin();  // SPI est le bus externe SPI2 : P13 (SCK), P14 (MISO), P15 (MOSI)
}

void loop() {
  uint8_t recu[TAILLE];
  SPI.beginTransaction(SPISettings(1000000, MSBFIRST, SPI_MODE0));
  digitalWrite(P16, LOW);
  SPI.transfer(ENVOI, recu, TAILLE);  // envoie et reçoit en même temps
  digitalWrite(P16, HIGH);
  SPI.endTransaction();

  afficher("Envoyé : ", ENVOI);
  afficher("Reçu   : ", recu);  // le même texte si P14 est relié à P15
  delay(2000);
}
```

Sans le fil, les octets reçus n'ont pas de sens : sur une V1c, la ligne `Reçu` affiche six octets non imprimables, remplacés par des points. Le retour du texte par le fil est à confirmer sur la carte. Pour un vrai module, régler la vitesse, l'ordre des bits et le mode de `SPISettings` d'après sa fiche technique, et le relier à P13, P14, P15, P16, au 3V3 et à la masse.

## Liaisons série (UART)

### Connecteur Jacdac (USART1)

Le connecteur Jacdac est relié à l'USART1 du STM32WB55. Le cœur STM32 ne crée pas d'objet pour lui : le croquis le déclare avec la classe `Uart`, sur les broches `JACDAC_DATA_RX` et `JACDAC_DATA_TX`. Le connecteur n'a qu'une ligne de données : d'après le schéma, TX (PB6) et RX (PB7) y sont reliés tous les deux, par des résistances de faible valeur (brochage sur la page [Connecteur Jacdac](/docs/hardware/main-components/connectors/jacdac)). La carte reçoit donc tout ce qu'elle envoie, et l'émission d'un module ne doit pas se superposer à la sienne : c'est une liaison à l'alternat (half-duplex), comme le prévoit Jacdac. Le cœur STM32 n'a pas de pilote pour le protocole Jacdac lui-même.

Ce croquis envoie un texte sur la ligne et le relit, sans rien brancher :

```cpp sample=communication/jacdac
// Envoie un texte sur la ligne du connecteur Jacdac (USART1) et le relit, sans
// rien brancher : TX et RX partagent la ligne. Recommence toutes les 2 secondes.

Uart jacdac(JACDAC_DATA_RX, JACDAC_DATA_TX);  // USART1, connecteur Jacdac

void setup() {
  Serial.begin(115200);
  jacdac.begin(9600);
}

void loop() {
  while (jacdac.available()) {  // vide ce qui a été reçu avant
    jacdac.read();
  }
  jacdac.print("STeaMi");
  jacdac.flush();  // attend la fin de l'envoi
  delay(20);

  Serial.print("Relu : ");
  while (jacdac.available()) {
    Serial.write(jacdac.read());
  }
  Serial.println();  // STeaMi : TX et RX partagent la ligne
  delay(2000);
}
```

Sur une V1c, sans rien brancher, le moniteur affiche `Relu : STeaMi` toutes les 2 secondes : TX et RX sont bien reliés sur la carte. `flush()` attend que le dernier octet soit parti ; les 20 ms suivantes laissent le temps aux octets reçus d'arriver.

### Console série (LPUART1)

Le LPUART1 relie le STM32WB55 au DAPLink, qui le transmet à l'ordinateur par le port série USB. C'est l'objet `Serial` : `Serial.print()`, le moniteur série de l'Arduino IDE et la console de la page **Téléverser** passent par lui. Tous les croquis STeaMi l'ouvrent à 115200 bauds, avec `Serial.begin(115200)` : le moniteur série doit être réglé sur la même vitesse. Ne pas créer un second objet sur ses broches `SERIAL_RX` et `SERIAL_TX`.

## Voir aussi

- [Pile radio Bluetooth](../pile-radio) : installer et vérifier la pile du second cœur
- [Exemples BLE](./exemples/ble) : les exemples Bluetooth de la bibliothèque STeaMi
- [Connecteurs externes](/docs/hardware/pin-mapping/external-connectors) et [connecteur edge](/docs/hardware/pin-mapping/edge-connector) : brochage complet
- [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus) : composants du bus I2C1 et de l'écran
- [Le bus I²C interne](./installation#le-bus-ic-interne) : passer `Steami.wire()` aux drivers et aux bibliothèques tierces
- Documentation Arduino : [`Wire`](https://docs.arduino.cc/language-reference/en/functions/communication/wire/), [`SPI`](https://docs.arduino.cc/language-reference/en/functions/communication/SPI/), [`Serial`](https://docs.arduino.cc/language-reference/en/functions/communication/serial/) ; bibliothèque [STM32duinoBLE](https://github.com/stm32duino/STM32duinoBLE)
