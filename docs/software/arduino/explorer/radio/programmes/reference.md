---
title: Comparer la carte à un thermomètre Xiaomi
sidebar_position: 5
description: "La température et l'humidité de la carte face à une référence."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets thermo pvvx bthome mibeacon humidite Ramenee Ecart xiaomi -->

# Comparer la carte à un thermomètre Xiaomi

![Deux thermomètres côte à côte, l'un un peu plus haut que l'autre ; un personnage examine l'écart à la loupe](/img/software/explorer/radio-reference-banniere.webp)

Ce croquis sert à **contrôler les capteurs de la carte** : il compare la température et l'humidité qu'elle mesure à celles d'un thermo-hygromètre du commerce, un Xiaomi **LYWSD03MMC** posé à côté d'elle, qui diffuse ses mesures dans ses annonces BLE. La carte écoute ces annonces, sans se connecter au thermomètre, et affiche les deux mesures et leur écart sur son écran : une photo de la carte suffit ensuite pour garder la trace de la comparaison.

**Ce qu'on observe** : l'écran porte le titre `Référence BLE`, puis la ligne `Carte` avec la température et l'humidité de la carte, par exemple `26.1C 25.0%`. L'écran est redessiné chaque seconde. Tant qu'aucun thermomètre n'est reçu, il affiche en dessous `Xiaomi ?` et `recherche...` ; ensuite, il affiche :

| Ligne de l'écran                  | Contenu                                                                                                      |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `Carte`, puis `26.1C 25.0%`       | température et humidité relative mesurées par la carte                                                       |
| nom du thermomètre, ou fin de MAC | nom BLE diffusé par le thermomètre, par exemple `ATC_A1B2C3`, sinon les trois derniers octets de son adresse |
| `21.1C 38.3%`                     | température et humidité reçues du thermomètre                                                                |
| `HR à Tc 28.4%`                   | humidité qu'aurait l'air du thermomètre à la température de la carte (Tc), voir plus bas                     |
| `Ecart`, puis `+5.0C -3.4%`       | carte moins thermomètre : d'abord la température, puis l'humidité de la carte moins « HR à Tc »              |
| `-62dB 3s`                        | force du signal reçu du thermomètre (RSSI) et âge de sa dernière annonce, en secondes                        |

`--` marque une mesure absente. Les mesures de la carte et du thermomètre, ainsi que « HR à Tc », viennent d'un essai sur une V1c, avec deux thermomètres, décrit dans la [PR du croquis](https://github.com/steamicc/arduino-steami-sample/pull/30) : carte à 26,1 °C et 25,0 %, thermomètre à 21,1 °C et 38,3 %, « HR à Tc » à 28,4 %. La ligne `Ecart` n'a pas été relevée pendant l'essai : ses valeurs sont une illustration, la différence des valeurs affichées. Comme le croquis calcule l'écart sur les mesures non arrondies, l'écran peut afficher un dixième de plus ou de moins. Le nom, le RSSI et l'âge de la dernière ligne ne sont que des exemples.

La console écrit d'abord l'en-tête d'un tableau CSV, `t_s;adresse;rssi;format;T_ref;HR_ref;T_carte;HR_carte;HR_ref_a_T_carte`, puis, toutes les 5 secondes, une ligne de valeurs séparées par des points-virgules : temps écoulé en secondes, adresse et RSSI du thermomètre affiché, format de ses annonces (voir plus bas), sa température et son humidité, celles de la carte, puis « HR à Tc ». Chaque nouveau thermomètre entendu est signalé par une ligne qui commence par `#`, par exemple `# capteur A4:C1:38:A1:B2:C3 ATC_A1B2C3 pvvx`. Pour enregistrer ce tableau dans un fichier, utiliser un moniteur série qui sait le faire, à 115200 bauds, après avoir quitté cette page : le port série ne sert qu'à un programme à la fois.

**Matériel** : une carte, de n'importe quelle release, et un thermomètre Xiaomi LYWSD03MMC équipé du firmware **pvvx** ([ATC_MiThermometer](https://github.com/pvvx/ATC_MiThermometer)), qui remplace le firmware d'origine. Le croquis lit trois des quatre formats d'annonce de ce firmware : « custom » (celui de pvvx), « atc1441 » et **BTHome v2** non chiffré. Il ne lit pas le quatrième, le format Xiaomi (MiBeacon, UUID `0xFE95`), ni chiffré ni en clair : c'est aussi le format du firmware d'origine de Xiaomi, qui **chiffre** ses mesures. Dans la console, le croquis signale un thermomètre qui diffuse ce format (format `mibeacon`), mais ne l'affiche pas. Le README du projet pvvx explique comment installer son firmware sans ouvrir le thermomètre, depuis un navigateur qui gère le Web Bluetooth, et comment choisir le format des annonces. Le programme est le même sur les trois releases : la température et l'humidité de la carte viennent du capteur WSEN-HIDS sur une V1a ou une V1b, du BME280 sur une V1c (voir [Température, humidité, pression](/docs/software/arduino/explorer/environnement)). Il n'a été essayé que sur une V1c, avec son écran rond GC9A01 ; sur une V1a ou une V1b, il doit afficher les mêmes lignes sur l'écran SSD1327, en niveaux de gris.

```cpp file=.external/arduino-steami-sample/examples/ble/reference-xiaomi/reference-xiaomi.ino

```

<EssayerExemple id="ble/reference-xiaomi" source="sample" />

## Essayer

[![L'air de la pièce, à 21,1 °C et 38,3 %, ramené à 26,1 °C n'a plus que 28,4 % d'humidité ; la carte mesure 25,0 %, soit un écart de −3,4 %](/img/diagrams/radio-reference.svg)](pathname:///img/diagrams/radio-reference.svg)

1. Lancer le croquis avec le thermomètre à côté de la carte. L'écran affiche d'abord « Xiaomi ? » et « recherche... », puis le nom et les mesures du thermomètre. Sans thermomètre, il en reste là.
2. Laisser les deux appareils côte à côte une dizaine de minutes : la carte chauffe en fonctionnant, et les deux capteurs ne réagissent pas à la même vitesse.
3. Lire la ligne `Ecart` : d'abord la température, puis l'humidité, comparée à la ligne `HR à Tc`. Prendre l'écran en photo pour garder la mesure.
4. Éloigner le thermomètre : la force du signal, en bas de l'écran, baisse. S'il n'est plus entendu pendant 60 secondes, « Xiaomi ? » revient.

## Comment ça marche

`setup()` démarre l'écran, les capteurs de la carte (`SteamiTemperature` et `SteamiHumidity`, voir [Reconnaître la carte](/docs/software/arduino/explorer/avance/carte)), puis la radio, et lance l'écoute avec `BLE.scan(true)`, qui rend chaque nouvelle annonce d'un appareil, donc chaque nouvelle mesure. Le croquis ne s'arrête pas si `BLE.begin()` échoue : il écrit `BLE indisponible : vérifier la pile radio de la carte` et continue d'afficher les mesures de la carte, avec `Xiaomi ?` et `recherche...` à la place du thermomètre. Ce message demande de cliquer sur **Vérifier la pile radio**, au-dessus du code.

À chaque tour de `loop()`, `ecouter()` vide la liste des appareils entendus et lit, pour chacun, les octets bruts de son annonce avec `advertisementData()`, 31 octets au plus. Une annonce est une suite de champs : un octet de longueur, un octet de type, puis les données. Le croquis ne garde que les champs de type `0x16`, les **données de service** : un identifiant de service sur deux octets, l'UUID, l'octet de poids faible d'abord, suivi des données du service. L'UUID et la taille des données indiquent le format :

| UUID     | Format (colonne `format` du CSV) | Contenu lu par le croquis                                                                                                                                                                                                                                                                |
| -------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `0x181A` | `pvvx`, 15 octets ou plus        | adresse MAC sur 6 octets, à l'envers ; température en centièmes de °C et humidité en centièmes de %, sur deux octets chacune, l'octet de poids faible d'abord                                                                                                                            |
| `0x181A` | `atc1441`, 13 ou 14 octets       | adresse MAC sur 6 octets, dans l'ordre ; température en dixièmes de °C sur deux octets, l'octet de poids fort d'abord ; humidité en % entiers sur un octet                                                                                                                               |
| `0xFCD2` | `bthome`                         | BTHome v2 : un octet d'information (bit 0 à 1 si chiffré : l'annonce est ignorée), puis des objets, chacun un identifiant suivi de sa valeur ; le croquis lit la température (`0x02`, centièmes de °C, ou `0x45`, dixièmes) et l'humidité (`0x03`, centièmes de %, ou `0x2E`, % entiers) |
| `0xFE95` | `mibeacon`                       | MiBeacon (firmware d'origine de Xiaomi, ou pvvx au format Xiaomi), chiffré ou non : non lu                                                                                                                                                                                               |

Le reste de l'annonce (tension de la batterie, compteur…) n'est pas lu. Une annonce BTHome ne porte pas d'adresse MAC : le croquis prend alors l'adresse BLE de l'appareil. Il lit un objet BTHome après l'autre, grâce à une table de la taille de chaque objet, et s'arrête au premier objet inconnu, en gardant ce qu'il a déjà lu.

Le croquis garde en mémoire jusqu'à 8 thermomètres ; au-delà, un nouveau remplace celui entendu il y a le plus longtemps. Avec `CIBLE` vide (`""`), il affiche le thermomètre le mieux reçu, en pratique le plus proche, parmi ceux entendus dans les 60 dernières secondes (`OUBLI_MS`). Pour ne pas sauter d'un thermomètre à l'autre quand deux sont côte à côte, avec presque le même RSSI, il garde celui qu'il affiche jusqu'à ce qu'un autre soit reçu au moins 6 dB plus fort (`HYSTERESIS`). Pour imposer un thermomètre, donner à `CIBLE` son adresse MAC ou son nom BLE, puis recompiler : le croquis téléversé depuis cette page garde `CIBLE` vide.

**La ligne « HR à Tc »** corrige l'échauffement de la carte. Son capteur mesure un air un peu plus chaud que celui de la pièce ; or, pour une même quantité de vapeur d'eau, l'humidité relative baisse quand la température monte. Comparer directement les deux humidités mélangerait donc l'erreur du capteur et cet échauffement. `humiditeRamenee()` calcule l'humidité qu'aurait l'air du thermomètre s'il était porté à la température de la carte, avec la **formule de Magnus**, qui donne la pression de vapeur saturante en hPa : E(t) = 6,112 × exp(17,62 × t / (243,12 + t)). L'humidité ramenée vaut HR × E(T thermomètre) / E(T carte). Dans l'exemple ci-dessus, avec les valeurs arrondies de l'écran, 38,3 % × E(21,1) / E(26,1) donne environ 28,3 % ; l'écran de l'essai affichait 28,4 %, calculé sur les mesures non arrondies. L'écart qui reste, environ 25,0 − 28,3 = −3,3 %, est le désaccord entre les deux capteurs, sans l'effet de l'échauffement.

**Limites** :

- Le firmware d'origine du LYWSD03MMC ne convient pas : il faut d'abord installer le firmware pvvx, et choisir le format custom (pvvx), atc1441 ou BTHome v2 non chiffré. Le format Xiaomi (MiBeacon) n'est pas lu, même non chiffré, et les annonces BTHome chiffrées sont ignorées.
- Lors de l'essai décrit dans la PR, les annonces d'un thermomètre arrivaient par à-coups, toutes les 5 à 15 secondes : certaines se perdent pendant le rafraîchissement de l'écran. La dernière ligne de l'écran montre l'âge de la dernière annonce ; il dépasse donc souvent quelques secondes sans que ce soit une panne.
- Le thermomètre a lui aussi sa propre erreur de mesure : il sert de **référence** pour repérer un décalage de la carte, pas d'étalon. Pour corriger la température de la carte, voir [Calibrations](/docs/software/arduino/explorer/avance/carte#calibrations).
- L'écran n'affiche pas le symbole °, et `Ecart` est écrit sans accent : seules les lignes `Référence BLE` et `HR à Tc` en portent.

**En MicroPython** : [Comparer la carte à un thermomètre Xiaomi](/docs/software/micropython/explorer/radio/programmes/reference).
