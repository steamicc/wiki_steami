---
title: 'Exemples STEAMI_CONFIG : lire la zone'
sidebar_position: 1
sidebar_label: 'Lire la zone'
---

# Exemples STEAMI_CONFIG : lire la zone

## show_config.py {#show_config}

**Ce qu'on observe** : le programme écrit une seule fois dans la console le contenu de la zone de configuration, par rubriques, puis s'arrête. Par exemple, avec la zone donnée en exemple dans [Le pilote en bref](./index.md#le-driver-en-bref) :

```text
=== STeaMi Configuration ===

Board info
----------
Board revision:  131 (V1c, index 1)
Board name:      STeaMi-01

Temperature calibration
-----------------------
  bme280      gain=1.0000  offset=-0.50 C

Magnetometer calibration
------------------------
  (none)

Accelerometer calibration
-------------------------
  (none)

Boot counter
------------
  (not set)

Raw data
--------
{'rev': 131, 'name': 'STeaMi-01', 'tc': {'bme': {'g': 1, 'o': -0.5}}}
```

[![Le programme lit la zone de configuration, gardée par le DAPLink, et écrit la révision, le nom de la carte et ses calibrations. Un champ absent est suivi de not set ou de none.](/img/diagrams/pilote-config-lire.svg)](pathname:///img/diagrams/pilote-config-lire.svg)

Un champ absent est suivi de `(not set)`, une rubrique de calibration vide de `(none)`. Seuls les capteurs qui ont une calibration de température ont une ligne. La dernière rubrique, `Raw data`, montre le contenu décodé de la zone, avec ses clés courtes ; l'ordre des clés peut y différer de celui du texte de la zone.

Une zone vide donne `(not set)` et `(none)` partout, et `{}` sous `Raw data`. **Une zone qui ne contient pas de JSON valide donne exactement la même sortie** : `load()` la prend pour une zone vide, sans message d'erreur. Une zone qui paraît vide sur une carte calibrée mérite donc une seconde lecture, et, avant toute écriture, un essai d'un exemple de calibration, qui signale le JSON invalide (voir [Les précautions des exemples](./ecriture.md#les-précautions-des-exemples)).

Si le STM32F103 ne répond pas sur le bus I²C, le programme s'arrête sur une erreur `OSError`, avant d'avoir rien écrit.

```python file=.external/micropython-steami-lib/lib/steami_config/examples/show_config.py

```

**Comment ça marche** : le programme crée le bus `I2C("I2CINT")`, le pont `DaplinkBridge` et la configuration `SteamiConfig`, puis lit la zone avec `config.load()`. Il interroge ensuite chaque champ, et écrit `(not set)` ou `(none)` quand la fonction renvoie `None`. Avant de lire, il appelle `has_config_zone()` : sur une carte dont le firmware DAPLink est ancien, sans zone de configuration, il écrit `No config zone: update the DAPLink firmware of the board.` et s'arrête, car la commande de lecture bloquerait ces firmwares (voir [Lire la configuration](/docs/software/micropython/explorer/fichiers/configuration#lire-la-configuration)). Mettre alors le firmware à jour.

Le code de révision est un nombre à trois chiffres : les centaines donnent la génération, les dizaines la release (1 pour a, 2 pour b, 3 pour c) et les unités l'indice du schéma, 0 pour un prototype (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)). La fonction `describe_revision()` de l'exemple fait ce décodage elle-même : `131` s'affiche `131 (V1c, index 1)` et `130` s'affiche `130 (V1c, prototype)`. Un nombre qui n'est pas de la génération 1 ou dont la release n'est pas a, b ou c est suivi de `(unknown code)`.

Les calibrations de température sont demandées pour les six capteurs que le driver connaît, quelle que soit la release de la carte, dans cet ordre : `wsen_hids`, `wsen_pads`, `bme280`, `lis2mdl`, `ism330dl` et la clé historique `hts221`. Le programme désigne chaque capteur par son nom, comme `"bme280"` : c'est ce nom qui s'affiche. Dans la zone, le même capteur est rangé sous une clé plus courte, `bme` ; le driver fait la correspondance. Le gain s'affiche avec quatre décimales, le décalage avec deux ; la température corrigée vaut `mesure × gain + décalage`.

Les décalages du magnétomètre (« hard iron ») sont en valeurs brutes du capteur et s'affichent avec quatre décimales et leur signe, comme les échelles (« soft iron »), sans signe. Les décalages de l'accéléromètre, en g, s'affichent aussi avec quatre décimales et leur signe. Pour ces deux calibrations, une valeur qui manque dans la zone prend sa valeur neutre : 0 pour un décalage, 1 pour une échelle.

show_config.py n'a pas de rubrique pour la calibration du microphone (`mi`) : elle n'apparaît que dans `Raw data`, par exemple `'mi': {'o': 2.5}`. La même ligne montre une clé qu'un autre outil aurait déposée dans la zone.

L'exemple [show_config](/docs/software/arduino/reference/exemples/steami-config/lecture#show_config) de la bibliothèque Arduino affiche les mêmes champs, présentés autrement et sans la rubrique `Raw data`. Lui signale une zone qui ne contient pas de JSON valide.
