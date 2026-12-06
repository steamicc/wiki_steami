---
title: Exemples BLE
sidebar_label: BLE (Bluetooth)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore aioble asyncio bluetooth rssi trilaterate xiaomi -->

# Exemples BLE : Bluetooth Low Energy

Avant le premier essai sur une carte neuve, ou si un exemple écrit `BLE init failed!`, vérifier la pile radio de la carte : le programme de [Vérifier la pile installée](/docs/software/pile-radio#vérifier-la-pile-installée) lit sa version, avec le bouton **Essayer sur la carte**. Pour l'installer, utiliser DapLink-EasyFlash (voir [Installer la pile](/docs/software/pile-radio#installer-la-pile)). Le bouton **Vérifier la pile radio** n'existe que sous les [exemples BLE Arduino](/docs/software/arduino/exemples/ble) : il efface toute la mémoire du programme, MicroPython compris, et **Essayer sur la carte** propose ensuite de réinstaller MicroPython (voir [Installation de MicroPython](../essayer#installation-de-micropython)).

Le Bluetooth Low Energy (BLE) permet à la carte d'échanger avec d'autres appareils par radio, dans la bande des 2,4 GHz. Les exemples de cette page n'en utilisent que la forme la plus simple, sans connexion : une carte **diffuse des annonces** (_advertising_), de courts paquets radio répétés à intervalle régulier, et une autre carte **les écoute** (_scan_) en mesurant la force du signal reçu, le **RSSI** (_Received Signal Strength Indicator_). Plus les deux cartes sont proches, plus le signal reçu est fort : de ce RSSI, les exemples tirent une proximité, puis une distance, puis une position dans une pièce.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

La radio est intégrée au microcontrôleur principal, le [STM32WB55](/docs/hardware/main-components/stm32wb55), avec une antenne intégrée au circuit imprimé. Elle est la même sur les trois releases de la carte, **V1a, V1b et V1c** (voir [Révisions de la carte](/docs/hardware/revisions)). Aucun exemple ne dépend de la release. **beacon.py**, le seul exemple qui lise un capteur, diffuse la température avec la classe `steami.Temperature` : celle du BME280 sur une V1c, celle du WSEN-HIDS, sinon du WSEN-PADS, sur une V1a ou une V1b (voir [Pression, humidité et température](../capteurs/environnement)).

Le STM32WB55 a deux cœurs : MicroPython tourne sur le premier, le second fait fonctionner la radio avec son propre firmware, la **pile radio** (_wireless stack_). Les exemples ont donc besoin d'une pile Bluetooth installée sur la carte : la pile **BLE HCI Layer** (voir [Pile radio Bluetooth](/docs/software/pile-radio)). Changer de firmware MicroPython ou l'installer depuis le wiki n'efface pas la pile radio. Chaque exemple démarre la radio avec `bluetooth.BLE().active(True)` ; si une erreur `OSError` survient, il écrit `BLE init failed!` suivi de l'erreur, puis `Check that the BLE HCI Layer radio stack is installed.`, et s'arrête. D'après le <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/ble/README.md`}>README du dossier</a>, c'est ce qui arrive sans pile radio.

Ces exemples sont ceux du dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/ble/examples`}>lib/ble/examples</a> de micropython-steami-lib. Ils écrivent leurs messages en anglais et n'utilisent ni l'écran ni la LED Bluetooth. Ce sont les équivalents des [exemples BLE en Arduino](/docs/software/arduino/exemples/ble), avec les mêmes noms de balises, le même format d'annonce, le même modèle de distance et les mêmes positions de balises. La section [Bluetooth Low Energy](../communication#bluetooth-low-energy) de la page Communication présente le Bluetooth de MicroPython ; ici, chaque exemple est détaillé.

## Préparer les cartes

Sauf beacon.py, tous ces exemples demandent **plusieurs cartes** : des balises qui émettent, et une carte qui écoute. Les récepteurs reconnaissent les balises à leur nom :

| Exemple           | Rôle de la carte              | Nom émis ou cherché                    | Cartes en tout                      |
| ----------------- | ----------------------------- | -------------------------------------- | ----------------------------------- |
| beacon.py         | balise                        | émet `STeaMi-Beacon`, ou le nom choisi | 1 par balise                        |
| rssi_proximity.py | récepteur                     | cherche `STeaMi-Beacon`                | 2 : une balise beacon.py + celle-ci |
| hot_cold.py       | balise ou récepteur, au choix | émet ou cherche `STeaMi-Treasure`      | 2, avec le même programme           |
| rssi_mapper.py    | récepteur                     | cherche `Beacon_M1` à `Beacon_M3`      | 3 ou 4 : 2 ou 3 balises + celle-ci  |
| trilateration.py  | récepteur                     | cherche `Beacon_M1` à `Beacon_M3`      | 4 : 3 balises + celle-ci            |
| indoor_map.py     | récepteur                     | cherche `Beacon_M1` à `Beacon_M3`      | 4 : 3 balises + celle-ci            |
| xiaomi_reference  | récepteur                     | cherche un thermomètre Xiaomi          | 1, avec un Xiaomi LYWSD03MMC        |

