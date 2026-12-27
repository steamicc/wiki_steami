---
title: 'Exemples STEAMI_CONFIG : écrire dans la zone'
sidebar_position: 2
sidebar_label: 'Écrire dans la zone'
---

# Exemples STEAMI_CONFIG : écrire dans la zone

Cette page complète [Le pilote en bref](./index.md#le-driver-en-bref) : elle décrit comment le driver enregistre la zone, et les précautions que prennent les exemples qui y écrivent.

## Les fonctions d'écriture

Le driver sait aussi écrire la zone :

- les affectations `config.board_revision = …` et `config.board_name = …`, `set_boot_count(n)`, `increment_boot_count()`, `set_temperature_calibration(capteur, gain=…, offset=…)`, `set_accelerometer_calibration(ox=…, oy=…, oz=…)`, `set_magnetometer_calibration(hard_iron_x=…, …, soft_iron_z=…)` et `set_microphone_calibration(décalage)` changent un champ dans la copie gardée en mémoire. `clear_temperature_calibration(capteur)` retire la calibration de température d'un capteur, et `clear_microphone_calibration()` celle du microphone. Rien n'est encore écrit sur la carte.
- `save()` efface toute la zone, puis y réécrit **toute** la copie gardée en mémoire : les champs que `load()` a lus, y compris ceux que le driver ne connaît pas, et ceux qui viennent d'être changés. La zone est en mémoire flash, qui ne se réécrit pas sans être effacée : `save()` fait donc d'abord les vérifications qui ne touchent pas la zone, la taille du texte, qui doit rester sous 1024 octets, puis la présence de la zone sur le firmware DAPLink. En cas d'échec, elle lève une erreur `SteamiConfigSaveError`, une sorte d'`OSError` ; son texte, `str(erreur)`, dit pourquoi en une phrase en anglais :

  | `erreur.reason`  | Texte de l'erreur                                                       | État de la zone             |
  | ---------------- | ----------------------------------------------------------------------- | --------------------------- |
  | `NO_CONFIG_ZONE` | `no DAPLink config zone, nothing written`                               | pas touchée                 |
  | `TOO_LARGE`      | `the settings do not fit in the config zone, nothing written`           | pas touchée                 |
  | `ERASE_FAILED`   | `the erase of the config zone failed, the zone may be partly erased`    | peut-être effacée en partie |
  | `WRITE_FAILED`   | `the write failed after the erase, the config zone is empty or partial` | vide, ou un texte coupé     |

  L'attribut `erreur.zone_may_be_empty` vaut `True` pour les deux dernières : le code de révision, le nom et les calibrations enregistrés peuvent alors être perdus. La copie en mémoire les garde : un nouveau `save()`, avant la fin du programme, peut les réécrire.

- `SteamiConfig.unturned_magnetometer_axis(sx, sy, sz)` reçoit les trois échelles d'une calibration du magnétomètre, en valeurs brutes du capteur (LSB), et renvoie le premier axe, `"X"`, `"Y"` ou `"Z"`, dont la plage de mesure, soit deux fois l'échelle, reste sous `SteamiConfig.MIN_MAGNETOMETER_RANGE_LSB`, qui vaut 200 LSB. Une échelle qui n'est pas un nombre (NaN) est refusée de la même façon. Elle renvoie `None` quand les trois axes sont plausibles. D'après le commentaire du driver, 200 LSB font environ 30 µT ; une carte tournée dans toutes les directions couvre environ 2 × 300 LSB par axe avec le champ terrestre, une carte immobile seulement le bruit du capteur.
- `apply_temperature_calibration(driver)`, `apply_accelerometer_calibration(driver)`, `apply_magnetometer_calibration(driver)` et `apply_microphone_calibration(driver)` appliquent une calibration de la copie au driver d'un capteur, qui renvoie ensuite des mesures corrigées. Le capteur est reconnu au nom de la classe du driver, par exemple `BME280` ou `ISM330DL`. Sans calibration enregistrée, elles ne changent rien ; seule `apply_microphone_calibration()` renvoie alors `False`.

## Les précautions des exemples

[![En haut, le programme lit la zone avec load_strict(), change le nom dans la copie en mémoire, puis appelle save() : la révision et les calibrations sont conservées. En bas, le programme n'a pas lu la zone : la copie ne contient que le nouveau nom, et save() fait disparaître la révision et les calibrations. save() efface toute la zone, puis réécrit toute la copie.](/img/diagrams/reference-ecrire-zone.svg)](pathname:///img/diagrams/reference-ecrire-zone.svg)

Comme `save()` réécrit toute la zone, un programme qui change un seul champ doit d'abord lire la zone, sinon il efface les autres. D'après les commentaires des exemples, une lecture ratée ressemble à une zone vide. Les quatre exemples de calibration ouvrent donc la zone avec une même fonction, `open_config()`, recopiée dans chacun, qui prend ses précautions :

1. elle vérifie la présence de la zone avec `has_config_zone()`, et sinon écrit `No config zone: update the DAPLink firmware of the board.` ; dans calibrate_microphone.py, c'est `Steami.config()` qui fait ce test, avant `open_config()`. Ce message s'affiche aussi quand le STM32F103 ne répond pas sur le bus, sauf dans calibrate_temperature.py, qui vérifie d'abord le pont et écrit alors `DAPLink bridge not detected.` ;
2. elle lit la zone avec `load_strict()`, et jusqu'à trois fois, 200 ms d'écart, tant que la zone paraît vide ; un texte qui n'est pas du JSON valide arrête l'exemple avec `The config zone does not hold valid JSON: nothing changed.` : la zone reste alors telle quelle, et les exemples de calibration ne la réécrivent pas tant qu'elle n'a pas été effacée avec [erase_config.py](./remplacer-effacer.md#erase_config) ;
3. si la zone paraît toujours vide alors que `Steami.config()` y avait trouvé des champs au démarrage du programme, elle arrête l'exemple, sans rien écrire, avec `The config zone reads empty, but the board read it at startup: nothing changed, reset the board and try again.` ;
4. sinon, une zone vide est acceptée, avec le message `The config zone is empty: a new one is written.`

Une erreur de bus pendant la lecture lève `OSError` : l'exemple s'arrête alors sur cette erreur, avant d'avoir rien écrit.

Les quatre exemples de calibration enregistrent ensuite avec une autre fonction commune, `save_config()` :

1. elle appelle `save()` ; en cas d'échec, elle écrit, après une ligne vide, `Save failed:` suivi d'une espace, du texte de l'erreur et d'un point, par exemple `Save failed: the settings do not fit in the config zone, nothing written.` ;
2. si la zone n'a pas été touchée (`NO_CONFIG_ZONE` ou `TOO_LARGE`), elle ajoute `The config zone was not changed: nothing saved.` et l'exemple s'arrête ;
3. si la zone a pu être effacée (`ERASE_FAILED` ou `WRITE_FAILED`), elle attend 200 ms, écrit `Saving again...` et rappelle `save()`, avec la copie toujours en mémoire, trois essais en tout ; dès qu'un essai réussit, l'exemple continue normalement ;
4. après trois échecs, elle écrit `The config zone may now be empty: the settings it held (board name, revision, calibrations) are lost and must be saved again. Run this example again; if it reports that the zone does not hold valid JSON, erase the zone first with the erase_config example.` et l'exemple s'arrête.

D'après le code, relancer l'exemple après ce dernier message n'enregistre que sa propre calibration : le code de révision, le nom et les autres calibrations perdus sont à réécrire par un programme (voir [Modifier la configuration](/docs/software/micropython/explorer/fichiers/configuration#modifier-la-configuration)), d'après ce que show_config.py affichait avant.

Ces deux fonctions suivent les étapes des fonctions `openConfig()` et `saveConfig()` des [exemples Arduino du même nom](/docs/software/arduino/reference/exemples/steami-config/ecriture#les-précautions-des-exemples), avec les mêmes messages, au mot « example » près (« sketch » en Arduino).
