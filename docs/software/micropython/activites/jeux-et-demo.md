---
title: Jeux et démo
sidebar_position: 3
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore asyncio activites -->

# Jeux et démo de la carte

Trois jeux à l'écran et aux boutons ainsi qu'une démo à menus qui fait le tour de la carte.

Sur cette page :

<TOCInline toc={toc} />

## Jeux

Trois jeux à l'écran et aux boutons, avec `steami.Screen` et les boutons A, B et MENU lus par `steami.Buttons`. Ils calculent en unités de l'écran de 128 pixels et les agrandissent sur l'écran de 240 pixels de la V1c (`SCREEN.u()` et `SCREEN.k`) : le même jeu tourne sur les trois releases. Les textes à l'écran sont en français (« MENU : jouer », « PERDU ! »…). Un appui compte une seule fois, même si le bouton reste enfoncé.

### Snake {#snake}

Le serpent avance sur une grille de 32 × 32 cases, limitée au disque de l'écran rond. Il mange les pommes rouges et grandit ; il perd s'il touche son corps ou le bord du cercle.

**Matériel** : une carte, V1a, V1b ou V1c. Une case fait 4 pixels sur l'écran de 128 pixels et 7 sur celui de 240 pixels.

**Ce qu'on observe** : MENU démarre la partie et la relance après la partie perdue. A fait tourner le serpent à droite, B à gauche. Le score s'affiche en bas. La première pomme n'apparaît jamais sous la tête, le serpent peut entrer dans la case que sa queue quitte au même moment, et la partie s'arrête s'il remplit tout le cercle. Il n'y a pas de pause.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : SERPENT ROND au centre, puis MENU : jouer et A/B : tourner en gris](/img/software/micropython/activites/snake-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : SERPENT ROND au centre, puis MENU : jouer et A/B : tourner en gris](/img/software/micropython/activites/snake-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/snake/main.py

```

**Dossier** : <LienSample id="activites/snake" />.

**En Arduino** : [Snake](../../arduino/activites/jeux-et-demo.md#snake).

### Dino Steam {#dino-steam}

Une course sans fin : le personnage STeaMi saute par-dessus des cactus qui arrivent de plus en plus vite. Chaque cactus passé donne un point.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : MENU démarre la partie, la met en pause et la relance après la partie perdue. A fait un petit saut, B un grand saut. « Pause » s'affiche dès l'appui sur MENU. Le personnage perd déjà quand son pied passe jusqu'à 3 unités au-dessus du cactus.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : Dino Steam au centre, puis MENU : jouer et A/B : sauter en gris](/img/software/micropython/activites/dino-steam-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Dino Steam au centre, puis MENU : jouer et A/B : sauter en gris](/img/software/micropython/activites/dino-steam-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/dino-steam/main.py

```

**Dossier** : <LienSample id="activites/dino-steam" />.

**En Arduino** : [Dino Steam](../../arduino/activites/jeux-et-demo.md#dino-steam).

### Puissance 4 {#tic-tac-toe}

Malgré le nom de son dossier, `tic-tac-toe`, le programme est un Puissance 4 pour deux joueurs : Croix (rouge) contre Rond (jaune), sur un plateau de 7 colonnes et 6 lignes. Le premier qui aligne 4 jetons, en ligne, en colonne ou en diagonale, gagne.

**Matériel** : une carte, V1a, V1b ou V1c, et deux joueurs. Sur une V1a ou une V1b, le rouge et le jaune deviennent deux niveaux de gris.

**Ce qu'on observe** : MENU démarre la partie. A déplace le curseur de colonne vers la droite, B vers la gauche, MENU lâche le jeton ; la Croix commence. MENU sur une colonne pleine ne pose rien et laisse la main au même joueur. L'écran annonce le vainqueur (« Croix gagne ! » ou « Rond gagne ! »), ou « Égalité ! » quand le plateau est plein sans vainqueur ; MENU relance une partie.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : Puissance 4 au centre et MENU : jouer en bas](/img/software/micropython/activites/tic-tac-toe-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Puissance 4 au centre et MENU : jouer en bas](/img/software/micropython/activites/tic-tac-toe-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/tic-tac-toe/main.py

```

**Dossier** : <LienSample id="activites/tic-tac-toe" />.

**En Arduino** : [Puissance 4](../../arduino/activites/jeux-et-demo.md#tic-tac-toe).

## Démo de la carte

### Démo à menus {#demo}

Une démo à menus, écrite avec `asyncio`, qui fait le tour de la carte. Le menu principal propose `LED`, `BOUTONS`, `BUZZER`, `CAPTEURS`, `GESTES`, `ÉCRAN` et `BLE` :

- **LED** : allumer ou éteindre la LED rouge, bleue ou verte ;
- **BOUTONS** : afficher le bouton appuyé ;
- **BUZZER** : jouer une mélodie, avec un anneau de progression autour de l'écran ;
- **CAPTEURS** : température, humidité, distance et lumière, mises à jour en continu ;
- **GESTES** : le geste de la main vu par le capteur APDS-9960 ;
- **ÉCRAN** : quatre démos graphiques, TEXTE, GRIS, ANIM (un cube 3D qui tourne) et STEAMI (un visage qui cligne de l'œil) ;
- **BLE** : RECEVOIR cherche les appareils Bluetooth proches et les montre un par un ; ÉMETTRE lance l'échange de distance entre cartes STeaMi décrit dans [Réseau de cartes qui partagent leur distance](./bluetooth.md#ble-steami-adv).

Le programme compte dix fichiers Python : `main.py`, un module par menu (`led.py`, `button.py`, `buzzer.py`, `sensors.py`, `gesture.py`, `screen.py`, `ble.py`), `pins.py`, qui crée l'écran et les capteurs, et `advertizing.py`, l'échange de distance que lance ÉMETTRE. Les dix fichiers vont tous sur la carte. Le programme est trop gros pour le bouton **Essayer sur la carte** (disque en RAM trop petit pour tous ses fichiers) : le copier sur la carte avec `mpremote cp *.py :` depuis le dossier de l'exemple, ou le lancer sans rien copier avec `mpremote mount . repl` puis `import main` (voir [Lancer un programme](./index.md#lancer-un-programme)).

**Matériel** : une carte, V1a, V1b ou V1c. La V1c n'a pas de capteur de lumière et de gestes : CAPTEURS y affiche « Lum: 0 » et GESTES « Pas de capteur ». BLE demande la pile radio (voir [Bluetooth](./bluetooth.md)) ; ÉMETTRE demande une autre carte STeaMi qui fait tourner cette démo, en MicroPython ou en Arduino, ou l'activité [Réseau de cartes qui partagent leur distance](./bluetooth.md#ble-steami-adv).

**Ce qu'on observe** : A et B parcourent le menu, MENU entre dans un sous-menu ou en sort. Les textes à l'écran et les messages de la console sont en français. Toutes les notes d'une mélodie sont jouées. Une recherche BLE qui ne trouve rien affiche « Aucun résultat ». La recherche BLE est active : elle lit aussi les noms envoyés en réponse de scan.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : MENU en haut, puis LED, sélectionné avec une flèche sur une barre grise, BOUTONS, BUZZER, CAPTEURS, GESTES et ECRAN](/img/software/micropython/activites/demo-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : MENU en haut, puis LED, sélectionné avec une flèche sur une barre grise, BOUTONS, BUZZER, CAPTEURS et GESTES](/img/software/micropython/activites/demo-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/demo/main.py norun

```

**Dossier** : <LienSample id="activites/demo" />.

**En Arduino** : [Démo à menus](../../arduino/activites/jeux-et-demo.md#demo).