Le nom émis par beacon.py est la constante `BEACON_NAME`, en tête du programme : `STeaMi-Beacon`, celui que cherche rssi_proximity.py. Pour rssi_mapper.py, trilateration.py et indoor_map.py, les balises exécutent beacon.py avec un autre nom : donner à `BEACON_NAME` la valeur `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, un nom par balise. Le programme lancé depuis cette page garde le nom `STeaMi-Beacon` : pour changer le nom, enregistrer le programme sur l'ordinateur et le modifier, dans [Thonny](../outils/thonny) ou dans un éditeur de texte. D'après le code d'[aioble](https://github.com/micropython/micropython-lib/tree/master/micropython/bluetooth/aioble), le nom va dans l'annonce elle-même tant qu'il y tient, sinon dans la réponse au scan, que les récepteurs de ces exemples ne demandent pas (voir [Le driver en bref](#le-driver-en-bref)) : garder un nom court, comme ceux des exemples.

Dans une salle où plusieurs groupes travaillent en même temps, toutes les balises d'un même exemple émettent le même nom, et un récepteur mélange alors leurs signaux dans une seule moyenne. Donner à chaque groupe ses propres noms, à la fois dans ses balises (`BEACON_NAME`) et dans son récepteur (`BEACON_NAME` ou `BEACON_NAMES`) : les programmes lancés depuis cette page gardent les noms d'origine.

Le bouton **Essayer sur la carte** lance le programme dans la mémoire vive de la carte, sans l'enregistrer : il disparaît au redémarrage de la carte (voir [Essayer sur la carte](../essayer)). Le bouton ne pilote qu'une carte à la fois : pour essayer une autre carte, débrancher d'abord celle-ci. Pour une balise qui doit tourner loin de l'ordinateur, enregistrer plutôt le programme sur la carte sous le nom `main.py`, que la carte exécute à chaque démarrage. Avec [mpremote](../outils/mpremote), après avoir cliqué sur **Déconnecter** au-dessus d'un exemple si la page tient la carte, depuis le dossier où se trouve le fichier `beacon.py` modifié :

```bash
mpremote cp beacon.py :main.py
mpremote reset
```

Une carte ainsi programmée garde son programme : il suffit ensuite de l'alimenter, par sa batterie ou par un câble USB. La dernière carte, le récepteur, peut alors être branchée à l'ordinateur et lancer son exemple depuis cette page.

Tous ces exemples tournent sans fin : cliquer sur **Arrêter** pour les interrompre. **Arrêter** redémarre MicroPython ; d'après le code de MicroPython, ce redémarrage éteint aussi la radio : une balise lancée depuis cette page cesse alors d'émettre.

Les exemples Arduino lisent des commandes d'une lettre envoyées par le moniteur série. En MicroPython, les boutons de la carte font la même chose, et les mêmes touches fonctionnent aussi quand la console les transmet à la carte :

| Exemple        | Boutons                                                                         | Touches       |
| -------------- | ------------------------------------------------------------------------------- | ------------- |
| hot_cold.py    | **A** : trésor, **B** : chercheur                                               | `1`, `2`      |
| rssi_mapper.py | **A** : enregistrer un point, **B** : arrêter et écrire le CSV, **MENU** : aide | `r`, `s`, `h` |
| indoor_map.py  | **A** : effacer la trace, **MENU** : aide                                       | `c`, `h`      |

La console de cette page ne fait qu'afficher ce que la carte écrit, comme `mpremote run` : avec l'une ou l'autre, utiliser les boutons. Les touches arrivent à la carte dans [Thonny](../outils/thonny), ou avec le programme enregistré sous le nom `main.py` et `mpremote repl` (ou un autre terminal série).

## Le driver en bref

Le dossier `lib/ble` n'est pas un driver : il ne contient que des exemples, et son fichier `.not-frozen` indique qu'il n'y a rien à ajouter au firmware. Les exemples utilisent les modules déjà présents dans le firmware MicroPython de la STeaMi : [`bluetooth`](https://docs.micropython.org/en/latest/library/bluetooth.html), le module de bas niveau, [aioble](https://github.com/micropython/micropython-lib/tree/master/micropython/bluetooth/aioble), qui simplifie le Bluetooth avec `asyncio`, et `steami`, pour la température et les boutons. Rien n'est à installer, et le bouton **Essayer sur la carte** les lance tels quels.

Pour démarrer la radio :

- `bluetooth.BLE().active(True)` démarre la radio ; il lève une erreur `OSError` si elle ne démarre pas. Chaque exemple l'appelle dans sa fonction `start_ble()`, qui renvoie `False` après avoir écrit `BLE init failed!`.

Côté balise, qui émet :

- `aioble.advertise(intervalle_us, name=nom, manufacturer=(identifiant, données), connectable=False, timeout_ms=durée)` assemble l'annonce et lance la diffusion, une annonce par intervalle, en microsecondes : `100_000` donne 100 ms. `name` est le nom diffusé, celui que les récepteurs comparent. `manufacturer` ajoute des « données du fabricant » : un identifiant d'entreprise sur deux octets, suivi d'octets libres. Avec `connectable=False`, la carte émet des annonces sans accepter de connexion : c'est une **balise** (_beacon_).
- `advertise()` attend ensuite une connexion, qui ne vient jamais pour une balise. Sans `timeout_ms`, il attend jusqu'à l'arrêt du programme, et la radio émet pendant tout ce temps. Avec `timeout_ms`, il arrête la diffusion au bout de cette durée et lève `asyncio.TimeoutError`.

Côté récepteur, qui écoute :

- `aioble.scan(durée_ms, interval_us=30_000, window_us=30_000)` écoute pendant `durée_ms`. La radio écoute `window_us` toutes les `interval_us` : avec deux valeurs égales, elle écoute tout le temps. Il s'utilise avec `async with aioble.scan(...) as scanner:`, puis `async for result in scanner:`, qui rend un appareil entendu à chaque tour.
- aioble ne rend un appareil que quand quelque chose a changé : un RSSI ou des données différents du paquet précédent. Deux paquets de suite au même RSSI ne donnent qu'un résultat.
- `result.name()` renvoie le nom diffusé par l'appareil, ou `None` s'il n'en diffuse pas.
- `result.rssi` (un attribut, sans parenthèses) donne le RSSI du dernier paquet reçu de cet appareil, en dBm : un nombre négatif, d'autant plus proche de 0 que le signal est fort.

aioble garde une trace de chaque appareil entendu pendant une écoute. Les exemples écoutent donc par tranches d'une seconde (`SCAN_BURST_MS`), l'une après l'autre : chaque nouvelle tranche oublie les appareils de la précédente, et une salle pleine de téléphones ne remplit pas la mémoire vive.

Un détail d'aioble explique comment le nom arrive au récepteur. Une annonce contient au plus 31 octets ; aioble y range, dans l'ordre, les indicateurs, le nom et les données du fabricant, et ne passe à un second paquet, la **réponse au scan**, que pour ce qui n'y tient plus. Les récepteurs écoutent sans demander cette réponse (scan dit passif, le choix par défaut d'`aioble.scan()`) : ils lisent le nom dans l'annonce elle-même. Avec STM32duinoBLE, en Arduino, c'est l'inverse : le nom est dans la réponse au scan, et les récepteurs la demandent.

Enfin, les exemples font plusieurs choses à la fois, écouter, biper, afficher, lire les boutons, avec `asyncio` : chaque activité est une fonction `async def`, une tâche, et `asyncio.gather()` les fait tourner ensemble. `await asyncio.sleep_ms(n)` met une tâche en pause et laisse tourner les autres. C'est l'équivalent de la boucle `loop()` des croquis Arduino, qui teste l'heure avec `millis()` à chaque tour.

## beacon.py {#blebeacon}

**Ce qu'on observe** : après la ligne de la bibliothèque qui donne la release de la carte, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)`, la console écrit le capteur utilisé, `Temperature sensor: BME280` sur une V1c (sur une V1b : `[STeaMi] Board V1a/V1b (detected: WSEN-HIDS at 0x5F)` puis `Temperature sensor: WSEN-HIDS`), puis `BLE Beacon ready, advertising as STeaMi-Beacon`, avec le nom choisi, puis chaque seconde la température diffusée, par exemple `Advertising — T = 23.47 C`. Ce que la carte émet se voit depuis un autre appareil. Dans une application de scan BLE sur téléphone, comme nRF Connect ou LightBlue, une balise nommée `STeaMi-Beacon` apparaît, avec deux octets de données du fabricant, d'identifiant `0x0059`, qui changent avec la température.

