---
title: Exemples BLE
sidebar_label: BLE (Bluetooth)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore aioble asyncio bluetooth rssi trilaterate xiaomi -->

# Exemples BLE : Bluetooth Low Energy

Avant le premier essai sur une carte neuve, ou si un exemple écrit `BLE init failed!`, vérifier la pile radio de la carte : le programme de [Vérifier la pile installée](/docs/software/preparer/pile-radio#vérifier-la-pile-installée) lit sa version, avec le bouton **Essayer sur la carte**. Pour l'installer, utiliser DapLink-EasyFlash (voir [Installer la pile](/docs/software/preparer/pile-radio#installer-la-pile)). Le bouton **Vérifier la pile radio** n'existe que sous les [exemples BLE Arduino](/docs/software/arduino/reference/exemples/ble) : il efface toute la mémoire du programme, MicroPython compris, et **Essayer sur la carte** propose ensuite de réinstaller MicroPython (voir [Installer MicroPython, si la carte le demande](../../demarrer/premier-essai.md#3-installer-micropython-si-la-carte-le-demande)).

Le Bluetooth Low Energy (BLE) permet à la carte d'échanger avec d'autres appareils par radio, dans la bande des 2,4 GHz. Les exemples de cette page n'en utilisent que la forme la plus simple, sans connexion : une carte **diffuse des annonces** (_advertising_), de courts paquets radio répétés à intervalle régulier, et une autre carte **les écoute** (_scan_) en mesurant la force du signal reçu, le **RSSI** (_Received Signal Strength Indicator_). Plus les deux cartes sont proches, plus le signal reçu est fort : de ce RSSI, les exemples tirent une proximité, puis une distance, puis une position dans une pièce.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

La radio est intégrée au microcontrôleur principal, le [STM32WB55](/docs/hardware/main-components/stm32wb55), avec une antenne intégrée au circuit imprimé. Elle est la même sur les trois releases de la carte, **V1a, V1b et V1c** (voir [Révisions de la carte](/docs/hardware/revisions)). Aucun exemple ne dépend de la release. **beacon.py**, le seul exemple qui lise un capteur, diffuse la température avec la classe `steami.Temperature` : celle du BME280 sur une V1c, celle du WSEN-HIDS, sinon du WSEN-PADS, sur une V1a ou une V1b (voir [Pression, humidité et température](../../explorer/environnement.md)).

Le STM32WB55 a deux cœurs : MicroPython tourne sur le premier, le second fait fonctionner la radio avec son propre firmware, la **pile radio** (_wireless stack_). Les exemples ont donc besoin d'une pile Bluetooth installée sur la carte : la pile **BLE HCI Layer** (voir [Pile radio Bluetooth](/docs/software/preparer/pile-radio)). Changer de firmware MicroPython ou l'installer depuis le wiki n'efface pas la pile radio. Chaque exemple démarre la radio avec `bluetooth.BLE().active(True)` ; si une erreur `OSError` survient, il écrit `BLE init failed!` suivi de l'erreur, puis `Check that the BLE HCI Layer radio stack is installed.`, et s'arrête. D'après le <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/ble/README.md`}>README du dossier</a>, c'est ce qui arrive sans pile radio.

Les exemples **beacon.py** et **rssi_proximity.py** sont ceux du dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/ble/examples`}>lib/ble/examples</a> de micropython-steami-lib. Ils écrivent leurs messages en anglais et n'utilisent ni l'écran ni la LED Bluetooth. Les quatre autres, **hot_cold**, **rssi_mapper**, **trilateration** et **indoor_map**, sont des programmes des [activités Bluetooth](../../explorer/radio/programmes.md), dans le dépôt micropython-steami-sample : ils se pilotent au D-PAD et utilisent l'écran, et leurs sections ci-dessous renvoient à cette page. Tous sont les équivalents des [exemples BLE en Arduino](/docs/software/arduino/reference/exemples/ble), avec les mêmes noms de balises, le même format d'annonce, le même modèle de distance et les mêmes positions de balises. La section [Radio et Bluetooth](../../explorer/radio/index.md) de la page Communication présente la radio et le Bluetooth de MicroPython ; ici, chaque exemple est détaillé.

## Préparer les cartes

Sauf beacon.py, ces exemples demandent **plusieurs cartes** : des balises qui émettent, et une carte qui écoute. Les récepteurs reconnaissent les balises à leur nom :

