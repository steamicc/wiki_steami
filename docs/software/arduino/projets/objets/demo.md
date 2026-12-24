---
title: Le tour de la carte en un programme
sidebar_position: 11
description: 'Une démo à menus : LED, boutons, buzzer, capteurs, écran et Bluetooth.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Le tour de la carte en un programme

Une démo à menus qui fait le tour de la carte. Le menu principal propose `LED`, `BOUTONS`, `BUZZER`, `CAPTEURS`, `GESTES`, `ÉCRAN` et `BLE` :

- **LED** : allumer ou éteindre la LED rouge, bleue ou verte ;
- **BOUTONS** : afficher le bouton appuyé ;
- **BUZZER** : jouer une mélodie, avec un anneau de progression autour de l'écran ;
- **CAPTEURS** : température, humidité, distance et lumière, mises à jour en continu ;
- **GESTES** : le geste de la main vu par le capteur APDS-9960 ;
- **ÉCRAN** : quatre démos graphiques, TEXTE (les caractères ASCII en couleurs), GRIS (bandes de gris), ANIM (un cube 3D qui tourne) et STEAMI (deux yeux dont la pupille se décale chaque seconde) ;
- **BLE** : RECEVOIR cherche les appareils Bluetooth proches pendant 1 s et les montre un par un ; ÉMETTRE lance l'échange de distance entre cartes STeaMi décrit dans [Réseau de cartes qui partagent leur distance](/docs/software/arduino/projets/plusieurs/ble-steami-adv).

Le croquis compte plusieurs fichiers : `demo.ino`, ci-dessous, et un fichier `.cpp` par module du programme MicroPython (`led.cpp`, `buzzer.cpp`, `screen.cpp`, `ble.cpp`…), à lire dans le [dossier du croquis](https://github.com/steamicc/arduino-steami-sample/tree/main/examples/activites/demo).

**Matériel** : une carte, V1a, V1b ou V1c. La V1c n'a pas de capteur de lumière et de gestes : CAPTEURS y affiche « Lum: 0 » et GESTES « Pas de capteur ». BLE demande la pile radio (voir [Programmes Bluetooth](/docs/software/arduino/explorer/radio/programmes)) ; ÉMETTRE demande une autre carte STeaMi qui fait tourner cette démo, en Arduino ou en MicroPython, ou l'activité [Réseau de cartes qui partagent leur distance](/docs/software/arduino/projets/plusieurs/ble-steami-adv).

**Ce qu'on observe** : A et B parcourent le menu, MENU entre dans un sous-menu ; dans un sous-menu, MENU choisit l'élément et QUITTER revient au menu ; dans une démo, MENU revient au menu. Les textes à l'écran et les messages du moniteur série sont en français.

Toutes les notes d'une mélodie sont jouées ; une recherche BLE qui ne trouve rien affiche « Aucun résultat » ; « MENU » reste affiché une demi-seconde dans BOUTONS ; une démo ne se quitte que sur un nouvel appui de MENU. La recherche BLE est active : elle lit aussi les noms envoyés en réponse de scan.

**En MicroPython** : [Le tour de la carte en un programme](/docs/software/micropython/projets/objets/demo).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : MENU en haut, puis LED, sélectionné avec une flèche sur une barre claire, BOUTONS, BUZZER, CAPTEURS, GESTES et ÉCRAN](/img/software/arduino/activites/demo-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/demo/demo.ino

```

<EssayerExemple id="activites/demo" source="sample" />
