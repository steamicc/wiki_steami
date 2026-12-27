---
title: Les messages
sidebar_position: 5
description: 'Ce que veulent dire les codes, de E01 à E31, et que faire.'
---

<!-- cspell:ignore activites projets -->

# Les messages

Quand un composant ne répond pas ou manque, la bibliothèque STeaMi l'explique au lieu d'arrêter le croquis. Ses messages s'affichent sur le moniteur série, en anglais, sous la forme `[STeaMi] <classe>: <détail> (Exx)`. Après `[STeaMi]` vient le nom de la classe qui signale le problème : `SteamiBoard` pour la reconnaissance de la carte, ou une classe par fonction, comme `SteamiTemperature`. Chaque message ne s'affiche qu'une fois par classe, au démarrage du programme, souvent avant l'ouverture du moniteur série : ouvrir le moniteur à 115200 bauds, puis appuyer sur le bouton Reset de la carte pour le voir. `Steami.lastError()` renvoie le dernier, et `Steami.printInfo()` le répète s'il n'a pas pu s'afficher, par exemple parce que `Serial.begin()` n'avait pas encore été appelé.

![Un message complet : \[STeaMi\] SteamiBattery: the BQ27441 did not answer. (E10). \[STeaMi\] indique que la bibliothèque parle, SteamiBattery la fonction en cause, le texte anglais explique que le composant ne répond pas, et E10 est le code qui dit la cause. Le programme continue.](/img/diagrams/pratique-messages-carte-arduino.svg)

