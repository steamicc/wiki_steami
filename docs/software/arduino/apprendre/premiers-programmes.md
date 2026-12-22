---
title: Premiers programmes
sidebar_position: 1
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites -->

# Premiers programmes

La LED RGB, les boutons A, B et MENU, le buzzer et le port série sont reliés directement au microcontrôleur STM32WB55. Ils s'utilisent avec les fonctions Arduino habituelles (`pinMode`, `digitalWrite`, `digitalRead`, `tone`, `Serial`), sans aucune bibliothèque à installer.

Les programmes de cette page fonctionnent à l'identique sur les V1a, V1b et V1c. Ils supposent l'Arduino IDE configuré comme indiqué dans [Installer l'Arduino IDE](../outils/arduino-ide.md).

Les croquis de cette page sont repris dans le dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), qui les compile pour la STeaMi et les republie sous licence GPL-3.0.

## Noms des broches

La définition de la carte fournit des noms prêts à l'emploi. Il est inutile de connaître les numéros de broches du microcontrôleur.

| Nom Arduino   | Élément de la carte          | Logique                        |
| ------------- | ---------------------------- | ------------------------------ |
| `LED_RED`     | LED RGB, canal rouge         | `HIGH` = allumée               |
| `LED_GREEN`   | LED RGB, canal vert          | `HIGH` = allumée               |
| `LED_BLUE`    | LED RGB, canal bleu          | `HIGH` = allumée               |
| `LED_BLE`     | LED bleue Bluetooth          | `HIGH` = allumée               |
| `A_BUTTON`    | bouton A (partagé avec P5)   | `LOW` = appuyé, pull-up        |
| `B_BUTTON`    | bouton B (partagé avec P11)  | `LOW` = appuyé, pull-up        |
| `MENU_BUTTON` | bouton MENU                  | `LOW` = appuyé, pull-up        |
| `SPEAKER`     | buzzer                       | `tone()` / `noTone()`          |
| `Serial`      | port série USB (via DAPLink) | 115200 bauds dans les exemples |

`LED_BUILTIN` désigne le canal bleu de la LED RGB.

Les quatre boutons directionnels (D-PAD) ne sont pas reliés directement au microcontrôleur : ils passent par un circuit d'extension d'entrées-sorties. Ils se lisent avec la classe `SteamiButtons` ou le driver `SteamiMCP23009E` de la bibliothèque STeaMi (voir [Entrées et sorties](../explorer/led-boutons/boutons.md)).

## Faire clignoter la LED RGB

Le programme allume successivement les trois couleurs et écrit la couleur courante dans le moniteur série.

```cpp file=.external/arduino-steami-sample/examples/io/clignoter-led/clignoter-led.ino

```

<EssayerExemple id="io/clignoter-led" source="sample" />

En allumant deux canaux en même temps, on obtient du jaune (rouge + vert), du cyan (vert + bleu) ou du magenta (rouge + bleu).

## Lire les boutons

Un bouton appuyé relie sa broche à la masse : la lecture donne `LOW`. Il faut donc activer la résistance de tirage interne avec `INPUT_PULLUP`, sinon la broche « flotte » quand le bouton est relâché.

```cpp file=.external/arduino-steami-sample/examples/io/lire-boutons/lire-boutons.ino

```

<EssayerExemple id="io/lire-boutons" source="sample" />

## Jouer un son

`tone(broche, fréquence)` produit un signal carré à la fréquence demandée, en hertz. `tone(broche, fréquence, durée)` s'arrête seul après la durée indiquée en millisecondes.

```cpp file=.external/arduino-steami-sample/examples/io/jouer-son/jouer-son.ino

```

<EssayerExemple id="io/jouer-son" source="sample" />

Pour jouer une mélodie, enchaîner des appels à `tone()` avec une durée, séparés par des `delay()` un peu plus longs que chaque note.

## Afficher la température à l'écran

Ce dernier croquis utilise la [bibliothèque STeaMi](../demarrer/installation.md), contrairement aux trois précédents : `SteamiScreen` dessine sur l'écran rond, `SteamiTemperature` lit le capteur de température. Chaque seconde, il efface l'écran, dessine le titre « Bonjour » en haut et la température au centre, avec une décimale, puis l'écrit dans le moniteur série. Sans l'effacement, les chiffres se superposeraient d'un tour à l'autre. C'est le jumeau du [premier programme en blocs](../../blocs/demarrer/premier-essai.md).

