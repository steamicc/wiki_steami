---
title: Exemples WSEN-HIDS
sidebar_label: WSEN-HIDS (humidité)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

# Exemples WSEN-HIDS : capteur d'humidité et de température

Le WSEN-HIDS, de Wurth Elektronik, mesure l'**humidité relative** de l'air et sa **température**. L'humidité relative, en %, compare la vapeur d'eau que contient l'air au maximum qu'il pourrait contenir à cette température : à 100 %, l'air est saturé et l'eau se dépose en gouttes. Le capteur est capacitif : une fine couche qui absorbe plus ou moins de vapeur d'eau change la capacité d'un petit condensateur, que le composant mesure et convertit lui-même en nombre.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Ses caractéristiques, sa fiche technique et son schéma (repère U13) sont sur la page [Capteur d'humidité et température — WSEN-HIDS](/docs/hardware/main-components/sensors/wsen-hids).

Le WSEN-HIDS équipe la **V1b**. Pour la V1a, il figure dans la nomenclature, mais son montage reste à confirmer. Il est retiré sur la **V1c**, où le BME280 mesure l'humidité et la température (voir [Révisions de la carte](/docs/hardware/revisions#capteurs-internes)). Sur une V1c, les neuf exemples de cette page ne trouvent pas le capteur : ils écrivent `WSEN-HIDS not detected — check wiring and I2C address.` au démarrage, puis ne font plus rien (la console reste vide si elle s'est ouverte après ce message). Les exemples **STeaMi → BME280** en sont les équivalents pour la V1c ; trois portent les mêmes noms (**BasicReader**, **ComfortZone**, **DewPointMonitor**).

Ces exemples sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → WSEN-HIDS** de l'Arduino IDE. Ils écrivent leurs messages en anglais. Ils n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne. La page [Capteurs](../capteurs/environnement) donne la façon la plus simple de lire l'humidité et la température, avec les classes `SteamiHumidity` et `SteamiTemperature`, qui marchent sur les trois releases ; ici, les exemples utilisent directement le driver du composant.

## Le driver en bref

Les neuf exemples n'utilisent que quelques fonctions du driver `SteamiWsenHids`. Les quatre premiers, de [BasicReader](#basicreader) à [DewPointMonitor](#dewpointmonitor), suivent le même schéma et laissent le capteur mesurer en continu ; les cinq suivants le laissent en veille et le réveillent pour une seule mesure à la fois, avec `readOneShot()` :

