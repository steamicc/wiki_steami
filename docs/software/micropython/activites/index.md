---
title: Activités
sidebar_position: 11
parite_sections_seules:
  - Lancer un programme
---

<!-- cspell:ignore activites Keyestudio -->

# Activités

Les activités de cette section sont les programmes du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988) (commit `3a7f816`), sous licence GPL-3.0 : son, jeux, démo de la carte, consommation électrique, Bluetooth à plusieurs cartes et robot KS4034F. Chaque programme est un dossier qui contient un `main.py` et ses modules d'aide. Ces programmes ne font pas partie du firmware MicroPython de la carte : ces pages n'ont pas de bouton **Essayer sur la carte**, seulement des liens vers le dépôt. La section [Lancer un programme](#lancer-un-programme) explique comment les envoyer sur la carte avec [mpremote](../outils/mpremote).

:::note Pas encore essayées sur une carte

Les descriptions de cette section viennent de la lecture du code des programmes au commit `3a7f816`. Aucune de ces activités n'a encore été essayée sur une carte.

:::

Chaque programme a un équivalent Arduino dans le dossier `examples/activites` du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample) (voir [Activités en Arduino](../../arduino/activites/)). Le croquis garde les mêmes boutons, les mêmes seuils, les mêmes textes à l'écran et, pour le Bluetooth, les mêmes trames radio : une carte programmée en MicroPython et une carte programmée en Arduino peuvent jouer ensemble une même activité à plusieurs cartes. Quand le programme MicroPython a un défaut visible, le croquis Arduino le corrige ; ces défauts sont rappelés sous chaque activité.

Les programmes lisent les capteurs et dessinent à l'écran avec la couche `steami` (`steami.Screen`, `steami.Battery`, `steami.Distance`…), qui choisit la puce de chaque release (voir [Révisions de la carte](/docs/hardware/revisions)) : ils tournent tels quels sur la V1a, la V1b et la V1c. L'écran de la V1c est en couleur, celui de la V1a et de la V1b en 16 niveaux de gris, sans lettres accentuées (voir [Écran](../ecran)).

Le dépôt compte trois autres programmes. Deux sont présentés sur d'autres pages du wiki avec leur équivalent Arduino : [`button/tap_counter`](../io#boutons) (Entrées et sorties) et [`ble/xiaomi_reference`](../communication#aller-plus-loin) (Communication). Le troisième, [`button/set_led_on`](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/button/set_led_on), allume les LED avec les boutons A, B et MENU, comme le croquis [`io/leds-boutons`](../../arduino/io#leds).

Des fiches d'activités pédagogiques progressives en MicroPython (prise en main, capteurs, écran, son, servomoteur, collecte de données) sont également disponibles sur le [Wiki@LAB — I-NOVMICRO #2 : Action EXAO](https://wiki.labaixbidouille.com/projets/inovmicro-exao) (voir [Activités du Wiki@LAB](./wiki-lab)).

## Les pages de la section

- [**LED et servomoteur**](./led-et-servomoteur) : trois petits programmes sans bibliothèque de capteur (LED et servomoteur sur le connecteur edge).
- [**Son**](./son) : sonomètre, interrupteur à claquement, accordeur et auto-test du buzzer avec le microphone.
- [**Jeux et démo**](./jeux-et-demo) : Snake, Dino Steam, Puissance 4 et démo à menus de la carte.
- [**Consommation électrique**](./consommation) : neuf activités de mesure du courant sur batterie (LED, buzzer, capteurs, écran, BLE).
- [**Bluetooth**](./bluetooth) : balise, détection de proximité, chasse au trésor chaud-froid, relevé RSSI, trilatération, réseau de distances, dialogue GATT et thermomètres Xiaomi.
- [**Scénarios à plusieurs cartes**](./scenarios) : trois scénarios Bluetooth où capteurs, relais et actionneurs échangent des mesures.
- [**Robot KS4034F**](./robot-ks4034f) : six programmes pour piloter le robot Keyestudio KS4034F (moteurs, suivi de ligne, évitement d'obstacles, radar à ultrason et banc de test).
- [**Activités du Wiki@LAB**](./wiki-lab) : parcours de 21 fiches pédagogiques progressives du LAB (prise en main, dépannage et activités MicroPython).

## Lancer un programme

Si un programme s'arrête sur un module ou une fonction inconnue, le firmware MicroPython de la carte est trop ancien : le mettre à jour (voir [Installation du firmware](../installation)). Les activités Bluetooth demandent la pile radio du second cœur (voir [La pile radio](../communication#la-pile-radio)).

Récupérer le dépôt, par exemple avec git :

```bash
git clone https://github.com/steamicc/micropython-steami-sample.git
cd micropython-steami-sample
```

Pour essayer un programme, carte branchée, monter son dossier et lancer `main.py` : les modules d'aide du dossier (`pins.py`…) deviennent importables, sans rien copier sur la carte (voir [Monter un dossier local](../outils/mpremote#monter-un-dossier-local)). La console de mpremote affiche les messages du programme ; Ctrl+C l'arrête.

```bash
cd game/snake
mpremote mount . run main.py
```

Pour qu'un programme tourne sans ordinateur, l'installer sur la carte : copié à la racine, `main.py` démarre à chaque mise sous tension. C'est le cas des activités de consommation, qui ne mesurent que câble USB débranché, du robot, qui roule loin de l'ordinateur, et des activités à plusieurs cartes. Les fichiers copiés restent sur la carte : `mpremote rm :main.py` retire le programme de démarrage (voir [Copier des fichiers sur la carte](../outils/mpremote#copier-des-fichiers-sur-la-carte)).

```bash
cd game/snake
mpremote cp *.py :
mpremote reset
```

Trois groupes de programmes importent des modules placés dans le dossier parent. Les monter depuis ce dossier, ou copier ces modules avec le programme :

- `battery/` : les programmes de consommation, sauf ceux de `print_BLE_talk_consumption`, qui ont leur propre `pins.py`, importent `battery/pins.py`. Pour essayer : `cd battery` puis `mpremote mount . run print_LED_consumption/main.py`. Pour installer : `cd battery/print_LED_consumption` puis `mpremote cp ../pins.py main.py :`.
- `scenario/scenario_3/` : les six programmes importent `pins.py`, `mesh.py` et `peripheral_base.py` ou `relay_base.py`, placés dans `scenario/scenario_3/`. Pour essayer : `cd scenario/scenario_3` puis `mpremote mount . run peripheral_1/main.py`. Pour installer un périphérique : `mpremote cp pins.py mesh.py peripheral_base.py :` puis `mpremote cp peripheral_1/main.py :main.py` ; un relais prend `relay_base.py` à la place de `peripheral_base.py`.
- `robot/KS4034F/` : les programmes importent le pilote `ks4034f.py`. Pour essayer : `cd robot/KS4034F` puis `mpremote mount . run example_simple.py` (ou `control_motors/main.py`). Pour installer : `mpremote cp ks4034f.py :` puis `mpremote cp example_simple.py :main.py`.
