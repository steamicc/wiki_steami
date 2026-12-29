---
title: Émulateur de modules
sidebar_position: 15
description: 'Une seconde carte STeaMi joue les modules Jacdac des kits A, B et climat : installation, commandes, ce qui est modélisé, contrôle de la forme des trames et limites.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore celsius Ctrl freefall Haptic jacdac Keycap keycap KittenBot LPUART miniterm overprovision pyserial replug Schottky unplug USART -->

# Émulateur de modules Jacdac

Une seconde STeaMi peut jouer le rôle des modules Jacdac : les six du kit A de KittenBot, ceux du kit B, ceux du Climate Action Kit et le pH Sensor de Forward Education. Elle s'annonce sur la ligne Jacdac et répond aux lectures comme eux. Un ordinateur la pilote par le port USB : brancher un curseur, le déplacer ou le débrancher devient une commande de texte.

L'émulateur sert à essayer un programme sans posséder les kits, à répéter exactement le même geste, et à provoquer des pannes difficiles à obtenir avec de vrais modules. Il existe en deux versions qui comprennent les mêmes commandes : un firmware Arduino, qui sait en plus mesurer la forme des trames, et un programme MicroPython.

<TOCInline toc={toc} />

## Matériel

- Deux cartes STeaMi : la carte émulateur, et la carte à tester, avec le programme à essayer. Les essais ont été faits avec une V1b et une V1c.
- Un câble USB par carte.
- Un câble Jacdac dont le conducteur 5 V est coupé.