- `SteamiWsenHids sensor(Steami.wire());` crée le driver sur le [bus I²C interne](../installation#le-bus-ic-interne) de la carte, où le capteur répond à l'adresse `0x5F`.
- `begin()` lit le registre d'identité du capteur (`WHO_AM_I`), qui vaut toujours `0xBC` sur un WSEN-HIDS. Si la valeur lue est différente, par exemple parce qu'aucun composant ne répond, `begin()` renvoie `false` et les exemples écrivent `WSEN-HIDS not detected — check wiring and I2C address.` puis attendent sans fin. Sinon, `begin()` remet la moyenne interne à sa valeur par défaut et efface les commandes en cours (mesure unique, chauffage intégré) : le capteur a sa propre alimentation et n'est pas redémarré avec le microcontrôleur, il pourrait donc garder les réglages du programme précédent. Il lit ensuite la calibration d'usine du capteur (voir plus bas), puis le met en veille.
- `deviceId()` renvoie la valeur de ce registre d'identité, `0xBC`.
- `setContinuous(WSEN_HIDS_ODR_1_HZ)` réveille le capteur et lui fait mesurer tout seul, une fois par seconde. Le driver propose aussi 7 et 12,5 mesures par seconde (`WSEN_HIDS_ODR_7_HZ`, `WSEN_HIDS_ODR_12_5_HZ`). Il active en même temps le blocage des registres de sortie pendant une lecture (_Block Data Update_) : les deux octets d'une valeur viennent toujours de la même mesure.
- `dataReady()` lit le registre d'état du capteur et n'est vrai que si ses deux indicateurs, nouvelle humidité et nouvelle température, sont levés.
- `read()` lit l'humidité puis la température, l'une après l'autre, et les renvoie ensemble : `reading.temperature` en °C, `reading.humidity` en %. Si le capteur est en veille, `read()` le réveille d'abord à 12,5 mesures par seconde et attend une mesure, jusqu'à 200 ms ; si rien n'arrive, il renvoie `NAN` pour les deux valeurs. Dans les quatre premiers exemples, le capteur mesure déjà, et `read()` lit directement ses registres.
- `readOneShot()` fait une seule mesure et remet le capteur dans l'état où il l'a trouvé. Elle lit d'abord les registres de sortie, pour qu'une ancienne mesure restée non lue ne passe pas pour la nouvelle, met le capteur en mesure continue à 12,5 mesures par seconde, attend une mesure (200 ms au plus) et la lit, puis remet le registre de commande comme avant : après `begin()`, le capteur retourne en veille. Elle renvoie les mêmes champs que `read()`, et `NAN` pour les deux si aucune mesure n'arrive. Le capteur a pourtant une commande de mesure unique (_one-shot_), mais elle ne produit aucune mesure sur les cartes V1a et V1b (voir [micropython-steami-lib#425](https://github.com/steamicc/micropython-steami-lib/issues/425)) : le driver ne s'en sert pas.
- `enableHeater(true)` allume le **chauffage intégré** du capteur, `enableHeater(false)` l'éteint ; les autres réglages du même registre ne changent pas. D'après le driver, le chauffage réchauffe le capteur de plusieurs degrés : il faut l'éteindre et laisser le capteur refroidir avant de se fier aux mesures suivantes.
- `powerOn()` réveille le capteur et `powerOff()` le remet en veille. Réveillé par `powerOn()` seul après `begin()`, le capteur ne mesure rien : il attend une commande.

Le capteur ne donne pas directement des °C et des % : il donne des nombres bruts. Chaque WSEN-HIDS garde en mémoire deux points de référence pour l'humidité et deux pour la température, mesurés en usine. `begin()` les lit, et `read()` comme `readOneShot()` convertissent chaque nombre brut en traçant une droite entre ces deux points. L'humidité ainsi calculée est ramenée entre 0 et 100 %.

Deux points comptent pour comprendre les exemples :

- La moyenne remise par `begin()` est celle du démarrage du capteur : d'après le driver, chaque valeur donnée est la moyenne de 16 mesures internes pour la température et de 32 pour l'humidité. Le driver permet de la changer (`setAveraging()`), mais les exemples ne le font pas.
- Les exemples lisent la mesure du capteur sans la calibration de la température enregistrée dans la zone de configuration du DAPLink, contrairement à `SteamiTemperature` (voir [Capteurs](../capteurs/environnement)). Le driver permet d'ajouter un décalage (`setTemperatureOffset()`) ou une correction sur deux points (`calibrateTemperature()`), que les exemples n'utilisent pas non plus.

## BasicReader {#basicreader}

**Ce qu'on observe** : la console écrit `WSEN-HIDS detected (WHO_AM_I = 0xBC)` au démarrage (cette ligne manque si la console s'est ouverte après), puis, environ une fois par seconde, la température et l'humidité, par exemple `T = 22.41 C  |  H = 46.3 %`. En soufflant doucement sur la carte, l'humidité affichée monte nettement, puis redescend peu à peu.

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/BasicReader/BasicReader.ino

