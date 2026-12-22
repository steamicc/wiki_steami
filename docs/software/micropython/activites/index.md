---
title: Activités
sidebar_position: 11
description: 'Projets et activités MicroPython prêts à essayer sur la carte STeaMi : jeux, son, Bluetooth, robot, calibration et fiches du Wiki@LAB.'
parite_sections_seules:
  - Lancer un programme
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites Keyestudio -->

export const cartes = [
{
titre: 'Jeux et démo',
texte: 'Snake, Dino Steam, Puissance 4 et démo à menus de la carte sur l’écran rond.',
image: '/img/software/micropython/activites/snake-v1c.webp',
alt: 'Écran d’accueil du jeu Serpent rond : le titre, puis « MENU : jouer » et « A/B : tourner »',
lien: '/docs/software/micropython/activites/jeux-et-demo',
},
{
titre: 'Son',
texte: 'Sonomètre, interrupteur à claquement, accordeur et auto-test du buzzer.',
image: '/img/software/micropython/activites/sound-meter-v1c.webp',
alt: 'Sonomètre sur l’écran rond : jauge verte du niveau sonore, valeur en dB SPL et maximum atteint',
lien: '/docs/software/micropython/activites/son',
},
{
titre: 'Bluetooth',
texte: 'Balise, détection de proximité, chasse au trésor chaud-froid, trilatération et dialogue GATT.',
image: '/img/software/micropython/activites/ble-beacon-v1c.webp',
alt: 'Écran de la balise Bluetooth : la température annoncée, le nom de la carte et « Annonce en cours »',
lien: '/docs/software/micropython/activites/bluetooth',
},
{
titre: 'Scénarios à plusieurs cartes',
texte: 'Trois scénarios Bluetooth où capteurs, relais et actionneurs échangent des mesures.',
image: '/img/software/micropython/activites/scenario-3-relay-1-v1c.webp',
alt: 'Écran d’une carte relais d’un scénario à plusieurs cartes : « STeaMi-R1 » et « Relais maillé »',
lien: '/docs/software/micropython/activites/scenarios',
},
{
titre: 'Servomoteur',
texte: 'Un petit programme pour balayer un servomoteur branché sur le connecteur edge. Les LED sont dans Entrées et sorties.',
image: '/img/diagrams/edge-connector.svg',
alt: 'Schéma du connecteur de bord compatible micro:bit de la carte STeaMi',
lien: '/docs/software/micropython/activites/servomoteur',
},
{
titre: 'Calibrer les capteurs',
texte: 'Comparer et corriger accéléromètre, température, boussole et microphone en classe.',
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: 'Boussole sur l’écran rond : cadran gradué avec les points cardinaux et une aiguille qui indique le nord',
lien: '/docs/software/micropython/activites/calibration',
},
{
titre: 'Activités du Wiki@LAB',
texte: 'Parcours de 21 fiches pédagogiques progressives du LAB (prise en main, ExAO et dépannage).',
image: '/img/software/micropython/jumelles/ecran-comfort-bar-demo-v1c.webp',
alt: 'Mesure de température sur l’écran rond : la valeur en degrés Celsius au-dessus d’une barre verte',
lien: '/docs/software/micropython/activites/wiki-lab',
},
{
titre: 'Robot KS4034F',
texte: 'Six programmes pour piloter le robot Keyestudio KS4034F : suivi de ligne, obstacles et radar.',
image: '/img/software/carte-v1c-dessus.webp',
alt: "Carte STeaMi V1c vue de dessus, deux yeux jaunes en arc de cercle à l'écran, avec son connecteur edge qui se branche sur le robot",
lien: '/docs/software/micropython/activites/robot-ks4034f',
},
{
titre: 'Consommation électrique',
texte: 'Neuf activités de mesure du courant sur batterie (LED, buzzer, capteurs, écran et BLE).',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond : arc blanc gradué de 0 à 100 sous le titre « Batterie »',
lien: '/docs/software/micropython/activites/consommation',
},
];

# Activités

Des projets complets en MicroPython à lancer sur la carte — jeux, son, Bluetooth, robot, calibration et fiches pédagogiques. Sous chaque programme, le bouton **Essayer sur la carte** permet de l'exécuter directement depuis le navigateur, sans rien installer.

## Les activités

