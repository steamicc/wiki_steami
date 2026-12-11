---
title: Exemples STEAMI
sidebar_label: STEAMI (couche de la carte)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemples STEAMI : couche de la carte

Les exemples de la couche `steami` ne portent pas sur un composant : ils montrent les **classes par fonction** de la bibliothèque MicroPython, comme `Temperature` ou `Compass`. Chaque classe mesure une grandeur (température, distance, cap…), ou dessine sur l'écran pour `Screen`, et choisit elle-même le composant qui la sert sur la carte : le même programme tourne sur une V1c, une V1b ou une V1a. Ce sont les équivalents MicroPython des [exemples STEAMI_BOARD](/docs/software/arduino/exemples/steami-board) de la bibliothèque Arduino.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Les composants changent d'une release à l'autre (voir [Révisions de la carte](/docs/hardware/revisions)). Sur la **V1c**, le BME280 mesure à lui seul la température, l'humidité et la pression, que se partagent le WSEN-HIDS et le WSEN-PADS sur la **V1a** et la **V1b**. Les autres composants de ces exemples sont sur les trois releases : l'ISM330DLC (mouvement), que la bibliothèque et la console appellent `ISM330DL`, le LIS2MDL (champ magnétique), le VL53L1X (distance), la jauge de batterie BQ27441, l'extenseur MCP23009E du D-PAD et des pads, le microphone IMP34DT05, la LED RGB et le pont I²C du DAPLink, qui garde le fichier du disque USB. L'écran change lui aussi : un TFT couleur de 240 × 240 pixels (GC9A01) sur la V1c, un OLED de 128 × 128 pixels en niveaux de gris (SSD1327) sur la V1a et la V1b. Seuls `light`, `color` et `gesture` demandent l'APDS-9960, prévu sur la V1a et la V1b et absent de la V1c : sur une V1c, ils montrent comment une classe signale une fonction absente. Les dix-neuf autres exemples marchent sur toutes les cartes : `weather_station` se sert du capteur de gestes quand la carte en a un, et s'en passe sur une V1c.