```

**Comment ça marche** : c'est le squelette des quatre premiers exemples. Dans `setup()`, `begin()` vérifie le capteur, `deviceId()` affiche son identité, et `setContinuous(WSEN_HIDS_ODR_1_HZ)` le met en mesure continue, une fois par seconde. Dans `loop()`, le programme demande toutes les 10 ms si une mesure est prête ; quand c'est le cas, il la lit avec `read()`, l'affiche, puis attend une seconde. Cette pause est calée sur le rythme du capteur : selon que la mesure suivante est déjà prête ou non, le test `dataReady()` est vrai tout de suite ou après quelques tours de 10 ms. La console reçoit ainsi une ligne par seconde environ.

`read()` lit les deux grandeurs l'une après l'autre, juste après la même attente : elles viennent en pratique de la même mesure. `temperature()` puis `humidity()` referaient chacune une lecture complète des deux grandeurs (capteur en veille, seul le premier appel le réveille et attend une mesure ; le second trouve le capteur déjà en marche et lit ses registres tout de suite).

<EssayerExemple id="WSEN-HIDS/BasicReader" />

## HumidityAlert {#humidityalert}

**Ce qu'on observe** : la console écrit `Humidity alert started.`, puis, environ une fois par seconde, la température et l'humidité. Quand l'humidité dépasse 70 %, par exemple en soufflant de près sur la carte, la console écrit en plus `Warning: humidity too high (mold risk).` et le buzzer fait deux bips ; il recommence à chaque ligne affichée, tant que l'humidité reste au-dessus de 70 %.

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/HumidityAlert/HumidityAlert.ino

```

**Comment ça marche** : c'est BasicReader avec un seuil. À chaque lecture, le programme compare l'humidité à `HUMIDITY_THRESHOLD` (bipe si `humidity > 70`). Le code y voit un risque de moisissures : dans une pièce où l'air reste longtemps aussi humide, l'eau peut se déposer sur les murs froids.

`buzzAlert()` joue deux bips de 200 ms à 1500 Hz. `tone(SPEAKER, 1500, 200)` lance un bip qui s'arrête tout seul, sans bloquer le programme (voir [Jouer un son](../premiers-programmes#jouer-un-son)) : c'est le `delay(300)` qui sépare les deux bips, avec 100 ms de silence entre eux. Ce délai s'ajoute au `delay(1000)` de la boucle : pendant l'alerte, une ligne s'affiche toutes les 1,3 s environ.

<EssayerExemple id="WSEN-HIDS/HumidityAlert" />

## ComfortZone {#comfortzone}

**Ce qu'on observe** : la console écrit `Comfort zone monitor started.`, puis, environ une fois par seconde, la mesure suivie d'un verdict sur la pièce, par exemple `T = 22.41 C  |  H = 46.3 %  ->  Comfortable`. Le verdict est l'un de `Comfortable`, `Too cold`, `Too hot`, `Too dry` ou `Too humid`.

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/ComfortZone/ComfortZone.ino

```

**Comment ça marche** : le capteur ne donne que deux nombres ; c'est `classifyComfort()` qui les place dans une zone de confort, un rectangle de températures et d'humidités jugées agréables à l'intérieur : de 18 à 26 °C et de 30 à 65 % d'humidité, limites comprises. Ces bornes sont celles choisies par l'exemple pour une pièce de climat tempéré.

La fonction ne donne qu'un verdict, et l'ordre des tests compte : la température est testée en premier. À 15 °C et 80 % d'humidité, le verdict est `Too cold`, sans mention de l'humidité. `Too dry` ou `Too humid` n'apparaissent que si la température est dans la zone.

<EssayerExemple id="WSEN-HIDS/ComfortZone" />

## DewPointMonitor {#dewpointmonitor}

**Ce qu'on observe** : la console écrit `Dew point monitor started.`, puis, environ une fois par seconde, la température, l'humidité et le **point de rosée**, par exemple `T = 20.00 C  |  H = 50.0 %  |  Td = 9.25 C`. Quand l'air est presque saturé, la console écrit en plus `Condensation risk is high.` et le buzzer fait un bip court, à chaque ligne affichée.

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/DewPointMonitor/DewPointMonitor.ino

```

**Comment ça marche** : le point de rosée `Td` est la température à laquelle il faudrait refroidir l'air pour qu'il soit saturé : toute surface plus froide que lui se couvre de buée. Avec 50 % d'humidité à 20 °C, il vaut environ 9 °C : un verre sorti du réfrigérateur s'embue, une bouteille à température ambiante non.