```cpp file=.external/arduino-steami-sample/examples/carte/premier-programme/premier-programme.ino

```

<EssayerExemple id="carte/premier-programme" source="sample" />

Sur une V1c, l'écran montre « Bonjour » en haut et la température au centre :

![Écran rond de 240 pixels d'une V1c : Bonjour en haut, 26.4 °C au centre](/img/software/blocs/premier-programme-v1c.webp)

Le moniteur série, à 115200 bauds, écrit une ligne par seconde, avec deux décimales :

```text
25.23
25.23
25.22
```

## Démo à menus {#demo}

Une démo à menus qui fait le tour de la carte. Le menu principal propose `LED`, `BOUTONS`, `BUZZER`, `CAPTEURS`, `GESTES`, `ÉCRAN` et `BLE` :

- **LED** : allumer ou éteindre la LED rouge, bleue ou verte ;
- **BOUTONS** : afficher le bouton appuyé ;
- **BUZZER** : jouer une mélodie, avec un anneau de progression autour de l'écran ;
- **CAPTEURS** : température, humidité, distance et lumière, mises à jour en continu ;
- **GESTES** : le geste de la main vu par le capteur APDS-9960 ;
- **ÉCRAN** : quatre démos graphiques, TEXTE (les caractères ASCII en couleurs), GRIS (bandes de gris), ANIM (un cube 3D qui tourne) et STEAMI (un visage qui cligne de l'œil) ;
- **BLE** : RECEVOIR cherche les appareils Bluetooth proches pendant 1 s et les montre un par un ; ÉMETTRE lance l'échange de distance entre cartes STeaMi décrit dans [Réseau de cartes qui partagent leur distance](../projets/plusieurs.md#ble-steami-adv).

Le croquis compte plusieurs fichiers : `demo.ino`, ci-dessous, et un fichier `.cpp` par module du programme MicroPython (`led.cpp`, `buzzer.cpp`, `screen.cpp`, `ble.cpp`…), à lire dans le [dossier du croquis](https://github.com/steamicc/arduino-steami-sample/tree/v1.11.0/examples/activites/demo).

**Matériel** : une carte, V1a, V1b ou V1c. La V1c n'a pas de capteur de lumière et de gestes : CAPTEURS y affiche « Lum: 0 » et GESTES « Pas de capteur ». BLE demande la pile radio (voir [Programmes Bluetooth](../explorer/radio/programmes.md)) ; ÉMETTRE demande une autre carte STeaMi qui fait tourner cette démo, en Arduino ou en MicroPython, ou l'activité [Réseau de cartes qui partagent leur distance](../projets/plusieurs.md#ble-steami-adv).

**Ce qu'on observe** : A et B parcourent le menu, MENU entre dans un sous-menu ; dans un sous-menu, MENU choisit l'élément et QUITTER revient au menu ; dans une démo, MENU revient au menu. Les textes à l'écran et les messages du moniteur série sont en français, comme dans le programme MicroPython.

Comme dans le programme MicroPython : toutes les notes d'une mélodie sont jouées ; une recherche BLE qui ne trouve rien affiche « Aucun résultat » ; « MENU » reste affiché une demi-seconde dans BOUTONS ; une démo ne se quitte que sur un nouvel appui de MENU. La recherche BLE est active : elle lit aussi les noms envoyés en réponse de scan.

**En MicroPython** : <LienSample id="activites/demo" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : MENU en haut, puis LED, sélectionné avec une flèche sur une barre claire, BOUTONS, BUZZER, CAPTEURS, GESTES et ÉCRAN](/img/software/arduino/activites/demo-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/demo/demo.ino

```

<EssayerExemple id="activites/demo" source="sample" />

## Étapes suivantes

- [Bibliothèques STeaMi](../demarrer/installation.md) : installer les drivers des capteurs.
- [Explorer la carte](../explorer/index.md) : lire les capteurs de la carte.
- [Écran](../explorer/ecran/index.md) : dessiner et afficher des mesures sur l'écran rond.
