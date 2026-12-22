---
title: Calibrations des capteurs
sidebar_position: 4
description: 'Comprendre comment la carte corrige ses capteurs avec les calibrations enregistrées.'
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Calibrations des capteurs

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

La zone de configuration peut garder une calibration pour plusieurs capteurs :

| Clé  | Contenu                                                                        | Capteur                                         | Mesures corrigées par `steami`                                      |
| ---- | ------------------------------------------------------------------------------ | ----------------------------------------------- | ------------------------------------------------------------------- |
| `tc` | gain `g` et décalage `o` de la température, par capteur (`bme`, `hid`, `pad`…) | BME280, WSEN-HIDS, WSEN-PADS, LIS2MDL, ISM330DL | `Temperature`                                                       |
| `ca` | décalages `ox`, `oy`, `oz` de l'accéléromètre, en g                            | ISM330DL                                        | `Accelerometer`                                                     |
| `cm` | décalages `hx`, `hy`, `hz` et échelles `sx`, `sy`, `sz` du magnétomètre        | LIS2MDL                                         | `Magnetometer` (décalages seuls), `Compass` (décalages et échelles) |
| `mi` | décalage `o` du niveau sonore, en dB                                           | IMP34DT05                                       | `Microphone`                                                        |

La température corrigée vaut `mesure × gain + décalage`.

L'activité [Calibrer les capteurs](../../parcours/calibrer/index.md) explique la démarche capteur par capteur, pour la classe, et comment mesurer chacune de ces calibrations.

## Une calibration appliquée sans rien faire

Les classes de la couche `steami` appliquent ces calibrations automatiquement, une fois par capteur, à leur démarrage (`begin()` ou première mesure), même quand la release est forcée : le programme n'a rien à faire. `Steami.print_info()` ajoute alors `, calibrated` à la ligne du capteur, par exemple `BME280 0x76 OK, calibrated`. Il n'a pas de ligne pour le microphone, qui n'est pas sur le bus I²C : `Steami.calibrated("IMP34DT05")` indique si la calibration `mi` a été appliquée (voir le programme de [Calibration](../../reference/capteurs.md#calibration)). Ce programme ne modifie rien : il fait une mesure avec trois classes, puis affiche l'état des capteurs.

```python file=.external/micropython-steami-sample/examples/stockage/calibration-appliquee/main.py

```

**Dossier** : <LienSample id="stockage/calibration-appliquee" />.

Sans zone de configuration, ou sans calibration pour un capteur, les mesures ne changent pas. Un pilote créé dans le programme, comme `BME280(I2C("I2CINT"))`, ne reçoit pas la calibration : pour des mesures calibrées, garder les classes de `steami`, ou le pilote partagé (`Steami.bme280()`) après `Steami.calibrate(Chip.BME280)`. Les décalages de température de `mag` et `ism` ne sont appliqués par aucune classe : ils servent aux programmes qui lisent la température du LIS2MDL ou de l'ISM330DL avec leur pilote et `config.apply_temperature_calibration(driver)`. Le décalage `mi` du microphone va au pilote partagé, `Steami.imp34dt05()` : tous les objets `Microphone` le lisent, et `Microphone.set_offset()` s'y ajoute.