| Exemple           | Rôle de la carte | Nom émis ou cherché                    | Cartes en tout                      |
| ----------------- | ---------------- | -------------------------------------- | ----------------------------------- |
| beacon.py         | balise           | émet `STeaMi-Beacon`, ou le nom choisi | 1 par balise                        |
| rssi_proximity.py | récepteur        | cherche `STeaMi-Beacon`                | 2 : une balise beacon.py + celle-ci |
| xiaomi_reference  | récepteur        | cherche un thermomètre Xiaomi          | 1, avec un Xiaomi LYWSD03MMC        |

Le nom émis par beacon.py est la constante `BEACON_NAME`, en tête du programme : `STeaMi-Beacon`, celui que cherche rssi_proximity.py. Le programme lancé depuis cette page garde ce nom : pour le changer, enregistrer le programme sur l'ordinateur et le modifier, dans [Thonny](../../outils/thonny/index.md) ou dans un éditeur de texte. D'après le code d'[aioble](https://github.com/micropython/micropython-lib/tree/master/micropython/bluetooth/aioble), le nom va dans l'annonce elle-même tant qu'il y tient, sinon dans la réponse au scan, que les récepteurs de ces exemples ne demandent pas (voir [Le driver en bref](#le-driver-en-bref)) : garder un nom court, comme ceux des exemples. Les programmes des activités qui cherchent `Beacon_M1` à `Beacon_M3` n'ont pas besoin de beacon.py : chaque carte choisit son rôle et son nom dans un menu au D-PAD.

Dans une salle où plusieurs groupes travaillent en même temps, toutes les balises d'un même exemple émettent le même nom, et un récepteur mélange alors leurs signaux dans une seule moyenne. Donner à chaque groupe ses propres noms, à la fois dans la balise (`BEACON_NAME` de beacon.py) et dans le récepteur (`BEACON_NAME` de rssi_proximity.py) : les programmes lancés depuis cette page gardent les noms d'origine.

Le bouton **Essayer sur la carte** lance le programme dans la mémoire vive de la carte, sans l'enregistrer : il disparaît au redémarrage de la carte (voir [Premier essai pas à pas](../../demarrer/premier-essai.md)). Le bouton ne pilote qu'une carte à la fois : pour essayer une autre carte, débrancher d'abord celle-ci. Pour une balise qui doit tourner loin de l'ordinateur, enregistrer plutôt le programme sur la carte sous le nom `main.py`, que la carte exécute à chaque démarrage. Avec [mpremote](../../outils/mpremote/index.md), après avoir cliqué sur **Déconnecter** au-dessus d'un exemple si la page tient la carte, depuis le dossier où se trouve le fichier `beacon.py` modifié :

```bash
mpremote cp beacon.py :main.py
mpremote reset
```

Une carte ainsi programmée garde son programme : il suffit ensuite de l'alimenter, par sa batterie ou par un câble USB. La dernière carte, le récepteur, peut alors être branchée à l'ordinateur et lancer son exemple depuis cette page.

Tous ces exemples tournent sans fin : cliquer sur **Arrêter** pour les interrompre. **Arrêter** redémarre MicroPython ; d'après le code de MicroPython, ce redémarrage éteint aussi la radio : une balise lancée depuis cette page cesse alors d'émettre.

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