Si aucun capteur de température ne répond, la bibliothèque écrit d'abord une ligne `[STeaMi] Temperature: …`, terminée par un code d'erreur entre parenthèses, puis la console écrit `No temperature sensor:` suivi de la raison, par exemple `No temperature sensor: no answer`, et `The beacon advertises its name only.`. Contrairement à l'exemple Arduino, la balise démarre quand même : elle diffuse son nom sans données du fabricant, et la console écrit chaque seconde `Advertising — no temperature`. Elle sert alors encore aux exemples qui mesurent le RSSI. Si une lecture échoue ensuite, la ligne de cette seconde devient aussi `Advertising — no temperature`, et l'annonce part sans données du fabricant.

**Matériel** : une carte, de n'importe quelle release. Pour voir les annonces : un téléphone avec une application de scan BLE, ou une deuxième carte avec [rssi_proximity.py](#blerssiproximity).

Équivalent Arduino : [BleBeacon](/docs/software/arduino/exemples/ble#blebeacon).

```python file=.external/micropython-steami-lib/lib/ble/examples/beacon.py

```

**Comment ça marche** : le programme prépare d'abord le capteur. `temperature.begin()` cherche le capteur de température de la release et renvoie `False` si aucun ne répond ; `chip()` donne le nom de celui qui a répondu, et `error()` la raison d'un échec. Dans `main()`, `read()` lit une mesure en degrés Celsius, avec la calibration de la zone de configuration quand elle existe, ou renvoie `nan` (_not a number_), que `math.isnan()` détecte. Vient ensuite la radio : `start_ble()`, puis, à chaque tour, `aioble.advertise()` avec le nom `BEACON_NAME`, une annonce toutes les 100 ms (`ADV_INTERVAL_US`) et `connectable=False`, qui fait de la carte une balise.

Une annonce transporte peu d'octets. Plutôt qu'un nombre à virgule sur quatre octets, le programme envoie la température multipliée par 100, en nombre entier signé sur deux octets, l'octet de poids fort d'abord : `struct.pack(">h", …)` fait cette conversion, et 23,47 °C devient 2347, soit `09 2B` en hexadécimal. Un récepteur retrouve la température en divisant par 100. `int()` coupe les décimales au-delà du centième, sans arrondir. Le paramètre `manufacturer` place ces deux octets dans les données du fabricant, après l'identifiant `0x0059`. Cet identifiant est attribué à Nordic Semiconductor : l'exemple l'emprunte, comme l'exemple Arduino ; un produit réel utiliserait celui de son propre fabricant.

À chaque tour de la boucle, le programme lit la température, puis diffuse pendant une seconde (`timeout_ms=UPDATE_MS`) : au bout de cette seconde, `advertise()` arrête la diffusion et lève `asyncio.TimeoutError`, que le programme ignore avant de recommencer avec la nouvelle température. Pendant cette seconde, la radio émet toute seule toutes les 100 ms : chaque température est donc répétée une dizaine de fois avant la suivante.

## rssi_proximity.py {#blerssiproximity}

**Ce qu'on observe** : après `BLE RSSI Proximity Scanner`, `Looking for: STeaMi-Beacon` et `Scanning...`, la console écrit une ligne à chaque annonce de la balise qui apporte du nouveau (voir [Le driver en bref](#le-driver-en-bref)), plusieurs fois par seconde, sous forme de jauge : `RSSI: -52 dBm | [===========>        ] 63%`. Quand les deux cartes se rapprochent, le RSSI monte vers -30 dBm et la jauge se remplit ; quand elles s'éloignent, ou qu'une main ou un corps passe entre elles, elle se vide. Tant que la balise n'est pas reçue, rien ne s'affiche après `Scanning...`.

**Matériel** : deux cartes, de n'importe quelle release. L'une exécute [beacon.py](#blebeacon), avec son nom d'origine `STeaMi-Beacon` ; l'autre exécute rssi_proximity.py.

Équivalent Arduino : [BleRssiProximity](/docs/software/arduino/exemples/ble#blerssiproximity).

```python file=.external/micropython-steami-lib/lib/ble/examples/rssi_proximity.py

```

**Comment ça marche** : `main()` écoute par tranches d'une seconde, l'une après l'autre. Pour chaque appareil rendu par `aioble.scan()`, le programme ne garde que celui dont `result.name()` vaut `STeaMi-Beacon` : les autres appareils Bluetooth de la pièce (téléphones, montres, écouteurs) sont ignorés.

Le RSSI varie beaucoup d'un paquet à l'autre, même quand rien ne bouge : le signal se réfléchit sur les murs et les meubles, et son trajet change avec l'orientation des cartes et les obstacles. `smooth_rssi()` fait donc la moyenne des 5 dernières valeurs (`RSSI_SAMPLES`), une **moyenne glissante** : elle lisse les variations, au prix d'un léger retard. `int()` arrondit cette moyenne vers 0, comme la division entière du croquis Arduino.

`rssi_to_proximity()` convertit ensuite la moyenne en pourcentage, de façon linéaire : -90 dBm (`RSSI_FAR`) donne 0 %, -30 dBm (`RSSI_NEAR`) donne 100 %, -60 dBm donne 50 %, et les valeurs au-delà sont ramenées à 0 ou 100 %. Ce pourcentage n'est pas une distance. En dBm, le signal perd à peu près la même quantité chaque fois que la distance double : la jauge baisse donc vite tout près de la balise, puis de plus en plus lentement. Les deux seuils sont fixés dans le code, pas mesurés : [trilateration.py](#bletrilateration) montre comment passer du RSSI à une distance. `gauge()` dessine la jauge, 20 caractères pour 100 %.

## hot_cold.py {#blehotcold}

**Ce qu'on observe** : au démarrage, la console affiche un menu, `=== BLE Hot/Cold ===`, `1 - TREASURE (beacon)`, `2 - SEEKER  (scanner)`, `Enter your choice (or press A for TREASURE, B for SEEKER):`. Le menu n'apparaît qu'une fois la radio démarrée. Appuyer sur **A** fait d'une carte le trésor : elle écrit `TREASURE mode — advertising as: STeaMi-Treasure`, puis `Broadcasting... (reset to change mode)` toutes les 2 s. Appuyer sur **B** fait de l'autre le chercheur : `SEEKER mode — scanning for: STeaMi-Treasure`. Dès qu'il reçoit le trésor, le buzzer du chercheur bipe, plus aigu et plus vite à mesure qu'il s'en approche, et sa console écrit quatre fois par seconde la zone, le RSSI moyen et la jauge : `HOT | RSSI: -52 dBm | [===========>        ] 63%`.

| Zone       | Proximité     | RSSI moyen       | Son                                       |
| ---------- | ------------- | ---------------- | ----------------------------------------- |
| `COLD`     | moins de 25 % | -76 dBm et moins | 440 Hz, un bip de 80 ms toutes les 880 ms |
| `WARM`     | 25 à 49 %     | de -75 à -61 dBm | 600 Hz, un bip toutes les 480 ms          |
| `HOT`      | 50 à 74 %     | de -60 à -46 dBm | 800 Hz, un bip toutes les 280 ms          |
| `BURNING!` | 75 % et plus  | -45 dBm et plus  | 1200 Hz, un bip toutes les 160 ms         |

Les touches `1` et `2` font la même chose que **A** et **B**, quand la console les transmet à la carte. Un autre caractère fait écrire `Invalid choice.` et réafficher le menu ; les fins de ligne sont ignorées. Le rôle ne se choisit qu'une fois : pour en changer, appuyer sur le bouton Reset de la carte, ou, depuis cette page, cliquer sur **Arrêter** puis de nouveau sur **Essayer sur la carte**.

Si le trésor s'éteint ou s'éloigne trop, le chercheur garde la dernière zone : il continue de biper et d'afficher la dernière valeur reçue.

**Matériel** : deux cartes, de n'importe quelle release, avec le même programme hot_cold.py. Depuis cette page, une seule carte est connectée à la fois : enregistrer le programme sur l'autre carte sous le nom `main.py` (voir en tête de page), puis appuyer sur **A** au démarrage pour en faire le trésor.

Équivalent Arduino : [BleHotCold](/docs/software/arduino/exemples/ble#blehotcold).

```python file=.external/micropython-steami-lib/lib/ble/examples/hot_cold.py

```

**Comment ça marche** : un seul programme, deux rôles. `choose_role()` attend un appui sur **A** ou **B** avec `Buttons.was_pressed()`, qui signale une fois chaque appui, ou une touche lue sur la console : `select.poll()` regarde, sans attendre, si un caractère est arrivé sur `sys.stdin`.

Le trésor, `run_treasure()`, est une balise comme [beacon.py](#blebeacon), sans données : le nom `STeaMi-Treasure`, une annonce toutes les 62,5 ms (`TREASURE_INTERVAL_US`), pas de connexion. Sans `timeout_ms`, `aioble.advertise()` diffuse jusqu'à l'arrêt du programme ; `asyncio.gather()` fait tourner en même temps la tâche `heartbeat()`, qui écrit son message toutes les 2 s.

Le chercheur, `run_seeker()`, reprend [rssi_proximity.py](#blerssiproximity) : même filtre sur le nom, même moyenne des 5 dernières valeurs, même conversion de -90 dBm à -30 dBm en pourcentage. `zone_for()` choisit ensuite la zone et son son. Trois tâches tournent ensemble : `scan_task()` écoute et met à jour la zone, `buzzer_task()` bipe et `print_task()` écrit une ligne toutes les 250 ms (`PRINT_PERIOD_MS`), pour ne pas noyer la console.

La difficulté est de biper sans cesser d'écouter. `tone(fréquence, durée)`, de la couche `steami`, lance le son et l'arrête tout seul au bout de la durée, sans bloquer le programme (voir [Buzzer](../io#buzzer)). `buzzer_task()` joue donc un bip de la zone courante, puis attend avec `await asyncio.sleep_ms()` la fin du bip et de la pause : pendant ce temps, l'écoute continue. Si la zone change, le bip suivant prend la nouvelle fréquence. À l'arrêt du chercheur, le bloc `finally` appelle `no_tone()`, pour qu'aucun son ne reste allumé.

## rssi_mapper.py {#blerssimapper}

**Ce qu'on observe** : la console affiche l'aide (`=== BLE RSSI Room Mapper ===`, `r (or A) → record current point`, `s (or B) → stop and print CSV`, `h (or MENU) → help`), puis `Scanning for beacons...`. Toutes les 2 s, elle donne le RSSI moyen de chaque balise entendue, par exemple `Point #1 | Beacons: Beacon_M1=-67dBm  Beacon_M3=-80dBm`, où `#1` est le numéro du prochain point. Tant qu'aucune balise n'a été entendue, la ligne s'arrête après `Beacons:`.

En chaque endroit de la pièce où une mesure est voulue, appuyer sur **A** : le programme enregistre un point, `Recording point #1 (2 beacons)`, suivi d'une ligne par balise, `Beacon_M1, -67`. Si aucune balise n'a encore été entendue, il écrit `No beacon seen — move closer and retry.`. Appuyer sur **B** termine : l'écoute s'arrête et la console écrit toutes les mesures au format CSV, entre `=== CSV OUTPUT — copy and save as rssi_map.csv ===` et `=== END OF CSV ===`, puis le total, par exemple `Total: 5 points, 12 rows.`. **MENU** réaffiche l'aide. Les touches `r`, `s` et `h` font la même chose, quand la console les transmet ; tout autre caractère fait écrire `Unknown command. Send 'h' for help.`.

Après **B**, **A** n'enregistre plus rien : la console répond `Recording stopped. Reset the board to map again.`, et **B** réécrit le CSV. Les mesures sont gardées en mémoire vive : le bouton Reset, comme **Arrêter**, repart de zéro, et les efface.

**Matériel** : trois ou quatre cartes. Deux ou trois balises nommées `Beacon_M1`, `Beacon_M2` et `Beacon_M3` ([beacon.py](#blebeacon) avec `BEACON_NAME` changé, voir en tête de page), posées dans la pièce, et cette carte, déplacée d'un point à l'autre, branchée à un ordinateur portable pour lire la console.

Équivalent Arduino : [BleRssiMapper](/docs/software/arduino/exemples/ble#blerssimapper).

```python file=.external/micropython-steami-lib/lib/ble/examples/rssi_mapper.py

```

**Comment ça marche** : le programme ne calcule rien, il relève. Deux tâches tournent ensemble. `scan_task()` reconnaît chaque balise à son nom, dans `BEACON_NAMES`, et chacune a sa propre moyenne glissante des 5 dernières valeurs. `command_task()` lit les boutons et la console toutes les 50 ms et écrit la ligne d'état toutes les 2 s. À chaque **A**, le programme ajoute, pour chaque balise entendue, une ligne `point_id,beacon_name,rssi` à une liste de 150 lignes au plus (50 points de 3 balises) ; une fois la liste pleine, plus rien n'est ajouté. **B** passe `recording` à `False`, ce qui termine `scan_task()`.

Le programme ne connaît pas la position des points : noter, pour chaque numéro, l'endroit de la pièce où il a été pris. Le CSV, copié depuis la console et ouvert dans un tableur, montre alors comment le signal de chaque balise baisse avec la distance et derrière les obstacles. Ces relevés servent aussi à régler les constantes de [trilateration.py](#bletrilateration) : le RSSI mesuré à 1 m d'une balise, et la vitesse à laquelle il baisse avec la distance.

Une balise entendue une fois reste comptée, avec sa dernière moyenne, même quand elle n'est plus reçue : la ligne d'état et les points enregistrés réutilisent alors cette ancienne valeur.

## trilateration.py {#bletrilateration}

**Ce qu'on observe** : au démarrage, la console écrit `BLE Trilateration Indoor Positioning` et la position des balises en centimètres, sous `Beacon layout (cm):` : `Beacon_M1 = (0, 0)`, `Beacon_M2 = (420, 0)`, `Beacon_M3 = (330, 278)`, puis `Scanning...`. Ensuite, toutes les demi-secondes :

- tant que les trois balises n'ont pas été entendues : `Waiting for beacons (2/3 seen)...`, avec le nombre de balises déjà entendues ; une carte seule, sans balise à portée, écrit `Waiting for beacons (0/3 seen)...` deux fois par seconde ;
- puis la distance estimée de chaque balise, par exemple `Distances: Beacon_M1=185cm  Beacon_M2=310cm  Beacon_M3=220cm`, et la position estimée de la carte, `Position: X=210cm  Y=140cm` ;
- environ toutes les deux secondes, après une position valide, une carte de la pièce en caractères, sous le titre `=== Position Map (1 char = 10cm) ===` : 42 × 28 points `.`, un caractère pour 10 cm, avec les balises `1`, `2` et `3` et la position estimée `X`. Un point hors de la carte est ramené contre son bord : la balise M2, à 420 cm, apparaît dans la dernière colonne.

Quand une balise est trop faible (estimée à plus de 4,30 m), sa distance s'affiche `n/a` (non disponible) et la console écrit `At least one beacon signal too weak — skipping trilateration.`. Quand la position calculée est aberrante, la console écrit `Trilateration failed — aberrant result rejected.`.

**Matériel** : quatre cartes et un mètre ruban. Trois balises nommées `Beacon_M1`, `Beacon_M2` et `Beacon_M3` ([beacon.py](#blebeacon) avec `BEACON_NAME` changé, voir en tête de page), posées aux positions du code : M1 dans un coin, M2 à 4,20 m de M1 le long d'un mur, M3 à 3,30 m le long de ce mur et 2,78 m vers l'intérieur de la pièce. La quatrième carte exécute trilateration.py et se déplace entre les balises. Pour d'autres positions, ou pour d'autres réglages, modifier les constantes du programme, enregistré sur l'ordinateur.

Équivalent Arduino : [BleTrilateration](/docs/software/arduino/exemples/ble#bletrilateration).

```python file=.external/micropython-steami-lib/lib/ble/examples/trilateration.py

```

**Comment ça marche** : le programme passe du RSSI à une position en trois étapes.

**Du RSSI à la distance.** `rssi_to_distance()` utilise le modèle d'affaiblissement en fonction de la distance (_log-distance path loss_) : distance en mètres = 10 ^ ((RSSI à 1 m − RSSI) / (10 × n)). Le RSSI à 1 m (`RSSI_REF`) est celui reçu à un mètre de la balise. L'exposant `n` (`PATH_LOSS_N`) dit à quelle vitesse le signal baisse : 2 en champ libre, davantage à l'intérieur, à cause des murs et des obstacles. Chaque balise a ses deux valeurs ; d'après le commentaire du code, elles ont été mesurées sur place, avec un téléphone. Pour M1 (-75 dBm et n = 3,99), -75 dBm donne 100 cm et -87 dBm environ 200 cm. Au-delà de 430 cm (`MAX_DIST_CM`), la distance est jugée peu fiable et la fonction renvoie `None`. Le RSSI est d'abord lissé, sur les 8 dernières valeurs de chaque balise.

**De trois distances à une position.** Chaque distance place la carte sur un cercle autour d'une balise ; la carte est là où les trois cercles se croisent. `trilaterate()` écrit l'équation des trois cercles, puis soustrait la première aux deux autres : les termes en x² et y² disparaissent, et il reste deux équations du premier degré en x et y (coefficients `a` à `f`), résolues par les formules de Cramer. Comme les distances sont bruitées, les trois cercles ne se croisent presque jamais en un seul point : ce calcul donne quand même un point de compromis. Le résultat est rejeté si les balises sont alignées (le dénominateur est presque nul, sous `EPSILON`) ou s'il tombe à plus de 550 cm (`MAX_VALID_CM`) du centre du triangle des balises.

**Le lissage de la position.** `apply_filter()` mélange chaque nouvelle estimation à la position précédente : 15 % de la nouvelle (`ALPHA`), 85 % de l'ancienne. Il ignore en plus les déplacements de moins de 15 cm (`MIN_MOVE_CM`). Comme le déplacement vaut 15 % de l'écart, la position affichée ne bouge que quand la nouvelle estimation s'en écarte d'au moins 1 m : le `X` est stable, mais suit lentement.

L'absence de position est marquée par `None` (`filtered` vaut `None` au départ) : contrairement à l'exemple Arduino, une position à gauche de M1 (x négatif) est une position comme une autre, lissée et placée sur la carte, contre son bord gauche.

Deux tâches tournent ensemble : `scan_task()` écoute les balises, et `update_task()` refait le calcul toutes les 500 ms (`UPDATE_MS`). Une balise entendue une fois reste comptée, avec son dernier RSSI : si elle s'éteint, le calcul continue avec cette ancienne valeur. [indoor_map.py](#bleindoormap) corrige ce point.

## indoor_map.py {#bleindoormap}

**Ce qu'on observe** : au démarrage, la console écrit l'aide, `=== BLE Indoor Map ===`, `c (or A) → clear trail and reset position`, `h (or MENU) → help`, puis la position des balises en centimètres, `Beacon layout (cm):`, `M1 = (0, 0)`, `M2 = (420, 0)`, `M3 = (330, 278)`, et enfin `Scanning for beacons...`. Vient ensuite le même calcul que [trilateration.py](#bletrilateration), présenté sous forme de carte, redessinée toutes les demi-secondes, sous le titre `+------ BLE Indoor Map ------+` :

- un cadre de 44 × 30 caractères, un caractère pour 10 cm, avec les balises `1`, `2` et `3`, la position estimée `X` et, en `.`, les cinq positions précédentes ;
- la position, `Position: X=210cm  Y=140cm`, ou `Position: waiting for all 3 beacons...` tant qu'il n'y en a pas, par exemple au départ ou juste après **A** ;
- sous `--- Beacons ---`, l'état de chaque balise, par exemple `Beacon_M1: OK  RSSI=-86dBm  dist=188cm  age=0s`, ou `NOT SEEN` ; `dist=n/a` signale une balise trop faible pour donner une distance ;
- le rappel des commandes : `Commands: c=clear trail  h=help  (buttons: A=clear  MENU=help)`. **A** (ou `c`) efface la trace et la position (`Trail cleared.`), **MENU** (ou `h`) réaffiche l'aide et la position des balises.

Une carte seule, sans balise à portée, dessine un cadre vide, avec seulement les balises `1`, `2` et `3`, et écrit `Position: waiting for all 3 beacons...` puis `Beacon_M1: NOT SEEN` et de même pour les deux autres balises.

Chaque carte commence par les codes `\033[2J\033[H`, qui, dans un terminal qui les comprend (codes ANSI), effacent l'écran et ramènent le curseur en haut : la carte reste alors en place et s'anime. La console de cette page n'interprète pas ces codes : les cartes s'y affichent les unes sous les autres. Pour une carte animée, utiliser un terminal qui comprend les codes ANSI, comme `mpremote`, `screen` ou PuTTY, ainsi que le conseille le commentaire du programme.

**Matériel** : comme pour [trilateration.py](#bletrilateration), trois balises `Beacon_M1` à `Beacon_M3` aux positions du code et cette carte, avec un terminal pour voir la carte animée. La bibliothèque fournit une fiche d'activité en anglais, <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/ble/examples/indoor_map.md`}>indoor_map.md</a>, version MicroPython de celle de l'exemple Arduino : installation des balises, étalonnage et déroulé d'une séance en classe.

Équivalent Arduino : [BleIndoorMap](/docs/software/arduino/exemples/ble#bleindoormap).

```python file=.external/micropython-steami-lib/lib/ble/examples/indoor_map.py

```

**Comment ça marche** : le calcul est celui de trilateration.py, avec les mêmes constantes : moyenne glissante, conversion du RSSI en distance, trilatération, lissage de la position. Les différences portent sur la façon de suivre les balises et sur l'affichage :

- Une balise qui n'a pas été reçue depuis 5 s (`BEACON_TIMEOUT_MS`) passe à `NOT SEEN`, qu'elle soit éteinte ou simplement hors de portée, et la position n'est plus recalculée tant qu'elle n'est pas revenue : le `X` reste à sa dernière place.
- Les échecs (balise trop faible, position aberrante) ne sont pas signalés : la carte garde simplement la dernière position.
- À chaque déplacement du `X`, l'ancienne position est ajoutée à la liste `trail`, qui garde les 5 dernières : c'est la trace. Un `.` n'est dessiné que sur une case vide.
- La colonne d'un point vaut 1 + x / 10 et sa ligne est comptée à partir du bas ; un point hors du cadre est ramené contre son bord.
- `display_task()` lit les boutons et la console toutes les 50 ms, et redessine la carte toutes les 500 ms (`UPDATE_MS`).

## xiaomi_reference {#referencexiaomi}

Ce programme compare la température et l'humidité de la carte à celles d'un thermo-hygromètre Xiaomi **LYWSD03MMC** équipé du firmware pvvx, reçues dans ses annonces BLE : c'est l'équivalent MicroPython du croquis Arduino [ReferenceXiaomi](/docs/software/arduino/exemples/ble#referencexiaomi), qui décrit le principe et l'écran. Il ne fait pas partie de la bibliothèque : il est dans le dossier [examples/ble/reference-xiaomi](https://github.com/steamicc/micropython-steami-sample/tree/v1.0.0/examples/ble/reference-xiaomi) du dépôt micropython-steami-sample, documenté dans la docstring de son `main.py`. Il tient en deux fichiers, `main.py` et `xiaomi_ble.py` : il n'a pas de bouton sur cette page. Le lancer avec `mpremote mount . run main.py`, depuis son dossier.
