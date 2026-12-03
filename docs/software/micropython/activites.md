---
title: Activités
sidebar_position: 11
parite_sections_seules:
  - Lancer un programme
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites aioble asyncio lightsleep périmentation rssi xiaomi -->

# Activités

Les activités de cette page sont les programmes du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988) (commit `3a7f816`), sous licence GPL-3.0 : son, jeux, démo de la carte, consommation électrique, Bluetooth à plusieurs cartes et robot KS4034F. Chaque programme est un dossier qui contient un `main.py` et ses modules d'aide. Ces programmes ne font pas partie du firmware MicroPython de la carte : cette page n'a pas de bouton **Essayer sur la carte**, seulement des liens vers le dépôt. La section [Lancer un programme](#lancer-un-programme) explique comment les envoyer sur la carte avec [mpremote](./outils/mpremote).

:::note Pas encore essayées sur une carte

Les descriptions de cette page viennent de la lecture du code des programmes au commit `3a7f816`. Aucune de ces activités n'a encore été essayée sur une carte.

:::

Chaque programme a un équivalent Arduino dans le dossier `examples/activites` du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample) (voir [Activités en Arduino](../arduino/activites)). Le croquis garde les mêmes boutons, les mêmes seuils, les mêmes textes à l'écran et, pour le Bluetooth, les mêmes trames radio : une carte programmée en MicroPython et une carte programmée en Arduino peuvent jouer ensemble une même activité à plusieurs cartes. Quand le programme MicroPython a un défaut visible, le croquis Arduino le corrige ; ces défauts sont rappelés sous chaque activité.

Les programmes lisent les capteurs et dessinent à l'écran avec la couche `steami` (`steami.Screen`, `steami.Battery`, `steami.Distance`…), qui choisit la puce de chaque release (voir [Révisions de la carte](/docs/hardware/revisions)) : ils tournent tels quels sur la V1a, la V1b et la V1c. L'écran de la V1c est en couleur, celui de la V1a et de la V1b en 16 niveaux de gris, sans lettres accentuées (voir [Écran](./ecran)).

Le dépôt compte trois autres programmes. Deux sont présentés sur d'autres pages du wiki avec leur équivalent Arduino : [`button/tap_counter`](./io#boutons) (Entrées et sorties) et [`ble/xiaomi_reference`](./communication#aller-plus-loin) (Communication). Le troisième, [`button/set_led_on`](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/button/set_led_on), allume les LED avec les boutons A, B et MENU, comme le croquis [`io/leds-boutons`](../arduino/io#leds).

Des fiches d'activités pédagogiques progressives en MicroPython (prise en main, capteurs, écran, son, servomoteur, collecte de données) sont également disponibles sur le [Wiki@LAB — I-NOVMICRO #2 : Action EXAO](https://wiki.labaixbidouille.com/projets/inovmicro-exao) (voir [Activités du Wiki@LAB](#activites-du-lab)).

Sur cette page :

<TOCInline toc={toc} />

## Lancer un programme

Si un programme s'arrête sur un module ou une fonction inconnue, le firmware MicroPython de la carte est trop ancien : le mettre à jour (voir [Installation du firmware](./installation)). Les activités Bluetooth demandent la pile radio du second cœur (voir [La pile radio](./communication#la-pile-radio)).

Récupérer le dépôt, par exemple avec git :

```bash
git clone https://github.com/steamicc/micropython-steami-sample.git
cd micropython-steami-sample
```

Pour essayer un programme, carte branchée, monter son dossier et lancer `main.py` : les modules d'aide du dossier (`pins.py`…) deviennent importables, sans rien copier sur la carte (voir [Monter un dossier local](./outils/mpremote#monter-un-dossier-local)). La console de mpremote affiche les messages du programme ; Ctrl+C l'arrête.

```bash
cd game/snake
mpremote mount . run main.py
```