| Code  | Début du message                                                                                                                                                                                       | Cause                                                                                                                                                                                                                                                                                                                                                                                 | Que faire                                                                                                                                                                                                                                             |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `E01` | `cannot tell which STeaMi this is`                                                                                                                                                                     | La zone de configuration ne donne pas de révision, et aucun capteur de la V1a, de la V1b ou de la V1c n'a répondu.                                                                                                                                                                                                                                                                    | [Forcer la release](/docs/software/arduino/explorer/avance/carte/forcer). Si la carte devrait être reconnue, vérifier avec l'exemple BoardInfo les composants qui répondent.                                                                          |
| `E02` | `unknown board revision <n> in the board config`                                                                                                                                                       | La zone de configuration contient un code que cette version de la bibliothèque ne connaît pas, par exemple le `3` écrit par d'anciens exemples. La carte est alors reconnue à ses capteurs.                                                                                                                                                                                           | Rien d'obligatoire : le programme fonctionne. Si le code est récent, mettre à jour la bibliothèque STeaMi ; s'il est faux, [corriger le code de révision](#corriger-le-code-de-révision).                                                             |
| `E03` | `two different STEAMI_BOARD_ defines in this sketch`                                                                                                                                                   | Deux fichiers compilés séparément (par exemple le `.ino` et un `.cpp` du projet) forcent deux releases différentes avec `#define`.                                                                                                                                                                                                                                                    | Garder un seul `#define STEAMI_BOARD_…` dans tout le projet, avant l'`#include`.                                                                                                                                                                      |
| `E10` | `the <composant> <capteur> (I2C 0x<adresse>) did not answer` ou `no <capteur> answered (<composants>)` ; pour le microphone, `the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound` | Le composant de la fonction n'a pas répondu. Le message le nomme, avec son adresse, ou liste les composants essayés quand il y en a plusieurs.                                                                                                                                                                                                                                        | Vérifier avec l'exemple BoardInfo les composants qui répondent. Pour la batterie, brancher une batterie puis appuyer sur Reset : une fonction qui a échoué n'est réessayée qu'au redémarrage. Pour les boutons, A, B et MENU fonctionnent quand même. |
| `E11` | `this STeaMi is set as a <release> (<source>), but its <composant> <capteur>`                                                                                                                          | La release a été forcée (`#define` ou `Steami.begin(…)`) ou lue dans la zone de configuration, et le capteur de cette release ne répond pas : la release indiquée est peut-être fausse. Ne concerne que les fonctions dont le composant change avec la release : la température, l'humidité, la pression, et la lumière, la couleur et les gestes (APDS-9960 d'une V1a ou d'une V1b). | Vérifier le `#define`, l'appel à `Steami.begin(…)` ou le code de révision de la zone de configuration ([le corriger](#corriger-le-code-de-révision) s'il est faux).                                                                                   |
| `E20` | `this STeaMi is a <release>, it has no <capteur>`                                                                                                                                                      | La fonction n'existe pas sur cette release. Seules `SteamiLight`, `SteamiColor` et `SteamiGesture` l'affichent, sur une V1c : l'APDS-9960 n'existe que sur les V1a et V1b. Les autres fonctions existent sur toutes les releases.                                                                                                                                                     | Tester la fonction avec `Steami.has()` avant de l'utiliser, ou utiliser une carte qui la possède.                                                                                                                                                     |
| `E30` | `cannot tell if this board is a V1a/V1b or a V1c`                                                                                                                                                      | `SteamiDisplay` (ou `SteamiScreen`) ne sait pas quel écran démarrer : la release reste inconnue (message `E01`). `error()` vaut alors `unknown board`.                                                                                                                                                                                                                                | [Forcer la release](/docs/software/arduino/explorer/avance/carte/forcer), avec `#define STEAMI_BOARD_V1C` (ou `V1B`) avant l'`#include`.                                                                                                              |
| `E31` | `not enough RAM for the colour screen (115200 bytes in one block)`                                                                                                                                     | Sur une V1c, l'image de l'écran couleur demande 115 200 octets de mémoire vive d'un seul bloc, que `SteamiDisplay` (ou `SteamiScreen`) ne trouve pas. `error()` vaut alors `no memory`.                                                                                                                                                                                               | Appeler `begin()` de `SteamiDisplay` (ou `SteamiScreen`) au tout début de `setup()`, tant que la mémoire est encore libre (voir [Écran](/docs/software/arduino/explorer/ecran#si-lécran-ne-démarre-pas)).                                             |

Quelques messages complets :

```text
[STeaMi] SteamiTemperature: the BME280 temperature sensor (I2C 0x76) did not answer. Check the board or try another one. (E10)
[STeaMi] SteamiTemperature: no temperature sensor answered (WSEN-HIDS, WSEN-PADS). Check the board or try another one. (E10)
[STeaMi] SteamiBattery: the BQ27441 battery gauge (I2C 0x55) did not answer. Plug in a battery, then reset the board. (E10)
[STeaMi] SteamiAccelerometer: the ISM330DL accelerometer (I2C 0x6B) did not answer. Check the board or try another one. (E10)
[STeaMi] SteamiCompass: the LIS2MDL compass (I2C 0x1E) did not answer. Check the board or try another one. (E10)
[STeaMi] SteamiButtons: the MCP23009E D-PAD expander (I2C 0x20) did not answer. The A, B and MENU buttons still work. (E10)
[STeaMi] SteamiMicrophone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)
[STeaMi] SteamiTemperature: this STeaMi is set as a V1c (forced by Steami.begin()), but its BME280 temperature sensor (I2C 0x76) did not answer. Check the #define, Steami.begin() or the board config. (E11)
[STeaMi] SteamiLight: this STeaMi is a V1c, it has no light sensor (APDS-9960 is on V1a/V1b only). read() will return 0. (E20)
[STeaMi] SteamiColor: this STeaMi is a V1c, it has no colour sensor (APDS-9960 is on V1a/V1b only). read() will return false. (E20)
[STeaMi] SteamiGesture: this STeaMi is a V1c, it has no gesture sensor (APDS-9960 is on V1a/V1b only). read() will return NONE. (E20)
```

Dans `E11`, la source vaut `forced by Steami.begin()`, `forced by #define` ou `read from the board config`. `E20` a la forme `this STeaMi is a <release>, it has no <capteur> (<composant> is on <autre release> only).`, suivie de la valeur que renverront les lectures. Les classes qui partagent un composant affichent chacune leur propre message : sur une V1c, un programme qui démarre la lumière, la couleur et les gestes affiche trois messages `E20`.

`Steami.setLogger(nullptr)` rend la bibliothèque silencieuse ; `Steami.setLogger(maFonction)` envoie chaque ligne à une fonction `void maFonction(const char* ligne)`, par exemple pour l'afficher sur l'écran.

## Corriger le code de révision

:::warning
`save()` réécrit toute la zone de configuration. Si la carte a des calibrations, téléverser d'abord l'exemple **STeaMi → STEAMI_CONFIG → show_config** et vérifier qu'elles s'affichent : une lecture ratée ressemble à une zone vide, et `save()` effacerait alors les calibrations.
:::

Le code de révision s'écrit une seule fois, par exemple par l'enseignant. Choisir le code de la carte dans le tableau [Identifier sa version](/docs/hardware/revisions#identifier-sa-version) (`111`, `121` ou `131` pour une carte de série), puis téléverser une fois ce programme :

```cpp norun
#include <SteamiBoard.h>

void setup() {
  Serial.begin(115200);
  Steami.begin();
  SteamiConfig* config = Steami.config();
  if (config != nullptr) {
    config->setBoardRevision(131);  // code de la carte
    if (config->save()) {
      Serial.println("Code de révision enregistré");
    }
  } else {
    Serial.println("Pas de zone de configuration");
  }
}

void loop() {}
```

`Steami.config()` lit la zone au premier appel, même quand la release est forcée. Elle renvoie `nullptr` si le firmware DAPLink n'a pas de zone de configuration (le [mettre à jour](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware)) ou si la zone est illisible. `save()` réécrit toute la zone avec les champs que la bibliothèque a lus : révision, nom de la carte, calibrations et compteur de démarrages. Au démarrage suivant, la première ligne du moniteur affiche `(read from the board config, revision 131)`.