[![Deux cartes STeaMi reliées par un câble Jacdac dont le conducteur 5 V est coupé : seules les données et la masse passent. À gauche, la carte émulateur se présente comme un Slider. À droite, la carte à tester contient le programme à essayer. Dans le port série de l'émulateur, plug slider branche le module et level le place à 75 % : la carte à tester lit 75 %. Chaque carte a son câble USB vers l'ordinateur.](/img/diagrams/jacdac-emulateur.svg)](pathname:///img/diagrams/jacdac-emulateur.svg)

:::danger Ne pas relier les deux 5 V
Chaque carte produit son propre 5 V sur le connecteur Jacdac. Avec un câble complet, deux alimentations se retrouvent l'une contre l'autre. Avant de brancher, vérifier au multimètre que le contact 5 V n'est plus relié d'un bout à l'autre du câble, et que les données et la masse le sont encore.
:::

**Conception** : sur les schémas des indices B1 et C, le 5 V du connecteur vient d'un élévateur de tension toujours en marche, à travers une diode Schottky. Avec le conducteur 5 V en place, les élévateurs des deux cartes seraient reliés. Les lignes de données, elles, se relient sans risque : les deux broches d'émission sont en drain ouvert avec un tirage au repos, et les deux tirages se mettent en parallèle. Le câblage est détaillé dans [Émettre et recevoir avec la STeaMi](./steami.md), l'alimentation dans [Alimentation](./alimentation.md).

Ne brancher aucun vrai module sur la ligne : il ne serait alimenté que par une des cartes, et ses réponses se mêleraient à celles de l'émulateur. Les règles du banc d'essai sont réunies dans [Essayer la bibliothèque](./essais.md#banc).

## Installer l'émulateur

L'émulateur se compile depuis la bibliothèque Arduino :

```bash
git clone https://github.com/steamicc/arduino-steami-lib.git
cd arduino-steami-lib
make setup
make jacdac-emulator
```

Copier ensuite le fichier `.pio/build-jacdac-emulator/steami/firmware.bin` sur le volume `STeaMi` de la carte émulateur. Quand les deux cartes sont branchées, deux volumes portent ce nom : ne brancher que la carte émulateur pendant la copie évite de se tromper. Sinon, le fichier `DETAILS.TXT` du volume donne le numéro de série (`Unique ID`) de la carte, à comparer avant de copier.

La copie remplace le programme de la carte et efface ses fichiers MicroPython. L'émulateur démarre ensuite seul à chaque mise sous tension.

L'émulateur [MicroPython](https://github.com/steamicc/micropython-steami-lib/tree/main/tests/jacdac_emulator) ne s'installe pas : la suite de scénarios de la bibliothèque MicroPython l'envoie elle-même sur la carte émulateur au début de la séance, si celle-ci ne contient pas déjà la version Arduino. Il se lance aussi à la main, avec la classe `JacdacEmulator` de `tests/runner/jacdac_emulator.py`.

## Premier essai

Mettre sur la carte à tester un programme qui utilise un module, par exemple celui du [curseur](../../software/micropython/parcours/jacdac/curseur.md). Ouvrir ensuite le port série de la carte émulateur, à 115 200 bauds :

```bash
python3 -m serial.tools.miniterm --echo --eol LF /dev/ttyACM0 115200
```

L'outil vient du paquet Python `pyserial`. Le nom du port change selon l'ordinateur et l'ordre de branchement. Taper une commande par ligne ; chaque commande reçoit une réponse, `OK` suivi d'un objet JSON, ou `ERR` suivi d'un message :

```text
hello
OK {"protocol": 6, "impl": "arduino", "physical": true}
plug slider
OK {"id": "ee03000000000001"}
plug ring
OK {"id": "ee06000000000001"}
level ee03000000000001 75
OK {}
```

La carte à tester voit alors un Slider placé à 75 % et un RGB Ring. L'identifiant donné par `plug` désigne le module dans les commandes suivantes. Les identifiants par défaut commencent par `ee` et sont les mêmes à chaque essai.

Dans la réponse à `hello`, `protocol` est la version du jeu de commandes : elle augmente à chaque commande ou type de module ajouté. `impl` nomme la version de l'émulateur. `physical` n'apparaît que si l'émulateur sait [mesurer les trames](#physical), ce que seule la version Arduino fait.

Si `hello` reste sans réponse, vérifier d'abord le port et la fin de ligne : l'émulateur attend le caractère `LF`. Relancer ensuite la carte émulateur avec son bouton Reset, sur la face arrière.

## Types de modules {#types}

Le mot donné à `plug` choisit le module joué :

| Kit                | Types                                                                              |
| ------------------ | ---------------------------------------------------------------------------------- |
| Kit A              | `keycap`, `rotary`, `slider`, `light`, `magnet`, `ring`                            |
| Kit B              | `env`, `accelerometer`, `relay`, `haptic`, `servo`, `strip`, `power`, `ultrasonic` |
| Climate Action Kit | `moisture`, `solar`, `sonar`, `line`, `dial`, `touch`, `lights`, `breakout`        |
| Hors kit           | `ph`                                                                               |

Un vrai module Power se présente comme deux appareils sur le bus, un par canal : il faut deux `plug power` pour en jouer un entier.

## Commandes

### Brancher et débrancher

| Commande                | Effet                                                                                                                                                                                                               |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `plug <type> [id]`      | Ajoute un module d'un des [types](#types)                                                                                                                                                                           |
| `unplug <id>`           | Le module se tait, mais garde son état                                                                                                                                                                              |
| `replug <id>`           | Le module revient, avec son état                                                                                                                                                                                    |
| `replug <id> cold`      | Le module revient après une coupure de son alimentation : il redémarre à neuf                                                                                                                                       |
| `restart <id>`          | Le module redémarre, comme après une coupure de courant, et s'annonce tout de suite                                                                                                                                 |
| `restart <id> <ms>`     | De même, mais sa première annonce part `ms` millisecondes plus tard. En attendant, le module répond aux lectures comme un module qui vient de démarrer (un capteur dort) et envoie ses événements, comptés depuis 1 |
| `reset`                 | Retire tous les modules, annule les commandes en attente et coupe le contrôle des trames                                                                                                                            |
| `after <ms> <commande>` | Exécute la commande plus tard, par exemple `after 5000 unplug ee03000000000001`                                                                                                                                     |

`restart` répond `ERR restart not visible yet` tant que le module ne s'est pas annoncé depuis son dernier démarrage : deux démarrages sans annonce entre eux n'en font qu'un pour la carte. Un module émulé s'annonce toutes les 523 ms, comme ceux du kit (522 à 524 ms). Deux `restart` à moins de 523 ms d'écart lui font donc annoncer deux fois de suite le compteur 1, ce que les bibliothèques prennent pour un second redémarrage : voir [Le compteur de redémarrages](./trames.md#compteur).

Pendant le délai de `restart <id> <ms>`, `state` donne `restarts` à 0, `unplug` garde le module muet et `replug` le fait s'annoncer tout de suite. Un délai de 2 s ou plus dépasse le temps après lequel la bibliothèque oublie un module qui ne s'annonce plus. La forme avec délai demande un émulateur qui répond `protocol` 6 ou plus à `hello`.

### Agir sur un module

| Commande                               | Types                                            | Effet                                                                   |
| -------------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------- |
| `press <id>`, `release <id>`           | `keycap`, `rotary`, `touch`, `dial`              | Enfonce ou relâche le bouton                                            |
| `click <id> [n]`                       | `keycap`, `rotary`, `touch`, `dial`              | Fait `n` appuis courts, un seul par défaut                              |
| `turn <id> <crans>`                    | `rotary`, `dial`                                 | Tourne du nombre de crans, négatif dans l'autre sens                    |
| `level <id> <pourcentage>`             | `slider`, `light`, `magnet`, `moisture`, `solar` | Fixe la valeur, de 0 à 100, et de −100 à 100 pour le Magnet Sensor      |
| `magnet <id> in`, `magnet <id> out`    | `magnet`                                         | Approche ou éloigne un aimant                                           |
| `climate <id> <celsius> <pourcentage>` | `env`                                            | Fixe la température et l'humidité                                       |
| `force <id> <x> <y> <z>`               | `accelerometer`                                  | Fixe l'accélération, en g de −16 à 16, dans les axes de la bibliothèque |
| `gesture <id> <nom>`                   | `accelerometer`                                  | Signale un geste                                                        |
| `power <id> <état>`                    | `power`                                          | Fixe l'état : `disallowed`, `powering`, `overload` ou `overprovision`   |
| `distance <id> <cm>`                   | `sonar`, `ultrasonic`                            | Fixe la distance, de 0 à 1 000 cm                                       |
| `line <id> <1> <2> <3>`                | `line`                                           | Fixe la lumière renvoyée à chacun des trois points, de 0 à 100          |
| `ph <id> <valeur>`                     | `ph`                                             | Fixe le pH, de 0 à 14                                                   |

Les gestes de `gesture` sont `tilt_left`, `tilt_right`, `tilt_down`, `tilt_up`, `face_down`, `face_up`, `freefall`, `3g`, `6g`, `8g`, `shake` et `2g`. Un Accelerometer encore endormi ne signale aucun geste : la commande répond alors `{"told": false}`.

Un clic dure 50 ms enfoncé, et deux clics se suivent à 100 ms. Un bouton tenu 500 ms envoie l'événement « tenu ».

Avec `level <id> 100`, la bibliothèque MicroPython lit 99,61 et non 100. Un programme qui attend exactement 100 ne se déclenche donc pas : comparer plutôt à un seuil un peu plus bas.

### Observer et provoquer des pannes

| Commande         | Effet                                                               |
| ---------------- | ------------------------------------------------------------------- |
| `state <id>`     | Donne l'état du module et ce qu'il a reçu depuis le dernier `state` |
| `stats`          | Compte les trames reçues depuis le dernier `stats`                  |
| `mute <id> get`  | Le module ne répond plus aux lectures                               |
| `mute <id> ack`  | Le module n'accuse plus réception des écritures                     |
| `mute <id> none` | Le module répond de nouveau                                         |

La réponse à `state` contient :

| Champ                | Contenu                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------- |
| `kind`, `plugged`    | Le type du module, et s'il est branché                                                      |
| `restarts`           | Le dernier compteur annoncé                                                                 |
| `registers`          | Les registres, sous la clé `service:registre` en hexadécimal, par exemple `1:001` du relais |
| `writes`, `commands` | Les écritures et les commandes reçues, 32 au plus de chaque                                 |
| `dropped`            | Le nombre d'écritures et de commandes en trop, qui n'ont pas été gardées                    |
| `gets`               | Les lectures reçues                                                                         |
| `pixels`, `shows`    | Pour le ruban : les couleurs dessinées, et le nombre de dessins                             |

Lire `state` vide les écritures, les commandes et `dropped`. Les angles demandés au Servo se lisent dans les registres `1:002` et `2:002`, un par sortie (`3:002` en plus sur la Breakout Board).

`stats` donne `frames`, `gets`, `sets`, `commands` et `bad_crc`, puis les remet à zéro. `bad_crc` compte une fois chaque suite d'octets non nuls que l'émulateur a dû sauter avant de retrouver une trame juste. Les octets `0x00` que laissent les impulsions ne comptent pas.

### Bornes {#bornes}

- Une ligne de commande de plus de 256 caractères est ignorée, sans réponse.
- `click` accepte 100 appuis au plus.
- 256 commandes `after` peuvent attendre en même temps.
- L'émulateur Arduino ignore Ctrl-C. Après un essai, les modules restent branchés et continuent de s'annoncer jusqu'à `reset` ou jusqu'à une nouvelle copie du firmware.

Les réponses partent sur le port série par morceaux de 32 caractères, un par tour de boucle. Les modules émulés continuent donc de répondre pendant qu'une grande réponse à `state` sort : environ 2 Ko pour un anneau qui a reçu beaucoup d'écritures, soit environ 0,2 s à 115 200 bauds (**Calculé**). La construction d'une grande réponse occupe encore un tour de boucle, de durée non mesurée : ne pas demander `state` au milieu d'une mesure.

## Ce que l'émulateur reproduit {#modele}

L'émulateur suit la norme, complétée par des valeurs relevées sur de vrais modules. Les deux versions partagent les mêmes constantes :

| Comportement                                            | Valeur dans l'émulateur                                | Origine                                                                          |
| ------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Annonce d'un module                                     | toutes les 523 ms                                      | **Mesuré** sur le kit A : 522 à 524 ms                                           |
| Copies d'un événement                                   | à 0, 20 et 120 ms                                      | **Mesuré** sur le Rotary Button, appliqué à tous les modules                     |
| Envoi automatique d'une lecture                         | toutes les 102 ms                                      | **Mesuré** sur le kit A, quelle que soit la valeur de `streaming_interval`       |
| Identifiants de produit, registres et valeurs de départ | ceux du kit A et du kit B                              | **Mesuré** sur les modules, sauf le ruban et le Servo (voir [Limites](#limites)) |
| Réveil de l'Env Sensor et de l'Accelerometer            | endormis après une mise sous tension ou un redémarrage | **Mesuré** sur le kit B, voir [Capteurs qui dorment](./kit-b.md#sommeil)         |
| Modules du Climate Action Kit                           | services, sommeil et premiers registres lus sur le kit | **Mesuré**                                                                       |
| pH Sensor                                               | service du catalogue Jacdac                            | **Supposé** : aucun vrai module n'a été lu                                       |

Tant qu'il dort, l'Env Sensor émulé ne donne aucune lecture et l'Accelerometer donne des zéros. Ils se réveillent quand la carte écrit leur intensité, demande une lecture ou demande des échantillons. Une fois réveillé, l'Env Sensor annonce encore « en préparation » jusqu'à la première lecture demandée ou envoyée.

Les réponses ne partent pas comme celles de la bibliothèque (code de `main.cpp` et de `jacdac_emulator.py`) :

- L'émulateur n'envoie ni réponse, ni annonce, ni événement moins de 2 ms après le dernier octet reçu.
- Il ne garde pas la milliseconde que la bibliothèque laisse entre deux de ses trames : un vrai module répond dès qu'il est prêt.
- Il émet sans couper les interruptions. Ses commandes arrivent par une liaison série sans mémoire tampon, et un caractère reçu interruptions coupées serait perdu. La version Arduino a pour cela son propre port, `EmulatorPort.cpp`, qui forme la même trame que la bibliothèque.

## Contrôler la forme des trames {#physical}

Cette partie ne concerne que l'émulateur Arduino. La commande `physical on` échantillonne la ligne quatre millions de fois par seconde, soit un point tous les 0,25 µs, et mesure chaque trame de commande de la carte à tester. Un modèle du récepteur d'un vrai module juge ensuite la trame : celle qu'un module ne recevrait pas n'atteint pas les modules émulés.

| Commande                     | Effet                                                                  |
| ---------------------------- | ---------------------------------------------------------------------- |
| `physical on`                | Démarre l'échantillonnage et le contrôle                               |
| `physical off`               | Les arrête : les trames vont de nouveau directement aux modules émulés |
| `physical`                   | Donne le rapport, puis remet les compteurs à zéro                      |
| `physical rx_ready <µs>`     | Règle le délai du récepteur modélisé, de 0 à 200, 10 par défaut        |
| `physical panic_window <µs>` | Règle la fenêtre de panique, de 0 à 20, 1 par défaut                   |

`reset` coupe le contrôle et remet les deux réglages par défaut.

### Ce qui est mesuré

Pour chaque trame de commande, six durées sont relevées : l'impulsion de départ, la pause qui la suit, le plus grand vide entre deux octets, le vide avant l'impulsion de fin, l'impulsion de fin, et le temps écoulé depuis la fin de la trame de commande précédente. Les trames de l'émulateur lui-même ne sont pas jugées.

Le décodeur (`LineDecoder.h`, `PhysicalConst.h`) prend pour une impulsion de départ un niveau bas de plus de 9,5 µs qui suit au moins 20 µs de niveau haut. Un octet `0x00` ne tient la ligne basse que 9 µs : il n'est jamais pris pour une impulsion.

L'échantillonneur (`LineSampler.cpp`) utilise la minuterie TIM2 et le DMA2 pour copier l'état de PB7 dans un anneau de 16 384 points, soit 4 ms de ligne. La carte émulateur tourne pour cela à 64 MHz, par une configuration d'horloge propre à ce firmware. **Mesuré** : à 32 MHz, l'échantillonneur perd 0,5 à 1 % de ses points.

### Le rapport

| Champ                            | Contenu                                                                                             |
| -------------------------------- | --------------------------------------------------------------------------------------------------- |
| `on`                             | Contrôle en marche ou non                                                                           |
| `rx_ready_us`, `panic_window_us` | Les deux réglages                                                                                   |
| `frames`                         | Trames mesurées                                                                                     |
| `unmeasured`                     | Trames reçues sans mesure, livrées telles quelles aux modules émulés                                |
| `lost_samples`                   | Points que l'échantillonneur a manqués                                                              |
| `dropped`, `drop`                | Trames que le récepteur modélisé rejette, et leur cause : `timeout`, `short`, `crc`, `size`, `uart` |
| `would_panic`                    | Trames qui mettraient un vrai module en erreur                                                      |
| `out_of_spec`                    | Six compteurs de durées hors des fenêtres de la norme                                               |
| `frame_gap_min_us`               | Le plus petit temps entre deux trames de commande, `null` s'il n'y en a pas eu deux                 |
| `last`                           | Les six durées de la dernière trame de commande, au quart de microseconde                           |

Lire le rapport remet à zéro les compteurs et `frame_gap_min_us`, mais ni les réglages ni `last`.

`lost_samples` doit rester à 0 : un seul point manqué décale toutes les mesures suivantes.

`unmeasured` compte les trames que la liaison série de l'émulateur a reçues sans que l'échantillonneur les retrouve. Une trame attend sa mesure 5 ms au plus, puis part vers les modules émulés. **Mesuré** le 2026-12-28, entre deux STeaMi : une ou deux trames sans mesure sur 300 dans 4 essais sur 20, quelle que soit la bibliothèque de la carte à tester.

### Les fenêtres de la norme

**Norme** : `out_of_spec` compare chaque durée aux fenêtres expliquées dans [La ligne de données](./ligne.md).

| Compteur      | Compte une trame quand                                                  |
| ------------- | ----------------------------------------------------------------------- |
| `start_pulse` | l'impulsion de départ sort de 11 à 15 µs                                |
| `start_gap`   | la pause de départ sort de 60 à 89 µs                                   |
| `byte_gap`    | un vide entre deux octets dépasse 80 µs                                 |
| `end_gap`     | le vide avant l'impulsion de fin dépasse 80 µs, ou l'impulsion manque   |
| `end_pulse`   | l'impulsion de fin sort de 11 à 15 µs, ou manque                        |
| `frame_gap`   | la trame commence moins de 200 µs après la trame de commande précédente |

Ces compteurs ne disent pas si un module fonctionne. Les modules KittenBot sortent eux-mêmes de la fenêtre de la pause de départ, et ils demandent à l'inverse plus que la norme sur d'autres durées. `frame_gap` reste à 0 dès que deux trames sont séparées de 200 µs, alors que les vrais modules demandent 1 ms entre deux trames de la carte : c'est `frame_gap_min_us` qu'il faut lire pour cette règle ([arduino-steami-lib#656](https://github.com/steamicc/arduino-steami-lib/issues/656)). Les durées que les modules acceptent réellement sont dans [Ce que tolèrent les vrais modules](./tolerances.md).

### Le récepteur modélisé

**Supposé** : le modèle (`ModuleReceiver.cpp`) reprend le code public de [jacdac-c](https://github.com/microsoft/jacdac-c), pas le programme des modules KittenBot.

- La liaison série du module est prête `rx_ready` microsecondes après la fin de l'impulsion de départ. La valeur de 10 µs est un choix : la vraie dépend du microcontrôleur du module et reste à mesurer.
- Une impulsion de départ de plus de 1 ms fait abandonner la trame.
- Une trame qui dépasse son échéance est rejetée (`timeout`). Un dépassement ne fait jamais paniquer.
- `would_panic` compte les trames où un front descendant arrive dans les `panic_window` microsecondes qui suivent une erreur de réception autre que l'impulsion de fin. Dans le code de référence, ce cas arrête le module. La valeur de 1 µs est une estimation par comptage d'instructions, pas une mesure. L'émulateur compte ces trames, mais ne redémarre pas ses modules.

### Ce que la mesure ne garantit pas

**Mesuré** : la même carte varie de plusieurs microsecondes d'un essai à l'autre avec le même firmware (pause de départ de 27,00 µs puis de 24,25 µs). Les suites d'essais n'exigent donc aucune tolérance sur les durées, voir [Essayer la bibliothèque](./essais.md#emulateur). La résolution de 0,25 µs n'est vérifiée que par des tests sur ordinateur, avec des enregistrements fabriqués.

## Exemple : un module débranché en plein programme

Avec le programme du curseur en marche et un Slider émulé, taper :

```text
after 3000 unplug ee03000000000001
after 8000 replug ee03000000000001
```

Trois secondes plus tard, le curseur disparaît ; il revient cinq secondes après. Le programme doit continuer sans s'arrêter, puis retrouver la valeur. Ce comportement est décrit dans [Module absent](../../software/micropython/parcours/jacdac/index.md#module-absent).

## Lancer les scénarios automatiques

Chaque bibliothèque a une suite de scénarios qui pilote l'émulateur et vérifie ce que voit la carte à tester : 28 scénarios pour MicroPython, 29 pour Arduino. Dans le dépôt de la bibliothèque, avec le câble en place :

```bash
make test-jacdac-emulated PORT=<carte à tester> EMULATOR_PORT=<carte émulateur>
```

Avec la bibliothèque Arduino, la commande change le programme de la carte à tester. Sous Linux, les noms de `/dev/serial/by-id/` contiennent le numéro de série de la carte et ne dépendent pas de l'ordre de branchement.

Au début de la séance, la suite s'arrête si elle voit sur la ligne un appareil dont l'identifiant ne commence pas par `ee` : un module étranger change la découverte et le partage du courant de l'anneau.

Le contenu des suites, leurs options et la conduite à tenir quand un scénario échoue sont dans [Essayer la bibliothèque](./essais.md#emulateur).

## Limites {#limites}

- L'émulateur suit la norme, complétée par des valeurs relevées sur les kits A et B. Il ne contient pas le programme des modules KittenBot.
- Il ne reproduit pas les redémarrages étudiés dans [Modules qui redémarrent](./redemarrages.md), ni les problèmes d'alimentation, puisque le 5 V n'est pas relié.
- Le délai de `restart <id> <ms>` est celui que donne l'essai, pas une durée relevée sur un module. Rien d'autre d'un vrai démarrage n'est joué : aucun parasite sur la ligne, et un module qui répond dès la première milliseconde.
- L'Env Sensor émulé se tait tant qu'il dort, comme le vrai module du kit B : une température lue à 0 juste après un redémarrage n'est donc pas jouée. Ce cas est porté par un capteur de distance, qui répond 0 endormi : l'Ultrasonic Sensor dans la version Arduino, le Sonar Sensor dans la version MicroPython.
- La limitation de courant du RGB Ring n'est pas reproduite : le registre `0x180` de l'anneau recopie sa luminosité.
- La variante du Light Sensor n'a pas été relevée : l'émulateur ne répond pas à cette lecture. L'effet d'une autre valeur de `streaming_interval` non plus.
- Le ruban émulé n'exécute que le programme lumineux qu'envoie la classe `RgbStrip`. Ses registres sont les valeurs par défaut de la norme : sur le vrai module, seul l'identifiant de produit a été lu. La version Arduino dessine 255 LED au plus.
- **Mesuré** sur le module Servo, sans servomoteur branché : le registre d'angle donne 0 après une demande de −30, et 180 après 181, 200 ou 360. L'émulateur reprend ces deux butées, pas le mouvement.
- Les diffusions d'arrêt du module Power ne sont pas envoyées.
- Le capteur à ultrasons émulé répond toujours, alors que le vrai se tait sur la STeaMi ([micropython-steami-lib#866](https://github.com/steamicc/micropython-steami-lib/issues/866)). Son sommeil et son réveil en 100 ms sont **supposés**. Voir [Les modules du kit B](./kit-b.md#ultrasons).
- **Mesuré** : les modules du Climate Action Kit suivent les registres lus sur les vrais. Les sauts du Sonar Sensor ne sont pas reproduits, et les 100 ms de réveil des capteurs sont inventés. **Supposé** : le pH Sensor n'a pas été lu. Il dort dans la version MicroPython et pas dans la version Arduino, pour que la bibliothèque rencontre les deux cas. Voir [Les modules du kit climat](./kit-climat.md#emulateurs).
- L'émulateur MicroPython ne mesure pas la forme des trames.

Un essai avec de vrais modules reste nécessaire avant de conclure qu'un pilote fonctionne.

## Voir aussi

- [Essayer la bibliothèque](./essais.md) : la place de l'émulateur parmi les autres essais, et les règles du banc.
- [Les modules du kit A](./kit-a.md) et [du kit B](./kit-b.md) : les services et registres que l'émulateur reproduit.
- [Analyseur, tableau de bord, simulateurs](./outils-navigateur.md) : les outils qui ne demandent pas de seconde carte.
- [De la norme au code](./implementation.md) : ajouter un module à la bibliothèque.
- Le code de l'émulateur [Arduino](https://github.com/steamicc/arduino-steami-lib/tree/main/tests/jacdac_emulator) et [MicroPython](https://github.com/steamicc/micropython-steami-lib/tree/main/tests/jacdac_emulator), et le [protocole complet des commandes](https://github.com/steamicc/micropython-steami-lib/blob/main/docs/superpowers/specs/2026-12-18-jacdac-emulator-design.md).
