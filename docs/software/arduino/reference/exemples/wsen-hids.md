---
title: Exemples WSEN-HIDS
sidebar_label: WSEN-HIDS (humidité)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore humidite -->

# Exemples WSEN-HIDS : capteur d'humidité et de température

Le WSEN-HIDS, de Wurth Elektronik, mesure l'**humidité relative** de l'air et sa **température**. L'humidité relative, en %, compare la vapeur d'eau que contient l'air au maximum qu'il pourrait contenir à cette température : à 100 %, l'air est saturé et l'eau se dépose en gouttes. Le capteur est capacitif : une fine couche qui absorbe plus ou moins de vapeur d'eau change la capacité d'un petit condensateur, que le composant mesure et convertit lui-même en nombre.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Ses caractéristiques, sa fiche technique et son schéma (repère U13) sont sur la page [Capteur d'humidité et température WSEN-HIDS](/docs/hardware/main-components/sensors/wsen-hids).

Le WSEN-HIDS équipe les **V1a et V1b**. Il est retiré sur la **V1c**, où le BME280 mesure l'humidité et la température (voir [Révisions de la carte](/docs/hardware/revisions#capteurs-internes)). Sur une V1c, les six exemples de cette page ne trouvent pas le capteur : ils écrivent `WSEN-HIDS not detected — check wiring and I2C address.` au démarrage, puis ne font plus rien (la console reste vide si elle s'est ouverte après ce message). Les exemples **STeaMi → BME280** en sont les équivalents pour la V1c ; trois portent les mêmes noms (**BasicReader**, **ComfortZone**, **DewPointMonitor**).

Ces exemples sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → WSEN-HIDS** de l'Arduino IDE ; ils écrivent leurs messages en anglais. Ils n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne. La page [Température, humidité, pression](../../explorer/environnement/index.md) donne la façon la plus simple de lire l'humidité et la température, avec les classes `SteamiHumidity` et `SteamiTemperature`, qui marchent sur les trois releases ; ici, les exemples utilisent directement le driver du composant.

## Le pilote en bref {#le-driver-en-bref}

Les six exemples n'utilisent que quelques fonctions du driver `SteamiWsenHids`. Les trois premiers, de [BasicReader](#basicreader) à [DewPointMonitor](#dewpointmonitor), suivent le même schéma et laissent le capteur mesurer en continu ; les trois suivants le laissent en veille et le réveillent pour une seule mesure à la fois, avec `readOneShot()` :