Les outils de calibration sont dans [lib/steami_config/examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_config/examples), présentés un par un dans [Exemples STEAMI_CONFIG](../../reference/exemples/steami-config/index.md). Ils **écrivent dans la zone de configuration** avec `save()` : lire les mises en garde de [Modifier la configuration](./configuration.md#modifier-la-configuration) avant de les lancer.

## Ce que vérifient les outils de calibration

Les trois outils ouvrent puis enregistrent la zone avec les mêmes précautions que les exemples Arduino du même nom, et des messages en anglais presque identiques (voir [Exemples STEAMI_CONFIG](../../../arduino/reference/exemples/steami-config/index.md#le-driver-en-bref)). Avant d'écrire :

1. sans zone de configuration, ils s'arrêtent. `calibrate_accelerometer.py` et `calibrate_microphone.py` affichent `No config zone: update the DAPLink firmware of the board.` ; `calibrate_temperature.py` s'arrête sans rien afficher (voir [plus bas](#un-arrêt-sans-message)) ;
2. ils relisent la zone avec `load_strict()`, jusqu'à trois fois à 200 ms d'écart tant qu'elle paraît vide. Une zone qui ne contient pas de JSON valide les arrête avec `The config zone does not hold valid JSON: nothing changed.` : ils ne la réécrivent pas tant qu'elle n'a pas été effacée avec [`erase_config.py`](#effacer-la-zone-de-configuration) ;
3. si la zone paraît toujours vide alors que la carte y a trouvé des réglages au démarrage, ils s'arrêtent sans rien écrire : `The config zone reads empty, but the board read it at startup: nothing changed, reset the board and try again.` ;
4. une zone vide dès le démarrage est acceptée : `The config zone is empty: a new one is written.`

Pour enregistrer, ils appellent `save()`. Après un échec, ils affichent `Save failed:` suivi du texte de l'erreur et d'un point, par exemple `Save failed: the settings do not fit in the config zone, nothing written.` (voir [Quand l'enregistrement échoue](./configuration.md#quand-lenregistrement-échoue)) :

- si la zone n'a pas été touchée, ils ajoutent `The config zone was not changed: nothing saved.` et s'arrêtent ;
- si elle a pu être effacée, ils attendent 200 ms, affichent `Saving again...` et rappellent `save()`, trois essais en tout. Après trois échecs, ils affichent `The config zone may now be empty: the settings it held (board name, revision, calibrations) are lost and must be saved again. Run this example again; if it reports that the zone does not hold valid JSON, erase the zone first with the erase_config example.`

Chaque outil refuse aussi une mesure ratée, sans rien enregistrer :

| Outil                        | Message                                                                                                                          | Cause                                                                   |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `calibrate_temperature.py`   | aucun : le programme s'arrête sans rien afficher (voir [Un arrêt sans message](#un-arrêt-sans-message))                          | la release n'est pas reconnue, ou le capteur de référence ne répond pas |
| `calibrate_accelerometer.py` | `The board is not lying flat, screen up: nothing saved.`, suivi de `It lies screen down: turn it over.` pour une carte retournée | la moyenne s'écarte de plus de 0,15 g de (0, 0, −1 g) sur un axe        |
| `calibrate_microphone.py`    | `No microphone: no answer`                                                                                                       | le microphone n'envoie aucun son (`no memory` si la mémoire manque)     |
| `calibrate_microphone.py`    | `No level measured: nothing saved.`                                                                                              | `read()` a renvoyé `nan` pendant les 5 secondes de mesure               |

Ces contrôles n'écartent que les mesures nettement fausses : une carte penchée de quelques degrés, encore dans la tolérance, ou un son qui change pendant la mesure du microphone, donnent une calibration enregistrée mais fausse.

### Un arrêt sans message

`calibrate_temperature.py` donne ses trois messages d'arrêt à `raise SystemExit(...)` au lieu de les afficher : `No config zone: update the DAPLink firmware of the board.`, `Unknown board release: call Steami.begin("V1c") (or "V1b", "V1a").` et `The reference sensor bme280 does not answer.` (ou `wsen_hids`). Or le firmware de la carte n'affiche jamais le texte d'un `SystemExit` : dans le fork MicroPython, [`MICROPY_PYEXEC_ENABLE_EXIT_CODE_HANDLING`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/py/mpconfig.h) vaut 0, et [`pyexec.c`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/shared/runtime/pyexec.c) arrête alors le programme sans rien écrire. Dans ces trois cas, l'outil s'arrête donc sans explication : vérifier la zone de configuration, la release reconnue (`Steami.print_info()`), puis le capteur de référence. Les trois autres outils affichent leur message avant de s'arrêter. Le défaut est signalé dans [micropython-steami-lib#550](https://github.com/steamicc/micropython-steami-lib/issues/550).

## Calibrer la température

L'outil [`calibrate_temperature.py`](../../reference/exemples/steami-config/calibrations.md#calibrate_temperature) prend un capteur de la carte comme référence et donne aux autres un décalage pour qu'ils mesurent comme lui. Laisser d'abord la carte quelques minutes à température stable, loin d'une source de chaleur (main, lampe, ordinateur). La référence dépend de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

La référence est le WSEN-HIDS (clé `hid`, gain 1 et décalage 0). L'outil calcule un décalage pour le WSEN-PADS (`pad`), le LIS2MDL (`mag`) et l'ISM330DL (`ism`). Il retire aussi l'ancienne clé `hts`, que d'anciennes versions de l'outil écrivaient pour le WSEN-HIDS.

</Release>
<Release releases="v1c">

La référence est le BME280 (clé `bme`, gain 1 et décalage 0), seul capteur de température d'environnement de la V1c. L'outil calcule un décalage pour le LIS2MDL (`mag`) et l'ISM330DL (`ism`).

</Release>
</ReleaseTabs>

L'outil reconnaît la release avec `Steami.begin()` : le même fichier tourne sur les trois releases. Il s'arrête sans rien écrire si la release est inconnue ou si la carte n'a pas de zone de configuration.

```python file=.external/micropython-steami-lib/lib/steami_config/examples/calibrate_temperature.py confirm="Réécrit toute la zone de configuration : calibrations de température (gain 1 et décalages) des capteurs"

```

Cet outil ne corrige pas la référence elle-même : il aligne les capteurs de la carte entre eux. Pour corriger la référence d'après un thermomètre, enregistrer son gain et son décalage avec `config.set_temperature_calibration("bme280", gain, offset)` (ou `"wsen_hids"` sur une V1a ou une V1b), puis `config.save()`.

`Temperature.set_offset()` de la couche `steami` corrige aussi la mesure, mais seulement pour cet objet et jusqu'au redémarrage : rien n'est écrit dans la zone de configuration.

## Calibrer l'accéléromètre

L'outil [`calibrate_accelerometer.py`](../../reference/exemples/steami-config/calibrations.md#calibrate_accelerometer) mesure les décalages de l'ISM330DL pendant que la carte est posée à plat, écran vers le haut, immobile. Il enregistre les décalages `ox`, `oy` et `oz` (clé `ca`), puis relit la zone et affiche cinq mesures corrigées. La carte doit rester immobile pendant les deux secondes d'attente et les deux secondes de mesure.

## Calibrer la boussole

`Compass.calibrate()` et `Magnetometer.calibrate()` de la couche `steami` mesurent le champ pendant que la carte tourne dans toutes les directions, 12 secondes par défaut, et gardent le résultat en mémoire jusqu'au redémarrage. Avec `save=True`, ils l'écrivent aussi sous la clé `cm`, décalages et échelles : rien n'est écrit quand la carte n'a pas été assez tournée sur un axe, et les autres réglages de la zone sont gardés. L'exemple [`compass_calibration.py`](../../reference/exemples/steami-board/mouvement/calibration-boussole.md) le fait après un appui sur A (voir [Enregistrer la calibration](/docs/software/micropython/explorer/mouvement/boussole/a-plat#enregistrer-la-calibration)).

## Calibrer le microphone

L'outil [`calibrate_microphone.py`](../../reference/exemples/steami-config/calibrations.md#calibrate_microphone) corrige l'[estimation du niveau sonore](/docs/software/micropython/explorer/son/microphone/niveau#ce-que-vaut-lestimation) d'après un sonomètre de référence. Il demande un son stable, joué par un haut-parleur, pas une voix. Son en-tête accepte un son pur ou un bruit, mais un bruit limité à une bande autour de 1 kHz est plus sûr (voir plus bas). Avec un sonomètre tenu à côté de la carte :

1. lire le niveau du son sur le sonomètre et l'écrire dans le programme, à la ligne `REFERENCE_DB_SPL = 70.0` ;
2. lancer le programme sans changer le son.

L'outil retire d'abord le décalage enregistré par un essai précédent, puis fait la moyenne de `read()` pendant 5 secondes, une fenêtre de 200 ms à la fois. Il enregistre l'écart entre la référence et cette moyenne, en dB, sous la clé `mi` : `{"mi": {"o": <décalage>}}`. Il relit ensuite la zone, applique le décalage relu et mesure de nouveau pendant 5 secondes : la moyenne affichée doit être proche de la référence.

La carte ne pondère pas le son, alors qu'un sonomètre réglé en dB(A) atténue les sons graves. Autour de 1 kHz, la pondération A change peu le niveau : prendre un bruit limité à une bande autour de 1 kHz, et pas un son pur, dont les réflexions de la pièce faussent la comparaison. Les conseils pour étalonner et le résultat d'un étalonnage sur une V1c sont dans [Ce que vaut l'estimation](/docs/software/micropython/explorer/son/microphone/niveau#ce-que-vaut-lestimation).

```python file=.external/micropython-steami-lib/lib/steami_config/examples/calibrate_microphone.py confirm="Réécrit toute la zone de configuration : décalage du microphone (clé mi) calculé d'après REFERENCE_DB_SPL"

```

La carte applique d'elle-même le décalage enregistré au pilote partagé, au premier usage du microphone : il vaut pour tous les objets `Microphone` et pour `Steami.imp34dt05()`. `Microphone.set_offset()` s'y ajoute, en mémoire seulement. Pour écrire un décalage connu sans l'outil, `config.set_microphone_calibration(-2.5)`, puis `config.save()`. `get_microphone_calibration()` renvoie `{"offset": -2.5}`, ou `None` quand la zone n'a pas de décalage `mi` utilisable ; `clear_microphone_calibration()` le retire de la copie en mémoire ; `apply_microphone_calibration(pilote)` l'applique à un pilote `IMP34DT05` et renvoie `False` quand il n'y en a pas.

La bibliothèque Arduino lit la même clé. Une bibliothèque Arduino trop ancienne ne la connaît pas : son `save()` ne réécrit que les champs qu'elle connaît, et un croquis Arduino qui enregistre la zone avec elle, comme un de ses exemples de calibration, efface le décalage `mi`. La mettre à jour avant d'enregistrer la zone depuis un croquis (voir [Bibliothèques STeaMi](../../../arduino/demarrer/installation.md)).

## Programmes à éviter sur une carte calibrée

Ces exemples écrivent dans la zone de configuration sans calibrer :

- [`steami_config/examples/populate_demo_config.py`](../../reference/exemples/steami-config/remplacer-effacer.md#populate_demo_config) remplace toute la configuration par des valeurs fictives, réservées aux essais ;
- [`steami_config/examples/boot_counter.py`](../../reference/exemples/steami-config/remplacer-effacer.md#boot_counter) ajoute 1 au compteur de démarrages et réécrit toute la zone à chaque lancement. Enregistré comme `main.py`, il réécrit la zone à chaque démarrage : la flash du STM32F103 ne supporte qu'un nombre limité d'effacements.

Avant de les lancer, noter ce qu'affiche `show_config.py` : les valeurs se réécrivent ensuite avec les méthodes `set_…` de `SteamiConfig`, puis `save()`.

## Effacer la zone de configuration

:::danger Cet outil efface toute la zone de configuration

Après un appui sur le bouton **A**, l'outil [`erase_config.py`](../../reference/exemples/steami-config/remplacer-effacer.md#erase_config) efface **toute** la zone, et l'effacement est **définitif** : le code de révision, le nom de la carte, **toutes les calibrations** (température, accéléromètre, magnétomètre, microphone) et le compteur de démarrages sont perdus, et rien ne permet de les retrouver ensuite. Avant de le lancer, lancer `show_config.py` et noter ce qu'il affiche, pour pouvoir réécrire ces valeurs.

:::

Il sert quand un outil de calibration refuse la zone avec `The config zone does not hold valid JSON: nothing changed.`, par exemple après un enregistrement interrompu : les outils ne réécrivent pas une telle zone, et une fois la zone effacée, le prochain outil de calibration en écrit une nouvelle.

Le programme décrit d'abord ce qu'il va faire, puis attend un appui pendant 10 secondes :

- **A** : il affiche `Erasing the config zone...`, efface la zone, puis `Config zone erased: it is empty now. Run a calibrate_* example to write a new one.` ;
- **B**, ou tout autre bouton : `Cancelled: nothing erased.`, et la zone n'est pas touchée ;
- aucun appui : `No press for 10 s: nothing erased.`, et la zone n'est pas touchée.

Seul un nouvel appui compte : un appui fait avant l'attente est oublié, et un bouton déjà enfoncé doit d'abord être relâché. Sans zone de configuration, le programme s'arrête avec `No config zone: update the DAPLink firmware of the board.` Si l'effacement échoue, il affiche `The erase failed (…): the zone may be partly erased.` puis `Run this example again.`

```python file=.external/micropython-steami-lib/lib/steami_config/examples/erase_config.py confirm="Après un appui sur A, efface toute la zone de configuration : code de révision, nom et calibrations perdus"

```

Une fois la zone vide, la carte ne trouve plus de code de révision ni de calibration au démarrage : les classes de `steami` mesurent sans calibration, et `Steami.begin()` reconnaît la release d'après ses capteurs, ce qui ne distingue pas une V1a d'une V1b. Pour réécrire le code de révision et le nom, voir [Modifier la configuration](./configuration.md#modifier-la-configuration).
