---
title: Couche fonctionnelle
sidebar_position: 1
sidebar_label: Couche fonctionnelle (steami)
description: 'Exemples de la couche steami de MicroPython : les classes par fonction, qui choisissent elles-mêmes le composant de la carte, rangées par groupe.'
---

import TOCInline from '@theme/TOCInline';
import DocCardList from '@theme/DocCardList';
import micropython from '@site/micropython.json';

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Couche fonctionnelle (exemples de la couche steami)

Les exemples de la couche `steami` ne portent pas sur un composant : ils montrent les **classes par fonction** de la bibliothèque MicroPython, comme `Temperature` ou `Compass`. Chaque classe mesure une grandeur (température, distance, cap…), ou dessine sur l'écran pour `Screen`, et choisit elle-même le composant qui la sert sur la carte : le même programme tourne sur une V1c, une V1b ou une V1a. Plusieurs ont un équivalent parmi les [exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board) de la bibliothèque Arduino. La page [Un programme, toutes les cartes, tous les langages](../../../../un-programme/index.md) présente ce principe.

![Le même programme demande la température. Sur une V1c, le BME280 répond, et il donne aussi l'humidité et la pression. Sur une V1a ou une V1b, le WSEN-HIDS répond, et la pression vient du WSEN-PADS.](/img/diagrams/avance-carte-toutes.svg)

Dans le groupe Carte, les [messages radio](./carte/radio-messages.md) s'échangent entre cartes MicroPython ou Arduino.

Chaque exemple a sa page, rangée dans un des groupes ci-dessous.

<DocCardList />

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Le schéma commun

Ces exemples n'appellent pas le driver d'un composant : ils passent par une classe par fonction, qui utilise le driver partagé de l'objet `Steami` (voir [Un programme pour toutes les cartes](/docs/software/micropython/explorer/avance/carte/toutes-les-cartes)). Ils suivent tous le même schéma :

- `temperature = Temperature()` crée l'objet de la classe, sans toucher au matériel. `from steami import Temperature` ne charge que ce dont la température a besoin.
- `begin()` reconnaît d'abord la release de la carte, une seule fois pour tout le programme : par une release imposée avec `Steami.begin("V1c")`, sinon par le code de révision de la zone de configuration du DAPLink, sinon en interrogeant les capteurs (voir [Reconnaître la carte](/docs/software/micropython/explorer/avance/carte)). La bibliothèque écrit alors la première ligne de la console, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)` ou `[STeaMi] Board V1c (detected: BME280 at 0x76)`. `begin()` essaie ensuite le ou les composants qui servent la fonction sur cette release, garde le premier qui répond, lui applique la calibration de la zone de configuration s'il y en a une (voir [Calibration](/docs/software/micropython/reference/capteurs#calibration)), et renvoie `True`.
- `chip()` donne le nom du composant retenu : chaque exemple l'écrit, par exemple `Temperature sensor: BME280`.
- Si `begin()` renvoie `False`, la bibliothèque écrit un message codé, puis l'exemple écrit le texte de `error()` : `no answer` quand le composant ne répond pas, `not on this board` quand la release n'a pas la fonction. Les codes sont ceux de la bibliothèque Arduino (voir [Les messages](/docs/software/arduino/explorer/avance/carte/messages)), mais le message nomme la classe MicroPython : `[STeaMi] Battery: …` là où l'Arduino écrit `[STeaMi] SteamiBattery: …`.
- Les lectures (`read()`, `heading()`, `percent()`…) ne lèvent alors pas d'erreur : elles renvoient une valeur d'absence, `nan`, `-1`, `0`, `(0, 0, 0)` ou `Gesture.NONE` selon la classe. `math.isnan()` reconnaît `nan`. Une fonction qui a échoué n'est pas réessayée avant le redémarrage du programme. Une lecture faite avant `begin()` l'appelle d'elle-même.

Chaque appel de lecture interroge le composant : deux appels à la suite, comme `read()` puis `strength()`, font deux mesures distinctes. Les lignes de démarrage s'écrivent une fois par lancement : relancer l'exemple les écrit de nouveau.

`Screen`, la classe de l'écran, suit le même schéma : son `chip()` donne le nom de l'écran, `GC9A01` sur une V1c, et son `error()` vaut `unknown board` quand la release reste inconnue (message `E30`), `no memory` quand l'image de l'écran ne tient pas en mémoire (message `E31`) ; ses fonctions de dessin ne font alors rien (voir [Mettre en page avec Screen](/docs/software/micropython/explorer/ecran/widgets#mettre-en-page-avec-screen)).

## Avant de lancer

- **Où les trouver** : ces exemples sont ceux de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/steami/examples`}><code>lib/steami/examples/</code></a>, à la version suivie par le wiki, sauf ceux du groupe [Écran](./ecran/index.md), qui sont dans `lib/steami_screen/examples/`. La couche `steami` et les drivers qu'elle utilise sont inclus dans le firmware MicroPython de la carte : chaque exemple se lance avec le bouton **Essayer sur la carte** placé au-dessus de son code (voir [Premier essai pas à pas](/docs/software/micropython/demarrer/premier-essai)), ou avec [Thonny](/docs/software/micropython/outils/thonny) et [mpremote](/docs/software/micropython/outils/mpremote). Ils écrivent leurs messages en anglais. Tous, sauf `radio_messages` et ceux du groupe Écran, laissent l'écran de côté : il garde l'image laissée par le programme précédent, ce n'est pas une panne.
- **Les composants selon la release** : les composants changent d'une release à l'autre (voir [Révisions de la carte](/docs/hardware/revisions)). Sur la **V1c**, le BME280 mesure à lui seul la température, l'humidité et la pression, que se partagent le WSEN-HIDS et le WSEN-PADS sur la **V1a** et la **V1b**. Les autres composants de ces exemples sont sur les trois releases : l'ISM330DLC (mouvement), que la bibliothèque et la console appellent `ISM330DL`, le LIS2MDL (champ magnétique), le VL53L1X (distance), la jauge de batterie BQ27441, l'extenseur MCP23009E du D-PAD et des pads, le microphone IMP34DT05, la LED RGB et le pont I²C du DAPLink, qui garde le fichier du disque USB. L'écran change lui aussi : un TFT couleur de 240 × 240 pixels (GC9A01) sur la V1c, un OLED de 128 × 128 pixels en niveaux de gris (SSD1327) sur la V1a et la V1b. Seuls `light`, `color` et `gesture` demandent l'APDS-9960, prévu sur la V1a et la V1b et absent de la V1c : sur une V1c, ils montrent comment une classe signale une fonction absente. Les autres exemples marchent sur toutes les cartes.
- **Arrêter un exemple** : tous ces exemples tournent sans fin, sauf `board_info`, qui s'arrête après sa liste, et `light` et `gesture`, qui s'arrêtent sur une carte sans APDS-9960 ; `orientation`, `compass_calibration`, `pads` et `usb_file` s'arrêtent aussi quand leur composant ne répond pas. Le bouton **Arrêter** de la console les interrompt (Ctrl-C), puis remet MicroPython à zéro ; `pads` coupe alors le buzzer et éteint la LED du pad, et `led` éteint la LED RGB. Un programme lancé par le bouton n'est pas enregistré sur la carte : il disparaît au redémarrage suivant (voir [Un programme lancé sans être enregistré](/docs/software/micropython/outils/essayer-sur-la-carte#un-programme-lancé-sans-être-enregistré)).
- **Deux exemples modifient la carte** : `compass_calibration` écrit la calibration de la boussole dans la zone de configuration du DAPLink, et `usb_file` écrit dans le fichier du disque USB. Leur bouton **Essayer sur la carte** demande d'abord une confirmation.

Les pages [Explorer la carte](/docs/software/micropython/explorer), [Écran](/docs/software/micropython/explorer/ecran), [LED, boutons et pads](/docs/software/micropython/explorer/led-boutons) et [Fichiers et réglages](/docs/software/micropython/explorer/fichiers) détaillent chaque classe, et [Reconnaître la carte](/docs/software/micropython/explorer/avance/carte) ce qu'elles ont en commun ; cette page-ci explique ce que montre chaque exemple.

## Pour aller plus loin

Deux programmes plus complets se servent de ces classes :

- [Une station météo](/docs/software/micropython/projets/instruments/weather-station) : la température, l'humidité, la pression et le cap de la boussole, une page chacun ;
- [Une station climat](/docs/software/micropython/projets/instruments/station-env) : la température, l'humidité et la pression sur un seul écran.