Pour qu'un programme tourne sans ordinateur, l'installer sur la carte : copié à la racine, `main.py` démarre à chaque mise sous tension. C'est le cas des activités de consommation, qui ne mesurent que câble USB débranché, du robot, qui roule loin de l'ordinateur, et des activités à plusieurs cartes. Les fichiers copiés restent sur la carte : `mpremote rm :main.py` retire le programme de démarrage (voir [Copier des fichiers sur la carte](./outils/mpremote#copier-des-fichiers-sur-la-carte)).

```bash
cd game/snake
mpremote cp *.py :
mpremote reset
```

Trois groupes de programmes importent des modules placés dans le dossier parent. Les monter depuis ce dossier, ou copier ces modules avec le programme :

- `battery/` : les programmes de consommation, sauf ceux de `print_BLE_talk_consumption`, qui ont leur propre `pins.py`, importent `battery/pins.py`. Pour essayer : `cd battery` puis `mpremote mount . run print_LED_consumption/main.py`. Pour installer : `cd battery/print_LED_consumption` puis `mpremote cp ../pins.py main.py :`.
- `scenario/scenario_3/` : les six programmes importent `pins.py`, `mesh.py` et `peripheral_base.py` ou `relay_base.py`, placés dans `scenario/scenario_3/`. Pour essayer : `cd scenario/scenario_3` puis `mpremote mount . run peripheral_1/main.py`. Pour installer un périphérique : `mpremote cp pins.py mesh.py peripheral_base.py :` puis `mpremote cp peripheral_1/main.py :main.py` ; un relais prend `relay_base.py` à la place de `peripheral_base.py`.
- `robot/KS4034F/` : les programmes importent le pilote `ks4034f.py`. Pour essayer : `cd robot/KS4034F` puis `mpremote mount . run example_simple.py` (ou `control_motors/main.py`). Pour installer : `mpremote cp ks4034f.py :` puis `mpremote cp example_simple.py :main.py`.

## LED et servomoteur

Trois petits programmes sans bibliothèque de capteur : les LED de la carte et un servomoteur branché sur le connecteur edge.

### Allumer les LED une fois {#led-basic-toggle}

Le programme allume les trois LED de la carte l'une après l'autre, une seule fois : bleue, rouge puis verte, une demi-seconde chacune, avec `pyb.LED`. Pour revoir la séquence, relancer le programme, ou appuyer sur RESET quand il est installé sur la carte.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED bleue, rouge et verte s'allument chacune une demi-seconde, puis tout reste éteint. Rien ne s'affiche à l'écran ni dans la console.

En MicroPython, `pyb.LED(1)` est la rouge, `pyb.LED(2)` la verte et `pyb.LED(3)` la bleue ; en Arduino, `LED1` est la bleue. Désigner les LED par leur nom évite la confusion (voir [LEDs](./io#leds)).

**Programme** : [led/basic_toggle](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/led/basic_toggle).

**En Arduino** : [Allumer les LED une fois](../arduino/activites#led-basic-toggle).

### Faire clignoter les LED {#led-blink}

Le programme fait clignoter en boucle chaque LED seule (rouge, verte, bleue), puis chaque paire (rouge et verte, rouge et bleue, verte et bleue), puis les trois ensemble. Chaque étape dure une seconde : une demi-seconde allumée, une demi-seconde éteinte.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche « LED Allumée(s) » et, au centre, la ou les couleurs allumées (« - LED Rouge »…, puis « Toutes les LEDs »). Sur une V1a ou une V1b, « Allumée » s'affiche sans accent.

**Programme** : [led/blink](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/led/blink).

**En Arduino** : [Faire clignoter les LED](../arduino/activites#led-blink).

### Balayage d'un servomoteur {#pwm-servo-sweep}

Le programme cherche d'abord un timer et un canal PWM qui acceptent la broche du servomoteur, en essayant les timers un par un, puis balaie le servomoteur de −90° à +90° par pas de 10°, revient à −90° et le ramène au centre (0°). Un servomoteur standard attend une impulsion toutes les 20 ms (50 Hz) : 1 ms pour −90°, 1,5 ms pour 0° et 2 ms pour +90°.

**Matériel** : une carte (V1a, V1b ou V1c), un servomoteur et une alimentation 5 V externe pour le servomoteur. Signal sur P11 (`DEFAULT_PIN` dans `main.py`) ; la masse du servomoteur et celle de l'alimentation sont reliées au GND de la carte. Le README du programme parle d'un +5V que la carte n'a pas sur ce connecteur : le [connecteur edge](/docs/hardware/pin-mapping/edge-connector) ne fournit que du 3,3 V (3V3), trop peu pour la plupart des servomoteurs.

**Ce qu'on observe** : la console suit la recherche du timer (`Essai: Timer 1 Canal 1...`), puis donne chaque angle et son rapport cyclique (`Angle:  -90° (duty: 5.0%)`) et `✓ Test réussi!`. Le servomoteur tourne d'un bout à l'autre, revient, puis se centre.

Défauts du programme, corrigés dans le croquis Arduino : P11 est aussi la broche du bouton B ; le rapport cyclique est arrondi à un pourcentage entier (`pulse_width_percent(int(duty))`), ce qui ne laisse que 6 positions et place le centre à 1,4 ms.

**Programme** : [basic/PWM/Servo_Sweep](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/basic/PWM/Servo_Sweep).

**En Arduino** : [Balayage d'un servomoteur](../arduino/activites#pwm-servo-sweep).

## Son

Quatre activités avec le microphone de la carte, présent sur les trois releases, et la classe `steami.Microphone` (voir [Microphone](./capteurs/microphone)). Les textes à l'écran et les messages de la console sont en anglais.

### Sonomètre {#sound-meter}

Le microphone mesure le son sur des fenêtres de 200 ms (`set_window(200)`). À chaque fenêtre, l'écran montre le niveau sur une jauge de 30 à 100 dB SPL, verte, jaune à partir de 60 dB puis rouge à partir de 80 dB, avec le niveau le plus fort depuis le départ. La mesure est une estimation en dB SPL, d'environ 30 (une pièce calme, le bruit du microphone) à 100 (la saturation numérique) au volume par défaut. Elle n'est pas pondérée A : un grondement grave paraît plus fort que sur un sonomètre en dB(A).

**Matériel** : une carte, V1a, V1b ou V1c. Sur une V1a ou une V1b, les trois couleurs de la jauge deviennent des niveaux de gris.

**Ce qu'on observe** : la jauge suit le bruit ambiant et change de couleur avec lui ; le niveau maximal reste affiché. La console donne les deux valeurs à chaque fenêtre.

**Programme** : [sound/sound_meter](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/sound/sound_meter).

**En Arduino** : [Sonomètre](../arduino/activites#sound-meter).

### Interrupteur à claquement {#clap-led}

Chaque claquement de mains allume ou éteint la LED bleue. Le microphone mesure le son sur des fenêtres courtes de 10 ms : un claquement, son fort de quelques millisecondes, ressort du bruit de fond. Une fenêtre plus forte que 80 dB SPL (`CLAP_DB`, testé avec `is_loud()`) compte comme un claquement. Ensuite, le programme ignore le son pendant 300 ms (`HOLD_OFF_MS`), pour que l'écho du même claquement ne compte pas deux fois.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : un claquement de mains près de la carte allume la LED bleue, le suivant l'éteint. L'écran montre ON ou OFF et le nombre de claquements. Dans une pièce bruyante, monter `CLAP_DB` ; pour un claquement lointain, le baisser.

**Programme** : [sound/clap_led](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/sound/clap_led).

**En Arduino** : [Interrupteur à claquement](../arduino/activites#clap-led).

### Accordeur {#tuner}

`frequency()` enregistre 512 échantillons (32 ms) et trouve leur fréquence la plus forte. Le programme la convertit en la note la plus proche de la gamme tempérée (la 4 = A4 = 440 Hz) et en écart en cents (100 cents font un demi-ton).

**Matériel** : une carte, V1a, V1b ou V1c, et une source de son : siffler, chanter ou jouer une note près de la carte.

**Ce qu'on observe** : l'écran montre la note (`A4`, `C#5`…), la fréquence et l'écart en cents. Sous 50 dB SPL (`MIN_DB`), la fréquence la plus forte d'un son faible n'est que du bruit : `frequency()` renvoie `nan` et l'écran montre « -- ».

**Programme** : [sound/tuner](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/sound/tuner).

**En Arduino** : [Accordeur](../arduino/activites#tuner).

### Auto-test du buzzer {#buzzer-self-test}

La carte écoute son propre buzzer. Le programme joue 2000, 3000 et 4000 Hz avec `steami.tone()` et, pour chaque son, mesure la fréquence la plus forte entendue par le microphone, placé à côté du buzzer. Un son réussit quand la fréquence mesurée est à 1 % près de celle jouée (`TOLERANCE`). Les sons restent entre 2000 et 4000 Hz, la plage utile du buzzer, un petit piézo qui résonne vers 3 kHz. Quand la fréquence mesurée est un multiple de celle jouée, le programme dit quelle harmonique il a entendue.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : trois bips, puis un écran PASS ou FAIL. La console donne, pour chaque son, la fréquence mesurée, le niveau et le verdict.

Le croquis Arduino passe la tolérance à 2 % : avec le cœur STM32duino, l'horloge du microphone vient de l'oscillateur interne, moins précis que le quartz.

**Programme** : [sound/buzzer_self_test](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/sound/buzzer_self_test).

**En Arduino** : [Auto-test du buzzer](../arduino/activites#buzzer-self-test).

## Jeux

Trois jeux à l'écran et aux boutons, avec `steami.Screen` et les boutons A, B et MENU lus par `pyb.Pin`. Ils calculent en unités de l'écran de 128 pixels et les agrandissent sur l'écran de 240 pixels de la V1c (`SCREEN.u()` et `SCREEN.k`) : le même jeu tourne sur les trois releases. Les textes à l'écran sont en anglais (« Menu to start », « GAME OVER »…). Les boutons sont lus sans détection de front : un bouton tenu compte à chaque tour de boucle.

### Snake {#snake}

Le serpent avance sur une grille de 32 × 32 cases, limitée au disque de l'écran rond. Il mange les pommes rouges et grandit ; il perd s'il touche son corps ou le bord du cercle.

**Matériel** : une carte, V1a, V1b ou V1c. Une case fait 4 pixels sur l'écran de 128 pixels et 7 sur celui de 240 pixels.

**Ce qu'on observe** : MENU démarre la partie et la relance après le game over. A fait tourner le serpent à droite, B à gauche. Le README du programme annonce l'inverse, et une pause avec MENU absente du code.

Défauts du programme, corrigés dans le croquis Arduino : un bouton tenu fait tourner le serpent à chaque image de 150 ms ; le serpent meurt s'il entre dans la case que sa queue quitte au même moment.

**Programme** : [game/snake](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/game/snake).

**En Arduino** : [Snake](../arduino/activites#snake).

### Dino Steam {#dino-steam}

Une course sans fin : le personnage STeaMi saute par-dessus des cactus qui arrivent de plus en plus vite. Chaque cactus passé donne un point.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : MENU démarre la partie, la met en pause et la relance après le game over. A fait un petit saut, B un grand saut. Le personnage perd déjà quand son pied passe jusqu'à 3 unités au-dessus du cactus.

Défauts du programme, corrigés dans le croquis Arduino : un appui sur MENU tenu au démarrage met aussitôt la partie en pause ; « Pause » s'affiche par-dessus la scène ; un appui bref sur A ou B entre deux images peut être perdu.

**Programme** : [game/dinoSteam](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/game/dinoSteam).

**En Arduino** : [Dino Steam](../arduino/activites#dino-steam).

### Puissance 4 {#tic-tac-toe}

Malgré son nom, `ticTacToe` est un Puissance 4 pour deux joueurs : Croix (rouge) contre Rond (jaune), sur un plateau de 7 colonnes et 6 lignes. Le premier qui aligne 4 jetons, en ligne, en colonne ou en diagonale, gagne.

**Matériel** : une carte, V1a, V1b ou V1c, et deux joueurs. Sur une V1a ou une V1b, le rouge et le jaune deviennent deux niveaux de gris.

**Ce qu'on observe** : MENU démarre la partie. A déplace le curseur de colonne vers la droite, B vers la gauche, MENU lâche le jeton. L'écran annonce le vainqueur (« Cross Wins! » ou « Circle Wins! ») ; MENU relance une partie.

Défauts du programme, corrigés dans le croquis Arduino : MENU sur une colonne pleine ne pose rien mais passe le tour à l'autre joueur ; un plateau plein sans vainqueur bloque la partie, et seul un redémarrage de la carte la relance ; un appui long sur MENU pour démarrer lâche aussitôt un jeton.

**Programme** : [game/ticTacToe](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/game/ticTacToe).

**En Arduino** : [Puissance 4](../arduino/activites#tic-tac-toe).

## Démo de la carte

### Démo à menus {#demo}

Une démo à menus, écrite avec `asyncio`, qui fait le tour de la carte. Le menu principal propose `LED`, `BUTTON`, `BUZZER`, `SENSORS`, `GESTURE`, `SCREEN` et `BLE` :

- **LED** : allumer ou éteindre la LED rouge, bleue ou verte ;
- **BUTTON** : afficher le bouton appuyé ;
- **BUZZER** : jouer une mélodie, avec un anneau de progression autour de l'écran ;
- **SENSORS** : température, humidité, distance et lumière, mises à jour en continu ;
- **GESTURE** : le geste de la main vu par le capteur APDS-9960 ;
- **SCREEN** : quatre démos graphiques, TEXT, GRAY, ANIM (un cube 3D qui tourne) et STEAMI (un visage qui cligne de l'œil) ;
- **BLE** : RECEIVE cherche les appareils Bluetooth proches et les montre un par un ; EMIT lance l'échange de distance entre cartes STeaMi décrit dans [Réseau de cartes qui partagent leur distance](#ble-steami-adv).

Le programme compte dix fichiers Python : `main.py`, un module par menu (`led.py`, `button.py`, `buzzer.py`, `sensors.py`, `gesture.py`, `screen.py`, `ble.py`), `pins.py`, qui crée l'écran et les capteurs, et `advertizing.py`, l'échange de distance que lance EMIT. Il se lance en montant le dossier `demo`.

**Matériel** : une carte, V1a, V1b ou V1c. La V1c n'a pas de capteur de lumière et de gestes : SENSORS y affiche « Lum: 0 » et GESTURE « No sensor ». BLE demande la pile radio (voir [Bluetooth](#bluetooth)) ; EMIT demande une autre carte STeaMi qui fait tourner cette démo, en MicroPython ou en Arduino, ou l'activité [Réseau de cartes qui partagent leur distance](#ble-steami-adv).

**Ce qu'on observe** : A et B parcourent le menu, MENU entre dans un sous-menu ou en sort. Les textes à l'écran et les messages de la console sont en anglais.

Défauts du programme, corrigés dans le croquis Arduino : les dernières notes d'une mélodie sont coupées ; une recherche BLE qui ne trouve rien s'arrête sur une erreur au lieu d'afficher « No results ». La recherche BLE est passive : elle ne voit pas les noms envoyés en réponse de scan.

**Programme** : [demo](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/demo).

**En Arduino** : [Démo à menus](../arduino/activites#demo).

## Consommation électrique

Ces activités mesurent le courant que la carte tire de sa batterie, avec la jauge BQ27441 (`BATTERY.current()`, classe `steami.Battery`, voir [Batterie](./capteurs/batterie)), pendant que la carte fait une chose précise : LED allumées, buzzer, capteur, écran, radio. Chaque activité compare un témoin, la carte au repos, aux autres cas.

Les mesures ne valent que sur batterie, câble USB débranché : avec l'USB, la jauge voit la charge et le courant est positif. En décharge, le courant est négatif. Installer le programme sur la carte (voir [Lancer un programme](#lancer-un-programme)), redémarrer la carte, puis débrancher le câble USB et lire les résultats à l'écran. La jauge donne un entier en mA, moyenné sur environ une seconde : un petit écart, comme celui d'une LED, reste près du bruit de mesure.

Les textes de l'écran et de la console sont en français. Plusieurs programmes mesurent un autre état que celui annoncé, ce que le croquis Arduino corrige : leurs résultats sont à lire avec cette limite, rappelée sous chaque activité.

### Consommation des LED {#battery-led}

Le programme mesure le courant moyen (10 mesures, une par seconde, après 2 s de stabilisation) LED éteintes, puis avec la LED rouge, verte, bleue, les paires et les trois ensemble.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED s'allument tour à tour ; l'écran affiche les 8 moyennes, puis le programme recommence. La console donne les écarts au témoin.

**Programme** : [battery/print_LED_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_LED_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation des LED](../arduino/activites#battery-led).

### Consommation du buzzer {#battery-buzzer}

Le programme mesure un témoin, buzzer muet, puis, pour 5 fréquences (de 200 à 4000 Hz) et 3 durées (200, 500 et 1000 ms), le courant moyen et l'écart au témoin (10 mesures, une toutes les 0,5 s, après 2 s de stabilisation). Le son est produit à la main, en basculant la broche `SPEAKER`.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : une série de bips de hauteurs et de durées différentes ; chaque résultat reste 2 s à l'écran et part sur la console.

Limite du programme : le bip est joué avant la mesure, pendant laquelle le buzzer se tait ; les 15 séries mesurent donc le repos. Le croquis Arduino joue le son pendant la mesure.

**Programme** : [battery/print_buzzer_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_buzzer_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation du buzzer](../arduino/activites#battery-buzzer).

### Consommation du capteur de distance {#battery-distance}

Le programme compare le courant moyen capteur de distance VL53L1X au repos (OFF) et en mesure (ON), 10 mesures chacune, une par seconde.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche les deux moyennes, l'écart et la distance lue, puis le programme recommence.

Limite du programme : le capteur tourne pendant les deux séries, qui mesurent le même état. Le croquis Arduino arrête vraiment la mesure continue pour la série OFF.

**Programme** : [battery/print_distance_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_distance_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation du capteur de distance](../arduino/activites#battery-distance).

### Consommation de l'écran {#battery-screen}

Le programme mesure le courant moyen avec l'écran vide (noir), avec un texte centré, puis tout blanc (10 mesures chacune, une par seconde, après 2 s de stabilisation). L'écran reste allumé dans les trois cas.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Sur l'écran OLED de la V1a et de la V1b, un pixel noir est éteint : l'écart entre vide et blanc est net. Sur l'écran rétroéclairé de la V1c, la couleur change peu la consommation.

**Ce qu'on observe** : l'écran passe par les trois états, affiche les trois moyennes, puis le programme recommence.

**Programme** : [battery/print_screen_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_screen_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation de l'écran](../arduino/activites#battery-screen).

### Consommation du capteur de température et d'humidité {#battery-temp-humidity}

Le programme mesure le courant moyen (5 mesures, une toutes les 0,5 s) capteur au repos (OFF), puis en lisant la température (TEMP), l'humidité (HUM) et les deux (BOTH), après 2 s de stabilisation.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Température et humidité viennent de la même puce : le WSEN-HIDS sur une V1a ou une V1b, le BME280 sur une V1c.

**Ce qu'on observe** : l'écran affiche les moyennes et les dernières valeurs lues, puis le programme recommence.

Limite du programme : le capteur n'est lu qu'une fois, avant la stabilisation ; les quatre séries mesurent donc le même repos. Le croquis Arduino lit le capteur en boucle pendant les séries TEMP, HUM et BOTH.

**Programme** : [battery/print_temp_humidity_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_temp_humidity_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation du capteur de température et d'humidité](../arduino/activites#battery-temp-humidity).

### Consommation des annonces BLE {#battery-ble-mode}

Le programme mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s) dans trois cas : T, le témoin, radio au repos ; ADV R, une annonce Bluetooth rapide, toutes les 100 ms, sous le nom `STM32WB55_FAST` ; ADV L, une annonce lente, toutes les secondes, sous le nom `STM32WB55_SLOW`, suivie d'un sommeil léger (`machine.lightsleep()`).

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](#bluetooth)).

**Ce qu'on observe** : l'écran affiche les trois moyennes.

Limite du programme : les tâches qui lancent les annonces ne tournent jamais, et les séries ADV ne mesurent que la radio allumée. Le croquis Arduino émet l'annonce pendant la série ; son sommeil léger, le mode Sleep du STM32, est moins profond que celui de `machine.lightsleep()`.

**Programme** : [battery/print_BLE_Mode_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_Mode_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation des annonces BLE](../arduino/activites#battery-ble-mode).

### Consommation du scan et des annonces BLE {#battery-ble-scan-adv}

Le programme mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s) dans trois cas : T, le témoin, radio au repos ; S, une écoute (scan actif) ; A, une annonce non connectable qui envoie une valeur aléatoire de 0 à 100. L'annonce porte le nom complet de la carte, `STeaMi-` suivi des 2 derniers octets de son adresse, puis une donnée fabricant de 2 octets.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](#bluetooth)). Pour que l'écoute reçoive quelque chose, d'autres cartes qui font tourner cette activité, en MicroPython ou en Arduino.

**Ce qu'on observe** : l'écran affiche le nom de la carte et les trois moyennes.

Limite du programme : les mesures sont prises avant le lancement de l'écoute et de l'annonce ; les colonnes S et A mesurent donc le repos. Le croquis Arduino les prend pendant l'écoute et pendant l'annonce.

**Programme** : [battery/print_BLE_scan_adv_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_scan_adv_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation du scan et des annonces BLE](../arduino/activites#battery-ble-scan-adv).

### Consommation d'une connexion BLE, côté périphérique {#battery-ble-talk-peripheral}

La carte, nommée `STeaMi-` suivi des 2 derniers octets de son adresse, s'annonce avec un service Environmental Sensing (0x181A) à deux caractéristiques : 0x2A6E, la distance du capteur VL53L1X en mm, mise à jour chaque seconde (lecture et notification), et `12345678-1234-5678-1234-56789abcdef0`, où le central écrit son nom. Le programme mesure le courant moyen pendant l'annonce et pendant l'attente du nom du client.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](#bluetooth)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté central](#battery-ble-talk-central), ou le croquis Arduino central.

**Ce qu'on observe** : l'écran montre le nom de la carte, le client connecté (ou « No device ») et la distance. La console donne les moyennes. A et B changent de ligne dans la liste des clients.

Défauts du programme, corrigés dans le croquis Arduino : A ou B sans client, ou un client parti sans donner son nom, arrêtent le programme.

**Programme** : [battery/print_BLE_talk_consumption/peripheral](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_talk_consumption/peripheral), avec son propre `pins.py`.

**En Arduino** : [Consommation d'une connexion BLE, côté périphérique](../arduino/activites#battery-ble-talk-peripheral).

### Consommation d'une connexion BLE, côté central {#battery-ble-talk-central}

La carte, nommée `Client-` suivi des 2 derniers octets de son adresse, cherche en boucle les cartes `STeaMi-` et les liste dans un menu. Connectée, elle écrit son nom chez le périphérique, puis lit chaque seconde la distance qu'il mesure. Le programme mesure le courant moyen pendant les écoutes, pendant la connexion et pendant les lectures.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](#bluetooth)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté périphérique](#battery-ble-talk-peripheral), ou le croquis Arduino périphérique.

**Ce qu'on observe** : A descend dans la liste des cartes trouvées, B remonte, MENU se connecte à la carte choisie ; connectée, l'écran affiche la distance lue, et MENU se déconnecte et relance la recherche. La console donne les moyennes.

Défauts du programme, corrigés dans le croquis Arduino : quand la liste raccourcit, le choix peut sortir de la liste et MENU arrête alors le programme ; une nouvelle série de mesures peut partir avant la fin de la précédente.

**Programme** : [battery/print_BLE_talk_consumption/central](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_talk_consumption/central), avec son propre `pins.py`.

**En Arduino** : [Consommation d'une connexion BLE, côté central](../arduino/activites#battery-ble-talk-central).

## Bluetooth

Ces activités utilisent le Bluetooth Low Energy avec le module `aioble`, inclus dans le firmware (voir [Bluetooth Low Energy](./communication#bluetooth-low-energy)). Le Bluetooth demande une pile radio, installée à part sur le second cœur du STM32WB55 : sans elle, l'activation du Bluetooth échoue (voir [La pile radio](./communication#la-pile-radio) et [Pile radio Bluetooth](../pile-radio)). Les exemples Bluetooth de la bibliothèque sont présentés sur la page [Exemples BLE](./exemples/ble), avec la façon de vérifier la pile radio.

Les croquis Arduino construisent leurs annonces octet par octet, comme `aioble` : une carte MicroPython et une carte Arduino se comprennent dans une même activité. Plusieurs activités se jouent avec la balise `Beacon_M1` : une seule carte balise, lancée par n'importe laquelle de ces activités, sert à toutes. Les activités qui choisissent un mode au D-PAD lisent ses boutons avec le pilote `mcp23009e`. Les textes à l'écran et les messages de la console sont en anglais.

### Balise BLE {#ble-beacon}

La carte annonce son nom, `STeaMi-` suivi des deux derniers octets de son adresse, et sa température dans les données fabricant : l'identifiant 0xFFFF, réservé aux essais, puis la température en centièmes de degré (entier signé de 16 bits, petit-boutiste). L'annonce, non connectable, est mise à jour chaque seconde.

**Matériel** : une carte, V1a, V1b ou V1c, et un téléphone avec une application comme nRF Connect pour lire la trame.

**Ce qu'on observe** : l'écran montre « BLE BEACON », la température et le nom annoncé. Dans l'application, la carte apparaît sous ce nom, avec ses données fabricant.

**Programme** : [ble/beacon](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/beacon).

**En Arduino** : [Balise BLE](../arduino/activites#ble-beacon).

### Détecteur de proximité {#ble-rssi-proximity}

Deux cartes avec le même programme. Au démarrage, un compte à rebours de 10 s laisse choisir le rôle : bouton UP tenu, la carte devient la balise `Beacon_M1` ; sinon, elle devient le scanner, qui moyenne la puissance reçue de la balise (RSSI, 2 mesures) et l'affiche en jauge de proximité de 0 à 100 %.

**Matériel** : deux cartes, V1a, V1b ou V1c. La balise peut aussi venir d'une autre activité de cette section, ou d'une carte en Arduino.

**Ce qu'on observe** : l'écran affiche « SELECT MODE » pendant le compte à rebours. Le programme ne lit le bouton qu'une fois par seconde, à la fin de chaque pas du compte : le tenir au moins une seconde. La balise affiche « BEACON » ; le scanner affiche « PROXIMITY » et une jauge qui monte quand les deux cartes se rapprochent.

**Programme** : [ble/rssi_proximity](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/rssi_proximity).

**En Arduino** : [Détecteur de proximité](../arduino/activites#ble-rssi-proximity).

### Chasse au trésor chaud-froid {#ble-hot-cold}

Deux cartes avec le même programme. UP et DOWN choisissent TREASURE (le trésor) ou SEEKER (le chercheur), RIGHT valide ; sans appui sur RIGHT, le choix affiché est validé au bout de 10 s (SEEKER par défaut). LEFT revient au choix. Le trésor s'annonce comme la balise `Beacon_M1`. Le chercheur traduit son RSSI en zone de proximité, l'affiche et bipe de plus en plus vite :

- COLD (0 à 25) : visage triste, un bip lent toutes les 3 s (440 Hz) ;
- WARM (25 à 50) : visage endormi, un bip toutes les 1,2 s (660 Hz) ;
- HOT (50 à 75) : visage content, deux bips toutes les 500 ms (880 Hz) ;
- BURNING (75 à 100) : visage amoureux, trois bips rapides toutes les 150 ms (1200 Hz).

Le RSSI est lissé par une moyenne exponentielle, et une hystérésis évite de changer de zone sans cesse près d'un seuil. Le buzzer est piloté en PWM par un timer (`pyb.Timer`).

**Matériel** : deux cartes, V1a, V1b ou V1c, ou une carte et la balise `Beacon_M1` d'une autre activité.

**Ce qu'on observe** : le trésor affiche « TREASURE » et « Find me! ». Le chercheur affiche « SEEKER », une jauge et un visage, et bipe ; il affiche « SEARCHING... » tant qu'il n'entend pas le trésor.

**Programme** : [ble/hot_cold](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/hot_cold).

**En Arduino** : [Chasse au trésor chaud-froid](../arduino/activites#ble-hot-cold).

### Relevé du RSSI dans une salle {#ble-room-mapper}

Une carte scanner et deux ou trois cartes balises, toutes avec le même programme. UP et DOWN parcourent le menu, RIGHT valide :

- BEACON : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ;
- SCANNER : la carte affiche le RSSI de chaque balise. En se déplaçant dans la salle, RIGHT enregistre un point, LEFT arrête.

Les mesures vont dans le fichier `RSSI_MAP.CSV` du disque USB **STeaMi** de la carte, avec le pilote `daplink_flash`, au format `point_id,beacon_name,rssi`, une ligne par balise entendue (voir [Le fichier du disque USB](./stockage#le-fichier-du-disque-usb)). Chaque entrée dans le mode SCANNER renomme le fichier, efface son contenu (`clear_flash()`) et écrit la ligne d'en-tête : le relevé précédent est perdu.

**Matériel** : trois ou quatre cartes, V1a, V1b ou V1c. Les balises peuvent aussi venir d'autres activités ou de cartes en Arduino.

**Ce qu'on observe** : le scanner affiche une ligne par balise et le numéro du point. Après LEFT, l'écran confirme l'enregistrement. Pour voir le fichier à jour sur l'ordinateur, débrancher puis rebrancher la carte.

**Programme** : [ble/room_mapper](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/room_mapper).

**En Arduino** : [Relevé du RSSI dans une salle](../arduino/activites#ble-room-mapper).

### Positionnement par trilatération {#ble-trilateration}

Trois cartes balises fixes et une carte mobile, toutes avec le même programme. UP et DOWN parcourent le menu, RIGHT valide :

- BEACON : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ;
- MOBILE : la carte écoute les trois balises, moyenne leur RSSI, le convertit en distance, calcule sa position et la dessine sur un plan.

La distance vient d'un modèle de propagation, d = 10 ^ ((RSSI_ref − RSSI) / (10 × n)), où RSSI_ref est le RSSI mesuré à 1 m et n un exposant de propagation. Les valeurs du programme et les positions des balises viennent de la salle où l'exemple a été écrit : les mesurer de nouveau avec la carte mobile elle-même. Un autre récepteur, comme un téléphone, ne donne pas le même RSSI.

**Matériel** : quatre cartes, V1a, V1b ou V1c, et un mètre pour placer les balises. Les balises peuvent aussi venir d'autres activités ou de cartes en Arduino.

**Ce qu'on observe** : la carte mobile affiche les balises, sa position et les distances.

**Programme** : [ble/trilateration](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/trilateration).

**En Arduino** : [Positionnement par trilatération](../arduino/activites#ble-trilateration).

### Réseau de cartes qui partagent leur distance {#ble-steami-adv}

Chaque carte mesure une distance avec son capteur VL53L1X, l'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse, écoute les autres cartes STeaMi et affiche sa distance et celles des cartes entendues. Elle alterne écoute et annonce non connectable. La distance part en mm, dans des données fabricant de 2 octets (entier signé de 16 bits, petit-boutiste).

**Matériel** : deux cartes ou plus, V1a, V1b ou V1c. Le mode EMIT de la [Démo à menus](#demo) parle le même format.

**Ce qu'on observe** : chaque carte affiche sa distance et celles des autres. La console suit les distances reçues ; elle les écrit en « cm », alors que la valeur est en mm.

**Programme** : [ble/STeaMi_adv](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/STeaMi_adv).

**En Arduino** : [Réseau de cartes qui partagent leur distance](../arduino/activites#ble-steami-adv).

### Dialogue BLE, côté périphérique {#ble-steami-talk-peripheral}

La carte, serveur GATT, s'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse et met à disposition la distance mesurée par son capteur, en mm : lecture et notification chaque seconde. Le central qui se connecte écrit son nom (`Client-XXXX`) dans une seconde caractéristique. Identifiants : service 0x181A (Environmental Sensing), caractéristique 0x2A6E pour la distance (l'identifiant de la température) et `12345678-1234-5678-1234-56789abcdef0` pour le nom du client.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté central](#ble-steami-talk-central), ou le croquis Arduino central.

**Ce qu'on observe** : l'écran montre le nom de la carte, la distance et la liste des clients connectés (« No device » sans client) ; A et B parcourent cette liste.

Défauts du programme, corrigés dans le croquis Arduino : A ou B sans client arrêtent le programme sur une division par zéro ; un client parti sans avoir donné son nom retire un autre nom de la liste ; la sélection peut sortir de la liste après une déconnexion.

**Programme** : [ble/STeaMi_talk/peripheral](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/STeaMi_talk/peripheral).

**En Arduino** : [Dialogue BLE, côté périphérique](../arduino/activites#ble-steami-talk-peripheral).

### Dialogue BLE, côté central {#ble-steami-talk-central}

La carte, client GATT, cherche les cartes dont le nom commence par `STeaMi` et les liste à l'écran. Connectée, elle écrit son nom `Client-XXXX` chez le périphérique, puis lit chaque seconde la distance qu'il mesure.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté périphérique](#ble-steami-talk-peripheral), ou le croquis Arduino périphérique.

**Ce qu'on observe** : A et B choisissent une carte de la liste, MENU s'y connecte ; l'écran affiche alors la distance lue, et MENU se déconnecte et relance la recherche.

Défaut du programme, corrigé dans le croquis Arduino : quand la liste raccourcit, la sélection peut pointer hors de la liste et arrêter le programme.

**Programme** : [ble/STeaMi_talk/central](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/STeaMi_talk/central).

**En Arduino** : [Dialogue BLE, côté central](../arduino/activites#ble-steami-talk-central).

### Relevé de thermomètres Xiaomi {#ble-thermometer-scanner}

La carte écoute les thermo-hygromètres Xiaomi LYWSD03MMC à portée. Pour le capteur choisi, l'écran montre la courbe d'une grandeur, son minimum et son maximum et la dernière valeur. Le décodage des trames est dans le module `xiaomi_ble.py` du dossier du programme.

**Matériel** : une carte, V1a, V1b ou V1c, et un ou plusieurs thermomètres Xiaomi LYWSD03MMC avec le micrologiciel [pvvx](https://github.com/pvvx/ATC_MiThermometer), dans l'un de ses formats : « custom » (pvvx), « atc1441 » ou BTHome v2 non chiffré. Le micrologiciel Xiaomi d'origine chiffre ses données : il est ignoré.

**Ce qu'on observe** : « Scanning ... » tant qu'aucun thermomètre n'est entendu, puis la courbe. A change de capteur, B change de grandeur : température, humidité, tension de la pile, pile en %. Les boutons sont lus toutes les 100 ms, sans détection de front : un appui tenu fait défiler les choix. Le croquis Arduino fait un pas par appui.

**Programme** : [ble/Thermometer_Scanner](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/Thermometer_Scanner).

**En Arduino** : [Relevé de thermomètres Xiaomi](../arduino/activites#ble-thermometer-scanner).

## Scénarios à plusieurs cartes

Trois scénarios Bluetooth où chaque carte tient un rôle : un capteur mesure une distance, des relais la transmettent, un actionneur allume une LED. Chaque rôle a son programme. Les annonces sont non connectables et identiques octet pour octet à celles des croquis Arduino : une classe peut mêler des cartes des deux langages dans un même scénario. Chaque carte demande la pile radio (voir [Bluetooth](#bluetooth)) ; les textes à l'écran et de la console sont en anglais. Pour faire tourner les cartes loin de l'ordinateur, installer chaque programme sur sa carte (voir [Lancer un programme](#lancer-un-programme)).

La distance vaut −1 quand le capteur ne voit rien, et les relais la prennent alors pour une présence proche. Le code d'un octet n'a pas le même sens dans les deux premiers scénarios : 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner ces deux scénarios à portée l'un de l'autre.

### Scénario 1 : capteur {#scenario-1-peripheral-1}

Le scénario 1 compte trois cartes : le capteur `STeaMi-S`, le relais `STeaMi-R` et l'actionneur `STeaMi-A`. Le capteur mesure la distance toutes les secondes et l'annonce : son nom, puis la distance en mm dans les données fabricant (entier signé de 2 octets, petit-boutiste, sans identifiant de fabricant).

**Matériel** : trois cartes, V1a, V1b ou V1c, une par rôle : celle-ci, [Scénario 1 : relais](#scenario-1-relay) et [Scénario 1 : actionneur](#scenario-1-peripheral-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; la console suit les annonces.

**Programme** : [scenario/scenario_1/peripheral_1](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_1/peripheral_1).

**En Arduino** : [Scénario 1 : capteur](../arduino/activites#scenario-1-peripheral-1).

### Scénario 1 : relais {#scenario-1-relay}

Le relais `STeaMi-R` écoute 500 ms les annonces des cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il en tire une commande d'un octet, 0 au-delà de 300 mm, 1 sinon, qu'il annonce 500 ms sous son nom.

**Matériel** : trois cartes, V1a, V1b ou V1c (voir [Scénario 1 : capteur](#scenario-1-peripheral-1)).

**Ce qu'on observe** : la LED verte s'allume pour la commande 1 (présence proche), la rouge pour la commande 0. L'écran montre les dernières cartes entendues et le courant de la batterie.

**Programme** : [scenario/scenario_1/relay](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_1/relay).

**En Arduino** : [Scénario 1 : relais](../arduino/activites#scenario-1-relay).

### Scénario 1 : actionneur {#scenario-1-peripheral-2}

L'actionneur `STeaMi-A` écoute 500 ms. Quand un `STeaMi-R` annonce une commande d'un octet, il fait clignoter 200 ms la LED verte (commande 1 : présence proche) ou la LED rouge (sinon).

**Matériel** : trois cartes, V1a, V1b ou V1c (voir [Scénario 1 : capteur](#scenario-1-peripheral-1)).

**Ce qu'on observe** : la LED clignote en vert quand un objet est à moins de 300 mm du capteur, en rouge sinon. L'écran montre les dernières cartes entendues et le courant de la batterie.

**Programme** : [scenario/scenario_1/peripheral_2](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_1/peripheral_2).

**En Arduino** : [Scénario 1 : actionneur](../arduino/activites#scenario-1-peripheral-2).

### Scénario 2 : capteur {#scenario-2-peripheral-1}

Le scénario 2 compte quatre cartes : le capteur `STeaMi-S`, le premier relais `STeaMi-R1`, le second relais `STeaMi-R2` et l'actionneur `STeaMi-A`. Le capteur est celui du scénario 1, avec un écran redessiné plus souvent.

**Matériel** : quatre cartes, V1a, V1b ou V1c, une par rôle : celle-ci, [Scénario 2 : premier relais](#scenario-2-relay-1), [Scénario 2 : second relais](#scenario-2-relay-2) et [Scénario 2 : actionneur](#scenario-2-peripheral-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; la console suit les annonces.

**Programme** : [scenario/scenario_2/peripheral_1](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_2/peripheral_1).

**En Arduino** : [Scénario 2 : capteur](../arduino/activites#scenario-2-peripheral-1).

### Scénario 2 : premier relais {#scenario-2-relay-1}

Le premier relais `STeaMi-R1` écoute 500 ms les cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il la classe sur trois niveaux, 0 sous 300 mm, 1 sous 600 mm, 2 au-delà, et annonce ce code d'un octet 500 ms sous son nom.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la LED rouge s'allume pour le code 0, la verte pour le code 1, la bleue pour le code 2. L'écran montre les dernières cartes entendues et le courant de la batterie.

**Programme** : [scenario/scenario_2/relay_1](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_2/relay_1).

**En Arduino** : [Scénario 2 : premier relais](../arduino/activites#scenario-2-relay-1).

### Scénario 2 : second relais {#scenario-2-relay-2}

Le second relais `STeaMi-R2` écoute 500 ms le code d'un octet d'un `STeaMi-R` (en pratique R1), allume la LED qui lui correspond et réannonce ce code 500 ms sous son nom.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la LED rouge (0), verte (1) ou bleue (2) reprend celle du premier relais. L'écran montre le courant de la batterie et les dernières cartes entendues.

**Programme** : [scenario/scenario_2/relay_2](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_2/relay_2).

**En Arduino** : [Scénario 2 : second relais](../arduino/activites#scenario-2-relay-2).

### Scénario 2 : actionneur {#scenario-2-peripheral-2}

L'actionneur `STeaMi-A` écoute 500 ms le code d'un octet de `STeaMi-R2` et fait clignoter 200 ms la LED rouge (0 : sous 300 mm), verte (1 : de 300 à 600 mm) ou bleue (2 : au-delà de 600 mm). Il n'écoute que R2, ce qui oblige le message à passer par les deux relais.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la couleur de la LED suit la distance mesurée par le capteur, avec le retard des deux relais. L'écran montre les dernières cartes entendues et le courant de la batterie.

**Programme** : [scenario/scenario_2/peripheral_2](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_2/peripheral_2).

**En Arduino** : [Scénario 2 : actionneur](../arduino/activites#scenario-2-peripheral-2).

### Scénario 3 : périphérique P1 {#scenario-3-peripheral-1}

Le scénario 3 est un petit maillage de six cartes : trois périphériques, `STeaMi-P1` à `STeaMi-P3`, et trois relais, `STeaMi-R1` à `STeaMi-R3`. P1 envoie sa distance à P2, P2 à P3 et P3 à P1, à travers les relais : un message arrive même quand le destinataire est hors de portée de l'émetteur. Les messages font 6 octets (émetteur, destinataire, numéro de séquence, nombre de relais traversés, distance en mm), masqués par un XOR avec 0x5A, après l'identifiant de fabricant 0xFFFF. Le format est dans `mesh.py`, le code commun des périphériques dans `peripheral_base.py`, tous deux dans le dossier [scenario/scenario_3](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3), dont le README détaille le maillage.

Chaque périphérique mesure la distance et l'annonce 500 ms pour le suivant de la chaîne, puis écoute les relais 1 s. Il allume sa LED quand la distance reçue du précédent est sous 300 mm, et l'éteint sinon. La LED de P1 est la verte.

**Matériel** : six cartes, V1a, V1b ou V1c : les trois périphériques ([P2](#scenario-3-peripheral-2), [P3](#scenario-3-peripheral-3)) et les trois relais ([R1](#scenario-3-relay-1), [R2](#scenario-3-relay-2), [R3](#scenario-3-relay-3)).

**Ce qu'on observe** : la LED verte de P1 s'allume quand un objet est à moins de 300 mm du capteur de P3. La console suit les envois et les réceptions.

**Programme** : [scenario/scenario_3/peripheral_1](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3/peripheral_1).

**En Arduino** : [Scénario 3 : périphérique P1](../arduino/activites#scenario-3-peripheral-1).

### Scénario 3 : périphérique P2 {#scenario-3-peripheral-2}

Le périphérique P2 reçoit la distance de P1 et envoie la sienne à P3. Sa LED est la rouge.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la LED rouge de P2 s'allume quand un objet est à moins de 300 mm du capteur de P1.

**Programme** : [scenario/scenario_3/peripheral_2](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3/peripheral_2).

**En Arduino** : [Scénario 3 : périphérique P2](../arduino/activites#scenario-3-peripheral-2).

### Scénario 3 : périphérique P3 {#scenario-3-peripheral-3}

Le périphérique P3 reçoit la distance de P2 et envoie la sienne à P1. Sa LED est la bleue.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la LED bleue de P3 s'allume quand un objet est à moins de 300 mm du capteur de P2.

**Programme** : [scenario/scenario_3/peripheral_3](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3/peripheral_3).

**En Arduino** : [Scénario 3 : périphérique P3](../arduino/activites#scenario-3-peripheral-3).

### Scénario 3 : relais R1 {#scenario-3-relay-1}

Chaque relais écoute 800 ms toutes les cartes du maillage, puis réannonce sous son nom chaque nouveau message, avec un relais de plus dans son compte. Il jette un message déjà passé par 3 relais (`MAX_HOPS`) ou déjà vu : il retient le dernier numéro de séquence de chaque émetteur. Le code commun des relais est dans `relay_base.py` ; les trois relais ne diffèrent que par leur nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la console suit les messages relayés (`STeaMi-R1 relays 250 mm from STeaMi-P1 to STeaMi-P2 (hop 1)`).

**Programme** : [scenario/scenario_3/relay_1](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3/relay_1).

**En Arduino** : [Scénario 3 : relais R1](../arduino/activites#scenario-3-relay-1).

### Scénario 3 : relais R2 {#scenario-3-relay-2}

Le relais `STeaMi-R2` fonctionne comme [R1](#scenario-3-relay-1), sous son propre nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la console suit les messages relayés.

**Programme** : [scenario/scenario_3/relay_2](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3/relay_2).

**En Arduino** : [Scénario 3 : relais R2](../arduino/activites#scenario-3-relay-2).

### Scénario 3 : relais R3 {#scenario-3-relay-3}

Le relais `STeaMi-R3` fonctionne comme [R1](#scenario-3-relay-1), sous son propre nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la console suit les messages relayés.

**Programme** : [scenario/scenario_3/relay_3](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3/relay_3).

**En Arduino** : [Scénario 3 : relais R3](../arduino/activites#scenario-3-relay-3).

## Robot KS4034F

Ces activités pilotent le robot Keyestudio KS4034F, une voiture à quatre roues prévue pour la carte micro:bit, avec la STeaMi branchée sur son connecteur. Le pilote du robot, [`ks4034f.py`](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/ks4034f.py), est sous licence GPL-3.0, comme le reste du dépôt ; il est écrit en s'inspirant de la bibliothèque MakeCode de Keyestudio, citée en référence (ce n'en est pas un portage). Le [README du dossier](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F) décrit son API.

D'après le code du pilote :

- les moteurs et les deux LED du robot sont commandés par un contrôleur STC15 à l'adresse I²C 0x30, sur le bus I²C externe du connecteur (`I2C(3)`) ;
- le servomoteur de la tourelle est sur P0 ; la docstring et la documentation MakeCode parlent de la broche 14, à vérifier sur le robot ;
- le capteur à ultrason a son TRIG sur P15 et son ECHO sur P16 ;
- les capteurs de suivi de ligne sont sur P3 (gauche), P4 (centre) et P10 (droite).

Les programmes démarrent dès leur lancement : sauf le banc de test complet, ils font partir le robot tout seul. Poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de lancer le programme. Pour que le robot roule loin de l'ordinateur, installer le programme et le pilote sur la carte (voir [Lancer un programme](#lancer-un-programme)). Ctrl+C dans la console arrête les démonstrations sans fin ; les messages de la console sont en français.

Le servomoteur ne bouge pas en MicroPython : P0 n'a pas de canal de timer sur le STM32WB55, et `set_servo_angle()` désactive le servomoteur après avoir essayé tous les timers, avec un message dans la console. En Arduino, la bibliothèque `Servo` du cœur STM32duino le fait bouger.

### Test des moteurs {#robot-ks4034f-control-motors}

Le programme teste les 4 moteurs un par un : chaque moteur tourne 1 s en avant, puis 1 s en arrière, à 25 %, puis le robot s'arrête. Le test se fait une fois.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : chaque roue tourne dans un sens puis dans l'autre ; la console nomme le moteur testé.

**Programme** : [robot/KS4034F/control_motors](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/control_motors). Il importe `ks4034f.py`, placé dans le dossier parent.

**En Arduino** : [Test des moteurs](../arduino/activites#robot-ks4034f-control-motors).

### Déplacements de base {#robot-ks4034f-simple}

À 50 %, le robot avance 2 s, recule 2 s, tourne à gauche 1 s puis à droite 1 s, avec un arrêt d'une seconde entre chaque mouvement. La démonstration se fait une fois.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : le robot enchaîne les quatre mouvements ; la console les annonce.

**Programme** : [robot/KS4034F/example_simple.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_simple.py).

**En Arduino** : [Déplacements de base](../arduino/activites#robot-ks4034f-simple).

### Suivi de ligne {#robot-ks4034f-line-follower}

Le robot suit une ligne noire sur fond blanc avec ses 3 capteurs infrarouges. Il avance si la ligne est au centre, corrige à gauche ou à droite sinon, et s'arrête en faisant clignoter ses LED s'il perd la ligne. S'il voit la ligne à gauche et à droite mais pas au centre (« Intersection ou fin »), il avance tout droit, les deux LED allumées. « Ligne au centre » est testé en premier : les cas « Virage à gauche » et « Virage à droite » ne sont jamais atteints.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, et une ligne noire sur fond blanc, par exemple du ruban adhésif noir sur une feuille.

**Ce qu'on observe** : le robot suit la ligne ; ses LED montrent le sens de la correction. La console donne l'état des capteurs. Ctrl+C arrête le robot.

**Programme** : [robot/KS4034F/example_line_follower.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_line_follower.py).

**En Arduino** : [Suivi de ligne](../arduino/activites#robot-ks4034f-line-follower).

### Évitement d'obstacles {#robot-ks4034f-ultrasonic}

Le robot avance à 35 % ; sous 20 cm d'un obstacle, il allume ses LED, s'arrête, recule 0,5 s puis tourne à droite 0,7 s. Une distance de 0 (pas d'écho) compte comme une voie libre.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles et son capteur à ultrason, et quelques obstacles.

**Ce qu'on observe** : le robot évite les obstacles devant lui. La console donne la distance toutes les 200 ms. Ctrl+C arrête le robot.

**Programme** : [robot/KS4034F/example_ultrasonic.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_ultrasonic.py).

**En Arduino** : [Évitement d'obstacles](../arduino/activites#robot-ks4034f-ultrasonic).

### Radar à ultrason {#robot-ks4034f-servo-scanner}

Le programme tourne le capteur à ultrason de −90° à +90° (7 angles) avec le servomoteur, pivote vers l'angle le plus dégagé, puis avance 2 s ; si tout est à moins de 30 cm, il recule et tourne. En cas d'égalité, la direction la plus à gauche est choisie. Le pivot est estimé au temps : 1 s pour 90° à 50 %.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, sa tourelle à servomoteur et son capteur à ultrason.

**Ce qu'on observe** : en MicroPython, la tourelle ne bouge pas (voir l'introduction de cette section) : les 7 mesures visent la même direction, et le robot pivote surtout vers la gauche. La console montre un histogramme des distances. Ctrl+C arrête le robot. Le croquis Arduino fait tourner la tourelle.

**Programme** : [robot/KS4034F/example_servo_scanner.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_servo_scanner.py).

**En Arduino** : [Radar à ultrason](../arduino/activites#robot-ks4034f-servo-scanner).

### Banc de test complet {#robot-ks4034f-complete}

Un module de tests des moteurs, des mouvements, des LED, du servomoteur, des capteurs de ligne et du capteur à ultrason, et deux démonstrations : évitement d'obstacles et suivi de ligne. Lancé, le programme affiche le mode d'emploi, puis exécute `run_all_tests()`, où seul le test du servomoteur est actif, les autres étant en commentaire. Les autres fonctions s'appellent depuis le REPL, robot branché à l'ordinateur. Pour que `example_complete` et le pilote `ks4034f` soient importables au REPL, monter le dossier `robot/KS4034F` avant d'ouvrir le REPL, ou copier les deux fichiers sur la carte (`mpremote cp ks4034f.py example_complete.py :`, puis `mpremote repl`) :

```bash
cd robot/KS4034F
mpremote mount . repl
```

Puis, au REPL :

```text
>>> from example_complete import *
>>> robot = KS4034F()
>>> test_motors(robot)
```

Les fonctions sont `test_motors`, `test_movements`, `test_leds`, `test_servo`, `test_line_tracking`, `test_ultrasonic`, `demo_obstacle_avoidance`, `demo_line_following` et `run_all_tests`. Appeler `robot.cleanup()` à la fin.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles, branché à l'ordinateur par le câble USB.

**Ce qu'on observe** : au lancement, la console affiche le mode d'emploi, puis les essais d'initialisation du servomoteur, qui ne bouge pas. Ctrl+C interrompt un test ou une démonstration (`Interruption par l'utilisateur`).

**Programme** : [robot/KS4034F/example_complete.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_complete.py).

**En Arduino** : [Banc de test complet](../arduino/activites#robot-ks4034f-complete). Le croquis remplace le REPL par un menu : un chiffre envoyé sur le port série lance un test.

## Activités du Wiki@LAB {#activites-du-lab}

Dans le cadre du projet I-NOVMICRO #2 (Action ExAO), le Laboratoire d'Aix-périmentation et de Bidouille (LAB) publie un parcours de fiches pédagogiques progressives pour la carte STeaMi sur le [Wiki@LAB](https://wiki.labaixbidouille.com/projets/inovmicro-exao) (licence CC BY-SA 4.0) :

- **Prise en main et dépannage** : découverte de la carte, installation avec Thonny, VS Code ou Vittascience, bases de MicroPython et guide de dépannage ;
- **Fiches d'activités MicroPython** : LED RGB, premier circuit sur plaque d'essai (_breadboard_), boutons-poussoirs, capteur de lumière, potentiomètre, code Morse, mélodie, thérémine, accéléromètre, affichage sur écran, thermomètre, alarme de mouvement, servomoteur, minuteur électronique et collecte de données en CSV.
