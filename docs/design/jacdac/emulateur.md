---
title: Émulateur de modules
sidebar_position: 8
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore jacdac miniterm pyserial keycap unplug replug -->

# Émulateur de modules Jacdac

Une seconde STeaMi peut jouer le rôle des six modules du kit A de KittenBot. Elle s'annonce sur la ligne Jacdac et répond aux lectures comme eux. Un ordinateur la pilote par le port USB : brancher un curseur, le déplacer ou le débrancher devient une commande de texte.

L'émulateur sert à essayer un programme sans posséder le kit, à répéter exactement le même geste, et à provoquer des pannes difficiles à obtenir avec de vrais modules.

<TOCInline toc={toc} />

## Matériel

- Deux cartes STeaMi : la **carte émulateur**, et la **carte à tester**, avec le programme à essayer. Les essais ont été faits avec une V1b et une V1c.
- Un câble USB par carte.
- Un câble Jacdac dont le **conducteur 5 V est coupé**.

[![Deux cartes STeaMi reliées par un câble Jacdac dont le conducteur 5 V est coupé : seules les données et la masse passent. À gauche, la carte émulateur se présente comme un Slider. À droite, la carte à tester contient le programme à essayer. Dans le port série de l'émulateur, plug slider branche le module et level le place à 75 % : la carte à tester lit 75 %. Chaque carte a son câble USB vers l'ordinateur.](/img/diagrams/jacdac-emulateur.svg)](pathname:///img/diagrams/jacdac-emulateur.svg)

:::danger Ne pas relier les deux 5 V
Chaque carte produit son propre 5 V sur le connecteur Jacdac. Avec un câble complet, deux alimentations se retrouvent l'une contre l'autre. Avant de brancher, vérifier au multimètre que le contact 5 V n'est plus relié d'un bout à l'autre du câble, et que les données et la masse le sont encore.
:::

Ne brancher aucun vrai module sur la ligne : il ne serait alimenté que par une des cartes, et ses réponses se mêleraient à celles de l'émulateur.

## Installer l'émulateur

L'émulateur se compile depuis la bibliothèque Arduino :

```bash
git clone https://github.com/steamicc/arduino-steami-lib.git
cd arduino-steami-lib
make setup
make jacdac-emulator
```

Copier ensuite le fichier `.pio/build-jacdac-emulator/steami/firmware.bin` sur le volume `STeaMi` de la carte émulateur. Quand les deux cartes sont branchées, deux volumes portent ce nom : ne brancher que la carte émulateur pendant la copie évite de se tromper.

La copie remplace le programme de la carte et efface ses fichiers MicroPython. L'émulateur démarre ensuite seul à chaque mise sous tension.

## Premier essai

Mettre sur la carte à tester un programme qui utilise un module, par exemple celui du [curseur](/docs/software/micropython/parcours/jacdac/curseur). Ouvrir ensuite le port série de la carte émulateur, à 115 200 bauds :

```bash
python3 -m serial.tools.miniterm --echo --eol LF /dev/ttyACM0 115200
```

L'outil vient du paquet Python `pyserial`. Le nom du port change selon l'ordinateur et l'ordre de branchement. Taper une commande par ligne ; chaque commande reçoit une réponse, `OK` suivi d'un objet JSON, ou `ERR` suivi d'un message :

```text
hello
OK {"protocol": 1, "impl": "arduino", "physical": true}
plug slider
OK {"id": "ee03000000000001"}
plug ring
OK {"id": "ee06000000000001"}
level ee03000000000001 75
OK {}
```

La carte à tester voit alors un Slider placé à 75 % et un RGB Ring. L'identifiant donné par `plug` désigne le module dans les commandes suivantes. Les identifiants par défaut commencent par `ee` et sont les mêmes à chaque essai.

Si `hello` reste sans réponse, vérifier d'abord le port et la fin de ligne : l'émulateur attend le caractère `LF`. Relancer ensuite la carte émulateur avec son bouton Reset, sur la face arrière.

## Commandes

### Brancher et débrancher

| Commande                | Effet                                                                           |
| ----------------------- | ------------------------------------------------------------------------------- |
| `plug <type> [id]`      | Ajoute un module : `keycap`, `rotary`, `slider`, `light`, `magnet` ou `ring`    |
| `unplug <id>`           | Le module se tait, mais garde son état                                          |
| `replug <id>`           | Le module revient                                                               |
| `restart <id>`          | Le module redémarre, comme après une coupure de courant                         |
| `reset`                 | Retire tous les modules et annule les commandes en attente                      |
| `after <ms> <commande>` | Exécute la commande plus tard, par exemple `after 5000 unplug ee03000000000001` |

`restart` répond `ERR restart not visible yet` juste après `plug` : la carte reconnaît un redémarrage au [compteur d'annonces](./trames.md) qui revient en arrière, et ce compteur doit d'abord avoir avancé.

### Agir sur un module

| Commande                            | Modules                             | Effet                                                              |
| ----------------------------------- | ----------------------------------- | ------------------------------------------------------------------ |
| `press <id>`, `release <id>`        | Keycap Button, Rotary Button        | Enfonce ou relâche le bouton                                       |
| `click <id> [n]`                    | Keycap Button, Rotary Button        | Fait `n` appuis courts, un seul par défaut                         |
| `turn <id> <crans>`                 | Rotary Button                       | Tourne du nombre de crans, négatif dans l'autre sens               |
| `level <id> <pourcentage>`          | Slider, Light Sensor, Magnet Sensor | Fixe la valeur, de 0 à 100, et de −100 à 100 pour le Magnet Sensor |
| `magnet <id> in`, `magnet <id> out` | Magnet Sensor                       | Approche ou éloigne un aimant                                      |

Avec `level <id> 100`, la bibliothèque MicroPython lit 99,61 et non 100. Un programme qui attend exactement 100 ne se déclenche donc pas : comparer plutôt à un seuil un peu plus bas.

### Observer et provoquer des pannes

| Commande         | Effet                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| `state <id>`     | Donne les registres du module, et les écritures et commandes reçues depuis le dernier `state`    |
| `stats`          | Compte les trames reçues depuis le dernier `stats`, et les suites d'octets invalides (`bad_crc`) |
| `mute <id> get`  | Le module ne répond plus aux lectures                                                            |
| `mute <id> ack`  | Le module n'accuse plus réception des écritures                                                  |
| `mute <id> none` | Le module répond de nouveau                                                                      |

Une grande réponse à `state` peut bloquer l'émulateur pendant une fraction de seconde : ne pas l'envoyer au milieu d'une mesure.

### Contrôler la forme des trames

La commande `physical on` échantillonne la ligne quatre millions de fois par seconde et mesure chaque trame de la carte à tester : impulsion de départ, pauses, impulsion de fin. Une trame qu'un vrai module ne recevrait pas est alors écartée.

- `physical` donne les compteurs et les dernières durées, en microsecondes, puis remet les compteurs à zéro.
- `physical off` arrête le contrôle.

Le compteur `out_of_spec` compare les durées à celles de la norme, expliquées dans [La ligne de données](./ligne.md). Il ne dit pas si un module fonctionne : les modules KittenBot sortent eux-mêmes de ces fenêtres sur une durée. `would_panic` compte les trames qui mettraient un vrai module en erreur ; l'émulateur les compte, mais ne redémarre pas.

## Exemple : un module débranché en plein programme

Avec le programme du curseur en marche et un Slider émulé, taper :

```text
after 3000 unplug ee03000000000001
after 8000 replug ee03000000000001
```

Trois secondes plus tard, le curseur disparaît ; il revient cinq secondes après. Le programme doit continuer sans s'arrêter, puis retrouver la valeur. Ce comportement est décrit dans [Module absent](/docs/software/micropython/parcours/jacdac#module-absent).

## Lancer les scénarios automatiques

Les deux bibliothèques ont une suite de seize scénarios qui pilote l'émulateur et vérifie ce que voit la carte à tester. Dans le dépôt de la bibliothèque, avec le câble en place :

```bash
make test-jacdac-emulated PORT=<carte à tester> EMULATOR_PORT=<carte émulateur>
```

La commande change le programme de la carte à tester avec la bibliothèque Arduino. Sous Linux, les noms de `/dev/serial/by-id/` contiennent le numéro de série de la carte et ne dépendent pas de l'ordre de branchement.

L'émulateur existe aussi [en MicroPython](https://github.com/steamicc/micropython-steami-lib/tree/main/tests/jacdac_emulator). Il comprend les mêmes commandes pour le kit A, sauf `physical`. La suite de la bibliothèque MicroPython l'envoie elle-même sur la carte émulateur si celle-ci ne contient pas déjà la version Arduino.

## Limites

- L'émulateur suit la norme, complétée par des valeurs relevées sur un kit A. Il ne contient pas le programme des modules KittenBot.
- Il ne reproduit pas les redémarrages spontanés étudiés dans [Modules qui redémarrent](./redemarrages.md), ni les problèmes d'alimentation, puisque le 5 V n'est pas relié.
- La limitation de courant du RGB Ring n'est pas reproduite.
- La répétition des événements a été relevée sur le Rotary Button, puis appliquée à tous les modules.
- Les modules du kit B n'existent que dans l'émulateur MicroPython, pas dans l'émulateur Arduino. Le capteur à ultrasons y répond toujours, alors que le vrai se tait sur la STeaMi. Voir [Les modules du kit B](./kit-b.md).

Un essai avec de vrais modules reste nécessaire avant de conclure qu'un pilote fonctionne.

## Voir aussi

- [Les modules du kit A](./kit-a.md) : les services et registres que l'émulateur reproduit.
- [De la norme au code](./implementation.md) : ajouter un module à la bibliothèque.
- Le [code de l'émulateur](https://github.com/steamicc/arduino-steami-lib/tree/main/tests/jacdac_emulator) et le [protocole complet des commandes](https://github.com/steamicc/micropython-steami-lib/blob/main/docs/superpowers/specs/2026-12-18-jacdac-emulator-design.md).