Ces exemples sont ceux de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/steami/examples`}><code>lib/steami/examples/</code></a>, à la version suivie par le wiki, sauf `weather_station`, un programme du dépôt d'exemples [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), que le lien **Dossier** sous son code ouvre : il est écrit en français. La couche `steami` et les drivers qu'elle utilise sont inclus dans le firmware MicroPython de la carte : chaque exemple se lance avec le bouton **Essayer sur la carte** placé au-dessus de son code (voir [Premier essai pas à pas](/docs/software/micropython/premier-essai)), ou avec [Thonny](/docs/software/micropython/outils/thonny) et [mpremote](/docs/software/micropython/outils/mpremote). Ceux de la bibliothèque écrivent leurs messages en anglais. Tous, sauf `weather_station`, laissent l'écran de côté : il garde l'image laissée par le programme précédent, ce n'est pas une panne.

Tous ces exemples tournent sans fin, sauf `board_info`, qui s'arrête après sa liste, et `light` et `gesture`, qui s'arrêtent sur une carte sans APDS-9960 ; `orientation`, `compass_calibration`, `pads` et `usb_file` s'arrêtent aussi quand leur composant ne répond pas. Le bouton **Arrêter** de la console les interrompt (Ctrl-C), puis remet MicroPython à zéro ; `weather_station` efface alors l'écran, `pads` coupe le buzzer et éteint la LED du pad, et `led` éteint la LED RGB. Un programme lancé par le bouton n'est pas enregistré sur la carte : il disparaît au redémarrage suivant (voir [Un programme lancé sans être enregistré](/docs/software/micropython/premier-essai#un-programme-lancé-sans-être-enregistré)).

Deux exemples **modifient la carte** : `compass_calibration` écrit la calibration de la boussole dans la zone de configuration du DAPLink, et `usb_file` écrit dans le fichier du disque USB. Leur bouton **Essayer sur la carte** demande d'abord une confirmation.

Les pages [Capteurs](/docs/software/micropython/capteurs), [Écran](/docs/software/micropython/ecran), [Entrées et sorties](/docs/software/micropython/io) et [Stockage](/docs/software/micropython/stockage) détaillent chaque classe, et [Reconnaître la carte](/docs/software/micropython/carte) ce qu'elles ont en commun ; cette page-ci explique ce que montre chaque exemple.

## Le driver en bref

Ces exemples n'appellent pas le driver d'un composant : ils passent par une classe par fonction, qui utilise le driver partagé de l'objet `Steami` (voir [Un programme pour toutes les cartes](/docs/software/micropython/carte#un-programme-pour-toutes-les-cartes)). Ils suivent tous le même schéma :

- `temperature = Temperature()` crée l'objet de la classe, sans toucher au matériel. `from steami import Temperature` ne charge que ce dont la température a besoin.
- `begin()` reconnaît d'abord la release de la carte, une seule fois pour tout le programme : par une release imposée avec `Steami.begin("V1c")`, sinon par le code de révision de la zone de configuration du DAPLink, sinon en interrogeant les capteurs (voir [Reconnaître la carte](/docs/software/micropython/carte)). La bibliothèque écrit alors la première ligne de la console, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)` ou `[STeaMi] Board V1c (detected: BME280 at 0x76)`. `begin()` essaie ensuite le ou les composants qui servent la fonction sur cette release, garde le premier qui répond, lui applique la calibration de la zone de configuration s'il y en a une (voir [Calibration](/docs/software/micropython/capteurs#calibration)), et renvoie `True`.
- `chip()` donne le nom du composant retenu : chaque exemple l'écrit, par exemple `Temperature sensor: BME280`.
- Si `begin()` renvoie `False`, la bibliothèque écrit un message codé, puis l'exemple écrit le texte de `error()` : `no answer` quand le composant ne répond pas, `not on this board` quand la release n'a pas la fonction. Les codes sont ceux de la bibliothèque Arduino (voir [Les messages](/docs/software/arduino/carte#les-messages)), mais le message nomme la classe MicroPython : `[STeaMi] Battery: …` là où l'Arduino écrit `[STeaMi] SteamiBattery: …`.
- Les lectures (`read()`, `heading()`, `percent()`…) ne lèvent alors pas d'erreur : elles renvoient une valeur d'absence, `nan`, `-1`, `0`, `(0, 0, 0)` ou `Gesture.NONE` selon la classe. `math.isnan()` reconnaît `nan`. Une fonction qui a échoué n'est pas réessayée avant le redémarrage du programme. Une lecture faite avant `begin()` l'appelle d'elle-même.

Chaque appel de lecture interroge le composant : deux appels à la suite, comme `read()` puis `strength()`, font deux mesures distinctes. Les lignes de démarrage s'écrivent une fois par lancement : relancer l'exemple les écrit de nouveau.

`Screen`, la classe de l'écran, suit le même schéma : son `chip()` donne le nom de l'écran, `GC9A01` sur une V1c, et son `error()` vaut `unknown board` quand la release reste inconnue (message `E30`), `no memory` quand l'image de l'écran ne tient pas en mémoire (message `E31`) ; ses fonctions de dessin ne font alors rien. L'exemple [weather_station](#weatherstation) s'en sert (voir [Mettre en page avec Screen](/docs/software/micropython/ecran/widgets#mettre-en-page-avec-screen)).

## temperature {#temperature}

**Ce qu'on observe** : la console écrit la ligne de la release, puis le capteur utilisé, `Temperature sensor: BME280` sur une V1c, puis la température une fois par seconde, par exemple `23.4 C`.

```python file=.external/micropython-steami-lib/lib/steami/examples/temperature.py

```

**Comment ça marche** : sur une V1c, `Temperature` utilise le [BME280](/docs/hardware/main-components/sensors/bme280). Sur une V1a ou une V1b, elle essaie le [WSEN-HIDS](/docs/hardware/main-components/sensors/wsen-hids), puis le [WSEN-PADS](/docs/hardware/main-components/sensors/wsen-pads) si le premier ne répond pas : les deux mesurent aussi la température. Le reste du programme est le même sur toutes les cartes ; seul `chip()` dit quel composant a répondu.

`read()` renvoie des degrés Celsius, avec la calibration `tc` de la zone de configuration quand elle existe, ou `nan` quand la mesure manque : l'exemple n'écrit alors rien. `"{:.1f} C".format(celsius)` arrondit à un chiffre après le point.

Si aucun capteur ne répond, la console reçoit un message de `Temperature` : `E11` quand la release vient de la zone de configuration ou de `Steami.begin()`, par exemple `[STeaMi] Temperature: this STeaMi is set as a V1c (read from the board config), but its BME280 temperature sensor (I2C 0x76) did not answer. Check Steami.begin() or the board config. (E11)`, `E10` sinon. L'exemple écrit ensuite `No temperature sensor: no answer`, et plus rien. Le détail de la classe est dans [Température, humidité, pression](/docs/software/micropython/capteurs/environnement).

L'exemple Arduino équivalent est [Temperature](/docs/software/arduino/exemples/steami-board#temperature).

## humidity {#humidity}

**Ce qu'on observe** : `Humidity sensor: BME280` sur une V1c, puis l'humidité et le point de rosée une fois par seconde, par exemple `45.2 %RH, dew point 10.8 C`.

```python file=.external/micropython-steami-lib/lib/steami/examples/humidity.py

```

**Comment ça marche** : `Humidity` utilise le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b ; il n'y a pas de second choix, le WSEN-PADS ne mesurant pas l'humidité. `read()` donne l'**humidité relative**, en % (`%RH`) : la quantité de vapeur d'eau dans l'air, rapportée au maximum que l'air peut contenir à sa température. Elle change donc avec la température, même sans apport d'eau. Comme pour la température, une lecture manquée (`nan`) n'écrit rien.

`dew_point()` donne le **point de rosée**, en degrés Celsius : la température à laquelle la vapeur d'eau de l'air commencerait à se déposer, comme la buée sur une vitre froide. La classe le calcule avec la formule de Magnus, la même sur les trois releases, à partir d'un nouveau `read()` et de la température de `Temperature`, calibration `tc` comprise. Quand l'une des deux manque, `dew_point()` renvoie `nan` et la ligne ne donne que l'humidité. Voir aussi [Le point de rosée](/docs/software/micropython/capteurs/environnement#le-point-de-rosée).

Les exemples Arduino équivalents sont [Humidity](/docs/software/arduino/exemples/steami-board#humidity) et [DewPoint](/docs/software/arduino/exemples/steami-board#dewpoint).

## pressure {#pressure}

**Ce qu'on observe** : `Pressure sensor: BME280` sur une V1c, puis chaque seconde la pression et l'altitude qu'on en déduit, par exemple `1008.4 hPa, 41 m`.

```python file=.external/micropython-steami-lib/lib/steami/examples/pressure.py

```

**Comment ça marche** : `Pressure` utilise le BME280 sur une V1c et le WSEN-PADS sur une V1a ou une V1b. `read()` donne la pression de l'air en hectopascals. `altitude()` refait une mesure et la convertit en mètres, avec la même formule sur toutes les releases : `44330 × (1 − (P / 1013,25)^0,1903)`, où 1013,25 hPa est la pression standard au niveau de la mer. Les deux nombres d'une ligne viennent donc de deux mesures successives.

Cette altitude n'est qu'une estimation : la pression au niveau de la mer change avec la météo, de plusieurs hectopascals d'un jour à l'autre, et près du niveau de la mer 1 hPa correspond à environ 8 m. L'altitude affichée peut donc être fausse de plusieurs dizaines de mètres et varier dans la journée sans que la carte bouge. `altitude(1020.0)`, avec la pression du jour ramenée au niveau de la mer, donne une meilleure estimation (voir [Température, humidité, pression](/docs/software/micropython/capteurs/environnement)).

L'exemple Arduino équivalent est [Pressure](/docs/software/arduino/exemples/steami-board#pressure).

## distance {#distance}

**Ce qu'on observe** : `Distance sensor: VL53L1X`, puis une distance chaque seconde, par exemple `182 mm (18.2 cm)`. La main qui s'approche du capteur, sur le bord de la partie ronde à droite de l'écran, fait baisser la valeur. `no result` s'affiche quand le capteur ne donne pas de mesure.

```python file=.external/micropython-steami-lib/lib/steami/examples/distance.py

```

**Comment ça marche** : `Distance` utilise le VL53L1X, présent sur les trois releases ; son `begin()` lance en plus les mesures du capteur. `read()` renvoie des millimètres, ou `-1` quand le capteur ne répond pas, quand il donne 0, ou quand sa mesure n'arrive pas après une seconde environ. `cm()` divise par 10 le résultat d'un nouveau `read()` : les deux nombres d'une ligne viennent de deux mesures successives et peuvent différer de quelques millimètres. Si la seconde mesure manque, la ligne s'écrit avec `nan cm`.

Quand rien n'est à portée, le capteur déclare la mesure non valable et `read()` renvoie `-1`. Voir aussi [Distance](/docs/software/micropython/capteurs/distance).

L'exemple Arduino équivalent est [Distance](/docs/software/arduino/exemples/steami-board#distance).

## proximity {#proximity}

**Ce qu'on observe** : `Proximity sensor: VL53L1X`, puis deux fois par seconde une jauge de 20 caractères et la proximité, de 0 à 254, par exemple `[##############......] 180 near`. La main qui s'approche du capteur remplit la jauge ; `near` s'ajoute sous 100 mm. Sans cible, ou au-delà de 255 mm, la ligne est `[....................]   0`.

```python file=.external/micropython-steami-lib/lib/steami/examples/proximity.py

```

**Comment ça marche** : `Proximity` utilise le même VL53L1X que `Distance`, avec le même pilote partagé, sur les trois releases. `read()` renvoie 255 moins la distance en millimètres, et 0 à 255 mm et au-delà : la valeur augmente quand la main s'approche. Une distance de 0 mm comptant comme une absence de mesure, la plus grande valeur lue est 254. `read()` renvoie aussi 0 quand le capteur ne voit pas de cible ou ne répond pas. `value * GAUGE_WIDTH // 255` donne le nombre de `#` de la jauge.

`is_near()` refait une mesure et vaut `True` sous 100 mm ; `is_near(50)` change ce seuil. Voir aussi [Mesurer la proximité](/docs/software/micropython/capteurs/distance#mesurer-la-proximité).

L'exemple Arduino équivalent est [Proximity](/docs/software/arduino/exemples/steami-board#proximity) ; il écrit la valeur sans jauge, cinq fois par seconde.

## battery {#battery}

**Ce qu'on observe** : `Battery gauge: BQ27441`, puis chaque seconde deux lignes. La première donne la charge, la capacité restante sur la capacité de la batterie pleine, la tension et le courant ; la seconde, la santé de la batterie, sa température et le temps restant. Par exemple :

```text
87 %, 560/640 mAh, 3.95 V, 120 mA (charging)
  health 98 %, 24.5 C, not discharging
```

Le courant est positif pendant la charge, avec `(charging)` en fin de ligne. Pendant la décharge, la seconde ligne finit par le temps restant, par exemple `5 h 12 min left`.

Sans batterie, la console écrit `[STeaMi] Battery: the BQ27441 battery gauge (I2C 0x55) did not answer. Plug in a battery, then reset the board. (E10)`, puis `No battery gauge: no answer`, et plus rien ensuite. Brancher la batterie, puis relancer l'exemple.

**Matériel** : une batterie branchée sur la carte.

```python file=.external/micropython-steami-lib/lib/steami/examples/battery.py

```

**Comment ça marche** : `Battery` utilise la [jauge BQ27441](/docs/hardware/main-components/power/bq27441), présente sur les trois releases. La jauge est alimentée par la batterie : sans elle, elle ne répond pas. C'est pourquoi la boucle teste `is_available()` avant d'écrire : sans jauge, elle n'écrit rien.

La jauge mesure elle-même la tension et le courant de la batterie, et en déduit la charge restante. `percent()` lit cette charge estimée, en % ; `voltage()` la tension, en volts ; `current()` le courant moyen, en milliampères. `is_charging()` refait une lecture du courant et renvoie `True` quand il est positif.

`capacity()` donne la capacité restante, en mAh, et `full_capacity()` celle de la batterie pleine, telle que la jauge l'a apprise. `health()` compare la capacité de la batterie à celle d'une batterie neuve, en %, et `temperature()` donne la température mesurée par la jauge, en degrés Celsius. `minutes_left()` estime les minutes avant que la batterie soit vide, au courant moyen du moment, et renvoie `-1` quand elle ne se décharge pas : l'exemple écrit alors `not discharging`, sinon les heures et les minutes, `minutes // 60` et `minutes % 60`. Voir aussi [Batterie](/docs/software/micropython/capteurs/batterie).

L'exemple Arduino équivalent est [Battery](/docs/software/arduino/exemples/steami-board#battery).

## accelerometer {#accelerometer}

**Ce qu'on observe** : `Accelerometer: ISM330DL`, puis cinq fois par seconde l'accélération sur les trois axes et sa norme, par exemple `x=0.01 y=-0.02 z=-1.00 g, strength 1.00`. Carte posée à plat, écran vers le haut, z vaut environ −1 g ; en penchant la carte, cette valeur passe sur x ou y, mais la norme reste proche de 1 g. Une secousse franche ajoute `SHAKEN` en fin de ligne. Si le capteur ne répond pas, chaque ligne s'écrit avec `nan`.

```python file=.external/micropython-steami-lib/lib/steami/examples/accelerometer.py

```

**Comment ça marche** : `Accelerometer` utilise l'[ISM330DLC](/docs/hardware/main-components/sensors/ism330dlc), présent sur les trois releases. Un accéléromètre mesure aussi la pesanteur : au repos, il ne mesure qu'elle, 1 g, dans la direction du sol. C'est ce qui permet de connaître l'inclinaison de la carte.

`begin()` règle le capteur sur ±8 g, à 104 mesures par seconde. Sur la plage de ±2 g que le driver choisit seul, chaque axe plafonnerait à 2 g et une forte secousse serait en grande partie masquée : ±8 g laisse la place de la mesurer. `read()` renvoie les trois axes, `x, y, z = accelerometer.read()`, avec la calibration `ca` de la zone de configuration si elle existe. `strength()` refait une mesure et en calcule la norme, `√(x² + y² + z²)` ; `is_shaken()` en refait une troisième et vaut `True` au-dessus de 2 g. `SHAKEN` peut donc apparaître sur une ligne dont la norme affichée est inférieure à 2. Voir aussi [Mouvement](/docs/software/micropython/capteurs/mouvement).

L'exemple Arduino équivalent est [Accelerometer](/docs/software/arduino/exemples/steami-board#accelerometer).

## orientation {#orientation}

**Ce qu'on observe** : `Accelerometer: ISM330DL`, puis une ligne chaque fois que l'orientation de la carte change. Posée à plat, écran vers le haut, la carte écrit `SCREEN_UP` ; retournée, `SCREEN_DOWN` ; dressée sur un bord, `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `LEFT_EDGE_DOWN` ou `RIGHT_EDGE_DOWN`. Entre deux positions, ou secouée, elle écrit `MOVING`. Pendant une chute libre, `Falling!` s'écrit, plusieurs fois pour une même chute : laisser tomber la carte de quelques centimètres sur un coussin.

Si l'accéléromètre ne répond pas, l'exemple écrit `No accelerometer: no answer` et s'arrête.

```python file=.external/micropython-steami-lib/lib/steami/examples/orientation.py

```

**Comment ça marche** : `orientation()` cherche un axe qui mesure plus de 0,75 g, c'est-à-dire la direction de la pesanteur, et renvoie la face ou le bord de la carte tourné vers le sol, sous forme de texte. Aucun axe ne dépasse 0,75 g quand la carte est inclinée entre deux positions ou secouée : `MOVING`. Grâce à `last`, l'exemple n'écrit une ligne que quand le texte change.

`is_falling()` vaut `True` quand `strength()` passe sous 0,3 g : pendant une chute libre, l'accéléromètre ne mesure presque plus la pesanteur. Une chute de 10 cm ne dure qu'environ 140 ms : la boucle mesure toutes les 10 ms pour ne pas la manquer, et une même chute écrit donc plusieurs lignes `Falling!`. `is_falling(0.5)` change le seuil. Voir aussi [Orientation et chute](/docs/software/micropython/capteurs/mouvement#orientation-et-chute).

Les exemples Arduino équivalents sont [Orientation](/docs/software/arduino/exemples/steami-board#orientation) et [FreeFall](/docs/software/arduino/exemples/steami-board#freefall), qui compte les chutes.

## gyroscope {#gyroscope}

**Ce qu'on observe** : `Gyroscope: ISM330DL`, puis cinq fois par seconde la vitesse de rotation autour des trois axes, par exemple `x=0.3 y=-0.2 z=0.1 dps`. Au repos, les valeurs restent proches de 0. En faisant tourner la carte posée à plat sur la table, z s'écarte de 0, puis revient près de 0 dès que la carte s'arrête.

```python file=.external/micropython-steami-lib/lib/steami/examples/gyroscope.py

```

**Comment ça marche** : `Gyroscope` utilise le même ISM330DLC que `Accelerometer`, avec le même driver partagé. Un gyroscope mesure une vitesse de rotation, en degrés par seconde (`dps`), et non un angle : une carte immobile, même penchée, donne des valeurs proches de 0. La classe garde le réglage du driver, ±250 degrés par seconde à 104 mesures par seconde : une rotation plus rapide dépasse la plage du capteur. Aucune calibration n'est appliquée au gyroscope : au repos, les valeurs ne sont pas exactement 0.

L'exemple Arduino équivalent est [Gyroscope](/docs/software/arduino/exemples/steami-board#gyroscope).

## buttons {#buttons}

**Ce qu'on observe** : `Buttons ready.`, puis une ligne à chaque appui et à chaque relâchement des sept boutons. Un appui écrit le nombre d'appuis vus depuis le tour précédent de la boucle et le total depuis le lancement, par exemple `A pressed (+1, total 1)` ; un relâchement écrit `A released`. Un bouton maintenu n'écrit qu'une ligne `pressed`, puis `released` quand on le lâche. Un bouton déjà enfoncé au démarrage ne compte pas comme un appui. Le bouton Reset ne fait pas partie des sept : il redémarre la carte.

```python file=.external/micropython-steami-lib/lib/steami/examples/buttons.py

```

**Comment ça marche** : `Buttons` lit A, B et MENU directement sur des broches du microcontrôleur, et les quatre flèches du D-PAD (`UP`, `DOWN`, `LEFT`, `RIGHT`) par l'extenseur MCP23009E, sur le bus I²C interne (voir [Boutons et buzzer](/docs/hardware/main-components/buttons-audio)). Le câblage est le même sur les trois releases. Les boutons se nomment par un texte : `"A"`, `"B"`, `"MENU"`, `"UP"`…

- `get_presses(name)` renvoie le nombre d'appuis faits depuis son appel précédent pour ce bouton, puis repart de 0. Elle compte chaque appui, jusqu'à 255 : c'est pourquoi l'exemple s'en sert pour les appuis.
- `was_released(name)` ne renvoie `True` qu'une fois par relâchement : la classe retient le relâchement, et l'appel le « consomme ». C'est un drapeau : plusieurs relâchements faits entre deux appels n'en donnent qu'un. `was_pressed(name)` fait de même pour l'appui.

Un appui bref fait entre deux appels n'est pas perdu : A, B et MENU sont suivis par une interruption, le D-PAD par le registre de capture de l'extenseur (voir [Les appuis brefs entre deux appels](/docs/software/micropython/io/boutons#les-appuis-brefs-entre-deux-appels)). Ici, la boucle lit tous les boutons puis n'attend que 5 ms : chaque ligne s'écrit juste après l'appui ou le relâchement. Avec une boucle plus lente, `get_presses()` compte encore chaque tape de A, B et MENU ; sur le D-PAD, deux tapes faites entre deux appels ne comptent que pour une, car l'extenseur ne garde que le premier changement (voir [Compter les tapes](/docs/software/micropython/io/boutons#compter-les-tapes)). Un contact mécanique rebondit : la classe prend un changement d'état tout de suite, puis ignore les suivants pendant 20 ms, si bien qu'un appui ne compte qu'une fois.

Si l'extenseur ne répond pas, la console écrit `[STeaMi] Buttons: the MCP23009E D-PAD expander (I2C 0x20) did not answer. The A, B and MENU buttons still work. (E10)`, puis `D-pad unavailable: no answer` : A, B et MENU marchent quand même, et les flèches restent relâchées. Voir aussi [Boutons](/docs/software/micropython/io/boutons).

L'exemple Arduino équivalent est [Buttons](/docs/software/arduino/exemples/steami-board#buttons) ; il n'écrit pas de compte d'appuis.

## led {#led}

**Ce qu'on observe** : la LED RGB s'allume en rouge, en vert, en bleu, puis en jaune, cyan, magenta et blanc, une demi-seconde chacun, pendant que la console écrit le nom de chaque couleur : `red`, `green`, `blue`, `yellow`… Le bleu clignote ensuite trois fois, puis tout recommence. **Arrêter** éteint la LED.

```python file=.external/micropython-steami-lib/lib/steami/examples/led.py

```

**Comment ça marche** : `Led` pilote les trois broches de la LED RGB, `LED_RED`, `LED_GREEN` et `LED_BLUE`, câblées de la même façon sur les trois releases. Elle n'a pas de `begin()` : le premier appel sur une couleur met sa broche en sortie.

- `on(couleur)` allume une couleur et laisse les autres comme elles sont : deux couleurs allumées ensemble se mélangent, le rouge et le vert donnent du jaune, les trois du blanc. Chaque couleur est allumée ou éteinte, sans intensité.
- `off()` éteint les trois couleurs, et `off(couleur)` une seule.
- `toggle(couleur)` inverse une couleur : six appels, séparés de 150 ms, font clignoter le bleu trois fois.

`STEPS` donne chaque étape : son nom et ses couleurs, `Led.RED`, `Led.GREEN` ou `Led.BLUE`. Le bloc `finally` éteint la LED quand le programme est interrompu. Voir aussi [LEDs](/docs/software/micropython/io/leds).

L'exemple Arduino équivalent est [Led](/docs/software/arduino/exemples/steami-board#led) ; il n'allume que les trois couleurs seules.

## magnetometer {#magnetometer}

**Ce qu'on observe** : `Magnetometer: LIS2MDL - press MENU to calibrate (12 s).`, puis deux fois par seconde le champ magnétique sur les trois axes et son intensité, par exemple `x=12.3 y=-40.1 z=-55.6 uT, strength 69.6`. Avant calibration, ces valeurs contiennent le champ propre de la carte et peuvent dépasser de loin le champ terrestre (25 à 65 µT).

Après un appui sur MENU, la console écrit `Calibrating: turn the board in every direction...` : tourner lentement la carte dans tous les sens pendant 12 secondes, jusqu'à `Calibration done.`. Si un axe n'a pas été assez tourné, elle écrit à la place `An axis was not turned enough: press MENU to try again.`. Loin des aimants et des objets métalliques, l'intensité vaut ensuite environ 25 à 65 µT ; elle change quand un aimant ou un objet en acier s'approche.

```python file=.external/micropython-steami-lib/lib/steami/examples/magnetometer.py

```

**Comment ça marche** : `Magnetometer` utilise le [LIS2MDL](/docs/hardware/main-components/sensors/lis2mdl), présent sur les trois releases. `read()` convertit les valeurs brutes du capteur en microteslas (0,15 µT par unité) et retire le décalage dû au champ propre de la carte ; `strength()` refait une mesure et en calcule la norme.

Ce champ propre tourne avec la carte, alors que le champ terrestre garde sa direction. Pendant `calibrate(12)`, la classe fait 600 mesures, séparées par une pause de 20 ms, et retient le minimum et le maximum de chaque axe : leur milieu est le décalage dû à la carte. Pendant la calibration, un peu plus de 12 secondes, le programme est bloqué : il n'écrit rien et ne lit pas les boutons (l'interruption de MENU, elle, garde un appui fait pendant ce temps). La calibration reste en mémoire vive et se perd au redémarrage du programme ; une calibration `cm` enregistrée dans la zone de configuration est, elle, appliquée par `begin()` (voir [Calibration](/docs/software/micropython/capteurs#calibration)).

La boucle ne s'endort pas une demi-seconde : elle lit le bouton toutes les 5 ms environ et n'écrit une ligne que si 500 ms se sont écoulées depuis la précédente, d'après `ticks_ms()` et `ticks_diff()`. La calibration commence donc dès l'appui sur MENU. Un appui sur MENU fait pendant la calibration est gardé par l'interruption : à la fin, la boucle le trouve et lance une seconde calibration de 12 secondes. MENU est relié directement au microcontrôleur : il marche même si l'extenseur du D-PAD ne répond pas, et l'exemple ne teste pas ce que renvoie `buttons.begin()`.

Si le capteur ne répond pas, chaque ligne s'écrit avec `nan`, et un appui sur MENU écrit aussitôt `Calibrating: turn the board in every direction...`, puis `An axis was not turned enough: press MENU to try again.` : `calibrate()` ne fait rien et renvoie `False`.

L'exemple Arduino équivalent est [Magnetometer](/docs/software/arduino/exemples/steami-board#magnetometer).

## compass {#compass}

**Ce qu'on observe** : `Compass ready. Press MENU to calibrate (12 s).`, puis deux fois par seconde le cap de la carte, en degrés, suivi de la direction la plus proche, par exemple `273 deg W`. Tenir la carte à plat, écran vers le haut : le cap vaut 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, et 90 vers l'est. Sans calibration, le cap est faux : appuyer sur MENU et tourner la carte dans tous les sens pendant 12 secondes, comme pour [magnetometer](#magnetometer).

```python file=.external/micropython-steami-lib/lib/steami/examples/compass.py

```

**Comment ça marche** : `Compass` utilise le même LIS2MDL que `Magnetometer`. `heading()` calcule l'angle du champ magnétique dans le plan de la carte, avec la calibration : les décalages, comme pour le magnétomètre, et aussi une échelle par axe. Le cap ne tient pas compte de l'inclinaison : une carte penchée donne un cap faux. Il est compté à partir du nord magnétique, dans le sens des aiguilles d'une montre.

`direction()` refait une mesure et renvoie l'un des huit secteurs de 45° (`N`, `NE`, `E`…) : près d'une limite entre deux secteurs, la direction peut ne pas correspondre au cap écrit juste avant. L'exemple arrondit le cap au degré, puis le ramène sous 360 : 359,6 s'écrit 0. Si le capteur ne répond pas, `heading()` renvoie `nan` et l'exemple écrit `no heading`. La boucle lit le bouton et le temps comme dans [magnetometer](#magnetometer). La déclinaison magnétique et le cap d'une carte tenue inclinée sont décrits dans [Boussole](/docs/software/micropython/capteurs/boussole).

L'exemple Arduino équivalent est [Compass](/docs/software/arduino/exemples/steami-board#compass).

## compass_calibration {#compasscalibration}

**Ce qu'on observe** : `Press A, then turn the board in every direction for 12 s.` Après un appui sur A, la console écrit `Calibrating...` : tourner lentement la carte dans tous les sens pendant 12 secondes. Elle écrit ensuite `Calibration saved: it is applied again after a reset.`, ou `Calibration not saved: turn the board more, or check the config zone.`, puis le cap deux fois par seconde, comme [compass](#compass), par exemple `273 deg W`.

Cet exemple **modifie la carte** : il écrit la calibration de la boussole dans la zone de configuration du DAPLink (clé `cm`). Les autres réglages de la zone sont gardés.

```python file=.external/micropython-steami-lib/lib/steami/examples/compass_calibration.py confirm="Écrit la calibration de la boussole (clé cm) dans la zone de configuration du DAPLink ; les autres réglages de la zone sont gardés"

```

**Comment ça marche** : `buttons.wait_for_press()` attend un appui et renvoie le nom du bouton : la boucle `while` attend donc un appui sur A, et ignore les autres boutons. `compass.calibrate(12, save=True)` fait la même calibration que `calibrate(12)` dans [compass](#compass), puis l'enregistre dans la zone de configuration. Après un redémarrage, `Compass` et `Magnetometer` l'appliquent d'eux-mêmes, au premier usage : la boussole est juste sans nouvelle calibration.

La classe vérifie que chaque axe a assez varié pendant la mesure : sinon, `calibrate()` renvoie `False`, avec ou sans `save=True`, et rien n'est écrit. Avec `save=True`, il renvoie aussi `False` sans zone de configuration, quand la zone ne se lit pas ou quand l'écriture échoue. La zone est relue avant l'écriture, pour garder le nom de la carte, sa révision et les autres calibrations. Voir [Enregistrer la calibration](/docs/software/micropython/capteurs/boussole#enregistrer-la-calibration) et [Calibrer la boussole](/docs/software/micropython/stockage#calibrer-la-boussole).

Si le capteur ne répond pas, l'exemple écrit `No compass: no answer` et s'arrête.

L'exemple Arduino équivalent est [CompassCalibration](/docs/software/arduino/exemples/steami-board#compasscalibration) ; le bouton B y calibre sans rien écrire.

## light {#light}

**Ce qu'on observe** : sur une V1a ou une V1b seulement, `Light sensor: APDS-9960`, puis deux fois par seconde un nombre, par exemple `light 152`, qui augmente sous une lampe et diminue quand on masque le capteur.

Sur une V1c, la console écrit `[STeaMi] Light: this STeaMi is a V1c, it has no light sensor (APDS-9960 is on V1a/V1b only). read() will return 0. (E20)`, puis `No light sensor: not on this board`, et le programme s'arrête.

```python file=.external/micropython-steami-lib/lib/steami/examples/light.py

```

**Comment ça marche** : `Light` utilise l'[APDS-9960](/docs/hardware/main-components/sensors/apds9960) des V1a et V1b. `read()` renvoie le nombre brut de son canal « clair », une photodiode sans filtre de couleur : ce n'est pas une valeur en lux, mais il augmente avec la lumière reçue. Le premier `read()` met en marche la mesure de lumière et attend son premier résultat, une demi-seconde au plus.

L'exemple ne teste pas ce que renvoie `begin()`, mais `is_available()`, qui dit la même chose. Sans capteur, il arrête le programme avec `raise SystemExit`. Sur une V1c, `begin()` sait par la release que la fonction manque : il écrit le message `E20` sans chercher l'APDS-9960 sur le bus I²C. `read()` renverrait ensuite `0`, qu'on ne distingue pas de l'obscurité totale : d'où ce test. `Steami.has(Function.LIGHT)` le dit aussi, sans message (voir [Lumière, couleur et gestes](/docs/software/micropython/capteurs/lumiere)).

L'exemple Arduino équivalent est [Light](/docs/software/arduino/exemples/steami-board#light) ; sur une V1c, il continue d'écrire `light 0`.

## color {#color}

**Ce qu'on observe** : sur une V1a ou une V1b seulement, `Colour sensor: APDS-9960`, puis deux fois par seconde trois nombres, par exemple `r=120 g=98 b=75`. Sur une V1c, la console écrit le message `E20` de `Color`, puis `No colour sensor: not on this board`, et ensuite `no result` deux fois par seconde.

```python file=.external/micropython-steami-lib/lib/steami/examples/color.py

```

**Comment ça marche** : `Color` utilise le même APDS-9960 que `Light`. `read()` renvoie les nombres bruts de trois photodiodes placées derrière un filtre rouge, vert et bleu, sous la forme `(r, g, b)`, ou `(0, 0, 0)` quand la mesure manque. L'exemple teste `is_available()` pour écrire `no result` à la place.

Les trois nombres augmentent tous avec la quantité de lumière : c'est leur proportion qui renseigne sur la couleur, pas leur valeur. La classe offre aussi `rgb()`, qui ramène le plus grand des trois à 255 et les autres en proportion : le résultat peut servir de couleur à l'écran. La lecture se fige pendant que `Gesture` suit une main, ce qui ne concerne que les programmes qui utilisent aussi cette classe.

L'exemple Arduino équivalent est [Color](/docs/software/arduino/exemples/steami-board#color).

## gesture {#gesture}

**Ce qu'on observe** : sur une V1a ou une V1b seulement, `Gesture sensor: APDS-9960`, puis une ligne à chaque geste reconnu quand une main passe au-dessus du capteur : `LEFT`, `RIGHT`, `UP` ou `DOWN` pour une main qui balaie, `NEAR` ou `FAR` pour une main qui reste un moment au-dessus du capteur. Rien ne s'écrit tant qu'il n'y a pas de geste. Sur une V1c, la console écrit le message `E20` de `Gesture`, puis `No gesture sensor: not on this board`, et le programme s'arrête.

```python file=.external/micropython-steami-lib/lib/steami/examples/gesture.py

```

**Comment ça marche** : `Gesture` utilise le même APDS-9960 que les deux exemples précédents. `begin()` met en marche son mode gestes : le capteur éclaire en infrarouge et mesure la lumière renvoyée par la main sur quatre photodiodes, haut, bas, gauche et droite. Le driver compare l'équilibre haut-bas et gauche-droite au début et à la fin du passage de la main : la façon dont il change donne la direction. Il ne donne `NEAR` ou `FAR` qu'après au moins douze lots de mesures où cet équilibre change à peine, séparés par une pause de 30 ms : la main doit rester au-dessus du capteur, presque immobile.

`read(200)` renvoie `Gesture.NONE` tout de suite s'il n'y a pas de geste en cours, sans attendre qu'un geste commence ; sinon, il suit le geste et le décode. Le délai de 200 ms limite ses nouvelles tentatives, mais un décodage peut durer plus longtemps tant qu'une main reste au-dessus du capteur. La boucle l'appelle donc presque sans pause : `sleep(0.01)` évite seulement d'occuper le bus I²C sans arrêt. Les directions sont des textes (`Gesture.LEFT == "LEFT"`), et `Gesture.name()` renvoie ce texte. Pendant qu'une main est suivie, la lumière et la couleur ne sont plus mesurées. Les gestes n'ont pas été essayés sur une carte pour cette page : la V1c n'a pas d'APDS-9960 (voir [Lumière, couleur et gestes](/docs/software/micropython/capteurs/lumiere)).

L'exemple Arduino équivalent est [Gesture](/docs/software/arduino/exemples/steami-board#gesture).

## microphone {#microphone}

**Ce qu'on observe** : `Microphone: IMP34DT05`, puis cinq lignes par seconde : le niveau sonore estimé, en dB SPL, et entre parenthèses le plus fort échantillon, par exemple `51.9 dB SPL (peak 234)`. Les valeurs en dB SPL sont des **estimations** : sans étalonnage de la carte, elles ne remplacent pas un sonomètre (voir plus bas).

Si le microphone n'envoie aucun son, la console écrit `[STeaMi] Microphone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)`, puis `No microphone: no answer`, et plus rien ensuite.

```python file=.external/micropython-steami-lib/lib/steami/examples/microphone.py

```

**Comment ça marche** : `Microphone` utilise le [microphone IMP34DT05](/docs/hardware/main-components/sensors/imp34dt05), présent sur les trois releases ; il n'est pas sur le bus I²C, mais relié à deux broches du STM32WB55. `begin()` démarre le microphone et vérifie qu'un flot de son arrive ; le microphone tourne ensuite en continu.

- `set_window(200)` règle la **fenêtre** sur laquelle le niveau est mesuré : 100 ms par défaut, de 1 à 4000 ms. Une fenêtre de 200 ms donne un niveau stable, comme un sonomètre ; une fenêtre courte, de 10 ms, attraperait un claquement de mains.
- `level_ready()` indique qu'une nouvelle fenêtre est terminée depuis la dernière lecture du niveau. La boucle la teste toutes les 10 ms : elle écrit donc une ligne toutes les 200 ms.
- `read()` donne le niveau de la dernière fenêtre terminée, en dB SPL, et `peak()` le plus fort échantillon de la même fenêtre, en valeur absolue, de 0 à 32768.

`read()` part du niveau en dBFS du signal numérique et le convertit en dB SPL avec la sensibilité donnée par la fiche technique et le volume du driver. Au volume par défaut, la lecture va d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL, où le signal numérique sature ; une pièce calme, ordinateur allumé, lit plutôt 50 dB SPL environ (voir [Ce que vaut l'estimation](/docs/software/micropython/capteurs/microphone#ce-que-vaut-lestimation)). Ce niveau n'est pas pondéré comme celui d'un sonomètre en dB(A) : un grondement grave lit plus fort. Une calibration `mi` enregistrée dans la zone de configuration est appliquée d'elle-même au démarrage du microphone (voir [Le décalage et la calibration](/docs/software/micropython/capteurs/microphone#le-décalage-et-la-calibration)).

Comme le rappelle le commentaire de l'exemple, le microphone prend plusieurs milliers d'octets de mémoire vive : dans un programme qui utilise aussi l'écran, créer et démarrer `Screen` avant le microphone. La page [Microphone](/docs/software/micropython/capteurs/microphone) décrit aussi la fréquence dominante, que l'exemple Arduino écrit et que cet exemple n'écrit pas.

L'exemple Arduino équivalent est [Microphone](/docs/software/arduino/exemples/steami-board#microphone).

## weather_station {#weatherstation}

**Ce qu'on observe** : une station météo sur quatre pages de l'écran, en commençant par la première :

- **Température** : `Température` en haut, la température au centre, par exemple `27.0`, et `C` en dessous ;
- **Humidité** : une jauge bleue autour de l'écran, de `0` à `100`, avec `Humidité` en haut, l'humidité, par exemple `28.5`, et `%` en dessous ;
- **Pression** : `Pression` en haut, la dernière pression, sans décimale, par exemple `997`, puis le graphe des dernières pressions entre 950 et 1050 hPa, avec une courbe rouge, et `hPa` en bas ;
- **Boussole** : la rose des vents, seule, sans texte : elle tourne pour que `N` et l'aiguille montrent le nord.

Le bouton RIGHT du D-PAD ou le bouton A passe à la page suivante, et revient à la première après la dernière. LEFT ou B revient à la page précédente. Sur une V1a ou une V1b, une main qui balaie le capteur de gestes vers la droite passe aussi à la page suivante. Sur une V1a ou une V1b, les pages s'affichent en niveaux de gris sur l'écran de 128 pixels ; la jauge y est d'un gris plus clair que son fond.

Au démarrage, sur une V1c, la console reçoit `[STeaMi] Gesture: this STeaMi is a V1c, it has no gesture sensor (APDS-9960 is on V1a/V1b only). read() will return NONE. (E20)` : le programme continue avec les boutons seuls. Elle reçoit ensuite la liste des composants de la carte, comme dans [board_info](#boardinfo) : `OK` pour ceux que l'exemple utilise, `not tried` pour les autres (mouvement, distance, batterie), `, calibrated` après un composant qui a reçu une calibration de la zone de configuration, et `GC9A01 screen OK` (`SSD1327 screen OK` sur une V1a ou une V1b). Si un capteur ne répond pas, sa page affiche `--` à la place de la valeur, la courbe de la pression a des trous, et la rose n'a pas d'aiguille.

```python file=.external/micropython-steami-sample/examples/steami-board/weather-station/main.py

```

**Dossier** : <LienSample id="steami-board/weather-station" />.

<!-- cspell:disable-next-line -->

**Comment ça marche** : `ecran.begin()` vient en tête du programme, avant les capteurs : l'image de l'écran de la V1c demande un grand bloc de mémoire d'un seul tenant, plus facile à trouver tant que la mémoire est encore vide. Le programme démarre ensuite chaque classe avec `begin()`, puis `Steami.print_info()` écrit la liste des composants.

`page` donne la page affichée, de 0 à 3, et `PAGES` leurs titres. `a_des_gestes` garde le résultat de `gestes.begin()`, `False` sur une V1c. `(page + 1) % 4` passe à la suivante et revient à 0 après 3 ; `(page + 3) % 4` revient à la précédente, et passe de 0 à 3, sans nombre négatif. `dessiner()` refait toute l'image à chaque tour : `clear()`, les widgets de la page, puis `show()`, qui l'envoie à l'écran (voir [Mettre en page avec Screen](/docs/software/micropython/ecran/widgets#mettre-en-page-avec-screen)) :

<!-- cspell:disable-next-line -->

- la page 0 écrit la valeur avec `value()`. `une_decimale()` prépare le texte, avec un chiffre après le point, ou `--` quand la mesure vaut `nan` ;
- la page 1 trace d'abord la [jauge](/docs/software/micropython/ecran/widgets/jauge) avec `gauge()`, puis écrit le titre et la valeur par-dessus. `COULEUR_JAUGE` vaut le bleu sur une V1c ; sur l'écran en niveaux de gris, le bleu donnerait le gris du fond de la jauge, et le programme prend un gris plus clair ;
- la page 2 trace le [graphe](/docs/software/micropython/ecran/widgets/graphe) de la liste `historique` avec `graph()` : la partie entière de la dernière valeur au-dessus du cadre, trois repères (`1050`, `1000`, `950`), une ligne pointillée au milieu et la courbe en rouge. Une valeur `nan` laisse un trou ;
- la page 3 dessine la [boussole](/docs/software/micropython/ecran/widgets/boussole) avec `compass()` : la rose remplit l'écran, sans titre. Le cap n'est juste qu'avec une calibration `cm` enregistrée dans la zone de configuration : cet exemple ne calibre rien.

La pression est mesurée à chaque tour de la boucle, quelle que soit la page affichée : la liste garde les 40 dernières, et `pop(0)` retire la plus ancienne. Un tour dure au moins 200 ms, plus le temps de dessiner l'image : en arrivant sur la page Pressure, la courbe montre déjà au moins les 8 dernières secondes. `gesture.read()`, sans délai, ne décode que ce que le capteur a déjà enregistré.

La boucle ne lit les boutons qu'une fois par tour. Un appui bref fait entre deux lectures n'est pas perdu (voir [Les appuis brefs entre deux appels](/docs/software/micropython/io/boutons#les-appuis-brefs-entre-deux-appels)) : la page change à l'image suivante. Le bloc `try` … `finally` efface l'écran quand le programme est interrompu, par Ctrl-C ou par le bouton **Arrêter**.

L'exemple Arduino équivalent est [WeatherStation](/docs/software/arduino/exemples/steami-board#weatherstation) : l'unité de la température y est `°C`, et son graphe n'a que deux repères.

## board_info {#boardinfo}

**Ce qu'on observe** : la console écrit une seule fois la release reconnue, l'état de chaque composant I²C de cette release, puis celui de son écran. Sur une V1c, par exemple :

```text
[STeaMi] Board V1c (read from the board config, revision 131)
BME280 0x76 OK
ISM330DL 0x6B OK
LIS2MDL 0x1E OK
VL53L1X 0x29 OK
BQ27441 0x55 OK
MCP23009E 0x20 OK
GC9A01 screen not started
```

La première ligne finit par `(detected: BME280 at 0x76)` quand la zone de configuration du DAPLink ne donne pas de code de révision. Sans batterie, la jauge affiche `BQ27441 0x55 not responding`. Sur une V1a ou une V1b, la liste donne le WSEN-HIDS (`0x5F`), le WSEN-PADS (`0x5D`) et l'APDS-9960 (`0x39`) à la place du BME280, et la dernière ligne devient `SSD1327 screen not started`. Le programme s'arrête ensuite.

```python file=.external/micropython-steami-lib/lib/steami/examples/board_info.py

```

**Comment ça marche** : cet exemple utilise directement l'objet `Steami`, sans classe par fonction. `Steami.begin()` reconnaît la release, dans cet ordre : une release imposée par le programme, puis le code de révision de la zone de configuration du DAPLink, puis les capteurs présents sur le bus I²C interne (le BME280 désigne une V1c ; le WSEN-HIDS, le WSEN-PADS ou l'APDS-9960 une V1a ou une V1b, sans pouvoir les distinguer : la release s'écrit alors `V1a/V1b`). La première ligne dit d'où vient la réponse.

La boucle `for` appelle ensuite `Steami.claim()` pour les neuf composants I²C possibles : `claim()` crée et démarre le driver de chacun, en retenant s'il répond. `Steami.print_info()` liste enfin les composants I²C de la release, avec leur adresse et leur état : `OK` ou `not responding`. Les composants des autres releases, essayés eux aussi, ne sont pas listés. Sans cette boucle, un composant qu'aucune classe n'a encore demandé s'afficherait `not tried`. La dernière ligne donne l'écran de la release et son état : `not started`, puisque l'exemple ne s'en sert pas. Quand la release reste inconnue (message `E01`), la liste donne les neuf composants, et la ligne de l'écran n'apparaît pas. `claim()` n'applique pas les calibrations : `, calibrated` n'apparaît jamais dans cet exemple.

Quand une classe répond `no answer`, cet exemple montre quel composant ne répond pas. La ligne `# Steami.begin("V1c")`, en commentaire, force la release une fois décommentée : la première ligne devient `[STeaMi] Board V1c (forced by Steami.begin())`. Le bouton **Essayer sur la carte** lance le programme tel quel : pour forcer la release, lancer une copie modifiée avec Thonny ou mpremote. Ce programme ouvre aussi la page [Reconnaître la carte](/docs/software/micropython/carte).

L'exemple Arduino équivalent est [BoardInfo](/docs/software/arduino/exemples/steami-board#boardinfo).

## pads {#pads}

**Ce qu'on observe** : la console écrit d'abord `P24 open: LED off`. Quand le fil à pince crocodile relie P24 à la masse, la LED branchée sur P28 s'allume, le buzzer fait un bip bref et la console écrit `P24 grounded: LED on` ; quand le contact cesse, la LED s'éteint et la console écrit `P24 open: LED off`. Rien ne s'écrit tant que l'état ne change pas.

Si l'extenseur ne répond pas, le programme écrit `The MCP23009E expander (I2C 0x20) did not answer.` et s'arrête.

**Matériel** : une LED en série avec une résistance de 220 Ω, entre le 3V3 (anode) et P28 (cathode), et un fil à pince crocodile qui relie P24 à un pad GND.

```python file=.external/micropython-steami-lib/lib/steami/examples/pads.py

```

**Comment ça marche** : les quatre pads pour pinces crocodile P24, P25, P28 et P29 ne sont pas des broches du microcontrôleur : ce sont les GPIO 0 à 3 de l'extenseur MCP23009E, présent sur les trois releases. La classe `Pad` les pilote à travers l'extenseur partagé de la carte, le même que celui du D-PAD. `Pad(PAD_P24)` et `Pad(PAD_P28)` créent un objet par pad ; les constantes `PAD_P24` et `PAD_P28` de la couche `steami` donnent le numéro de GPIO de chaque pad (voir [Pads de l'expandeur](/docs/software/micropython/io/pads)).

- `contact.begin()` vérifie que l'extenseur répond ; sinon, le programme s'arrête avec `raise SystemExit`.
- `contact.set_input(pullup=True)` met P24 en entrée avec la résistance de tirage : il lit 1 en l'air, 0 relié à la masse.
- `led.set_output()` met P28 en sortie, relâché (1). Les sorties de l'extenseur sont à drain ouvert : elles tirent le courant vers la masse mais n'en fournissent pas. C'est pourquoi la LED va du 3V3 au pad, et s'allume quand `led.write(0)` met le pad à 0.

La boucle lit P24 toutes les 20 ms et n'agit que quand son état change, grâce à `last`, qui vaut `None` au départ : d'où la première ligne. `tone(880, 100)` joue un la à 880 Hz pendant 100 ms sans bloquer le programme (voir [Buzzer](/docs/software/micropython/io/buzzer)). Le bloc `try` … `finally` coupe le buzzer et remet P28 à 1, ce qui éteint la LED, quand le programme est interrompu, par Ctrl-C ou par le bouton **Arrêter**.

L'exemple Arduino équivalent est [Pads](/docs/software/arduino/exemples/steami-board#pads).

## usb_file {#usbfile}

**Ce qu'on observe** : la console écrit toutes les 10 secondes la ligne ajoutée au fichier du disque USB : les secondes écoulées depuis le démarrage, puis la température, séparées par une virgule, par exemple `20,23.45`. Pour effacer d'abord le fichier, maintenir le bouton A enfoncé au lancement : la console écrit `Button A held: erasing the file (up to about 20 s).`, et le fichier recommence par l'en-tête `seconds,temperature_c`. Si l'effacement n'est pas confirmé, elle écrit `Erase failed: the file keeps its content.`, et les lignes s'ajoutent après l'ancien contenu.

Pour lire le fichier, débrancher la carte, et aussi la batterie si elle est branchée, puis la rebrancher : le lecteur **STEAMI** montre alors `TEMP.CSV`, à ouvrir dans un tableur.

Cet exemple **modifie la carte** : il nomme le fichier du disque USB `TEMP.CSV` et y ajoute une ligne toutes les 10 secondes, après ce qu'il contient déjà ; bouton A maintenu au démarrage, il en efface d'abord tout le contenu.

```python file=.external/micropython-steami-lib/lib/steami/examples/usb_file.py confirm="Nomme le fichier du disque USB TEMP.CSV et y ajoute une ligne toutes les 10 secondes ; bouton A maintenu au démarrage, efface d'abord tout son contenu"

```

**Comment ça marche** : `UsbFile` écrit dans le fichier que le DAPLink garde dans sa flash externe et montre sur le lecteur **STEAMI**, sur les trois releases. Il n'y a qu'un fichier : ce que les autres programmes y ont écrit reste, et les lignes de l'exemple s'ajoutent après.

- `usb_file.begin()` vérifie que le pont I²C du DAPLink répond ; sinon, l'exemple écrit `No USB file:` suivi de la raison, et s'arrête.
- `set_name("TEMP", "CSV")` renomme le fichier, sans toucher à son contenu.
- `Buttons().is_pressed("A")` lit le bouton A une seule fois, au démarrage. S'il est enfoncé, `clear()` efface le contenu, attend la fin de l'effacement et vérifie que le fichier est vide : de 0,4 s pour un petit fichier à 20 s pour un fichier plein. S'il renvoie `True`, `write_line()` écrit l'en-tête.
- `write_line(line)` ajoute une ligne et renvoie `True`, ou `False` quand l'écriture échoue, par exemple quand le fichier est plein : l'exemple écrit alors `Write failed (flash full?).`

L'écriture prend environ 6 ms par octet. `ticks_diff(ticks_ms(), start_ms) // 1000` compte les secondes écoulées depuis le démarrage. Le lecteur montre le fichier tel qu'il était au démarrage du DAPLink : le bouton Reset ne suffit pas pour voir les nouvelles lignes. Voir [Le fichier du disque USB](/docs/software/micropython/stockage#le-fichier-du-disque-usb).

L'exemple Arduino équivalent est [UsbFile](/docs/software/arduino/exemples/steami-board#usbfile) ; il efface le fichier à chaque démarrage et s'arrête après une minute.