- `SteamiWsenHids sensor(Steami.wire());` crée le driver sur le [bus I²C interne](../../explorer/broches/i2c/index.md#le-bus-ic-interne) de la carte, où le capteur répond à l'adresse `0x5F`.
- `begin()` lit le registre d'identité du capteur (`WHO_AM_I`), qui vaut toujours `0xBC` sur un WSEN-HIDS. Si la valeur lue est différente, par exemple parce qu'aucun composant ne répond, `begin()` renvoie `false` et les exemples écrivent `WSEN-HIDS not detected — check wiring and I2C address.` puis attendent sans fin. Sinon, `begin()` remet la moyenne interne à sa valeur par défaut et efface les commandes en cours (mesure unique, chauffage intégré) : le capteur a sa propre alimentation et n'est pas redémarré avec le microcontrôleur, il pourrait donc garder les réglages du programme précédent. Il lit ensuite la calibration d'usine du capteur (voir plus bas), puis le met en veille.
- `deviceId()` renvoie la valeur de ce registre d'identité, `0xBC`.
- `setContinuous(WSEN_HIDS_ODR_1_HZ)` réveille le capteur et lui fait mesurer tout seul, une fois par seconde. Le driver propose aussi 7 et 12,5 mesures par seconde (`WSEN_HIDS_ODR_7_HZ`, `WSEN_HIDS_ODR_12_5_HZ`). Il active en même temps le blocage des registres de sortie pendant une lecture (_Block Data Update_) : les deux octets d'une valeur viennent toujours de la même mesure.
- `dataReady()` lit le registre d'état du capteur et n'est vrai que si ses deux indicateurs, nouvelle humidité et nouvelle température, sont levés.
- `read()` lit l'humidité puis la température, l'une après l'autre, et les renvoie ensemble : `reading.temperature` en °C, `reading.humidity` en %. Si le capteur est en veille, `read()` le réveille d'abord à 12,5 mesures par seconde et attend une mesure, jusqu'à 200 ms ; si rien n'arrive, il renvoie `NAN` pour les deux valeurs. Dans les trois premiers exemples, le capteur mesure déjà, et `read()` lit directement ses registres.
- `readOneShot()` fait une seule mesure et remet le capteur dans l'état où il l'a trouvé. Elle lit d'abord les registres de sortie, pour qu'une ancienne mesure restée non lue ne passe pas pour la nouvelle, met le capteur en mesure continue à 12,5 mesures par seconde, attend une mesure (200 ms au plus) et la lit, puis remet le registre de commande comme avant : après `begin()`, le capteur retourne en veille. Elle renvoie les mêmes champs que `read()`, et `NAN` pour les deux si aucune mesure n'arrive. Le capteur a pourtant une commande de mesure unique (_one-shot_), mais elle ne produit aucune mesure sur les cartes V1a et V1b (voir [micropython-steami-lib#425](https://github.com/steamicc/micropython-steami-lib/issues/425)) : le driver ne s'en sert pas.
- `enableHeater(true)` allume le **chauffage intégré** du capteur, `enableHeater(false)` l'éteint ; les autres réglages du même registre ne changent pas. D'après le driver, le chauffage réchauffe le capteur de plusieurs degrés : il faut l'éteindre et laisser le capteur refroidir avant de se fier aux mesures suivantes.
- `powerOn()` réveille le capteur et `powerOff()` le remet en veille. Réveillé par `powerOn()` seul après `begin()`, le capteur ne mesure rien : il attend une commande.

Le capteur ne donne pas directement des °C et des % : il donne des nombres bruts. Chaque WSEN-HIDS garde en mémoire deux points de référence pour l'humidité et deux pour la température, mesurés en usine. `begin()` les lit, et `read()` comme `readOneShot()` convertissent chaque nombre brut en traçant une droite entre ces deux points. L'humidité ainsi calculée est ramenée entre 0 et 100 %.

Deux points comptent pour comprendre les exemples :

- La moyenne remise par `begin()` est celle du démarrage du capteur : d'après le driver, chaque valeur donnée est la moyenne de 16 mesures internes pour la température et de 32 pour l'humidité. Le driver permet de la changer (`setAveraging()`), mais les exemples ne le font pas.
- Les exemples lisent la mesure du capteur sans la calibration de la température enregistrée dans la zone de configuration du DAPLink, contrairement à `SteamiTemperature` (voir [Capteurs](../../explorer/environnement/index.md)). Le driver permet d'ajouter un décalage (`setTemperatureOffset()`) ou une correction sur deux points (`calibrateTemperature()`), que les exemples n'utilisent pas non plus.

## BasicReader {#basicreader}

**Ce qu'on observe** : la console écrit `WSEN-HIDS detected (WHO_AM_I = 0xBC)` au démarrage (cette ligne manque si la console s'est ouverte après), puis, environ une fois par seconde, la température et l'humidité, par exemple `T = 22.41 C  |  H = 46.3 %`. En soufflant doucement sur la carte, l'humidité affichée monte nettement, puis redescend peu à peu.

