---
title: Jeux et démo
sidebar_position: 3
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites -->

Jeux et démo de la carte

Trois jeux à l'écran et aux boutons ainsi qu'une démo à menus qui fait le tour de la carte.

Sur cette page :

<TOCInline toc={toc} />

## Jeux

Trois jeux à l'écran et aux boutons, avec `SteamiScreen` et `SteamiButtons`. Ils calculent en unités de l'écran de 128 pixels et les agrandissent sur l'écran de 240 pixels de la V1c : le même jeu tourne sur les trois releases. Les textes à l'écran sont en français, comme dans les programmes MicroPython (« MENU : jouer », « PERDU ! »…). Avec `SteamiButtons`, un appui compte une fois, même si le bouton reste enfoncé, sauf pour les sauts de Dino Steam, qui lit aussi l'état du bouton : un bouton tenu y enchaîne les sauts.

### Snake {#snake}

Le serpent avance sur une grille de 32 × 32 cases, limitée au disque de l'écran rond. Il mange les pommes rouges et grandit ; il perd s'il touche son corps ou le bord du cercle.

**Matériel** : une carte, V1a, V1b ou V1c. Une case fait 4 pixels sur l'écran de 128 pixels et 7 sur celui de 240 pixels.

**Ce qu'on observe** : MENU démarre la partie et la relance après la partie perdue. A fait tourner le serpent à droite, B à gauche, une fois par appui.

Comme dans le programme MicroPython : le serpent peut entrer dans la case que sa queue quitte au même moment, la première pomme n'apparaît jamais sous la tête et la partie s'arrête si le serpent remplit le cercle. Le hasard part de `micros()` au premier appui sur MENU, pour ne pas rejouer toujours la même partie.

**En MicroPython** : <LienSample id="activites/snake" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Photo de l'écran rond d'une V1c : SERPENT ROND au centre, puis MENU : jouer et A/B : tourner](/img/software/arduino/activites/snake-v1c.png)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/snake/snake.ino

```

<EssayerExemple id="activites/snake" source="sample" />

### Dino Steam {#dino-steam}

Une course sans fin : le personnage STeaMi saute par-dessus des cactus qui arrivent de plus en plus vite. Chaque cactus passé donne un point.

**Matériel** : une carte, V1a, V1b ou V1c. Un pixel du personnage fait 1 pixel sur l'écran de 128 pixels et 2 sur celui de 240 pixels.

**Ce qu'on observe** : MENU démarre la partie, la met en pause et la relance après la partie perdue. A fait un petit saut, B un grand saut ; un bouton tenu enchaîne les sauts. La collision reste celle du programme MicroPython : le personnage perd déjà quand son pied passe jusqu'à 3 unités au-dessus du cactus.

Comme dans le programme MicroPython : « Pause » s'affiche dès l'appui sur MENU et la partie reprend à l'appui suivant ; l'appui qui démarre la partie ne la met pas aussitôt en pause ; un appui bref sur A ou B entre deux images n'est pas perdu.

**En MicroPython** : <LienSample id="activites/dino-steam" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Photo de l'écran rond d'une V1c : Dino Steam au centre, puis MENU : jouer et A/B : sauter](/img/software/arduino/activites/dino-steam-v1c.png)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/dino-steam/dino-steam.ino

```

<EssayerExemple id="activites/dino-steam" source="sample" />

### Puissance 4 {#tic-tac-toe}

Malgré son nom, `tic-tac-toe` est un Puissance 4 pour deux joueurs : Croix (rouge) contre Rond (jaune), sur un plateau de 7 colonnes et 6 lignes. Le premier qui aligne 4 jetons, en ligne, en colonne ou en diagonale, gagne. Le croquis garde le nom du programme MicroPython.

**Matériel** : une carte, V1a, V1b ou V1c, et deux joueurs. Sur une V1a ou une V1b, le rouge et le jaune deviennent deux niveaux de gris.

