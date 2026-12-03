---
title: Jeux et démo
sidebar_position: 3
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore asyncio -->

# Jeux et démo de la carte

Trois jeux à l'écran et aux boutons ainsi qu'une démo à menus qui fait le tour de la carte.

Sur cette page :

<TOCInline toc={toc} />

## Jeux

Trois jeux à l'écran et aux boutons, avec `steami.Screen` et les boutons A, B et MENU lus par `pyb.Pin`. Ils calculent en unités de l'écran de 128 pixels et les agrandissent sur l'écran de 240 pixels de la V1c (`SCREEN.u()` et `SCREEN.k`) : le même jeu tourne sur les trois releases. Les textes à l'écran sont en anglais (« Menu to start », « GAME OVER »…). Les boutons sont lus sans détection de front : un bouton tenu compte à chaque tour de boucle.

### Snake {#snake}

Le serpent avance sur une grille de 32 × 32 cases, limitée au disque de l'écran rond. Il mange les pommes rouges et grandit ; il perd s'il touche son corps ou le bord du cercle.

**Matériel** : une carte, V1a, V1b ou V1c. Une case fait 4 pixels sur l'écran de 128 pixels et 7 sur celui de 240 pixels.

**Ce qu'on observe** : MENU démarre la partie et la relance après le game over. A fait tourner le serpent à droite, B à gauche. Le README du programme annonce l'inverse, et une pause avec MENU absente du code.

Défauts du programme, corrigés dans le croquis Arduino : un bouton tenu fait tourner le serpent à chaque image de 150 ms ; le serpent meurt s'il entre dans la case que sa queue quitte au même moment.

**Programme** : [game/snake](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/game/snake).

**En Arduino** : [Snake](../../arduino/activites/jeux-et-demo#snake).

### Dino Steam {#dino-steam}

Une course sans fin : le personnage STeaMi saute par-dessus des cactus qui arrivent de plus en plus vite. Chaque cactus passé donne un point.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : MENU démarre la partie, la met en pause et la relance après le game over. A fait un petit saut, B un grand saut. Le personnage perd déjà quand son pied passe jusqu'à 3 unités au-dessus du cactus.

Défauts du programme, corrigés dans le croquis Arduino : un appui sur MENU tenu au démarrage met aussitôt la partie en pause ; « Pause » s'affiche par-dessus la scène ; un appui bref sur A ou B entre deux images peut être perdu.

**Programme** : [game/dinoSteam](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/game/dinoSteam).

**En Arduino** : [Dino Steam](../../arduino/activites/jeux-et-demo#dino-steam).

### Puissance 4 {#tic-tac-toe}

Malgré son nom, `ticTacToe` est un Puissance 4 pour deux joueurs : Croix (rouge) contre Rond (jaune), sur un plateau de 7 colonnes et 6 lignes. Le premier qui aligne 4 jetons, en ligne, en colonne ou en diagonale, gagne.

**Matériel** : une carte, V1a, V1b ou V1c, et deux joueurs. Sur une V1a ou une V1b, le rouge et le jaune deviennent deux niveaux de gris.

**Ce qu'on observe** : MENU démarre la partie. A déplace le curseur de colonne vers la droite, B vers la gauche, MENU lâche le jeton. L'écran annonce le vainqueur (« Cross Wins! » ou « Circle Wins! ») ; MENU relance une partie.

Défauts du programme, corrigés dans le croquis Arduino : MENU sur une colonne pleine ne pose rien mais passe le tour à l'autre joueur ; un plateau plein sans vainqueur bloque la partie, et seul un redémarrage de la carte la relance ; un appui long sur MENU pour démarrer lâche aussitôt un jeton.

**Programme** : [game/ticTacToe](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/game/ticTacToe).

**En Arduino** : [Puissance 4](../../arduino/activites/jeux-et-demo#tic-tac-toe).

## Démo de la carte

### Démo à menus {#demo}

Une démo à menus, écrite avec `asyncio`, qui fait le tour de la carte. Le menu principal propose `LED`, `BUTTON`, `BUZZER`, `SENSORS`, `GESTURE`, `SCREEN` et `BLE` :

- **LED** : allumer ou éteindre la LED rouge, bleue ou verte ;
- **BUTTON** : afficher le bouton appuyé ;
- **BUZZER** : jouer une mélodie, avec un anneau de progression autour de l'écran ;
- **SENSORS** : température, humidité, distance et lumière, mises à jour en continu ;
- **GESTURE** : le geste de la main vu par le capteur APDS-9960 ;
- **SCREEN** : quatre démos graphiques, TEXT, GRAY, ANIM (un cube 3D qui tourne) et STEAMI (un visage qui cligne de l'œil) ;
- **BLE** : RECEIVE cherche les appareils Bluetooth proches et les montre un par un ; EMIT lance l'échange de distance entre cartes STeaMi décrit dans [Réseau de cartes qui partagent leur distance](./bluetooth#ble-steami-adv).

Le programme compte dix fichiers Python : `main.py`, un module par menu (`led.py`, `button.py`, `buzzer.py`, `sensors.py`, `gesture.py`, `screen.py`, `ble.py`), `pins.py`, qui crée l'écran et les capteurs, et `advertizing.py`, l'échange de distance que lance EMIT. Il se lance en montant le dossier `demo`.

**Matériel** : une carte, V1a, V1b ou V1c. La V1c n'a pas de capteur de lumière et de gestes : SENSORS y affiche « Lum: 0 » et GESTURE « No sensor ». BLE demande la pile radio (voir [Bluetooth](./bluetooth)) ; EMIT demande une autre carte STeaMi qui fait tourner cette démo, en MicroPython ou en Arduino, ou l'activité [Réseau de cartes qui partagent leur distance](./bluetooth#ble-steami-adv).

**Ce qu'on observe** : A et B parcourent le menu, MENU entre dans un sous-menu ou en sort. Les textes à l'écran et les messages de la console sont en anglais.

Défauts du programme, corrigés dans le croquis Arduino : les dernières notes d'une mélodie sont coupées ; une recherche BLE qui ne trouve rien s'arrête sur une erreur au lieu d'afficher « No results ». La recherche BLE est passive : elle ne voit pas les noms envoyés en réponse de scan.

**Programme** : [demo](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/demo).

**En Arduino** : [Démo à menus](../../arduino/activites/jeux-et-demo#demo).
