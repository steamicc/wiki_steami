---
title: Reconnaître la carte
sidebar_position: 4
---

# Reconnaître la carte

Ce programme de la bibliothèque affiche la release reconnue, d'où vient la réponse, puis l'état de chaque composant :

```python file=.external/micropython-steami-lib/lib/steami/examples/board_info.py

```

Cet exemple est présenté en détail dans [Exemples STEAMI_BOARD](./exemples/steami-board#boardinfo).

La release est cherchée une seule fois, dans cet ordre :

1. une release imposée par le programme, avec `Steami.begin("V1c")` (ou `"V1a"`, `"V1b"`) : rien n'est lu sur la carte ;
2. le code de révision enregistré dans la zone de configuration du DAPLink, s'il existe (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)) ;
3. sinon, les capteurs qui répondent sur le bus I²C : un BME280 désigne une V1c, un WSEN-HIDS, un WSEN-PADS ou un APDS-9960 une V1a ou une V1b, sans pouvoir les distinguer.

Sur une V1c, la première ligne affichée ressemble à `[STeaMi] Board V1c (read from the board config, revision 131)`. Dans un programme, `Steami.release_name()` donne la release en texte (`"V1c"`, ou `"unknown"` si aucun capteur n'a répondu), `Steami.is_v1c()` vaut `True` sur une V1c, et `Steami.has(Function.LIGHT)` dit à l'avance si la release possède une fonction (`Steami`, `Function` : `from steami import Function, Steami`).

Le programme suivant écrit la release dans la console et sur l'écran, puis dit si la carte mesure la distance :

```python run blocs=carte-version
from steami import Screen
from steami import Steami
from steami import Function

steami_screen = Screen()
steami_screen.begin()

steami_screen.clear()
print(Steami.release_name())
steami_screen.title(Steami.release_name())
if Steami.has(Function.DISTANCE):
    steami_screen.subtitle('distance : oui')
else:
    steami_screen.subtitle('distance : non')
steami_screen.show()
```

Sur une V1c, la console écrit `V1c` et l'écran montre `V1c` en titre et « distance : oui » en bas. Le même programme existe [en blocs](../blocs/carte#un-programme-pour-toutes-les-cartes).

## Un programme pour toutes les cartes

Les classes du paquet `steami` lisent ou pilotent une fonction de la carte sans qu'il faille choisir le capteur : `Temperature`, `Humidity`, `Pressure`, `Distance`, `Proximity`, `Battery`, `Accelerometer`, `Gyroscope`, `Magnetometer`, `Compass`, `Light`, `Color`, `Gesture`, `Buttons`, `Pad`, `UsbFile` et `Microphone`. Chacune prend le composant qui sert cette fonction sur la release de la carte et partage le driver que `Steami` a déjà créé. `Screen` fait de même pour l'écran (voir [Écran](./ecran)). Ce programme affiche chaque seconde la température, la pression, l'altitude et la distance, sur une V1a, une V1b ou une V1c :

```python file=.external/micropython-steami-sample/examples/carte/toutes-les-cartes/main.py

```

**Dossier** : <LienSample id="carte/toutes-les-cartes" />.

Le programme n'appelle pas `Steami.begin()` : la première classe démarrée reconnaît la carte. Une mesure qui manque s'écrit `nan` (et `-1` pour la distance).

Chaque page de capteur commence par le programme de sa classe. La page [Entrées et sorties](./io) fait de même pour les boutons, les pads et la LED RGB, que pilote la classe `Led`, et la page [Stockage](./stockage#le-fichier-du-disque-usb) pour le fichier du disque USB.

### Aller plus loin : les drivers partagés

Les classes par fonction couvrent l'usage courant. Pour une mesure ou un réglage qu'elles n'offrent pas, comme la proximité infrarouge de l'APDS-9960 ou la plage de mesure du gyroscope, le programme passe par le driver partagé du composant. `Steami.is_v1c()` et `Steami.is_v1ab()` testent la release. `Steami.claim()` prépare le driver d'un composant à la première demande et indique s'il répond : `Status.OK` ou `Status.NOT_RESPONDING`. Le driver s'obtient par son accesseur (`Steami.bme280()`, `Steami.wsen_hids()`, `Steami.wsen_pads()`, `Steami.apds9960()`, `Steami.vl53l1x()`, `Steami.ism330dl()`, `Steami.lis2mdl()`, `Steami.bq27441()`, `Steami.mcp23009e()`, `Steami.daplink_bridge()`), qui fait lui-même ce `claim()` et renvoie `None` si le composant ne répond pas. `Steami.daplink_flash()` donne le driver du fichier du disque USB, sur ce pont.

Ce programme fait à la main ce que fait `Temperature` : il affiche la température chaque seconde, avec le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b :

```python file=.external/micropython-steami-sample/examples/carte/drivers-partages/main.py

```

**Dossier** : <LienSample id="carte/drivers-partages" />.

Si le capteur ne répond pas, ou si une lecture échoue, la ligne affiche `nan` au lieu d'une température. Sur une V1c, `Steami.has(Function.LIGHT)` vaut `False` : la carte n'a pas de capteur de lumière, de couleur ni de gestes.

## Utiliser ses propres drivers

Un programme peut aussi créer lui-même le driver d'un composant, sur le bus interne de la carte, que `Steami.i2c()` fournit (c'est `I2C("I2CINT")`). Ce programme crée ainsi les drivers du fichier du disque USB, que `UsbFile` et `Steami.daplink_flash()` partagent d'ordinaire, et affiche chaque seconde le nom du fichier, sans le modifier :

```python file=.external/micropython-steami-sample/examples/carte/mes-drivers/main.py

```

**Dossier** : <LienSample id="carte/mes-drivers" />.

Si le pont ne répond pas au démarrage, le programme écrit une fois « DAPLink non détecté » et s'arrête ; une lecture qui échoue ensuite n'écrit rien. Tous les drivers I²C de la bibliothèque se créent de la même façon. Le bus interne est unique : un programme ne crée pas un second `I2C` sur les mêmes broches, il passe par `Steami.i2c()`.

## Voir aussi

- La même page [en Arduino](../arduino/carte) et [en blocs](../blocs/carte).