**Ce qu'on observe** : MENU démarre la partie. A déplace le curseur de colonne vers la droite, B vers la gauche, MENU lâche le jeton. L'écran annonce le vainqueur (« Croix gagne ! » ou « Rond gagne ! »), ou « Égalité ! » quand le plateau est plein ; MENU relance une partie.

Comme dans le programme MicroPython : MENU sur une colonne pleine ne pose rien et laisse la main au même joueur ; un plateau plein sans vainqueur finit la partie ; l'appui qui démarre la partie ne lâche pas de jeton.

**En MicroPython** : <LienSample id="activites/tic-tac-toe" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Photo de l'écran rond d'une V1c : Puissance 4 au centre et MENU : jouer en bas](/img/software/arduino/activites/tic-tac-toe-v1c.png)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/tic-tac-toe/tic-tac-toe.ino

```

<EssayerExemple id="activites/tic-tac-toe" source="sample" />

## Démo de la carte

### Démo à menus {#demo}

Une démo à menus qui fait le tour de la carte. Le menu principal propose `LED`, `BOUTONS`, `BUZZER`, `CAPTEURS`, `GESTES`, `ÉCRAN` et `BLE` :

- **LED** : allumer ou éteindre la LED rouge, bleue ou verte ;
- **BOUTONS** : afficher le bouton appuyé ;
- **BUZZER** : jouer une mélodie, avec un anneau de progression autour de l'écran ;
- **CAPTEURS** : température, humidité, distance et lumière, mises à jour en continu ;
- **GESTES** : le geste de la main vu par le capteur APDS-9960 ;
- **ÉCRAN** : quatre démos graphiques, TEXTE (les caractères ASCII en couleurs), GRIS (bandes de gris), ANIM (un cube 3D qui tourne) et STEAMI (un visage qui cligne de l'œil) ;
- **BLE** : RECEVOIR cherche les appareils Bluetooth proches pendant 1 s et les montre un par un ; ÉMETTRE lance l'échange de distance entre cartes STeaMi décrit dans [Réseau de cartes qui partagent leur distance](./bluetooth#ble-steami-adv).

Le croquis compte plusieurs fichiers : `demo.ino`, ci-dessous, et un fichier `.cpp` par module du programme MicroPython (`led.cpp`, `buzzer.cpp`, `screen.cpp`, `ble.cpp`…), à lire dans le [dossier du croquis](https://github.com/steamicc/arduino-steami-sample/tree/v1.11.0/examples/activites/demo).

**Matériel** : une carte, V1a, V1b ou V1c. La V1c n'a pas de capteur de lumière et de gestes : CAPTEURS y affiche « Lum: 0 » et GESTES « Pas de capteur ». BLE demande la pile radio (voir [Bluetooth](./bluetooth)) ; ÉMETTRE demande une autre carte STeaMi qui fait tourner cette démo, en Arduino ou en MicroPython, ou l'activité [Réseau de cartes qui partagent leur distance](./bluetooth#ble-steami-adv).

**Ce qu'on observe** : A et B parcourent le menu, MENU entre dans un sous-menu ; dans un sous-menu, MENU choisit l'élément et QUITTER revient au menu ; dans une démo, MENU revient au menu. Les textes à l'écran et les messages du moniteur série sont en français, comme dans le programme MicroPython.

Comme dans le programme MicroPython : toutes les notes d'une mélodie sont jouées ; une recherche BLE qui ne trouve rien affiche « Aucun résultat » ; « MENU » reste affiché une demi-seconde dans BOUTONS ; une démo ne se quitte que sur un nouvel appui de MENU. La recherche BLE est active : elle lit aussi les noms envoyés en réponse de scan.

**En MicroPython** : <LienSample id="activites/demo" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Photo de l'écran rond d'une V1c : MENU en haut, puis LED, sélectionné avec une flèche sur une barre claire, BOUTONS, BUZZER, CAPTEURS, GESTES et ÉCRAN](/img/software/arduino/activites/demo-v1c.png)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/demo/demo.ino

```

<EssayerExemple id="activites/demo" source="sample" />
