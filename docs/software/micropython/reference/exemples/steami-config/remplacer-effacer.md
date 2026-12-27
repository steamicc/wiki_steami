---
title: 'Exemples STEAMI_CONFIG : réécrire ou effacer toute la zone'
sidebar_position: 4
sidebar_label: 'Réécrire ou effacer toute la zone'
---

import TOCInline from '@theme/TOCInline';

# Exemples STEAMI_CONFIG : réécrire ou effacer toute la zone

<TOCInline toc={toc} maxHeadingLevel={2} />

## boot_counter.py {#boot_counter}

:::warning Cet exemple réécrit toute la zone de configuration

À chaque lancement, il ajoute 1 au compteur de démarrages (clé `bc`) et **réécrit toute la zone**. Contrairement aux exemples de calibration, il ne prend aucune précaution à la lecture : si la zone ne contient pas de JSON valide, ou si sa lecture paraît vide, il la remplace par le seul compteur, et le code de révision, le nom et les calibrations sont perdus. Avant de le lancer sur une carte calibrée, lancer [show_config.py](./lecture.md#show_config) et noter ce qu'il affiche.

:::

**Ce qu'on observe** : le programme écrit une seule ligne dans la console, puis s'arrête :

```text
Boot count: 1
```

[![Chaque lancement du programme ajoute 1 au compteur : Boot count: 1, puis Boot count: 2. Le nombre est gardé même carte débranchée.](/img/diagrams/pilote-config-compteur.svg)](pathname:///img/diagrams/pilote-config-compteur.svg)

Le nombre augmente de 1 à chaque lancement. Sur une zone sans compteur, il vaut 1. Le compteur ne compte que les lancements de ce programme : parmi les exemples, seul [populate_demo_config.py](#populate_demo_config) écrit aussi `bc`, en le mettant à 42.

Le programme s'arrête sur une erreur Python, sans message à lui, quand le STM32F103 ne répond pas sur le bus (`OSError`) ou quand l'enregistrement échoue (`SteamiConfigSaveError`, dont le texte dit si la zone a pu être effacée, voir [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)).

```python file=.external/micropython-steami-lib/lib/steami_config/examples/boot_counter.py confirm="Ajoute 1 au compteur de démarrages et réécrit toute la zone de configuration de la carte ; si la zone ne contient pas de JSON valide ou paraît vide, elle ne garde ensuite que ce compteur : code de révision, nom et calibrations perdus"

```

**Comment ça marche** : le programme crée le bus `I2C("I2CINT")`, le pont et la configuration, puis lit la zone avec `load()`. `increment_boot_count()` lit le compteur, compte 0 s'il manque, et y ajoute 1 dans la copie en mémoire ; `save()` réécrit toute la zone avec cette copie ; `get_boot_count()` relit la copie en mémoire, pas la zone. Le programme n'appelle pas `has_config_zone()` avant de lire : sur un firmware DAPLink sans zone de configuration, il envoie quand même la commande de lecture, sur laquelle ces firmwares se bloquent (voir [show_config.py](./lecture.md#show_config)).

Le nom de l'exemple vient de l'usage prévu par son en-tête : enregistré comme `main.py`, il compterait les démarrages de la carte. Il réécrirait alors la zone à chaque démarrage, et la mémoire flash du STM32F103 ne supporte qu'un nombre limité d'effacements.

## populate_demo_config.py {#populate_demo_config}

:::danger Cet exemple remplace toute la zone de configuration

Après un appui sur le bouton **A**, il **remplace toute la zone** par des valeurs fictives, réservées aux essais : le code de révision, le nom de la carte, **toutes les calibrations enregistrées** (température, accéléromètre, magnétomètre, microphone) et le compteur de démarrages sont perdus, et rien ne permet de les retrouver ensuite. Avant de le lancer, lancer [show_config.py](./lecture.md#show_config) et noter ce qu'il affiche, pour pouvoir réécrire ces valeurs.

:::

Les valeurs écrites ne sont pas neutres : la carte les applique ensuite comme de vraies calibrations, et ses mesures de température, d'accélération et de champ magnétique sont faussées. Le code de révision écrit, `131`, est celui d'une V1c : une V1a ou une V1b est ensuite prise pour une V1c, et `Temperature()` y cherche le BME280 de la V1c et ne mesure plus rien, jusqu'à ce que la zone soit effacée avec [erase_config.py](#erase_config) ou qu'un bon code de révision y soit écrit (voir [Modifier la configuration](/docs/software/micropython/explorer/fichiers/configuration#modifier-la-configuration)).

**Ce qu'on observe** : après la ligne de la couche `steami`, le programme écrit dans la console ce qu'il va faire, puis attend un appui pendant 10 secondes :

```text
=== Populate the config zone with demo values ===

This replaces the whole DAPLink config zone with fictitious values: the board name and revision, the calibrations and the boot counter are lost.
The board then applies the demo calibrations to its sensors and reads revision 131 (V1c) from the zone.
Press A within 10 s to write them; B (or no press) cancels.
```

[![Le programme demande une confirmation. Le bouton A remplace la zone par des valeurs de démonstration. Le bouton B annule, et sans appui pendant 10 secondes rien n'est écrit.](/img/diagrams/pilote-config-demo.svg)](pathname:///img/diagrams/pilote-config-demo.svg)

La suite dépend du bouton :

- **A** : le programme remplace la zone, puis écrit `Demo config written. Run show_config.py to verify.` ;
- **B**, **MENU** ou un bouton du D-PAD : `Cancelled: nothing written.`, et la zone n'est pas touchée ;
- aucun appui pendant 10 secondes : `No press for 10 s: nothing written.`, et la zone n'est pas touchée.

Le programme s'arrête ensuite. Si l'enregistrement échoue, il s'arrête sur une erreur Python `SteamiConfigSaveError`, dont le texte dit si la zone a pu être effacée (voir [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)).

```python file=.external/micropython-steami-lib/lib/steami_config/examples/populate_demo_config.py confirm="Après un appui sur le bouton A, remplace toute la zone de configuration de la carte par des valeurs fictives : code de révision 131 (V1c), nom STeaMi Demo Board, calibrations de démonstration et compteur de démarrages à 42. Les valeurs précédentes, calibration du microphone comprise, sont perdues"

```

**Comment ça marche** : le programme démarre les boutons avec `Buttons().begin()` ; **A**, **B** et **MENU** fonctionnent même si le D-PAD ne répond pas. Il attend ensuite un appui avec `wait_for_press(10000)`, qui renvoie le nom du bouton appuyé, ou `None` au bout de 10 secondes. Seul un nouvel appui compte : un appui fait avant cette attente est oublié, et un bouton déjà enfoncé doit d'abord être relâché. Tout autre bouton que **A** annule.

Après **A**, le programme remplit une `SteamiConfig` neuve, sans appeler `load()` : sa copie en mémoire ne contient que les valeurs de démonstration, et `save()` remplace donc toute la zone. Il écrit le code de révision `131`, le nom `STeaMi Demo Board`, une calibration de température pour cinq capteurs (BME280, LIS2MDL, ISM330DL, WSEN-HIDS et WSEN-PADS), une calibration du magnétomètre, une calibration de l'accéléromètre et un compteur de démarrages à 42. Il n'écrit ni calibration du microphone ni clé historique `hts`.

D'après son en-tête, l'exemple Arduino du même nom écrit les mêmes valeurs, avec la même confirmation et les mêmes messages, et prend en plus des précautions avant et après l'enregistrement.

## erase_config.py {#erase_config}

:::danger Cet exemple efface toute la zone de configuration

Après un appui sur le bouton **A**, il efface **toute** la zone, et l'effacement est **définitif** : le code de révision, le nom de la carte, **toutes les calibrations enregistrées** (température, accéléromètre, magnétomètre, microphone) et le compteur de démarrages sont perdus, et rien ne permet de les retrouver ensuite. Avant de le lancer, lancer [show_config.py](./lecture.md#show_config) et noter ce qu'il affiche, pour pouvoir réécrire ces valeurs.

:::

**Quand s'en servir** : quand un exemple de calibration refuse la zone avec `The config zone does not hold valid JSON: nothing changed.`, par exemple après un enregistrement interrompu (voir [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)). Les exemples de calibration ne réécrivent pas une telle zone ; une fois la zone effacée, le prochain exemple de calibration en écrit une nouvelle.

**Ce qu'on observe** : après la ligne de la couche `steami`, le programme écrit dans la console ce qu'il va faire, puis attend un appui pendant 10 secondes :

```text
=== Erase the config zone ===

This erases the whole DAPLink config zone: the board name and revision, the calibrations and the boot counter are lost.
Press A within 10 s to erase it; B (or no press) cancels.
```

[![Le programme demande une confirmation. Le bouton A efface la zone de configuration. Le bouton B annule, et sans appui pendant 10 secondes rien n'est effacé.](/img/diagrams/pilote-config-effacer.svg)](pathname:///img/diagrams/pilote-config-effacer.svg)

La suite dépend du bouton :

- **A** : le programme écrit `Erasing the config zone...`, efface la zone, puis écrit `Config zone erased: it is empty now. Run a calibrate_* example to write a new one.` ;
- **B**, **MENU** ou un bouton du D-PAD : `Cancelled: nothing erased.`, et la zone n'est pas touchée ;
- aucun appui pendant 10 secondes : `No press for 10 s: nothing erased.`, et la zone n'est pas touchée.

Le programme s'arrête ensuite.

Sans zone de configuration, il s'arrête sans rien effacer, juste après la ligne de titre, avec `No config zone: update the DAPLink firmware of the board.` : le firmware DAPLink n'a pas de zone de configuration, ou le STM32F103 ne répond pas sur le bus ; le [mettre à jour](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) dans le premier cas.

Si l'effacement échoue sur le bus I²C, le programme écrit `The erase failed (…): the zone may be partly erased.`, avec le message de l'erreur entre les parenthèses, puis `Run this example again.` : relancer l'exemple et confirmer de nouveau avec **A**.

```python file=.external/micropython-steami-lib/lib/steami_config/examples/erase_config.py confirm="Après un appui sur le bouton A, efface toute la zone de configuration de la carte : code de révision, nom, toutes les calibrations et compteur de démarrages. L'effacement est définitif"

```

**Comment ça marche** : le programme n'utilise pas `SteamiConfig` : il n'a rien à lire ni à réécrire, et passe directement par le driver du pont, `DaplinkBridge`. Il démarre les boutons avec `Buttons().begin()`, puis vérifie la présence de la zone avec `has_config_zone()`. Il attend ensuite un appui avec `wait_for_press(10000)`, comme [populate_demo_config.py](#populate_demo_config). Après **A**, `clear_config()` efface la zone ; le programme n'y écrit rien d'autre.

Une fois la zone vide, la carte ne trouve plus de code de révision ni de calibration au démarrage : les classes de `steami` mesurent sans calibration, et `Steami.begin()` reconnaît la release d'après ses capteurs, ce qui ne distingue pas une V1a d'une V1b. Pour réécrire le code de révision et le nom, voir [Modifier la configuration](/docs/software/micropython/explorer/fichiers/configuration#modifier-la-configuration).

L'exemple [erase_config](/docs/software/arduino/reference/exemples/steami-config/remplacer-effacer#erase_config) de la bibliothèque Arduino fait les mêmes contrôles, avec les mêmes messages ; il distingue en plus un STM32F103 qui ne répond pas d'un firmware sans zone de configuration, et s'arrête quand la release de la carte n'est pas reconnue.