[![V1a et V1b seulement. Carte posée : T = 22.41 C | H = 46.3 %. En soufflant : T = 22.90 C | H = 71.8 %.](/img/diagrams/pilote-wsen-hids-lire-arduino.svg)](pathname:///img/diagrams/pilote-wsen-hids-lire-arduino.svg)

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/BasicReader/BasicReader.ino

```

**Comment ça marche** : c'est le squelette des trois premiers exemples. Dans `setup()`, `begin()` vérifie le capteur, `deviceId()` affiche son identité, et `setContinuous(WSEN_HIDS_ODR_1_HZ)` le met en mesure continue, une fois par seconde. Dans `loop()`, le programme demande toutes les 10 ms si une mesure est prête ; quand c'est le cas, il la lit avec `read()`, l'affiche, puis attend une seconde. Cette pause est calée sur le rythme du capteur : selon que la mesure suivante est déjà prête ou non, le test `dataReady()` est vrai tout de suite ou après quelques tours de 10 ms. La console reçoit ainsi une ligne par seconde environ.

`read()` lit les deux grandeurs l'une après l'autre, juste après la même attente : elles viennent en pratique de la même mesure. `temperature()` puis `humidity()` referaient chacune une lecture complète des deux grandeurs (capteur en veille, seul le premier appel le réveille et attend une mesure ; le second trouve le capteur déjà en marche et lit ses registres tout de suite).

<EssayerExemple id="WSEN-HIDS/BasicReader" />

## ComfortZone {#comfortzone}

**Ce qu'on observe** : la console écrit `Comfort zone monitor started.`, puis, environ une fois par seconde, la mesure suivie d'un verdict sur la pièce, par exemple `T = 22.41 C  |  H = 46.3 %  ->  Comfortable`. Le verdict est l'un de `Comfortable`, `Too cold`, `Too hot`, `Too dry` ou `Too humid`.

[![V1a et V1b seulement. Dans la pièce, 46.3 % : Comfortable. En soufflant sur la carte, 71.8 % : Too humid.](/img/diagrams/pilote-wsen-hids-confort-arduino.svg)](pathname:///img/diagrams/pilote-wsen-hids-confort-arduino.svg)

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/ComfortZone/ComfortZone.ino

```

**Comment ça marche** : le capteur ne donne que deux nombres ; c'est `classifyComfort()` qui les place dans une zone de confort, un rectangle de températures et d'humidités jugées agréables à l'intérieur : de 18 à 26 °C et de 30 à 65 % d'humidité, limites comprises. Ces bornes sont celles choisies par l'exemple pour une pièce de climat tempéré.

La fonction ne donne qu'un verdict, et l'ordre des tests compte : la température est testée en premier. À 15 °C et 80 % d'humidité, le verdict est `Too cold`, sans mention de l'humidité. `Too dry` ou `Too humid` n'apparaissent que si la température est dans la zone.

<EssayerExemple id="WSEN-HIDS/ComfortZone" />

## DewPointMonitor {#dewpointmonitor}

**Ce qu'on observe** : la console écrit `Dew point monitor started.`, puis, environ une fois par seconde, la température, l'humidité et le **point de rosée**, par exemple `T = 20.00 C  |  H = 50.0 %  |  Td = 9.25 C`. Quand l'air est presque saturé, la console écrit en plus `Condensation risk is high.` et le buzzer fait un bip court, à chaque ligne affichée.

[![V1a et V1b seulement. Dans la pièce : T = 20.00 C, Td = 9.25 C. En soufflant de près, l'écart devient faible : la console écrit Condensation risk is high et le buzzer bipe.](/img/diagrams/pilote-wsen-hids-rosee-arduino.svg)](pathname:///img/diagrams/pilote-wsen-hids-rosee-arduino.svg)

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/DewPointMonitor/DewPointMonitor.ino

```

**Comment ça marche** : le point de rosée `Td` est la température à laquelle il faudrait refroidir l'air pour qu'il soit saturé : toute surface plus froide que lui se couvre de buée. Avec 50 % d'humidité à 20 °C, il vaut environ 9 °C : un verre sorti du réfrigérateur s'embue, une bouteille à température ambiante non.

Le capteur ne mesure pas le point de rosée : `computeDewPoint()` le calcule à partir de la température `T` (en °C) et de l'humidité `RH` (en %), avec l'approximation de Magnus-Tetens :

- `γ = 17,27 × T / (237,7 + T) + ln(RH / 100)`
- `Td = 237,7 × γ / (17,27 − γ)`

Le logarithme n'existe pas pour une humidité nulle : le programme remplace toute humidité inférieure à 0,001 % par 0,001 % avant le calcul.

L'alerte se déclenche quand l'écart `T − Td` passe sous 2 °C : l'air est alors si près de la saturation qu'une surface à peine plus froide que lui, comme une vitre, se couvre de buée. D'après la formule, cela correspond à une humidité d'environ 88 % entre 15 et 25 °C : bien plus que le seuil de [HumidityAlert](/docs/software/arduino/explorer/environnement/alarme). Le bip, `tone(SPEAKER, 2000, 150)`, dure 150 ms à 2000 Hz.

<EssayerExemple id="WSEN-HIDS/DewPointMonitor" />

## HumidityTemperature {#humiditytemperature}

**Ce qu'on observe** : la console écrit une seule fois l'humidité puis la température, sur deux lignes, par exemple `Humidity: 46.30 %RH` puis `Temperature: 22.41 C`, et plus rien ensuite. Si la console s'est ouverte après ces deux lignes, elle reste vide : appuyer sur le bouton Reset de la carte une fois la console ouverte refait la mesure.

[![V1a et V1b seulement. La console écrit une fois Humidity: 46.30 %RH et Temperature: 22.41 C, puis le programme s'arrête.](/img/diagrams/pilote-wsen-hids-une-mesure-arduino.svg)](pathname:///img/diagrams/pilote-wsen-hids-une-mesure-arduino.svg)

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/HumidityTemperature/HumidityTemperature.ino

```

**Comment ça marche** : c'est le plus court des exemples, celui par lequel commencer. Tout se passe dans `setup()` : `begin()` vérifie le capteur et le laisse en veille, puis `readOneShot()` le réveille, attend une mesure, la lit et le remet en veille. `loop()` est vide : le programme ne mesure qu'une fois par démarrage.

Le `2` de `Serial.print(reading.humidity, 2)` fixe le nombre de chiffres après la virgule : les deux valeurs s'affichent au centième. Ces chiffres ne disent rien de la précision du capteur. Si aucune mesure n'arrive, les deux valeurs s'affichent `nan` (_not a number_).

<EssayerExemple id="WSEN-HIDS/HumidityTemperature" />

## HeaterDemo {#heaterdemo}

**Ce qu'on observe** : la console écrit `Before heater:` et une première mesure, puis `Heater ON...` ; une seconde plus tard, `Heater OFF`, puis `After heater:` et la seconde mesure. Elle termine par l'écart entre les deux mesures, sur les lignes `Delta humidity:` (en %RH) et `Delta temperature:` (en °C) : la température doit monter et l'humidité baisser, l'écart de température est donc positif, celui d'humidité négatif. L'exemple ne s'exécute qu'une fois par démarrage.

[![V1a et V1b seulement. Avant : 46.30 % et 26.12 °C. Après une seconde de chauffage : l'humidité tombe à 0 et la température monte à 49.05 °C.](/img/diagrams/pilote-wsen-hids-chauffage-arduino.svg)](pathname:///img/diagrams/pilote-wsen-hids-chauffage-arduino.svg)

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/HeaterDemo/HeaterDemo.ino

```

**Comment ça marche** : le WSEN-HIDS contient un élément chauffant intégré. Elle sert à sécher le capteur après un passage dans un air saturé : de l'eau déposée sur la couche sensible fausse la mesure jusqu'à ce qu'elle s'évapore. L'exemple fait une mesure avec `readOneShot()`, allume le chauffage avec `enableHeater(true)`, attend `HEATER_MS`, 1000 ms, puis refait une mesure, chauffage encore allumé. Il éteint ensuite le chauffage avec `enableHeater(false)`, affiche les deux mesures et calcule les écarts. `Heater OFF` s'écrit avant `After heater:`, mais la seconde mesure a bien été faite chauffage allumé.

La température mesurée monte parce que le capteur chauffe. L'humidité baisse pour la raison donnée en haut de cette page : l'humidité relative compare la vapeur d'eau de l'air au maximum qu'il pourrait contenir **à cette température**. L'air qui touche le capteur réchauffé contient autant de vapeur qu'avant, mais il pourrait en contenir davantage : son humidité relative baisse. Aucune des deux valeurs mesurées pendant le chauffage n'est celle de la pièce.

Le capteur n'est pas redémarré avec le microcontrôleur : juste après un appui sur Reset, il est peut-être encore chaud, et la mesure `Before heater:` l'est aussi. Attendre un moment avant de relancer l'exemple. Si le programme est interrompu chauffage allumé, le `begin()` du programme suivant qui utilise le driver l'éteint (voir [Le pilote en bref](#le-driver-en-bref)).

<EssayerExemple id="WSEN-HIDS/HeaterDemo" />

## LowPowerSampling {#lowpowersampling}

**Ce qu'on observe** : toutes les 10 secondes environ, la console écrit l'humidité, la température et la durée de la mesure, sur trois lignes suivies d'une ligne vide, par exemple `Humidity:    46.30 %RH` et `Temperature: 22.41 C`, puis `Measurement:` suivi de la durée en millisecondes.

[![V1a et V1b seulement. Toutes les 10 secondes, le capteur se réveille, mesure en quelques millisecondes et se rendort.](/img/diagrams/pilote-wsen-hids-econome-arduino.svg)](pathname:///img/diagrams/pilote-wsen-hids-econome-arduino.svg)

```cpp file=.external/arduino-steami/examples/WSEN-HIDS/LowPowerSampling/LowPowerSampling.ino

```

**Comment ça marche** : un capteur qui mesure en continu consomme en permanence ; un capteur en veille presque rien. Pour une carte qui fonctionne sur batterie, l'exemple ne réveille donc le capteur que le temps d'une mesure : à chaque tour de `loop()`, `powerOn()` le réveille, `readOneShot()` fait la mesure et `powerOff()` le remet en veille. `millis()`, lu avant et après, donne la durée de ces trois étapes, affichée en millisecondes. Puis `delay(10000)` attend 10 secondes.

Cette durée est surtout l'attente de la mesure par `readOneShot()` : d'après le driver, la première mesure arrive en moins de 80 ms environ à 12,5 mesures par seconde. Si aucune mesure n'arrive en 200 ms, `readOneShot()` abandonne : les deux valeurs s'affichent `nan` et la durée dépasse 200 ms.

`readOneShot()` remet déjà le capteur dans l'état où elle l'a trouvé : sans `powerOn()` ni `powerOff()`, il finirait aussi en veille. Les deux appels rendent le réveil et la mise en veille visibles dans le code. Seul le capteur est mis en veille : pendant `delay(10000)`, le microcontrôleur reste éveillé, et l'exemple ne le met pas en sommeil.

<EssayerExemple id="WSEN-HIDS/LowPowerSampling" />

## Pour aller plus loin

D'autres croquis, plus complets, se servent de ce composant, sur une V1a ou une V1b :

- [Une alarme d'humidité](/docs/software/arduino/explorer/environnement/alarme) : prévenir quand l'humidité dépasse un seuil ;
- [Un journal d'humidité et de température](/docs/software/arduino/explorer/environnement/journal) : des mesures régulières, dans la console et dans le fichier du disque USB.