Équivalent Arduino : [BleBeacon](/docs/software/arduino/reference/exemples/ble#blebeacon).

```python file=.external/micropython-steami-lib/lib/ble/examples/beacon.py

```

**Comment ça marche** : le programme prépare d'abord le capteur. `temperature.begin()` cherche le capteur de température de la release et renvoie `False` si aucun ne répond ; `chip()` donne le nom de celui qui a répondu, et `error()` la raison d'un échec. Dans `main()`, `read()` lit une mesure en degrés Celsius, avec la calibration de la zone de configuration quand elle existe, ou renvoie `nan` (_not a number_), que `math.isnan()` détecte. Vient ensuite la radio : `start_ble()`, puis, à chaque tour, `aioble.advertise()` avec le nom `BEACON_NAME`, une annonce toutes les 100 ms (`ADV_INTERVAL_US`) et `connectable=False`, qui fait de la carte une balise.

Une annonce transporte peu d'octets. Plutôt qu'un nombre à virgule sur quatre octets, le programme envoie la température multipliée par 100, en nombre entier signé sur deux octets, l'octet de poids fort d'abord : `struct.pack(">h", …)` fait cette conversion, et 23,47 °C devient 2347, soit `09 2B` en hexadécimal. Un récepteur retrouve la température en divisant par 100. `int()` coupe les décimales au-delà du centième, sans arrondir. Le paramètre `manufacturer` place ces deux octets dans les données du fabricant, après l'identifiant `0x0059`. Cet identifiant est attribué à Nordic Semiconductor : l'exemple l'emprunte, comme l'exemple Arduino ; un produit réel utiliserait celui de son propre fabricant.

À chaque tour de la boucle, le programme lit la température, puis diffuse pendant une seconde (`timeout_ms=UPDATE_MS`) : au bout de cette seconde, `advertise()` arrête la diffusion et lève `asyncio.TimeoutError`, que le programme ignore avant de recommencer avec la nouvelle température. Pendant cette seconde, la radio émet toute seule toutes les 100 ms : chaque température est donc répétée une dizaine de fois avant la suivante.

## rssi_proximity.py {#blerssiproximity}

**Ce qu'on observe** : après `BLE RSSI Proximity Scanner`, `Looking for: STeaMi-Beacon` et `Scanning...`, la console écrit une ligne à chaque annonce de la balise qui apporte du nouveau (voir [Le driver en bref](#le-driver-en-bref)), plusieurs fois par seconde, sous forme de jauge : `RSSI: -52 dBm | [===========>        ] 63%`. Quand les deux cartes se rapprochent, le RSSI monte vers -30 dBm et la jauge se remplit ; quand elles s'éloignent, ou qu'une main ou un corps passe entre elles, elle se vide. Tant que la balise n'est pas reçue, rien ne s'affiche après `Scanning...`.

**Matériel** : deux cartes, de n'importe quelle release. L'une exécute [beacon.py](#blebeacon), avec son nom d'origine `STeaMi-Beacon` ; l'autre exécute rssi_proximity.py.

Équivalent Arduino : [BleRssiProximity](/docs/software/arduino/reference/exemples/ble#blerssiproximity).

```python file=.external/micropython-steami-lib/lib/ble/examples/rssi_proximity.py

```

**Comment ça marche** : `main()` écoute par tranches d'une seconde, l'une après l'autre. Pour chaque appareil rendu par `aioble.scan()`, le programme ne garde que celui dont `result.name()` vaut `STeaMi-Beacon` : les autres appareils Bluetooth de la pièce (téléphones, montres, écouteurs) sont ignorés.

Le RSSI varie beaucoup d'un paquet à l'autre, même quand rien ne bouge : le signal se réfléchit sur les murs et les meubles, et son trajet change avec l'orientation des cartes et les obstacles. `smooth_rssi()` fait donc la moyenne des 5 dernières valeurs (`RSSI_SAMPLES`), une **moyenne glissante** : elle lisse les variations, au prix d'un léger retard. `int()` arrondit cette moyenne vers 0, comme la division entière du croquis Arduino.

`rssi_to_proximity()` convertit ensuite la moyenne en pourcentage, de façon linéaire : -90 dBm (`RSSI_FAR`) donne 0 %, -30 dBm (`RSSI_NEAR`) donne 100 %, -60 dBm donne 50 %, et les valeurs au-delà sont ramenées à 0 ou 100 %. Ce pourcentage n'est pas une distance. En dBm, le signal perd à peu près la même quantité chaque fois que la distance double : la jauge baisse donc vite tout près de la balise, puis de plus en plus lentement. Les deux seuils sont fixés dans le code, pas mesurés : [trilateration.py](#bletrilateration) montre comment passer du RSSI à une distance. `gauge()` dessine la jauge, 20 caractères pour 100 %.

## hot_cold.py {#blehotcold}

La chasse au trésor est un programme des activités Bluetooth, dans le dossier <LienSample id="activites/ble-hot-cold" /> du dépôt micropython-steami-sample. Deux cartes lancent le même programme : UP et DOWN choisissent le trésor (TREASURE) ou le chercheur (SEEKER), RIGHT valide, LEFT revient au choix. Le trésor s'annonce comme la balise `Beacon_M1`. Le chercheur traduit le RSSI lissé en zone de proximité (COLD, WARM, HOT, BURNING), l'affiche avec une jauge et un visage sur l'écran, et bipe de plus en plus vite : `steami.tone()` joue les bips sans bloquer l'écoute.

**Matériel** : deux cartes, de n'importe quelle release, avec le même programme.

La description, ce qu'on observe et le code se trouvent sur la page [Chasse au trésor chaud-froid](../../projets/plusieurs.md#ble-hot-cold).

Équivalent Arduino : [Chasse au trésor chaud-froid](../../../arduino/projets/plusieurs.md#ble-hot-cold).

## rssi_mapper.py {#blerssimapper}

Le relevé du RSSI est un programme des activités Bluetooth, dans le dossier <LienSample id="activites/ble-room-mapper" /> du dépôt micropython-steami-sample. Les cartes lancent le même programme : UP et DOWN parcourent le menu, RIGHT valide. Une carte BEACON s'annonce sous le nom `Beacon_M1`, `Beacon_M2` ou `Beacon_M3` ; la carte SCANNER affiche le RSSI de chaque balise, RIGHT enregistre un point et LEFT arrête. Les mesures vont dans le fichier `RSSI_MAP.CSV` du disque USB de la carte, au format `point_id,beacon_name,rssi`. Chaque entrée dans le mode SCANNER **efface le fichier précédent**.

**Matériel** : trois ou quatre cartes, de n'importe quelle release : deux ou trois balises et un scanner.

La description, ce qu'on observe et le code se trouvent sur la page [Relevé du RSSI dans une salle](../../projets/plusieurs.md#ble-room-mapper). Ces relevés servent aussi à régler les constantes de [trilateration.py](#bletrilateration) : le RSSI mesuré à 1 m d'une balise, et la vitesse à laquelle il baisse avec la distance.

Équivalent Arduino : [Relevé du RSSI dans une salle](../../../arduino/projets/plusieurs.md#ble-room-mapper).

## trilateration.py {#bletrilateration}

La trilatération est un programme des activités Bluetooth, dans le dossier <LienSample id="activites/ble-trilateration" /> du dépôt micropython-steami-sample. Trois cartes balises fixes (`Beacon_M1`, `Beacon_M2` et `Beacon_M3`, choisies dans le menu au D-PAD) et une carte mobile lancent le même programme. La carte mobile moyenne le RSSI de chaque balise, le convertit en distance avec le modèle d'affaiblissement logarithmique, calcule sa position par trilatération, la lisse, et la dessine sur l'écran : les balises en carrés, la position estimée en point, les distances en bas. Une balise muette depuis 3 s est ignorée.

**Matériel** : quatre cartes, de n'importe quelle release, et un mètre ruban pour placer les balises aux positions du programme (`Beacon_M1` en (0, 0), `Beacon_M2` à (420, 0) et `Beacon_M3` à (330, 278), en centimètres) ; pour d'autres positions, modifier les constantes du programme, enregistré sur l'ordinateur.

La description, l'étalonnage et le code se trouvent sur la page [Positionnement par trilatération](../../projets/plusieurs.md#ble-trilateration).

Équivalent Arduino : [Positionnement par trilatération](../../../arduino/projets/plusieurs.md#ble-trilateration).

## indoor_map.py {#bleindoormap}

La carte de la pièce fait partie de [trilateration.py](#bletrilateration) : le programme de trilatération la dessine sur l'écran de la carte mobile, avec les balises, la position estimée et les distances, sans programme à part.

**Matériel** : le même que pour [trilateration.py](#bletrilateration).

Le programme et sa description se trouvent sur la page [Positionnement par trilatération](../../projets/plusieurs.md#ble-trilateration), dans le dossier <LienSample id="activites/ble-trilateration" /> du dépôt micropython-steami-sample.

Équivalent Arduino : [Positionnement par trilatération](../../../arduino/projets/plusieurs.md#ble-trilateration).

## xiaomi_reference {#referencexiaomi}

Ce programme compare la température et l'humidité de la carte à celles d'un thermo-hygromètre Xiaomi **LYWSD03MMC** équipé du firmware pvvx, reçues dans ses annonces BLE : c'est l'équivalent MicroPython du croquis Arduino [ReferenceXiaomi](/docs/software/arduino/reference/exemples/ble#referencexiaomi), qui décrit le principe et l'écran. Il ne fait pas partie de la bibliothèque : il est dans le dossier <LienSample id="ble/reference-xiaomi" /> du dépôt micropython-steami-sample, documenté dans la docstring de son `main.py`. Il tient en deux fichiers, `main.py` et `xiaomi_ble.py` : il n'a pas de bouton sur cette page. Le lancer depuis son dossier avec `mpremote mount . repl`, puis `import main` à l'invite : Ctrl-C l'arrête, Ctrl-] quitte (voir [Un programme sans fin avec mount](../../outils/mpremote/commandes.md#un-programme-sans-fin-avec-mount)).
