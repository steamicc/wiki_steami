---
title: Essayer la bibliothèque
sidebar_position: 16
description: "Les quatre étages d'essais des bibliothèques Jacdac de la STeaMi : tests sur ordinateur, scénarios sur l'émulateur, suites sur de vrais modules et comptage des redémarrages, avec ce que chacun prouve."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Ctrl Haptic jacdac Keycap KittenBot mpremote pytest Unity xfail -->

# Essayer la bibliothèque : tests, émulateur, vrais modules

Les bibliothèques MicroPython et Arduino s'essaient de quatre façons, de la moins coûteuse à la plus fidèle. Cette page dit ce que chaque étage vérifie, comment le lancer et ce qui reste à essayer sur de vrais modules.

<TOCInline toc={toc} />

## Quatre étages

| Étage                                      | Matériel                       | Ce qu'il vérifie                                                        | Ce qu'il ne vérifie pas                                          |
| ------------------------------------------ | ------------------------------ | ----------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [Tests sur ordinateur](#ordinateur)        | aucun                          | Les règles du code : trames, bus, pilotes, tables                       | Les durées sur la ligne, le matériel                             |
| [Scénarios sur l'émulateur](#emulateur)    | deux STeaMi, un câble sans 5 V | Le comportement de la bibliothèque sur une vraie ligne, geste par geste | Le programme des vrais modules, l'alimentation, les redémarrages |
| [Suites sur de vrais modules](#modules)    | une STeaMi et les modules      | Chaque module répond, et sa valeur est plausible                        | Les gestes, que personne ne fait pendant l'essai                 |
| [Comptage des redémarrages](#redemarrages) | une STeaMi et les modules      | Les modules tiennent sous le trafic de la carte                         | Le reste                                                         |

Seuls les tests sur ordinateur tournent en intégration continue : aucune machine d'intégration n'a de carte. Les trois autres étages se lancent à la main, au banc.

## Tests sur ordinateur {#ordinateur}

Ils fonctionnent sans carte ni module, et montrent chaque règle sur un exemple court.

```bash
make test          # micropython-steami-lib : tests « mock »
make test-native   # arduino-steami-lib : tests natifs
```

En MicroPython, la bibliothèque tourne sur l'ordinateur contre une fausse ligne. En Arduino, les mêmes cas sont compilés pour l'ordinateur. Quelques fichiers à lire en premier :

| Sujet                                | MicroPython                                         | Arduino                                  |
| ------------------------------------ | --------------------------------------------------- | ---------------------------------------- |
| Trames                               | [`test_jacdac_frames_mock.py`][mpy-frames]          | [`test_jacdac_frames`][ard-frames]       |
| Bus                                  | [`test_jacdac_bus_mock.py`][mpy-bus]                | [`test_jacdac_bus`][ard-bus]             |
| Un pilote, le Slider                 | [`test_jacdac_slider_mock.py`][mpy-slider]          | [`test_jacdac_slider`][ard-slider]       |
| Pilotes comparés au catalogue Jacdac | [`test_jacdac_catalogue_mock.py`][mpy-catalogue]    | [`test_jacdac_catalogue`][ard-catalogue] |
| Silence demandé avant d'émettre      | [`test_jacdac_quiet_mock.py`][mpy-quiet]            | [`test_jacdac_quiet`][ard-quiet]         |
| Contrat du port                      | [`test_jacdac_port_contract_mock.py`][mpy-contract] | sans équivalent                          |
| Tampon lu par une page web           | [`test_jacdac_bridge_host_mock.py`][mpy-bridge]     | [`test_jacdac_bridge`][ard-bridge]       |

Les tests du catalogue comparent ce que les pilotes recopient à la main (classe de chaque service, adresses des registres, des commandes et des événements, format des octets, identifiants de produit) avec le catalogue de [microsoft/jacdac](https://github.com/microsoft/jacdac).

L'émulateur a aussi ses tests sur ordinateur. En MicroPython, `test_jacdac_emulator_wire_mock.py` le place sur un fil simulé en face de la vraie bibliothèque. En Arduino, les suites `test_jacdac_emulator_*` vérifient son décodeur, son récepteur modélisé et son modèle de modules sur des enregistrements fabriqués, et `make test-jacdac-host` vérifie le côté ordinateur des scénarios. Dans arduino-steami-lib, `make ci` lance tous ces tests et compile les deux firmwares du banc (émulateur et scénarios), sans les exécuter sur une carte.

## Scénarios sur l'émulateur {#emulateur}

Une seconde STeaMi joue les modules, décrite dans [Émulateur de modules](./emulateur.md). Un programme sur l'ordinateur pilote l'émulateur, lance un scénario sur la carte à tester et compare le résultat.

```bash
make test-jacdac-emulated PORT=<carte à tester> EMULATOR_PORT=<carte émulateur>
```

La commande est la même dans les deux dépôts. La suite MicroPython compte 28 scénarios, la suite Arduino 29. Les scénarios communs ont le même contenu, instruction pour instruction : les deux bibliothèques sont tenues au même comportement. Seuls les scénarios de [redémarrage annoncé en retard ou deux fois](#annonce-retardee) ont été écrits séparément dans chaque suite.

| Scénarios                                                    | Ce qui est vérifié                                                                    |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Découverte                                                   | Les six modules du kit A sont nommés                                                  |
| Boutons, molette, curseur, lumière, aimant, anneau           | Valeurs, événements, comptes d'appuis, partage du courant entre deux anneaux          |
| Redémarrage entre deux clics, anneau redémarré               | Les deux clics sont comptés ; l'anneau reçoit de nouveau sa luminosité et son plafond |
| Redémarrage annoncé en retard, ou deux fois au même compteur | Voir [ci-dessous](#annonce-retardee)                                                  |
| Module débranché puis rebranché                              | Le programme continue et retrouve la valeur                                           |
| Deux modules du même type, `choose`                          | Chaque objet prend un module différent ; `choose` prend celui qui est cliqué          |
| `mute get`, `mute ack`                                       | Une lecture sans réponse donne `nan` ; une écriture sans accusé échoue                |
| `identify`                                                   | La commande atteint le module                                                         |
| Kit B, capteur à ultrasons, Climate Action Kit, pH Sensor    | Chaque pilote lit et commande son module émulé                                        |
| Trafic et forme des trames d'une boucle de lecture           | Voir ci-dessous                                                                       |

Hors redémarrages annoncés en retard, un scénario n'existe qu'en MicroPython : un bouton choisi, rendu par `release()`, puis choisi de nouveau. Quatre n'existent qu'en Arduino : `frame_shape_under_interrupts`, `frames_in_a_row_stay_apart`, `servo_angles` (les deux butées du Servo) et `restarted_ring_is_written_again_without_a_call` (l'image d'un anneau redémarré réécrite sans appel du croquis).

### Redémarrage annoncé en retard, ou deux fois {#annonce-retardee}

Ces scénarios jouent un redémarrage comme le fait un vrai module : annoncé quelque temps après le démarrage (`restart <id> <ms>`), ou deux fois de suite au même compteur (deux `restart` à moins de 523 ms d'écart). Ils demandent un émulateur de `protocol` 6 ou plus, et sont sautés, raison donnée, sur un émulateur plus ancien.

| Scénario                                                                                                  | Suite       | Déroulé                                                                                                                      | Exigé                                                                            |
| --------------------------------------------------------------------------------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `press_before_the_announce_of_a_restart` (`..._counts` en MicroPython)                                    | les deux    | Un bouton redémarre et envoie un clic avant son annonce, retenue 300 ms en Arduino, 500 ms en MicroPython                    | Un appui et un relâchement comptés                                               |
| `press_after_a_second_restart_with_the_same_counter`                                                      | MicroPython | Un bouton redémarre, envoie un clic, redémarre 400 ms au plus après et annonce 1 une seconde fois, puis envoie un autre clic | Deux appuis depuis le premier redémarrage                                        |
| `ring_written_again_after_a_second_restart_with_the_same_counter` (`ring_lit_again_...` en MicroPython)   | les deux    | Un anneau redémarre deux fois, à 350 ms d'écart en Arduino, 400 ms au plus en MicroPython                                    | Luminosité, plafond et image écrits de nouveau après le second redémarrage aussi |
| `servo_written_again_after_a_second_restart_with_the_same_counter` (`servo_set_again_...` en MicroPython) | les deux    | De même pour une sortie de servomoteur                                                                                       | Angle et activation écrits de nouveau                                            |
| `ultrasonic_gives_no_zero_before_the_announce_of_a_restart`                                               | Arduino     | L'Ultrasonic Sensor, lu toutes les 100 ms, redémarre quatre fois et s'annonce 400 ms plus tard                               | Aucune lecture à 0                                                               |
| `sonar_reading_is_never_zero_after_a_restart`, deux cas                                                   | MicroPython | Le Sonar Sensor, lu toutes les 100 ms, redémarre avec une annonce retenue 1 s, puis deux fois au même compteur               | Aucune lecture à 0                                                               |

Chaque scénario imprime sur une ligne `RAW` les nombres qu'il juge : garder le journal de l'essai. Leur déroulé dépend du temps que met l'ordinateur entre deux commandes. Quand la séquence visée ne s'est pas produite (l'annonce est partie avant le clic, le second redémarrage est arrivé après le compteur 2), le scénario échoue avec le message « scenario not played ». Ce message ne dit rien de la bibliothèque : relancer l'essai.

**Mesuré** le 2026-12-29 entre une V1c à tester et une V1b émulateur : 27 scénarios passés et 1 sauté en MicroPython (la forme des trames, que l'émulateur MicroPython ne mesure pas), 29 passés en Arduino. Aucune lecture à 0 sur 75 lectures du Sonar Sensor dans chacun des deux cas, ni sur 90 lectures de l'Ultrasonic Sensor. Ces essais portent sur des modules émulés : le délai d'annonce est celui que donne l'essai, pas une durée relevée sur un module. L'Env Sensor émulé se tait tant qu'il dort, comme le vrai : une température lue à 0 n'est pas jouée.

### Ce qui est exigé de la forme des trames {#forme}

Ces scénarios lisent le rapport [`physical`](./emulateur.md#physical) de l'émulateur Arduino. Ils sont sautés si la carte émulateur contient la version MicroPython, qui ne mesure pas la ligne.

| Scénario                        | Bibliothèque | Charge                                                                                             | Exigé                                                                                                  |
| ------------------------------- | ------------ | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `frame_shape_of_a_reading_loop` | les deux     | 20 lectures                                                                                        | `unmeasured`, `lost_samples`, `dropped` et `would_panic` à 0                                           |
| `frame_shape_under_interrupts`  | Arduino      | 300 lectures, une interruption du croquis retient le processeur environ 150 µs chaque milliseconde | `byte_gap` et `end_gap` à 0, `lost_samples`, `dropped` et `would_panic` à 0, `unmeasured` de 2 au plus |
| `frames_in_a_row_stay_apart`    | Arduino      | 100 fois deux commandes à la suite                                                                 | `frame_gap` à 0 et `frame_gap_min_us` d'au moins 1 000, `unmeasured` de 2 au plus                      |

Les compteurs `out_of_spec` du premier scénario et les dernières durées sont affichés, pas vérifiés : les trames sortent des fenêtres de la norme comme celles des modules eux-mêmes, et la même carte varie de plusieurs microsecondes d'un essai à l'autre. Dans le scénario sous interruptions, `start_gap` et `end_pulse` sont seulement affichés : l'interruption peut encore retarder le premier octet.

Les deux derniers scénarios gardent les règles tirées des mesures sur vrais modules, aucun silence dans une trame ([arduino-steami-lib#655](https://github.com/steamicc/arduino-steami-lib/issues/655)) et 1 ms entre deux trames de la carte ([arduino-steami-lib#656](https://github.com/steamicc/arduino-steami-lib/issues/656)). Ces mesures sont dans [Ce que tolèrent les vrais modules](./tolerances.md).

**Mesuré** le 2026-12-28, entre deux STeaMi : l'émulateur reçoit parfois une trame sans la mesurer, une ou deux sur 300 dans 4 essais sur 20, et une sur 200 dans 2 essais sur 11 pour les trames enchaînées. D'où la tolérance de 2 sur `unmeasured`.

### Suite MicroPython

Chaque scénario est un script envoyé par `mpremote`, qui redémarre l'interpréteur pour une durée variable. Le script imprime `SYNC <nom>` quand ses objets sont liés : l'ordinateur envoie alors ses commandes à l'émulateur, puis le script attend un temps fixe et vérifie. Une lecture qui suit un `level` attend plus de 50 ms, parce que la bibliothèque réutilise une réponse de moins de 50 ms.

| Réglage                                             | `make`        | Par défaut                                   |
| --------------------------------------------------- | ------------- | -------------------------------------------- |
| Essayer la bibliothèque déjà installée sur la carte | `INSTALLED=1` | les sources du dépôt, montées par `mpremote` |
| Délai accordé à chaque script, en secondes          | `TIMEOUT=120` | 60                                           |

Les attentes des scripts, de quelques centaines de millisecondes, ont été choisies sur une STeaMi. La suite vérifie le comportement, pas la vitesse.

### Suite Arduino

La carte à tester reçoit un firmware de scénarios (`make jacdac-scenarios`, dossier [`tests/jacdac_scenarios`][ard-scenarios]). La suite le copie elle-même sur le volume de la carte, qu'elle retrouve par le numéro de série (`Unique ID`) du fichier `DETAILS.TXT`. L'option `--no-flash` de `pytest` garde le firmware en place.

Un seul scénario tourne par démarrage. L'ordinateur relance la carte par un signal « break » d'une seconde sur le port série, puis dialogue en lignes de texte à 115 200 bauds :

| Ligne de la carte           | Sens                                                                                        |
| --------------------------- | ------------------------------------------------------------------------------------------- |
| `READY {"scenarios":[...]}` | Au démarrage, la liste des scénarios                                                        |
| `SYNC <x>`                  | Le scénario est prêt pour les commandes `x` de l'émulateur, et continue après un temps fixe |
| `WAIT <x>`                  | De même, mais le scénario attend que l'ordinateur réponde `go`, 5 s au plus                 |
| `RESULT <json>` puis `DONE` | Le résultat du scénario                                                                     |

L'ordinateur envoie `run <nom>`. Un scénario absent de `READY` échoue avec le message « rebuild and flash » : la carte contient un firmware plus ancien. De même, un émulateur sans `frame_gap_min_us` fait échouer le scénario des trames enchaînées.

### Quand un scénario Arduino échoue

Règle écrite dans le [README des scénarios][ard-scenarios] :

1. Passer d'abord la suite MicroPython sur le même banc, avec le même émulateur et le même câble.
2. Si MicroPython passe et Arduino échoue, c'est un défaut de la bibliothèque Arduino. Il reçoit sa propre issue, et son correctif sa propre demande de fusion, fusionnée d'abord.
3. Si le correctif est long, marquer le scénario `xfail` avec le lien de l'issue.

Ne jamais raccourcir une attente ni élargir une valeur attendue pour obtenir un essai vert.

## Suites sur de vrais modules {#modules}

Une seule carte, avec les modules branchés sur son connecteur Jacdac.

```bash
# micropython-steami-lib
python -m pytest tests/test_jacdac_hardware.py --port /dev/ttyACM0 -v -s

# arduino-steami-lib
make test-hardware/jacdac
```

Chaque suite lit d'abord les classes de service annoncées sur le bus, puis saute les tests dont le module n'est pas au banc. Conditions de l'essai : personne ne touche les modules, aucun aimant près du Magnet Sensor, pièce éclairée, un obstacle devant le Sonar Sensor. L'anneau est toujours éteint à la fin.

| Module                                           | Vérifié                                                |
| ------------------------------------------------ | ------------------------------------------------------ |
| Light Sensor, Slider                             | valeur de 0 à 100                                      |
| Keycap Button, Rotary Button                     | module lié, bouton relâché                             |
| Magnet Sensor                                    | force de 0 à moins de 20, aimant non détecté           |
| Env Sensor                                       | température entre 5 et 45 °C, humidité entre 5 et 95 % |
| Ultrasonic Sensor                                | distance de 0 à 1 000 cm                               |
| Accelerometer                                    | au repos, 1 g à 0,2 près                               |
| Relay, Haptic Output, Servo, RGB Strip, RGB Ring | le module accepte la commande ou l'écriture            |
| Module Power                                     | état « POWERING »                                      |
| Moisture, Solar, Sonar, Line et pH Sensor        | valeur dans l'échelle du capteur                       |
| `choose`                                         | abandonne après son délai quand personne ne clique     |

Pour le Servo et le ruban, la suite ne vérifie que la réponse du module : le mouvement et la lumière sont à constater par la personne au banc. Les tests du Climate Action Kit et du pH Sensor sont écrits, mais n'ont jamais tourné sur de vrais modules (voir [Ce qui reste à essayer](#reste)).

Trois contrôles ne portent pas sur un module en particulier :

- MicroPython : le code natif de `jacdac_native` (`crc16`, `frame_end`) donne le même résultat que la référence en Python sur 110 tampons.
- MicroPython : un `Bus.poll()` sans rien de neuf ne prend rien au tas, sur 4 tours.
- Arduino : le bus garde tous ses modules après un `delay(5000)`, et l'envoi ne retient pas les autres interruptions. Une minuterie à 100 µs tourne pendant 100 diffusions, et sa plus longue attente doit rester sous 150 µs.

Les raisons de ces contrôles sont dans [La bibliothèque MicroPython en détail](./micropython.md) et [La bibliothèque Arduino en détail](./arduino.md).

## Comptage des redémarrages {#redemarrages}

Un module qui redémarre se reconnaît à son compteur d'annonces qui repart de 1. Le protocole du banc compte ces retours pendant une durée fixe, sous un trafic donné de la carte ([micropython-steami-lib#784](https://github.com/steamicc/micropython-steami-lib/issues/784), ouverte au relevé du 2026-12-29). La méthode, les relevés et les causes établies sont dans [Modules qui redémarrent](./redemarrages.md).

## Avant une release {#release}

Règle écrite dans les README des deux émulateurs : l'émulateur ne remplace pas les vrais modules. Avant chaque release qui touche la bibliothèque Jacdac, un passage sur de vrais modules reste requis, avec la [suite matérielle](#modules) et le [comptage des redémarrages](#redemarrages).

## Règles du banc {#banc}

- Repérer les ports série par le numéro de série de la carte, sous `/dev/serial/by-id/`. Les numéros `ttyACM` changent à chaque branchement.
- Avant de copier un firmware, comparer le `Unique ID` du fichier `DETAILS.TXT` du volume avec la carte visée. Ne pas utiliser `pio upload` au banc : la commande choisit une carte toute seule.
- Entre deux STeaMi, utiliser un câble Jacdac dont le conducteur 5 V est coupé. La raison est donnée dans [Émulateur de modules](./emulateur.md).
- Ne rien brancher d'autre sur la ligne pendant les scénarios : la suite s'arrête si elle voit un appareil dont l'identifiant ne commence pas par `ee`.
- La carte émulateur en MicroPython doit avoir le firmware de la release en cours.
- Après les essais, remettre sur chaque carte son programme habituel, puis vérifier que le volume `STeaMi` revient sans fichier `FAIL.TXT` et que la sortie série arrive.

## Ce qui reste à essayer {#reste}

Relevé du 2026-12-29. Chaque ligne renvoie à l'issue ou à la PR qui suit les essais.

| Sujet                         | Ce qui manque                                                                                                                                                                                                                                                                                          | Suivi                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------- |
| Kit B                         | Six positions et chute libre de l'Accelerometer, gestes en Arduino, Env Sensor contre une référence et première lecture à froid, Relay et Haptic avec ou sans module Power, vibrations de plus de 2 s, vrai servomoteur sur chaque sortie, vrai ruban, surcharge du module Power, mêmes essais sur V1c | [micropython-steami-lib#869][i869] |
| Capteur à ultrasons du kit B  | Le vrai module se tait sur la STeaMi, pour une raison inconnue                                                                                                                                                                                                                                         | [micropython-steami-lib#866][i866] |
| Climate Action Kit, pH Sensor | Tout : aucun vrai module n'a été lu. Registres facultatifs, démarrage à froid, sens du Dial, nombre de LED                                                                                                                                                                                             | [micropython-steami-lib#883][i883] |
| Redémarrages                  | L'enquête n'est pas close : une piste d'alimentation est en cours                                                                                                                                                                                                                                      | [micropython-steami-lib#784][i784] |
| Portage sur micro:bit V2      | En cours, non publié : réception et vrais modules non vérifiés                                                                                                                                                                                                                                         | [micropython-steami-lib#914][p914] |

**Mesuré** : les tests matériels du kit B n'ont passé que sur une V1b. Le détail par module est dans [Les modules du kit B](./kit-b.md) et [Les modules du kit climat](./kit-climat.md).

## Voir aussi

- [Émulateur de modules](./emulateur.md) : installation, commandes et rapport `physical`.
- [Ce que tolèrent les vrais modules](./tolerances.md) : les mesures que gardent les scénarios de forme des trames.
- [Analyseur, tableau de bord, simulateurs](./outils-navigateur.md) : observer un programme sans écrire de test.
- [De la norme au code](./implementation.md) : ajouter un module, et ses tests.

[mpy-frames]: https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_frames_mock.py
[mpy-bus]: https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_bus_mock.py
[mpy-slider]: https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_slider_mock.py
[mpy-catalogue]: https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_catalogue_mock.py
[mpy-quiet]: https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_quiet_mock.py
[mpy-contract]: https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_port_contract_mock.py
[mpy-bridge]: https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_bridge_host_mock.py
[ard-frames]: https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_frames/test_main.cpp
[ard-bus]: https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_bus/test_main.cpp
[ard-slider]: https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_slider/test_main.cpp
[ard-catalogue]: https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_catalogue/test_main.cpp
[ard-quiet]: https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_quiet/test_main.cpp
[ard-bridge]: https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_bridge/test_main.cpp
[ard-scenarios]: https://github.com/steamicc/arduino-steami-lib/blob/main/tests/jacdac_scenarios/README.md
[i784]: https://github.com/steamicc/micropython-steami-lib/issues/784
[i866]: https://github.com/steamicc/micropython-steami-lib/issues/866
[i869]: https://github.com/steamicc/micropython-steami-lib/issues/869
[i883]: https://github.com/steamicc/micropython-steami-lib/issues/883
[p914]: https://github.com/steamicc/micropython-steami-lib/pull/914