Le capteur ne mesure pas le point de rosée : `computeDewPoint()` le calcule à partir de la température `T` (en °C) et de l'humidité `RH` (en %), avec l'approximation de Magnus-Tetens :

- `γ = 17,27 × T / (237,7 + T) + ln(RH / 100)`
- `Td = 237,7 × γ / (17,27 − γ)`

Le logarithme n'existe pas pour une humidité nulle : le programme remplace toute humidité inférieure à 0,001 % par 0,001 % avant le calcul.

L'alerte se déclenche quand l'écart `T − Td` passe sous 2 °C : l'air est alors si près de la saturation qu'une surface à peine plus froide que lui, comme une vitre, se couvre de buée. D'après la formule, cela correspond à une humidité d'environ 88 % entre 15 et 25 °C : bien plus que le seuil de [HumidityAlert](#humidityalert). Le bip, `tone(SPEAKER, 2000, 150)`, dure 150 ms à 2000 Hz.

<EssayerExemple id="WSEN-HIDS/DewPointMonitor" />

## HumidityTemperature {#humiditytemperature}

**Ce qu'on observe** : la console écrit une seule fois l'humidité puis la température, sur deux lignes, par exemple `Humidity: 46.30 %RH` puis `Temperature: 22.41 C`, et plus rien ensuite. Si la console s'est ouverte après ces deux lignes, elle reste vide : appuyer sur le bouton Reset de la carte une fois la console ouverte refait la mesure.

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/HumidityTemperature/HumidityTemperature.ino

```

**Comment ça marche** : c'est le plus court des exemples, celui par lequel commencer. Tout se passe dans `setup()` : `begin()` vérifie le capteur et le laisse en veille, puis `readOneShot()` le réveille, attend une mesure, la lit et le remet en veille. `loop()` est vide : le programme ne mesure qu'une fois par démarrage.

Le `2` de `Serial.print(reading.humidity, 2)` fixe le nombre de chiffres après la virgule : les deux valeurs s'affichent au centième. Ces chiffres ne disent rien de la précision du capteur. Si aucune mesure n'arrive, les deux valeurs s'affichent `nan` (_not a number_).

<EssayerExemple id="WSEN-HIDS/HumidityTemperature" />

## OneShotMode {#oneshotmode}

**Ce qu'on observe** : la console écrit dix mesures, environ une par seconde, chacune sur deux lignes suivies d'une ligne vide, par exemple `Humidity: 46.30 %RH` puis `Temperature: 22.41 C`. Après la dixième, elle n'écrit plus rien ; le bouton Reset relance une série.

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/OneShotMode/OneShotMode.ino

```

**Comment ça marche** : c'est HumidityTemperature répété dix fois, la constante `MEASUREMENTS`, dans une boucle `for` de `setup()`. Chaque tour appelle `readOneShot()`, affiche la mesure, puis attend une seconde avec `delay(1000)`. Le temps de la mesure s'ajoute à cette pause : l'intervalle entre deux mesures est un peu plus long qu'une seconde.

La différence avec [BasicReader](#basicreader) tient à l'état du capteur entre deux mesures. BasicReader le laisse mesurer tout seul, une fois par seconde, et lit la dernière mesure quand elle est prête. Ici, le capteur reste en veille et ne mesure que quand le programme le lui demande : c'est le **mode mesure unique** (_one-shot_) du nom de l'exemple. Le driver l'obtient sans la commande de mesure unique du capteur, qui ne marche pas sur la carte (voir [Le driver en bref](#le-driver-en-bref)).

<EssayerExemple id="WSEN-HIDS/OneShotMode" />

## HeaterDemo {#heaterdemo}

**Ce qu'on observe** : la console écrit `Before heater:` et une première mesure, puis `Heater ON...` ; une seconde plus tard, `Heater OFF`, puis `After heater:` et la seconde mesure. Elle termine par l'écart entre les deux mesures, sur les lignes `Delta humidity:` (en %RH) et `Delta temperature:` (en °C) : la température doit monter et l'humidité baisser, l'écart de température est donc positif, celui d'humidité négatif. L'exemple ne s'exécute qu'une fois par démarrage.

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/HeaterDemo/HeaterDemo.ino

```

**Comment ça marche** : le WSEN-HIDS contient un élément chauffant intégré. Elle sert à sécher le capteur après un passage dans un air saturé : de l'eau déposée sur la couche sensible fausse la mesure jusqu'à ce qu'elle s'évapore. L'exemple fait une mesure avec `readOneShot()`, allume le chauffage avec `enableHeater(true)`, attend `HEATER_MS`, 1000 ms, puis refait une mesure, chauffage encore allumé. Il éteint ensuite le chauffage avec `enableHeater(false)`, affiche les deux mesures et calcule les écarts. `Heater OFF` s'écrit avant `After heater:`, mais la seconde mesure a bien été faite chauffage allumé.

La température mesurée monte parce que le capteur chauffe. L'humidité baisse pour la raison donnée en haut de cette page : l'humidité relative compare la vapeur d'eau de l'air au maximum qu'il pourrait contenir **à cette température**. L'air qui touche le capteur réchauffé contient autant de vapeur qu'avant, mais il pourrait en contenir davantage : son humidité relative baisse. Aucune des deux valeurs mesurées pendant le chauffage n'est celle de la pièce.

Le capteur n'est pas redémarré avec le microcontrôleur : juste après un appui sur Reset, il est peut-être encore chaud, et la mesure `Before heater:` l'est aussi. Attendre un moment avant de relancer l'exemple. Si le programme est interrompu chauffage allumé, le `begin()` du programme suivant qui utilise le driver l'éteint (voir [Le driver en bref](#le-driver-en-bref)).

<EssayerExemple id="WSEN-HIDS/HeaterDemo" />

## DataLogger {#datalogger}

**Ce qu'on observe** : la console écrit l'en-tête `timestamp,humidity,temperature`, puis, toutes les 5 secondes environ, une ligne de mesure, par exemple `0,45.12,23.48` puis `5,45.20,23.47` : le nombre de secondes depuis le démarrage, l'humidité en % et la température en °C. Chacune de ces lignes est aussi ajoutée au fichier **DATA.CSV** du lecteur **STEAMI**. Si l'écriture dans le fichier échoue, la console écrit en plus `Write failed (flash full?).`.

Cet exemple demande deux composants : le WSEN-HIDS, présent sur la V1b (et peut-être la V1a), et la liaison I²C avec le DAPLink, établie sur la V1c, non vérifiée sur la V1b, pas établie sur la V1a (voir [Exemples DAPLINK_FLASH](./daplink-flash)). Il n'a donc de chances de fonctionner que sur une V1b, sans que cela ait été vérifié. Si le DAPLink ne répond pas, la console écrit `DAPLink bridge not found.` et l'exemple ne fait plus rien. Sur une V1c, l'exemple s'arrête avant, faute de WSEN-HIDS, sans toucher au fichier.

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/DataLogger/DataLogger.ino

```

**Comment ça marche** : le fichier est celui que le DAPLink garde dans sa mémoire flash externe et montre sur le lecteur **STEAMI**. L'exemple le pilote avec les drivers `SteamiDaplinkBridge` et `SteamiDaplinkFlash`, décrits sur la page [Exemples DAPLINK_FLASH](./daplink-flash#le-driver-en-bref). `setup()` prépare le fichier :

1. **Le nom.** `setFilename("DATA", "CSV")` nomme le fichier **DATA.CSV** à chaque démarrage, même s'il avait déjà un autre nom. Changer le nom n'efface pas le contenu : si un autre programme a déjà écrit dans le fichier, par exemple [data_logger](./daplink-flash#data_logger), ses lignes restent au début, sous le nouveau nom. Si le nommage échoue, l'exemple écrit `Could not name the file.` et ne fait plus rien.
2. **L'en-tête.** Le fichier s'arrête au premier octet `0xFF` d'une flash effacée : `read(&first, 1)` lit un seul octet, et 0 octet lu signifie que le fichier est vide. Dans ce cas seulement, l'exemple y écrit l'en-tête `timestamp,humidity,temperature`, les noms des trois colonnes. Il l'écrit toujours sur la console.

Ensuite, `loop()` fait une mesure avec `readOneShot()`, calcule les secondes écoulées depuis la fin de `setup()` et fabrique la ligne avec `snprintf()`. La bibliothèque C utilisée par défaut (Newlib Nano) ne sait pas écrire un nombre à virgule avec `snprintf()` : `dtostrf()` transforme d'abord chaque valeur en texte, avec deux chiffres après la virgule. `writeLine()` ajoute la ligne au fichier ; l'exemple compare le nombre d'octets écrits à la longueur de la ligne plus un (le retour à la ligne) pour détecter un échec. Puis `delay(5000)` attend 5 secondes : avec le temps de la mesure et de l'écriture, l'intervalle entre deux lignes est un peu plus long.

La constante `ERASE_ON_START` vaut `false` : l'exemple n'efface jamais le fichier. Mise à `true`, elle fait appeler `clearFlash()` au démarrage, qui efface **toute** la mémoire du fichier (environ 20 secondes pour une mémoire pleine, d'après le commentaire de l'exemple) : copier d'abord sur l'ordinateur ce qui doit être gardé. Sans effacement, chaque démarrage ajoute ses lignes à la suite des précédentes, sans nouvel en-tête : une nouvelle série se reconnaît au compteur de secondes qui repart de 0. Avec un ancien firmware DAPLink qui ne sait pas relire le fichier, `read()` renvoie toujours 0 et l'en-tête est réécrit à chaque démarrage (voir [data_logger](./daplink-flash#data_logger)).

Pour lire le fichier, le lecteur **STEAMI** ne montre les lignes ajoutées qu'après un redémarrage du DAPLink : débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher ; le bouton Reset ne suffit pas. Le fichier s'ouvre ensuite avec un éditeur de texte ou un tableur (voir l'encadré de [data_logger](./daplink-flash#data_logger)).

<EssayerExemple
  id="WSEN-HIDS/DataLogger"
  confirmation="Renomme le fichier du disque USB de la carte en DATA.CSV, puis y ajoute une ligne toutes les 5 secondes dans la mémoire flash externe, à chaque démarrage du programme. Les lignes déjà écrites restent."
/>

## LowPowerSampling {#lowpowersampling}

**Ce qu'on observe** : toutes les 10 secondes environ, la console écrit l'humidité, la température et la durée de la mesure, sur trois lignes suivies d'une ligne vide, par exemple `Humidity:    46.30 %RH` et `Temperature: 22.41 C`, puis `Measurement:` suivi de la durée en millisecondes.

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/LowPowerSampling/LowPowerSampling.ino

```

**Comment ça marche** : un capteur qui mesure en continu consomme en permanence ; un capteur en veille presque rien. Pour une carte qui fonctionne sur batterie, l'exemple ne réveille donc le capteur que le temps d'une mesure : à chaque tour de `loop()`, `powerOn()` le réveille, `readOneShot()` fait la mesure et `powerOff()` le remet en veille. `millis()`, lu avant et après, donne la durée de ces trois étapes, affichée en millisecondes. Puis `delay(10000)` attend 10 secondes.

Cette durée est surtout l'attente de la mesure par `readOneShot()` : d'après le driver, la première mesure arrive en moins de 80 ms environ à 12,5 mesures par seconde. Si aucune mesure n'arrive en 200 ms, `readOneShot()` abandonne : les deux valeurs s'affichent `nan` et la durée dépasse 200 ms.

`readOneShot()` remet déjà le capteur dans l'état où elle l'a trouvé : sans `powerOn()` ni `powerOff()`, il finirait aussi en veille. Les deux appels rendent le réveil et la mise en veille visibles dans le code. Seul le capteur est mis en veille : pendant `delay(10000)`, le microcontrôleur reste éveillé, et l'exemple ne le met pas en sommeil.

<EssayerExemple id="WSEN-HIDS/LowPowerSampling" />
