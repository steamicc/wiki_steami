---
title: Exemples WSEN-HIDS
sidebar_label: WSEN-HIDS (humidité, température)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore Würth Tetens WSENHIDS celsius -->

# Exemples WSEN-HIDS : capteur d'humidité et de température

Le WSEN-HIDS, de Würth Elektronik, mesure l'**humidité relative** de l'air et sa **température**. L'humidité relative, en %, compare la vapeur d'eau que contient l'air au maximum qu'il pourrait contenir à cette température : à 100 %, l'air est saturé et l'eau se dépose en gouttes. Le capteur est capacitif : une fine couche qui absorbe plus ou moins de vapeur d'eau change la capacité d'un petit condensateur, que le composant mesure et convertit lui-même en nombre.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Ses caractéristiques, sa fiche technique et son schéma (repère U13) sont sur la page [Capteur d'humidité et température — WSEN-HIDS](/docs/hardware/main-components/sensors/wsen-hids).

Le WSEN-HIDS n'est **pas monté sur la V1c** : le BME280 y mesure l'humidité et la température (voir [Révisions de la carte](/docs/hardware/revisions#capteurs-internes)). Sur une V1c, `humidity_alert.py` écrit `WSEN-HIDS not detected - check wiring and I2C address.` puis s'arrête ; les huit autres exemples s'arrêtent dès la création du driver, avant d'écrire quoi que ce soit : la console affiche une trace d'erreur (_traceback_) qui se termine par la ligne suivante, car aucun composant ne répond à l'adresse du capteur.

```text
WSENHIDSCommunicationError: Unable to read register 0x0F
```

Les exemples de cette page sont donc faits pour les **V1a et V1b** : le WSEN-HIDS équipe la V1b ; pour la V1a, il figure dans la nomenclature, mais son montage reste à confirmer. Les exemples du BME280 en sont les équivalents pour la V1c (voir [Température, humidité, pression](../capteurs/environnement)).

Ces exemples sont ceux de la bibliothèque micropython-steami-lib, dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/wsen-hids/examples`}><code>lib/wsen-hids/examples</code></a>, à la version <code>{micropython.version}</code> que suit ce wiki. Ils écrivent leurs messages en anglais. Ils n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne. La page [Température, humidité, pression](../capteurs/environnement) donne la façon la plus simple de lire l'humidité et la température, avec les classes `Humidity` et `Temperature` de la couche `steami`, qui marchent sur toutes les releases ; ici, les exemples utilisent directement le driver du composant.

Le driver fait partie du firmware MicroPython de la carte : chaque exemple a un bouton **Essayer sur la carte**, qui le lance sans rien installer (voir [Essayer le code MicroPython sur la carte](../essayer)). Cinq exemples s'arrêtent d'eux-mêmes ; [`humidity_alert.py`](#humidityalert), [`comfort_monitor.py`](#comfort_monitor), [`data_logger.py`](#datalogger) et [`low_power_sampling.py`](#lowpowersampling) tournent jusqu'à un clic sur **Arrêter**, qui les interrompt comme Ctrl-C dans le REPL, puis redémarre MicroPython. `data_logger.py` demande en plus une confirmation, car il écrit dans le fichier du disque USB de la carte.

## Le driver en bref

Les neuf exemples n'utilisent que quelques fonctions de la classe `WSEN_HIDS`. Comme en Arduino, deux façons de mesurer coexistent : [`continuous_mode.py`](#basicreader) et [`humidity_alert.py`](#humidityalert) laissent le capteur mesurer en continu ; les autres le laissent en veille et le réveillent pour une seule mesure à la fois, avec `read_one_shot()`.

- `WSEN_HIDS(I2C(1))` crée le driver sur le [bus I²C interne](../communication#bus-interne-i2c1) de la carte, où le capteur répond à l'adresse `0x5F`. La création lit le registre d'identité du capteur (`WHO_AM_I`), qui vaut toujours `0xBC` sur un WSEN-HIDS ; si la valeur lue est différente, elle lève `WSENHIDSDeviceIDError`, et si aucun composant ne répond, `WSENHIDSCommunicationError`. Ces erreurs du driver sont des `OSError` : c'est ce que `humidity_alert.py` intercepte avec `except OSError`.
- La création efface ensuite les commandes en cours (mesure unique, chauffage intégré) et met le capteur en veille : le capteur a sa propre alimentation et n'est redémarré ni par le bouton **Arrêter** ni par le bouton **Reset**, il pourrait donc garder les réglages du programme précédent. Elle règle la moyenne interne, active le blocage des registres de sortie pendant une lecture (_Block Data Update_ : les deux octets d'une valeur viennent toujours de la même mesure), puis lit la calibration d'usine du capteur (voir plus bas).
- `set_continuous(WSEN_HIDS.ODR_1_HZ)` réveille le capteur et lui fait mesurer tout seul, une fois par seconde. Le driver propose aussi 7 et 12,5 mesures par seconde (`WSEN_HIDS.ODR_7_HZ`, `WSEN_HIDS.ODR_12_5_HZ`) ; toute autre valeur lève `ValueError`.
- `data_ready()` lit le registre d'état du capteur et n'est vrai que si ses deux indicateurs, nouvelle humidité et nouvelle température, sont levés.
- `read()` renvoie le couple `(humidité, température)`, en % et en °C, dans cet ordre : c'est l'ordre inverse des champs du croquis Arduino. Les deux valeurs sont lues en une fois et viennent de la même mesure. Si le capteur mesure en continu, `read()` lit sa dernière mesure, sans attendre ; sinon, il fait une mesure comme `read_one_shot()`.
- `read_one_shot()` fait une seule mesure et remet le capteur dans l'état où il l'a trouvé. Il lit d'abord les registres de sortie, pour qu'une ancienne mesure restée non lue ne passe pas pour la nouvelle, met le capteur en mesure continue à 12,5 mesures par seconde, attend une mesure et la lit, puis remet le registre de commande comme avant : après la création du driver, le capteur retourne en veille. Si aucune mesure n'arrive en 200 ms, il lève `WSENHIDSTimeoutError` ; contrairement au driver Arduino, il ne renvoie pas `nan`. Le capteur a pourtant une commande de mesure unique (_one-shot_), mais elle ne produit aucune mesure sur les cartes V1a et V1b (voir [micropython-steami-lib#425](https://github.com/steamicc/micropython-steami-lib/issues/425)) : `read_one_shot()` ne s'en sert pas.
- `enable_heater(True)` allume le **chauffage intégré** du capteur, `enable_heater(False)` l'éteint ; les autres bits du même registre ne changent pas.
- `power_on()` réveille le capteur, puis réécrit la moyenne et le blocage des registres et relit la calibration d'usine ; `power_off()` le remet en veille. Réveillé par `power_on()` seul, le capteur ne mesure rien : il attend une commande.

Le capteur ne donne pas directement des °C et des % : il donne des nombres bruts. Chaque WSEN-HIDS garde en mémoire deux points de référence pour l'humidité et deux pour la température, mesurés en usine. La création du driver les lit, et chaque lecture convertit le nombre brut en traçant une droite entre ces deux points. L'humidité ainsi calculée est ramenée entre 0 et 100 %.

Deux points comptent pour comprendre les exemples :

- La moyenne réglée par la création du driver est celle du démarrage du capteur : d'après les commentaires du driver, chaque valeur donnée est la moyenne de 16 mesures internes pour la température et de 32 pour l'humidité. Le driver permet de la changer (`set_average()`), mais les exemples ne le font pas.
- Un driver créé dans le programme n'applique pas la calibration de température enregistrée dans la zone de configuration du DAPLink, contrairement à la classe `Temperature` (voir [Une calibration appliquée sans rien faire](../stockage#une-calibration-appliquée-sans-rien-faire)). Le driver permet d'ajouter un décalage (`set_temp_offset()`) ou une correction sur deux points (`calibrate_temperature()`), que les exemples n'utilisent pas.

## `continuous_mode.py` {#basicreader}

**Ce qu'on observe** : la console écrit dix mesures, environ une par seconde, chacune sur deux lignes suivies d'une ligne vide, par exemple `Humidity: 46.30 %RH` puis `Temperature: 22.41 °C`. Le programme s'arrête ensuite. En soufflant doucement sur la carte pendant ces dix secondes, l'humidité affichée monte nettement.

```python file=.external/micropython-steami-lib/lib/wsen-hids/examples/continuous_mode.py

```

**Comment ça marche** : c'est le pendant du croquis Arduino [BasicReader](../../arduino/exemples/wsen-hids#basicreader), limité à dix lectures. `set_continuous(WSEN_HIDS.ODR_1_HZ)` fait mesurer le capteur tout seul, une fois par seconde ; chaque `read()` lit alors sa dernière mesure, sans attendre, puis `sleep(1)` attend une seconde.

Contrairement à BasicReader, le programme ne demande pas si une nouvelle mesure est prête (`data_ready()`) : il lit au rythme de sa propre pause, qui n'est pas calée sur celui du capteur. La première lecture a lieu juste après `set_continuous()`, avant la première mesure : elle peut donc donner une mesure faite avant le lancement, ou des valeurs sans rapport avec l'air de la pièce. [`humidity_alert.py`](#humidityalert) montre la lecture calée sur `data_ready()`.

Le programme ne remet pas le capteur en veille : il continue à mesurer une fois par seconde après la fin, jusqu'à la prochaine création du driver.

## `humidity_alert.py` {#humidityalert}

**Ce qu'on observe** : la console écrit `Humidity alert started.`, puis, environ une fois par seconde, la température et l'humidité, par exemple `T = 22.41 C  |  H = 46.3 %`. Quand l'humidité dépasse 70 %, par exemple en soufflant de près sur la carte, la console écrit en plus `Warning: humidity too high (mold risk).` et le buzzer fait deux bips ; il recommence à chaque ligne affichée, tant que l'humidité reste au-dessus de 70 %.

```python file=.external/micropython-steami-lib/lib/wsen-hids/examples/humidity_alert.py

```

**Comment ça marche** : c'est le portage du croquis Arduino [HumidityAlert](../../arduino/exemples/wsen-hids#humidityalert). La création du driver est entourée de `try` : si elle échoue, le programme écrit `WSEN-HIDS not detected - check wiring and I2C address.` et s'arrête avec `raise SystemExit`. Le commentaire `Update the I2C bus number and pins to match your board` vise d'autres cartes : sur la STeaMi, `I2C(1)` est le bon bus.

Le capteur mesure en continu, une fois par seconde. Dans la boucle, tant que `data_ready()` est faux, le programme attend 10 ms et redemande. Quand une mesure est prête, il la lit avec `read()`, l'affiche, la compare à `HUMIDITY_THRESHOLD`, puis attend une seconde avec `sleep_ms(1000)` : à son retour, la mesure suivante est prête ou sur le point de l'être, et l'attente par pas de 10 ms ne couvre que ce reste. Le code voit au-dessus de 70 % un risque de moisissures : dans une pièce où l'air reste longtemps aussi humide, l'eau peut se déposer sur les murs froids.

`buzz_alert()` joue deux bips de 200 ms à 1500 Hz avec `tone()` de la couche `steami` (voir [Buzzer](../io#buzzer)). `tone(1500, 200)` lance un bip qui s'arrête tout seul, sans bloquer le programme : c'est le `sleep_ms(300)` qui sépare les deux bips, avec 100 ms de silence entre eux. Ce délai s'ajoute à la pause de la boucle : pendant l'alerte, une ligne s'affiche toutes les 1,3 s environ.

**Arrêter** interrompt la boucle (`KeyboardInterrupt`). Le bloc `finally` coupe alors le buzzer avec `no_tone()` et remet le capteur en veille avec `power_off()`.

## `comfort_monitor.py` {#comfort_monitor}

**Ce qu'on observe** : toutes les deux secondes environ, la console écrit l'humidité, la température et un verdict sur le confort, sur trois lignes suivies d'une ligne vide, par exemple `Humidity: 46.30 %RH`, `Temperature: 22.41 °C` puis `Comfort: Comfortable`. Le verdict est l'un de `Dry`, `Comfortable` ou `Humid`.

```python file=.external/micropython-steami-lib/lib/wsen-hids/examples/comfort_monitor.py

```

**Comment ça marche** : à chaque tour, `read_one_shot()` réveille le capteur pour une mesure, puis le remet en veille ; `sleep_ms(2000)` attend ensuite deux secondes. `comfort_label()` ne regarde que l'humidité : en dessous de 30 %, l'air est jugé sec (`Dry`) ; de 30 à 60 %, limites comprises, confortable (`Comfortable`) ; au-dessus de 60 %, humide (`Humid`). La température est affichée, mais ne compte pas dans le verdict.

Le croquis Arduino le plus proche, [ComfortZone](../../arduino/exemples/wsen-hids#comfortzone), fait un autre choix : il tient compte de la température d'abord (de 18 à 26 °C), puis de l'humidité, avec une borne haute à 65 %.

## `dew_point.py` {#dew_point}

**Ce qu'on observe** : la console écrit une seule fois l'humidité, la température et le **point de rosée**, sur trois lignes, par exemple `Humidity: 50.00 %RH`, `Temperature: 20.00 °C` puis `Dew point: 9.26 °C`, et le programme s'arrête.

```python file=.external/micropython-steami-lib/lib/wsen-hids/examples/dew_point.py

```

**Comment ça marche** : le point de rosée est la température à laquelle il faudrait refroidir l'air pour qu'il soit saturé : toute surface plus froide que lui se couvre de buée. Avec 50 % d'humidité à 20 °C, il vaut environ 9 °C : un verre sorti du réfrigérateur s'embue, une bouteille à température ambiante non.

Le capteur ne mesure pas le point de rosée : `dew_point_celsius()` le calcule à partir de la température `T` (en °C) et de l'humidité `RH` (en %), avec la formule de Magnus et les coefficients `a = 17,62` et `b = 243,12 °C` :

- `γ = a × T / (b + T) + ln(RH / 100)`
- `Td = b × γ / (a − γ)`

Le logarithme n'existe pas pour une humidité nulle : le programme remplace toute humidité inférieure à 0,01 % par 0,01 % avant le calcul.

Le croquis Arduino le plus proche, [DewPointMonitor](../../arduino/exemples/wsen-hids#dewpointmonitor), refait le calcul chaque seconde et prévient quand l'air approche de la saturation. Il prend d'autres coefficients (17,27 et 237,7 °C, ceux de Magnus-Tetens) : les deux points de rosée diffèrent de quelques centièmes de degré dans une pièce ordinaire.

## `humidity_temperature.py` {#humiditytemperature}

**Ce qu'on observe** : la console écrit une seule fois l'humidité puis la température, sur deux lignes, par exemple `Humidity: 46.30 %RH` puis `Temperature: 22.41 °C`, et le programme s'arrête.

```python file=.external/micropython-steami-lib/lib/wsen-hids/examples/humidity_temperature.py

```

**Comment ça marche** : c'est le plus court des exemples, celui par lequel commencer, et l'équivalent du croquis Arduino [HumidityTemperature](../../arduino/exemples/wsen-hids#humiditytemperature). La création du driver vérifie le capteur et le laisse en veille, puis `read_one_shot()` le réveille, attend une mesure, la lit et le remet en veille. Le couple renvoyé est défait en deux variables, `humidity` et `temperature`, dans cet ordre.

Le `.2f` de `"{:.2f}"` fixe le nombre de chiffres après la virgule : les deux valeurs s'affichent au centième. Ces chiffres ne disent rien de la précision du capteur. Si aucune mesure n'arrive, le programme s'arrête sur l'erreur `WSENHIDSTimeoutError: One-shot measurement timeout`.

## `one_shot_mode.py` {#oneshotmode}

**Ce qu'on observe** : la console écrit dix mesures, environ une par seconde, chacune sur deux lignes suivies d'une ligne vide, par exemple `Humidity: 46.30 %RH` puis `Temperature: 22.41 °C`. Après la dixième, le programme s'arrête.

```python file=.external/micropython-steami-lib/lib/wsen-hids/examples/one_shot_mode.py

```

**Comment ça marche** : c'est `humidity_temperature.py` répété dix fois, comme le croquis Arduino [OneShotMode](../../arduino/exemples/wsen-hids#oneshotmode). Chaque tour appelle `read_one_shot()`, affiche la mesure, puis attend une seconde avec `sleep(1)`. Le temps de la mesure s'ajoute à cette pause : l'intervalle entre deux mesures est un peu plus long qu'une seconde.

La différence avec [`continuous_mode.py`](#basicreader) tient à l'état du capteur entre deux mesures. `continuous_mode.py` le laisse mesurer tout seul, une fois par seconde, et lit sa dernière mesure. Ici, le capteur reste en veille et ne mesure que quand le programme le lui demande : c'est le **mode mesure unique** (_one-shot_) du nom de l'exemple. Le driver l'obtient sans la commande de mesure unique du capteur, qui ne marche pas sur la carte (voir [Le driver en bref](#le-driver-en-bref)).

## `heater_demo.py` {#heaterdemo}

**Ce qu'on observe** : la console écrit `Before heater:` et une première mesure, puis `Heater ON...` ; une seconde plus tard, `Heater OFF`, puis `After heater:` et la seconde mesure. Elle termine par l'écart entre les deux mesures, sur les lignes `Delta humidity:` (en %RH) et `Delta temperature:` (en °C) : la température devrait monter et l'humidité baisser, l'écart de température est donc positif, celui d'humidité négatif. L'effet est fort : sur une V1b, la température est passée de 26 °C à 49 °C, et l'humidité est tombée à `0.00 %RH`, la plus petite valeur que renvoie le driver. Le programme s'arrête ensuite.

```python file=.external/micropython-steami-lib/lib/wsen-hids/examples/heater_demo.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [HeaterDemo](../../arduino/exemples/wsen-hids#heaterdemo). Le WSEN-HIDS contient un élément chauffant intégré. Il sert à sécher le capteur après un passage dans un air saturé : de l'eau déposée sur la couche sensible fausse la mesure jusqu'à ce qu'elle s'évapore. L'exemple fait une mesure avec `read_one_shot()`, allume le chauffage avec `enable_heater(True)`, attend une seconde avec `sleep_ms(1000)`, puis refait une mesure, chauffage encore allumé. Il éteint ensuite le chauffage avec `enable_heater(False)`, affiche la seconde mesure et calcule les écarts. `Heater OFF` s'écrit avant `After heater:`, mais la seconde mesure a bien été faite chauffage allumé.

La température mesurée monte parce que le capteur chauffe. L'humidité baisse pour la raison donnée en haut de cette page : l'humidité relative compare la vapeur d'eau de l'air au maximum qu'il pourrait contenir **à cette température**. L'air qui touche le capteur réchauffé contient autant de vapeur qu'avant, mais il pourrait en contenir davantage : son humidité relative baisse. Aucune des deux valeurs mesurées pendant le chauffage n'est celle de la pièce.

Le capteur n'est redémarré ni par **Arrêter** ni par **Reset** : juste après un premier essai, il est peut-être encore chaud, et la mesure `Before heater:` l'est aussi. Attendre un moment avant de relancer l'exemple. Si le programme est arrêté pendant la seconde de chauffage, le chauffage reste allumé jusqu'à la prochaine création du driver, qui l'éteint (voir [Le driver en bref](#le-driver-en-bref)) : lancer par exemple [`humidity_temperature.py`](#humiditytemperature).

## `data_logger.py` {#datalogger}

**Ce qu'on observe** : la console écrit l'en-tête `timestamp,humidity,temperature`, puis, toutes les 5 secondes environ, une ligne de mesure, par exemple `0,45.12,23.48` puis `5,45.20,23.47` : le nombre de secondes depuis le démarrage, l'humidité en % et la température en °C. L'en-tête et chacune de ces lignes sont aussi ajoutés au fichier **DATA.CSV** du lecteur **STEAMI**.

Cet exemple demande deux composants : le WSEN-HIDS, présent sur la V1b (et peut-être la V1a), et la liaison I²C avec le DAPLink, dont la présence sur la V1a n'est pas établie (voir les [exemples DAPLINK_FLASH en Arduino](../../arduino/exemples/daplink-flash)). Il n'a donc de chances de fonctionner que sur une V1b, sans que cela ait été vérifié. Si le DAPLink ne répond pas, le programme s'arrête sur une erreur `OSError` avant d'écrire l'en-tête. Sur une V1c, il s'arrête avant, faute de WSEN-HIDS, sans toucher au fichier.

```python file=.external/micropython-steami-lib/lib/wsen-hids/examples/data_logger.py confirm="Renomme DATA.CSV le fichier du disque USB de la carte, puis y ajoute un en-tête et une ligne toutes les 5 secondes dans la mémoire flash externe, jusqu'à l'arrêt du programme ; les lignes déjà écrites restent"

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [DataLogger](../../arduino/exemples/wsen-hids#datalogger). Le fichier est celui que le DAPLink garde dans sa mémoire flash externe et montre sur le lecteur **STEAMI** (voir [Le fichier du disque USB](../stockage#le-fichier-du-disque-usb)). L'exemple le pilote avec les drivers `daplink_bridge` et `daplink_flash`, créés sur le même bus I²C que le capteur.

`set_filename("DATA", "CSV")` nomme le fichier **DATA.CSV** à chaque lancement, même s'il avait déjà un autre nom. Changer le nom n'efface pas le contenu : si un autre programme a déjà écrit dans le fichier, ses lignes restent au début, sous le nouveau nom. Le programme écrit ensuite l'en-tête `timestamp,humidity,temperature`, les noms des trois colonnes, sur la console et dans le fichier, à chaque lancement : contrairement au croquis Arduino, il ne vérifie pas que le fichier est vide. Chaque lancement ajoute donc ses lignes à la suite des précédentes, après un nouvel en-tête.

Dans la boucle, `read_one_shot()` fait une mesure, `ticks_diff()` calcule les millisecondes écoulées depuis le départ, divisées par 1000 sans reste pour donner des secondes entières, et la même ligne est écrite sur la console et ajoutée au fichier avec `write_line()`, qui ajoute le retour à la ligne. Puis `sleep_ms(5000)` attend 5 secondes : avec le temps de la mesure et de l'écriture, l'intervalle entre deux lignes est un peu plus long, et le compteur saute parfois d'une seconde de plus. Si le DAPLink signale une erreur d'écriture, `write_line()` lève une `OSError` qui arrête le programme.

La constante `ERASE_FLASH_ON_START` vaut `False` : l'exemple n'efface jamais le fichier. Mise à `True`, elle fait appeler `clear_flash()` au démarrage, qui efface **tout** le contenu du fichier, puis écrire `Flash erased.` : copier d'abord sur l'ordinateur ce qui doit être gardé. Après **Arrêter**, les lignes déjà écrites restent dans le fichier.

Pour lire le fichier, le lecteur **STEAMI** ne montre les lignes ajoutées qu'après un redémarrage du DAPLink : débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher ; le bouton **Reset** ne suffit pas (voir [Écrire dans le fichier](../stockage#écrire-dans-le-fichier)). Le fichier s'ouvre ensuite avec un éditeur de texte ou un tableur.

## `low_power_sampling.py` {#lowpowersampling}

**Ce qu'on observe** : toutes les 10 secondes environ, la console écrit l'humidité, la température, la mémoire libre et la durée de la mesure, sur quatre lignes suivies d'une ligne vide, par exemple `Humidity:    46.30 %RH`, `Temperature: 22.41 C`, `Free RAM:` suivi d'un nombre d'octets, puis `Measurement:` suivi de la durée en millisecondes.

```python file=.external/micropython-steami-lib/lib/wsen-hids/examples/low_power_sampling.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [LowPowerSampling](../../arduino/exemples/wsen-hids#lowpowersampling), avec en plus la mémoire libre. Un capteur qui mesure en continu consomme en permanence ; un capteur en veille presque rien. Pour une carte qui fonctionne sur batterie, l'exemple ne réveille donc le capteur que le temps d'une mesure : à chaque tour, `power_on()` le réveille, `read_one_shot()` fait la mesure et `power_off()` le remet en veille. `ticks_ms()`, lu avant et après, donne la durée de ces trois étapes, calculée par `ticks_diff()`. Puis `sleep(10)` attend 10 secondes.

Cette durée comprend surtout l'attente de la mesure par `read_one_shot()`, et aussi la relecture de la calibration d'usine par `power_on()`. Si aucune mesure n'arrive en 200 ms, `read_one_shot()` lève `WSENHIDSTimeoutError` et le programme s'arrête.

`gc.collect()`, au début de chaque tour, libère la mémoire que le programme n'utilise plus ; `gc.mem_free()` donne ensuite le nombre d'octets libres pour les programmes MicroPython. Un nombre stable d'un tour à l'autre montre que la boucle ne garde pas de mémoire. Le commentaire en tête de l'exemple demande un firmware MicroPython v0.1.0 ou plus récent, pour une correction du cycle `power_off()` / `power_on()`.

`read_one_shot()` remet déjà le capteur dans l'état où il l'a trouvé : sans `power_on()` ni `power_off()`, il finirait aussi en veille. Les deux appels rendent le réveil et la mise en veille visibles dans le code. Seul le capteur est mis en veille : pendant `sleep(10)`, le microcontrôleur reste éveillé, et l'exemple ne le met pas en sommeil.