<AccueilCartes cartes={cartes} />

## Bon à savoir avant de commencer

- **Compatibilité V1a, V1b et V1c** : les programmes utilisent la couche `steami` (`steami.Screen`, `steami.Battery`, `steami.Distance`…), qui reconnaît la release de la carte (voir [Révisions de la carte](/docs/hardware/revisions)). L'écran de la V1c est en couleur, celui de la V1a et de la V1b en 16 niveaux de gris, sans lettres accentuées (voir [Écran](../ecran/index.md)).
- **Équivalents Arduino interopérables** : chaque activité existe aussi [en Arduino](../../arduino/activites/index.md) avec les mêmes boutons, textes et trames Bluetooth — une carte MicroPython et une carte Arduino peuvent participer ensemble à une même activité multi-cartes.
- **Sources** : les programmes proviennent du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample) (licence GPL-3.0) et ne font pas partie du firmware MicroPython. D'autres exemples du dépôt sont présentés ailleurs : les programmes courts dans [Bases de Python](../bases-python/index.md) et [Petits projets](../petits-projets/index.md), [`io/compteur-de-tapes`](../io/boutons.md), [`ble/reference-xiaomi`](../communication/radio-bluetooth/ble-avance.md#aller-plus-loin) et <LienSample id="io/leds-boutons" />.
- **Fiches pédagogiques** : les 21 fiches ExAO du LAB sont également disponibles sur le [Wiki@LAB (I-NOVMICRO #2)](https://wiki.labaixbidouille.com/projets/inovmicro-exao) (voir [Activités du Wiki@LAB](./wiki-lab.md)).

:::note Pas encore essayées sur une carte

Les descriptions de cette section viennent de la lecture du code des programmes. Aucune de ces activités n'a encore été essayée sur une carte.

:::

## Lancer un programme

Si un programme s'arrête sur un module ou une fonction inconnue, le firmware MicroPython de la carte est trop ancien : le mettre à jour (voir [Installation du firmware](../installation.md)). Les activités Bluetooth demandent la pile radio du second cœur (voir [La pile radio](../communication/radio-bluetooth/index.md#la-pile-radio)).

Sous le code d'une activité, le bouton **Essayer sur la carte** lance le programme sur la carte branchée, avec ses modules d'aide, sans rien installer (voir [Premier essai pas à pas](../premier-essai.md)). Les activités qui modifient la carte demandent d'abord une confirmation. La démo à menus est trop grosse pour le bouton : la lancer avec `mpremote`.

Avec `mpremote`, récupérer le dépôt, par exemple avec git :

```bash
git clone https://github.com/steamicc/micropython-steami-sample.git
cd micropython-steami-sample
```

Chaque exemple est un dossier autonome, qui contient tous les modules dont il a besoin. Pour essayer un programme, carte branchée, monter son dossier, ouvrir la console et importer `main` : les modules d'aide du dossier deviennent importables, sans rien copier sur la carte.

```bash
cd examples/activites/snake
mpremote mount . repl
```

```text
>>> import main
```

La console affiche les messages du programme ; Ctrl-C l'arrête, Ctrl-] quitte mpremote. Ne pas lancer un programme sans fin par `mpremote mount . run main.py` : Ctrl-C y bloquerait mpremote (voir [Un programme sans fin avec mount](../outils/mpremote/commandes.md#un-programme-sans-fin-avec-mount)).

Pour qu'un programme tourne sans ordinateur, l'installer sur la carte : copiés à la racine, les fichiers du dossier restent sur la carte, et `main.py` démarre à chaque mise sous tension. C'est le cas des activités de consommation, qui ne mesurent que câble USB débranché, du robot, qui roule loin de l'ordinateur, et des activités à plusieurs cartes. `mpremote rm :main.py` retire le programme de démarrage (voir [Copier des fichiers sur la carte](../outils/mpremote/commandes.md#copier)).

```bash
cd examples/activites/snake
mpremote cp *.py :
mpremote reset
```

Les modules d'aide d'un exemple (`show_lines.py`, `ks4034f.py`, `servo.py`, `mesh.py`…) sont copiés dans chaque dossier : un exemple ne dépend d'aucun fichier d'un autre dossier. Seule la démo à menus a un `pins.py`, qui crée l'écran et les capteurs de ses dix fichiers.
