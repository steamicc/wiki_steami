---
title: Couche fonctionnelle
sidebar_position: 1
sidebar_label: Couche fonctionnelle (STEAMI_BOARD)
description: 'Exemples STEAMI_BOARD de la bibliothèque Arduino : les classes par fonction, qui choisissent elles-mêmes le composant de la carte, rangées par groupe.'
---

import TOCInline from '@theme/TOCInline';
import DocCardList from '@theme/DocCardList';

# Couche fonctionnelle (exemples STEAMI_BOARD)

Les exemples STEAMI_BOARD montrent les **classes par fonction** de la bibliothèque STeaMi, comme `SteamiTemperature` ou `SteamiCompass`. Chaque classe mesure une grandeur (température, distance, cap…), ou dessine sur l'écran pour `SteamiDisplay` et `SteamiScreen`, et choisit elle-même le composant qui la sert sur la carte : le même programme tourne sur une V1a, une V1b ou une V1c. La page [Un programme, toutes les cartes, tous les langages](../../../../un-programme/index.md) présente ce principe, et plusieurs exemples existent aussi [en MicroPython](../../../../micropython/reference/exemples/steami-board/index.md).

![Le même programme demande la température. Sur une V1c, le BME280 répond, et il donne aussi l'humidité et la pression. Sur une V1a ou une V1b, le WSEN-HIDS répond, et la pression vient du WSEN-PADS.](/img/diagrams/avance-carte-toutes.svg)

Dans le groupe Carte, les [messages radio](./carte/radio-messages.md) s'échangent entre cartes Arduino ou MicroPython. Le croquis [Crypto](./carte/crypto.md) montre le chiffrement César et RSA sur une seule carte.

Chaque exemple a sa page, rangée dans un des groupes ci-dessous.

<DocCardList />

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Le schéma commun

Ces exemples n'appellent pas le driver d'un composant : ils passent par une classe par fonction, qui utilise le driver partagé de l'objet `Steami` (voir [Un programme pour toutes les cartes](/docs/software/arduino/explorer/avance/carte/toutes-les-cartes)). Ils suivent tous le même schéma :

- `SteamiTemperature temperature;` crée la classe en variable globale, sans toucher au matériel.
- `begin()`, dans `setup()`, reconnaît d'abord la release de la carte, une seule fois pour tout le programme : par le code de révision de la zone de configuration du DAPLink, sinon en interrogeant les capteurs (voir [Comment la carte est reconnue](../../../explorer/avance/carte/index.md#comment-la-carte-est-reconnue)). La bibliothèque écrit alors la première ligne de la console, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)` ou `[STeaMi] Board V1c (detected: BME280 at 0x76)`. `begin()` essaie ensuite le ou les composants qui servent la fonction sur cette release, garde le premier qui répond, lui applique la calibration de la zone de configuration s'il y en a une, et renvoie `true`.
- `chip()` donne le nom du composant retenu : chaque exemple l'écrit, par exemple `Temperature sensor: BME280`.
- Si `begin()` renvoie `false`, la bibliothèque écrit un message codé (voir [Les messages](/docs/software/arduino/explorer/avance/carte/messages)), puis l'exemple écrit le texte de `error()` : `no answer` quand le composant ne répond pas, `not on this board` quand la release n'a pas la fonction.
- Les lectures (`read()`, `heading()`, `percent()`…) renvoient alors une valeur d'absence : `NAN` (affiché `nan`), `-1`, `0` ou `false` selon la classe (voir [Quand une fonction manque](/docs/software/arduino/explorer/avance/carte/classes#quand-une-fonction-manque)). Une fonction qui a échoué n'est pas réessayée avant le redémarrage de la carte.

Chaque appel de lecture interroge le composant : deux appels à la suite, comme `read()` puis `strength()`, font deux mesures distinctes. Les lignes de démarrage ne s'écrivent qu'une fois : pour les relire, appuyer sur le bouton Reset de la carte.

`SteamiDisplay`, la classe de l'écran, suit le même schéma avec deux différences. Elle n'a pas de `chip()`. Et son `error()` vaut `unknown board` quand la release reste inconnue, `no memory` quand l'image de l'écran ne tient pas en mémoire ; après un échec, ses fonctions de dessin et `show()` ne font rien. L'exemple [Drawing](./ecran/formes.md) la détaille. `SteamiScreen` est une `SteamiDisplay` qui place elle-même titres, valeurs, barres et widgets ronds sur l'écran rond : les exemples [ScreenTemperature](./ecran/temperature.md), [ScreenHelloWorld](./ecran/bonjour.md), [ScreenBattery](./ecran/batterie.md), [ScreenComfort](./ecran/confort.md), [ScreenGauge](./ecran/jauge.md), [ScreenCompass](./ecran/boussole.md), [ScreenWatch](./ecran/montre.md), [ScreenFaces](./ecran/visages.md), [ScreenScroll](./ecran/texte-defilant.md), [ScreenGraph](./ecran/graphe.md), [ScreenMenu](./ecran/menu.md) et [ScreenSoundLevel](./ecran/sonometre.md) s'en servent.

## Avant de lancer

- **Où les trouver** : dans la bibliothèque STeaMi, **Fichier → Exemples → STeaMi → STEAMI_BOARD** de l'Arduino IDE. Ils écrivent leurs messages en anglais. Si la compilation s'arrête sur une fonction inconnue, par exemple `has no member named 'textHeight'`, la bibliothèque STeaMi installée est trop ancienne : la mettre à jour (voir [Bibliothèques STeaMi](../../../demarrer/installation.md)).
- **Les composants selon la release** (voir [Révisions de la carte](/docs/hardware/revisions)) : sur la V1c, le BME280 mesure à lui seul la température, l'humidité et la pression, que se partagent le WSEN-HIDS et le WSEN-PADS sur la V1a et la V1b. Les autres composants de ces exemples sont sur les trois releases : l'ISM330DLC (mouvement), que la bibliothèque et la console appellent `ISM330DL`, le LIS2MDL (champ magnétique), le VL53L1X (distance), la jauge de batterie BQ27441, l'extenseur MCP23009E du D-PAD et des pads, le microphone IMP34DT05, la LED RGB et le pont I²C du DAPLink, qui garde le fichier du disque USB. L'écran est un OLED de 128 × 128 pixels en niveaux de gris (SSD1327) sur la V1a et la V1b, un TFT couleur de 240 × 240 pixels (GC9A01) sur la V1c, où le texte s'écrit dans la police Spleen, plus haute et avec les accents.
- **Une fonction absente** : seuls **Light**, **Color** et **Gesture** demandent l'APDS-9960, prévu sur la V1a et la V1b et absent de la V1c ; sur une V1c, ils montrent comment une classe signale une fonction absente. Les autres exemples marchent sur toutes les cartes : **ScreenGraph** se sert de l'APDS-9960 quand la carte en a un, et s'en passe sur une V1c.
- **L'écran** : tous les exemples, sauf **Drawing**, **RadioMessages**, **Crypto** et ceux dont le nom commence par **Screen**, laissent l'écran de côté ; il garde l'image laissée par le programme précédent, ce n'est pas une panne. Les exemples **Screen…**, **RadioMessages** et **Crypto** utilisent la classe `SteamiScreen`, **Drawing** la classe `SteamiDisplay`.
- **Deux exemples modifient la carte** : **CompassCalibration** écrit la calibration de la boussole dans la zone de configuration du DAPLink, et **UsbFile** efface puis réécrit le fichier du disque USB. Leur bouton **Essayer sur la carte** demande d'abord une confirmation.

Les pages [Explorer la carte](../../../explorer/index.md) et [Écran](../../../explorer/ecran/index.md) détaillent chaque classe, et [Reconnaître la carte](../../../explorer/avance/carte/index.md) ce qu'elles ont en commun. Les pages d'exemples par composant, comme [VL53L1X](../vl53l1x.md), utilisent au contraire directement le driver du composant.

## Pour aller plus loin

Deux croquis plus complets se servent de ces classes :

- [Une station météo](/docs/software/arduino/projets/instruments/weather-station) : la température, l'humidité, la pression et le cap de la boussole, une page chacun ;
- [Une station climat](/docs/software/arduino/projets/instruments/station-env) : la température, l'humidité et la pression sur un seul écran.
