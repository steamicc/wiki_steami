---
title: Activités
sidebar_position: 11
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites aioble lightsleep périmentation rssi xiaomi -->

# Activités

Les activités de cette page sont les programmes du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), portés en croquis Arduino dans le dossier `examples/activites` du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Téléverser** sous un croquis envoie sur la carte le programme compilé. Sauf mention contraire, le moniteur série est à 115200 bauds. Les programmes d'origine sont présentés sur la page [Activités en MicroPython](../micropython/activites).

:::note Pas encore essayées sur une carte

Les descriptions de cette page viennent de la lecture du code des croquis à la version v1.11.0. Aucune de ces activités n'a encore été essayée sur une carte.

:::

Chaque croquis garde le comportement du programme MicroPython dont il vient : les mêmes boutons, les mêmes seuils, les mêmes textes à l'écran (en anglais quand l'original l'est) et, pour le Bluetooth, les mêmes trames radio, octet pour octet d'après le code. Une carte programmée en Arduino et une carte programmée en MicroPython peuvent donc jouer ensemble une même activité à plusieurs cartes. Quand le programme MicroPython avait un défaut évident, le croquis le corrige et le dit dans son en-tête ; les écarts principaux sont rappelés sous chaque activité.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](./capteurs#avant-de-commencer) sur la page Capteurs. Les activités qui utilisent l'écran tournent sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)) : l'écran de la V1c est en couleur, celui de la V1a et de la V1b en 16 niveaux de gris, sans lettres accentuées (voir [Écran](./ecran)).

Des fiches d'activités pédagogiques progressives pour la carte STeaMi (en MicroPython) sont également disponibles sur le [Wiki@LAB — I-NOVMICRO #2 : Action EXAO](https://wiki.labaixbidouille.com/projets/inovmicro-exao) (voir [Activités du Wiki@LAB](#activites-du-lab)).

Sur cette page :

<TOCInline toc={toc} />

## LED et servomoteur

Trois petits programmes sans bibliothèque de capteur : les LED de la carte et un servomoteur branché sur le connecteur edge.

### Allumer les LED une fois {#led-basic-toggle}

Le croquis allume les trois LED de la carte l'une après l'autre, une seule fois : bleue, rouge puis verte, une demi-seconde chacune. Tout se passe dans `setup()`, et `loop()` ne fait rien : le bouton RESET relance la séquence. Le croquis [Clignoter une LED](./premiers-programmes) fait la même chose en boucle.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED bleue, rouge et verte s'allument chacune une demi-seconde, puis tout reste éteint. Rien ne s'affiche à l'écran ni dans le moniteur série.

Les LED se désignent toujours par leur nom, `LED_RED`, `LED_GREEN` et `LED_BLUE` : en MicroPython, `pyb.LED(1)` est la rouge, alors qu'en Arduino `LED1` est la bleue.

**En MicroPython** : [led/basic_toggle](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/led/basic_toggle).

```cpp file=.external/arduino-steami-sample/examples/activites/led-basic-toggle/led-basic-toggle.ino

```

<EssayerExemple id="activites/led-basic-toggle" source="sample" />

### Faire clignoter les LED {#led-blink}

Le croquis fait clignoter en boucle chaque LED seule (rouge, verte, bleue), puis chaque paire (rouge et verte, rouge et bleue, verte et bleue), puis les trois ensemble. Chaque étape dure une seconde : une demi-seconde allumée, une demi-seconde éteinte.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche « LED Allumée(s) » et, au centre, la ou les couleurs allumées (« - LED Rouge »…, puis « Toutes les LEDs »). Le texte est centré ligne par ligne et passe à la ligne entre deux mots quand il est trop large. Sur une V1a ou une V1b, « Allumée » s'affiche sans accent.

**En MicroPython** : [led/blink](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/led/blink).

```cpp file=.external/arduino-steami-sample/examples/activites/led-blink/led-blink.ino

```

<EssayerExemple id="activites/led-blink" source="sample" />

### Balayage d'un servomoteur {#pwm-servo-sweep}

Le croquis balaie un servomoteur de −90° à +90° par pas de 10°, revient à −90°, puis le ramène au centre (0°). Un servomoteur standard attend une impulsion toutes les 20 ms (50 Hz) : 1 ms pour −90°, 1,5 ms pour 0° et 2 ms pour +90°. La bibliothèque `Servo`, livrée avec le cœur STM32duino, produit ces impulsions sur n'importe quelle broche numérique. Le test tourne une fois ; le bouton RESET le relance.

**Matériel** : une carte (V1a, V1b ou V1c), un servomoteur et une alimentation 5 V externe pour le servomoteur. Signal sur P0 ; la masse du servomoteur et celle de l'alimentation sont reliées au GND de la carte. L'en-tête du croquis parle d'un +5V que la carte n'a pas sur ce connecteur : le [connecteur edge](/docs/hardware/pin-mapping/edge-connector) ne fournit que du 3,3 V (3V3), trop peu pour la plupart des servomoteurs.

**Ce qu'on observe** : le servomoteur tourne d'un bout à l'autre, revient, puis se centre. Le moniteur série donne chaque angle et son rapport cyclique (`Angle:  -90° (duty: 5.0%)`), puis `✓ Test réussi!` et `Test terminé`.

Écarts avec le programme MicroPython : le signal sort sur P0 et non sur P11, qui est aussi la broche du bouton B ; l'impulsion est réglée à la microseconde, alors que le programme MicroPython arrondit le rapport cyclique à un pourcentage entier, ce qui ne laisse que 6 positions et place le centre à 1,4 ms ; la bibliothèque `Servo` n'a pas besoin de la recherche d'un timer et d'un canal PWM pour la broche.

**En MicroPython** : [basic/PWM/Servo_Sweep](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/basic/PWM/Servo_Sweep).

```cpp file=.external/arduino-steami-sample/examples/activites/pwm-servo-sweep/pwm-servo-sweep.ino

```

<EssayerExemple id="activites/pwm-servo-sweep" source="sample" />

## Son

Quatre activités avec le microphone de la carte, présent sur les trois releases, et la classe `SteamiMicrophone` (voir [Microphone](./capteurs/microphone)). Les textes à l'écran et les messages du moniteur série sont en anglais, comme dans les programmes MicroPython.

### Sonomètre {#sound-meter}

Le microphone mesure le son sur des fenêtres de 200 ms. À chaque fenêtre, l'écran montre le niveau sur une jauge de 30 à 100 dB SPL, verte, jaune à partir de 60 dB puis rouge à partir de 80 dB, avec le niveau le plus fort depuis le départ. La mesure est une estimation en dB SPL, d'environ 30 (une pièce calme, le bruit du microphone) à 100 (la saturation numérique) au volume par défaut. Elle n'est pas pondérée A : un grondement grave paraît plus fort que sur un sonomètre en dB(A).

**Matériel** : une carte, V1a, V1b ou V1c. Sur une V1a ou une V1b, les trois couleurs de la jauge deviennent des niveaux de gris.

**Ce qu'on observe** : la jauge suit le bruit ambiant et change de couleur avec lui ; le niveau maximal reste affiché. Le moniteur série donne les deux valeurs à chaque fenêtre. Sans microphone, l'écran l'indique.

**En MicroPython** : [sound/sound_meter](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/sound/sound_meter).

```cpp file=.external/arduino-steami-sample/examples/activites/sound-meter/sound-meter.ino

```

<EssayerExemple id="activites/sound-meter" source="sample" />

### Interrupteur à claquement {#clap-led}

Chaque claquement de mains allume ou éteint la LED bleue. Le microphone mesure le son sur des fenêtres courtes de 10 ms : un claquement, son fort de quelques millisecondes, ressort du bruit de fond. Une fenêtre plus forte que 80 dB SPL (`CLAP_DB`) compte comme un claquement. Ensuite, le croquis ignore le son pendant 300 ms (`HOLD_OFF_MS`), pour que l'écho du même claquement ne compte pas deux fois.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : un claquement de mains près de la carte allume la LED bleue, le suivant l'éteint. L'écran montre ON ou OFF et le nombre de claquements. Il n'est redessiné qu'après un claquement, pendant la pause de 300 ms : dessiner une image prend plus longtemps qu'une fenêtre, et un claquement fait pendant le dessin serait manqué. Dans une pièce bruyante, monter `CLAP_DB` ; pour un claquement lointain, le baisser.

**En MicroPython** : [sound/clap_led](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/sound/clap_led).

```cpp file=.external/arduino-steami-sample/examples/activites/clap-led/clap-led.ino

```

<EssayerExemple id="activites/clap-led" source="sample" />

### Accordeur {#tuner}

`frequency()` enregistre 512 échantillons (32 ms) et trouve leur fréquence la plus forte avec une FFT. Le croquis la convertit en la note la plus proche de la gamme tempérée (la 4 = A4 = 440 Hz) et en écart en cents (100 cents font un demi-ton).

**Matériel** : une carte, V1a, V1b ou V1c, et une source de son : siffler, chanter ou jouer une note près de la carte.

**Ce qu'on observe** : l'écran montre la note (`A4`, `C#5`…), la fréquence et l'écart en cents ; la note passe au vert quand l'écart est de 5 cents au plus. Sous 50 dB SPL (`MIN_DB`), la fréquence la plus forte d'un son faible n'est que du bruit : l'écran montre « -- ».

**En MicroPython** : [sound/tuner](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/sound/tuner).

```cpp file=.external/arduino-steami-sample/examples/activites/tuner/tuner.ino

```

<EssayerExemple id="activites/tuner" source="sample" />

### Auto-test du buzzer {#buzzer-self-test}

La carte écoute son propre buzzer. Le croquis joue 2000, 3000 et 4000 Hz avec `tone()` et, pour chaque son, mesure la fréquence la plus forte entendue par le microphone, placé à côté du buzzer. Un son réussit quand la fréquence mesurée est à 2 % près de celle jouée. Les sons restent entre 2000 et 4000 Hz, la plage utile du buzzer, un petit piézo qui résonne vers 3 kHz : pour un son plus grave, une harmonique sort plus fort que le son lui-même (1000 Hz s'entend à 3000 Hz). Quand la fréquence mesurée est un multiple de celle jouée, le croquis dit quelle harmonique il a entendue. Le test tourne une fois ; le bouton RESET le relance.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : trois bips, puis un écran PASS ou FAIL. Le moniteur série donne, pour chaque son, la fréquence mesurée, le niveau et le verdict (« FAIL (too quiet) » quand le microphone n'entend rien d'assez fort).

Écart avec le programme MicroPython : la tolérance est de 2 % au lieu de 1 %. Avec le cœur STM32duino, l'horloge du microphone vient de l'oscillateur interne de 16 MHz, précis à environ 1 %, et non du quartz de la carte.

**En MicroPython** : [sound/buzzer_self_test](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/sound/buzzer_self_test).

```cpp file=.external/arduino-steami-sample/examples/activites/buzzer-self-test/buzzer-self-test.ino

```

<EssayerExemple id="activites/buzzer-self-test" source="sample" />

## Jeux

Trois jeux à l'écran et aux boutons, avec `SteamiScreen` et `SteamiButtons`. Ils calculent en unités de l'écran de 128 pixels et les agrandissent sur l'écran de 240 pixels de la V1c : le même jeu tourne sur les trois releases. Les textes à l'écran sont en anglais, comme dans les programmes MicroPython (« Menu to start », « GAME OVER »…). Avec `SteamiButtons`, un appui compte une fois, même si le bouton reste enfoncé, sauf pour les sauts de Dino Steam, qui lit aussi l'état du bouton : un bouton tenu y enchaîne les sauts.

### Snake {#snake}

Le serpent avance sur une grille de 32 × 32 cases, limitée au disque de l'écran rond. Il mange les pommes rouges et grandit ; il perd s'il touche son corps ou le bord du cercle.

**Matériel** : une carte, V1a, V1b ou V1c. Une case fait 4 pixels sur l'écran de 128 pixels et 7 sur celui de 240 pixels.

**Ce qu'on observe** : MENU démarre la partie et la relance après le game over. A fait tourner le serpent à droite, B à gauche, une fois par appui.

Écarts avec le programme MicroPython : l'original tournait à chaque image tant que le bouton restait enfoncé ; le serpent peut entrer dans la case que sa queue quitte au même moment ; la première pomme n'apparaît jamais sous la tête ; la partie s'arrête si le serpent remplit le cercle ; le hasard part de `micros()` au premier appui sur MENU, pour ne pas rejouer toujours la même partie.

**En MicroPython** : [game/snake](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/game/snake).

```cpp file=.external/arduino-steami-sample/examples/activites/snake/snake.ino

```

<EssayerExemple id="activites/snake" source="sample" />

### Dino Steam {#dino-steam}

Une course sans fin : le personnage STeaMi saute par-dessus des cactus qui arrivent de plus en plus vite. Chaque cactus passé donne un point.

**Matériel** : une carte, V1a, V1b ou V1c. Un pixel du personnage fait 1 pixel sur l'écran de 128 pixels et 2 sur celui de 240 pixels.

**Ce qu'on observe** : MENU démarre la partie, la met en pause et la relance après le game over. A fait un petit saut, B un grand saut ; un bouton tenu enchaîne les sauts. La collision reste celle de l'original : le personnage perd déjà quand son pied passe jusqu'à 3 unités au-dessus du cactus.

Écarts avec le programme MicroPython : « Pause » s'affiche dès l'appui sur MENU et la partie reprend à l'appui suivant ; l'appui qui démarre la partie ne la met plus aussitôt en pause ; un appui bref sur A ou B entre deux images n'est plus perdu.

**En MicroPython** : [game/dinoSteam](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/game/dinoSteam).

```cpp file=.external/arduino-steami-sample/examples/activites/dino-steam/dino-steam.ino

```

<EssayerExemple id="activites/dino-steam" source="sample" />

### Puissance 4 {#tic-tac-toe}

Malgré son nom, `tic-tac-toe` est un Puissance 4 pour deux joueurs : Croix (rouge) contre Rond (jaune), sur un plateau de 7 colonnes et 6 lignes. Le premier qui aligne 4 jetons, en ligne, en colonne ou en diagonale, gagne. Le croquis garde le nom du programme MicroPython.

**Matériel** : une carte, V1a, V1b ou V1c, et deux joueurs. Sur une V1a ou une V1b, le rouge et le jaune deviennent deux niveaux de gris.

**Ce qu'on observe** : MENU démarre la partie. A déplace le curseur de colonne vers la droite, B vers la gauche, MENU lâche le jeton. L'écran annonce le vainqueur (« Cross Wins! » ou « Circle Wins! »), ou « Draw! » quand le plateau est plein ; MENU relance une partie.

Écarts avec le programme MicroPython : MENU sur une colonne pleine ne pose rien et laisse la main au même joueur (l'original passait le tour) ; un plateau plein sans vainqueur finit la partie (l'original restait bloqué) ; l'appui qui démarre la partie ne lâche plus de jeton.

**En MicroPython** : [game/ticTacToe](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/game/ticTacToe).

```cpp file=.external/arduino-steami-sample/examples/activites/tic-tac-toe/tic-tac-toe.ino

```

<EssayerExemple id="activites/tic-tac-toe" source="sample" />

## Démo de la carte

### Démo à menus {#demo}

Une démo à menus qui fait le tour de la carte. Le menu principal propose `LED`, `BUTTON`, `BUZZER`, `SENSORS`, `GESTURE`, `SCREEN` et `BLE` :

- **LED** : allumer ou éteindre la LED rouge, bleue ou verte ;
- **BUTTON** : afficher le bouton appuyé ;
- **BUZZER** : jouer une mélodie, avec un anneau de progression autour de l'écran ;
- **SENSORS** : température, humidité, distance et lumière, mises à jour en continu ;
- **GESTURE** : le geste de la main vu par le capteur APDS-9960 ;
- **SCREEN** : quatre démos graphiques, TEXT (les caractères ASCII en couleurs), GRAY (bandes de gris), ANIM (un cube 3D qui tourne) et STEAMI (un visage qui cligne de l'œil) ;
- **BLE** : RECEIVE cherche les appareils Bluetooth proches pendant 1 s et les montre un par un ; EMIT lance l'échange de distance entre cartes STeaMi décrit dans [Réseau de cartes qui partagent leur distance](#ble-steami-adv).

Le croquis compte plusieurs fichiers : `demo.ino`, ci-dessous, et un fichier `.cpp` par module du programme MicroPython (`led.cpp`, `buzzer.cpp`, `screen.cpp`, `ble.cpp`…), à lire dans le [dossier du croquis](https://github.com/steamicc/arduino-steami-sample/tree/v1.11.0/examples/activites/demo).

**Matériel** : une carte, V1a, V1b ou V1c. La V1c n'a pas de capteur de lumière et de gestes : SENSORS y affiche « Lum: 0 » et GESTURE « No sensor ». BLE demande la pile radio (voir [Bluetooth](#bluetooth)) ; EMIT demande une autre carte STeaMi qui fait tourner cette démo, en Arduino ou en MicroPython, ou l'activité [Réseau de cartes qui partagent leur distance](#ble-steami-adv).

**Ce qu'on observe** : A et B parcourent le menu, MENU entre dans un sous-menu ; dans un sous-menu, MENU choisit l'élément et EXIT revient au menu ; dans une démo, MENU revient au menu. Les textes à l'écran et les messages du moniteur série sont en anglais, comme dans l'original.

Écarts avec le programme MicroPython : toutes les notes d'une mélodie sont jouées (l'original coupait les dernières) ; une recherche BLE qui ne trouve rien affiche « No results » au lieu de s'arrêter sur une erreur ; « MENU » reste affiché une demi-seconde dans BUTTON ; une démo ne se quitte que sur un nouvel appui de MENU. La recherche BLE de STM32duinoBLE est active : elle lit aussi les noms envoyés en réponse de scan, que la recherche passive de l'original ne voyait pas.

**En MicroPython** : [demo](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/demo).

```cpp file=.external/arduino-steami-sample/examples/activites/demo/demo.ino

```

<EssayerExemple id="activites/demo" source="sample" />

## Consommation électrique

Ces activités mesurent le courant que la carte tire de sa batterie, avec la jauge BQ27441 (classe `SteamiBattery`, voir [Batterie](./capteurs/batterie)), pendant que la carte fait une chose précise : LED allumées, buzzer, capteur, écran, radio. Chaque activité compare un témoin, la carte au repos, aux autres cas.

Les mesures ne valent que sur batterie, câble USB débranché : avec l'USB, la jauge voit la charge et le courant est positif. En décharge, le courant est négatif. Téléverser le croquis, puis débrancher le câble USB et lire les résultats à l'écran. La jauge donne un entier en mA, moyenné sur environ une seconde : un petit écart, comme celui d'une LED, reste près du bruit de mesure.

Le moniteur série donne aussi les résultats, quand le câble USB est branché. Les textes sont en français, comme dans les programmes MicroPython.

### Consommation des LED {#battery-led}

Le croquis mesure le courant moyen (10 mesures, une par seconde, après 2 s de stabilisation) LED éteintes, puis avec la LED rouge, verte, bleue, les paires et les trois ensemble.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED s'allument tour à tour ; l'écran affiche les 8 moyennes, puis le croquis recommence 10 s plus tard. Le moniteur série donne les écarts au témoin.

**En MicroPython** : [battery/print_LED_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_LED_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-led/battery-led.ino

```

<EssayerExemple id="activites/battery-led" source="sample" />

### Consommation du buzzer {#battery-buzzer}

Le croquis mesure un témoin, buzzer muet, puis, pour 5 fréquences (de 200 à 4000 Hz) et 3 durées (200, 500 et 1000 ms), le courant moyen et l'écart au témoin (10 mesures, une toutes les 0,5 s, après 2 s de stabilisation). Pendant tout un essai, le buzzer joue des bips de la durée choisie, séparés d'autant de silence.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : une série de bips de hauteurs et de durées différentes ; chaque résultat reste 2 s à l'écran et part sur le moniteur série. Un seul passage, d'environ 2 min 45.

Écart avec le programme MicroPython : le programme MicroPython jouait son bip avant la mesure et ne mesurait donc que le repos ; `tone()` joue le son avec un timer, sans bloquer la mesure.

**En MicroPython** : [battery/print_buzzer_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_buzzer_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-buzzer/battery-buzzer.ino

```

<EssayerExemple id="activites/battery-buzzer" source="sample" />

### Consommation du capteur de distance {#battery-distance}

Le croquis compare le courant moyen capteur de distance VL53L1X arrêté (OFF) et en mesure (ON), 10 mesures chacune, une par seconde.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche les deux moyennes, l'écart et la distance lue, puis le croquis recommence. Un tour dure environ 26 s.

Écart avec le programme MicroPython : OFF arrête vraiment la mesure continue du capteur, et ON lit la distance à chaque mesure du courant ; le programme MicroPython laissait le capteur tourner, et ses deux séries mesuraient le même état.

**En MicroPython** : [battery/print_distance_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_distance_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-distance/battery-distance.ino

```

<EssayerExemple id="activites/battery-distance" source="sample" />

### Consommation de l'écran {#battery-screen}

Le croquis mesure le courant moyen avec l'écran vide (noir), avec un texte centré, puis tout blanc (10 mesures chacune, une par seconde, après 2 s de stabilisation). L'écran reste allumé dans les trois cas.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Sur l'écran OLED de la V1a et de la V1b, un pixel noir est éteint : l'écart entre vide et blanc est net. Sur l'écran rétroéclairé de la V1c, la couleur change peu la consommation.

**Ce qu'on observe** : l'écran passe par les trois états, affiche les trois moyennes, puis le croquis recommence 15 s plus tard.

**En MicroPython** : [battery/print_screen_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_screen_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-screen/battery-screen.ino

```

<EssayerExemple id="activites/battery-screen" source="sample" />

### Consommation du capteur de température et d'humidité {#battery-temp-humidity}

Le croquis mesure le courant moyen (5 mesures, une toutes les 0,5 s) capteur au repos (OFF), puis en lisant la température (TEMP), l'humidité (HUM) et les deux (BOTH), après 2 s de stabilisation. Pendant les séries TEMP, HUM et BOTH, le capteur est lu en boucle, sans pause : l'écart mesuré est un maximum.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Température et humidité viennent de la même puce : le WSEN-HIDS sur une V1a ou une V1b, le BME280 sur une V1c.

**Ce qu'on observe** : l'écran affiche les moyennes et les dernières valeurs lues, puis le croquis recommence. Un tour dure environ 25 s.

Écart avec le programme MicroPython : le programme MicroPython lisait le capteur une seule fois, avant la stabilisation, et ses quatre séries mesuraient le même repos.

**En MicroPython** : [battery/print_temp_humidity_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_temp_humidity_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-temp-humidity/battery-temp-humidity.ino

```

<EssayerExemple id="activites/battery-temp-humidity" source="sample" />

### Consommation des annonces BLE {#battery-ble-mode}

Le croquis mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s, après 1 s de stabilisation) dans trois cas : T, le témoin, radio au repos ; ADV R, une annonce Bluetooth rapide, toutes les 100 ms, sous le nom `STM32WB55_FAST` ; ADV L, une annonce lente, toutes les secondes, sous le nom `STM32WB55_SLOW`, suivie d'une seconde de sommeil léger. Chaque annonce, non connectable, dure 5 s et porte une valeur aléatoire de 0 à 255.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](#bluetooth)). Une application comme nRF Connect, sur un téléphone, voit passer les deux annonces.

**Ce qu'on observe** : l'écran affiche les trois moyennes.

Écarts avec le programme MicroPython : les tâches qui lançaient les annonces ne tournaient jamais, et ses séries ADV ne mesuraient que la radio allumée ; ici, l'annonce est émise pendant la série. Le sommeil léger est le mode Sleep du STM32, moins profond que le mode Stop de `machine.lightsleep()` : l'écart mesuré sera plus faible qu'en MicroPython.

**En MicroPython** : [battery/print_BLE_Mode_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_Mode_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-mode/battery-ble-mode.ino

```

<EssayerExemple id="activites/battery-ble-mode" source="sample" />

### Consommation du scan et des annonces BLE {#battery-ble-scan-adv}

Le croquis mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s) dans trois cas : T, le témoin, radio au repos ; S, pendant une écoute (scan actif) de 20 s ; A, pendant une annonce non connectable, toutes les 150 ms, qui envoie une valeur aléatoire de 0 à 100. S et A commencent par 2 s de stabilisation. L'annonce porte le nom complet de la carte, puis une donnée fabricant de 2 octets, comme en MicroPython.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](#bluetooth)). Pour que l'écoute reçoive quelque chose, d'autres cartes qui font tourner cette activité, en Arduino ou en MicroPython.

**Ce qu'on observe** : l'écran affiche le nom de la carte, `STeaMi-` suivi des 2 derniers octets de son adresse, et les trois moyennes. Pendant l'écoute, le moniteur série écrit la valeur reçue des autres cartes `STeaMi-`.

Écart avec le programme MicroPython : le programme MicroPython mesurait avant de lancer l'écoute et l'annonce, et ses colonnes S et A mesuraient le repos ; ici, elles sont prises pendant l'écoute et pendant l'annonce.

**En MicroPython** : [battery/print_BLE_scan_adv_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_scan_adv_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-scan-adv/battery-ble-scan-adv.ino

```

<EssayerExemple id="activites/battery-ble-scan-adv" source="sample" />

### Consommation d'une connexion BLE, côté périphérique {#battery-ble-talk-peripheral}

La carte, nommée `STeaMi-` suivi des 2 derniers octets de son adresse, s'annonce toutes les 250 ms avec un service Environmental Sensing (0x181A) à deux caractéristiques : 0x2A6E, la distance du capteur VL53L1X en mm, mise à jour chaque seconde (lecture et notification), et `12345678-1234-5678-1234-56789abcdef0`, où le central écrit son nom. Un seul central se connecte à la fois.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](#bluetooth)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté central](#battery-ble-talk-central), ou le programme MicroPython central.

**Ce qu'on observe** : l'écran montre le nom de la carte, le client connecté (ou « No device ») et la distance. Le moniteur série donne le courant moyen pendant l'annonce (0,25 s) et pendant l'attente du nom du client (1 s), une mesure toutes les 0,25 s. A et B changent de ligne dans la liste des clients ; MENU ne fait rien.

Écarts avec le programme MicroPython : A ou B sans client, ou un client parti sans donner son nom, arrêtaient le programme MicroPython.

**En MicroPython** : [battery/print_BLE_talk_consumption/peripheral](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_talk_consumption/peripheral).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-talk-peripheral/battery-ble-talk-peripheral.ino

```

<EssayerExemple id="activites/battery-ble-talk-peripheral" source="sample" />

### Consommation d'une connexion BLE, côté central {#battery-ble-talk-central}

La carte, nommée `Client-` suivi des 2 derniers octets de son adresse, cherche en boucle (écoutes de 1 s) les cartes `STeaMi-` et les liste dans un menu. Connectée, elle écrit son nom chez le périphérique, puis lit chaque seconde la distance qu'il mesure.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](#bluetooth)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté périphérique](#battery-ble-talk-peripheral), ou le programme MicroPython peripheral.

**Ce qu'on observe** : A descend dans la liste des cartes trouvées, B remonte, MENU se connecte à la carte choisie ; connectée, l'écran affiche la distance lue, et MENU se déconnecte et relance la recherche. Le moniteur série donne le courant moyen (une mesure toutes les 0,25 s) pendant chaque écoute, pendant la connexion (5 s) et, connectée, pendant chaque seconde de lecture. La connexion et la découverte des services bloquent le croquis : la série « Connexion » ne lit le courant qu'avant et après elles.

Écarts avec le programme MicroPython : le choix du menu reste dans la liste quand elle raccourcit (MENU arrêtait alors le programme MicroPython), et une nouvelle série de mesures ne part plus avant la fin de la précédente.

**En MicroPython** : [battery/print_BLE_talk_consumption/central](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_talk_consumption/central).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-talk-central/battery-ble-talk-central.ino

```

<EssayerExemple id="activites/battery-ble-talk-central" source="sample" />

## Bluetooth

Ces activités utilisent le Bluetooth Low Energy avec la bibliothèque STM32duinoBLE (voir [Communication](./communication)). Le Bluetooth demande une pile radio, installée à part sur le second cœur du STM32WB55. Quand `BLE.begin()` échoue, les croquis le disent sur le moniteur série (`BLE unavailable: check the radio stack of the board`, ou un message proche selon l'activité) : vérifier la pile et l'installer au besoin, avec le bouton **Vérifier la pile radio** sous un exemple de la page [Exemples BLE](./exemples/ble) (Chrome ou Edge) ou avec DapLink-EasyFlash (voir [Pile radio Bluetooth](../pile-radio)).

Les annonces sont construites octet par octet, comme celles du module `aioble` en MicroPython : une carte Arduino et une carte MicroPython se comprennent dans une même activité. Plusieurs activités se jouent avec la balise `Beacon_M1` : une seule carte balise, lancée par n'importe laquelle de ces activités, sert à toutes. Les textes à l'écran et les messages du moniteur série sont en anglais, comme dans les programmes MicroPython.

### Balise BLE {#ble-beacon}

La carte annonce son nom, `STeaMi-` suivi des deux derniers octets de son adresse, et sa température dans les données fabricant : l'identifiant 0xFFFF, réservé aux essais, puis la température en centièmes de degré (entier signé de 16 bits, petit-boutiste). L'annonce, non connectable, est mise à jour chaque seconde.

**Matériel** : une carte, V1a, V1b ou V1c, et un téléphone avec une application comme nRF Connect pour lire la trame.

**Ce qu'on observe** : l'écran montre « BLE BEACON », la température et le nom annoncé. Dans l'application, la carte apparaît sous ce nom, avec ses données fabricant.

**En MicroPython** : [ble/beacon](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/beacon).

```cpp file=.external/arduino-steami-sample/examples/activites/ble-beacon/ble-beacon.ino

```

<EssayerExemple id="activites/ble-beacon" source="sample" />

### Détecteur de proximité {#ble-rssi-proximity}

Deux cartes avec le même croquis. Au démarrage, un compte à rebours de 10 s laisse choisir le rôle : bouton UP tenu, la carte devient la balise `Beacon_M1` ; sinon, elle devient le scanner, qui moyenne la puissance reçue de la balise (RSSI, 2 mesures) et l'affiche en jauge de proximité de 0 à 100 %, de −90 dBm (loin) à −30 dBm (tout près).

**Matériel** : deux cartes, V1a, V1b ou V1c. La balise peut aussi venir d'une autre activité de cette section, ou d'une carte en MicroPython.

**Ce qu'on observe** : l'écran affiche « SELECT MODE » et « UP: BEACON » pendant le compte à rebours. La balise affiche « BEACON » ; le scanner affiche « PROXIMITY » et une jauge qui monte quand les deux cartes se rapprochent. Le moniteur série du scanner écrit chaque RSSI et sa moyenne.

**En MicroPython** : [ble/rssi_proximity](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/rssi_proximity).

```cpp file=.external/arduino-steami-sample/examples/activites/ble-rssi-proximity/ble-rssi-proximity.ino

```

<EssayerExemple id="activites/ble-rssi-proximity" source="sample" />

### Chasse au trésor chaud-froid {#ble-hot-cold}

Deux cartes avec le même croquis. UP et DOWN choisissent TREASURE (le trésor) ou SEEKER (le chercheur), RIGHT valide ; sans appui sur RIGHT, le choix affiché est validé au bout de 10 s (SEEKER par défaut). LEFT revient au choix à tout moment. Le trésor s'annonce comme la balise `Beacon_M1`. Le chercheur traduit son RSSI en zone de proximité, l'affiche et bipe de plus en plus vite :

- COLD (0 à 25) : visage triste, un bip lent toutes les 3 s (440 Hz) ;
- WARM (25 à 50) : visage endormi, un bip toutes les 1,2 s (660 Hz) ;
- HOT (50 à 75) : visage content, deux bips toutes les 500 ms (880 Hz) ;
- BURNING (75 à 100) : visage amoureux, trois bips rapides toutes les 150 ms (1200 Hz).

Le RSSI est lissé par une moyenne exponentielle, et une hystérésis de 8 % évite de changer de zone sans cesse près d'un seuil.

**Matériel** : deux cartes, V1a, V1b ou V1c, ou une carte et la balise `Beacon_M1` d'une autre activité.

**Ce qu'on observe** : le trésor affiche « TREASURE » et « Find me! ». Le chercheur affiche « SEEKER », une jauge et un visage, et bipe ; il affiche « SEARCHING... » tant qu'il n'entend pas le trésor, et le moniteur série écrit `Signal lost` après 3 s sans annonce.

**En MicroPython** : [ble/hot_cold](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/hot_cold).

```cpp file=.external/arduino-steami-sample/examples/activites/ble-hot-cold/ble-hot-cold.ino

```

<EssayerExemple id="activites/ble-hot-cold" source="sample" />

### Relevé du RSSI dans une salle {#ble-room-mapper}

Une carte scanner et deux ou trois cartes balises, toutes avec le même croquis. UP et DOWN parcourent le menu, RIGHT valide :

- BEACON : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ; LEFT revient au menu ;
- SCANNER : la carte affiche le RSSI de chaque balise (`---` si elle n'est plus entendue depuis 3 s). En se déplaçant dans la salle, RIGHT enregistre un point, LEFT arrête.

Les mesures vont dans le fichier `RSSI_MAP.CSV` du disque USB **STeaMi** de la carte, au format `point_id,beacon_name,rssi`, une ligne par balise entendue (voir [Fichier sur le disque USB](./stockage#fichier-sur-le-disque-usb)). Chaque entrée dans le mode SCANNER efface le relevé précédent.

**Matériel** : trois ou quatre cartes, V1a, V1b ou V1c. Les balises peuvent aussi venir d'autres activités ou de cartes en MicroPython.

**Ce qu'on observe** : le scanner affiche « ROOM MAPPER », une ligne par balise (`M1: -67 dBm`) et le numéro du point ; chaque point enregistré affiche « Point 3 OK » et le nombre de balises. Après LEFT, l'écran affiche « SAVED! », le nombre de points et `RSSI_MAP.CSV`. Pour voir le fichier à jour sur l'ordinateur, débrancher puis rebrancher la carte (voir [Fichier sur le disque USB](./stockage#fichier-sur-le-disque-usb)).

**En MicroPython** : [ble/room_mapper](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/room_mapper).

```cpp file=.external/arduino-steami-sample/examples/activites/ble-room-mapper/ble-room-mapper.ino

```

<EssayerExemple
  id="activites/ble-room-mapper"
  source="sample"
  confirmation="En mode SCANNER, renomme le fichier du disque USB de la carte en RSSI_MAP.CSV, efface son contenu dans la mémoire flash externe et y écrit une ligne d'en-tête, puis y ajoute une ligne par balise à chaque point enregistré. Le mode BEACON n'écrit rien."
/>

### Positionnement par trilatération {#ble-trilateration}

Trois cartes balises fixes et une carte mobile, toutes avec le même croquis. UP et DOWN parcourent le menu, RIGHT valide :

- BEACON : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ; LEFT revient au menu ;
- MOBILE : la carte écoute les trois balises, moyenne leur RSSI (8 mesures), le convertit en distance, calcule sa position et la dessine sur un plan ; LEFT revient au menu.

La distance vient d'un modèle de propagation, d = 10 ^ ((RSSI_ref − RSSI) / (10 × n)), où RSSI_ref est le RSSI mesuré à 1 m et n un exposant tiré des RSSI à 1 m et à 2 m. Les valeurs de l'en-tête du croquis, et les positions des balises (M1 en (0, 0), M2 en (420, 0) et M3 en (330, 278), en cm), viennent de la salle où l'exemple a été écrit : les mesurer de nouveau avec la carte mobile elle-même, qui écrit chaque seconde le RSSI moyen de chaque balise sur le moniteur série. Un autre récepteur, comme un téléphone, ne donne pas le même RSSI.

**Matériel** : quatre cartes, V1a, V1b ou V1c, et un mètre pour placer les balises. Les balises peuvent aussi venir d'autres activités ou de cartes en MicroPython.

**Ce qu'on observe** : la carte mobile affiche les balises en carrés, sa position en point et les distances en bas de l'écran.

**En MicroPython** : [ble/trilateration](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/trilateration).

```cpp file=.external/arduino-steami-sample/examples/activites/ble-trilateration/ble-trilateration.ino

```

<EssayerExemple id="activites/ble-trilateration" source="sample" />

### Réseau de cartes qui partagent leur distance {#ble-steami-adv}

Chaque carte mesure une distance avec son capteur VL53L1X, l'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse, écoute les autres cartes STeaMi et affiche sa distance et celles des 4 cartes entendues le plus récemment. Elle alterne 200 ms d'écoute, 250 ms de pause, 200 ms d'annonce non connectable et 200 ms de pause. La distance part en mm, dans des données fabricant de 2 octets (entier signé de 16 bits, petit-boutiste), et vaut −1 quand le capteur ne voit rien.

**Matériel** : deux cartes ou plus, V1a, V1b ou V1c. Le mode EMIT de la [Démo à menus](#demo) parle le même format.

**Ce qu'on observe** : chaque carte affiche sa distance et celles des autres. Le moniteur série suit les phases (`BLE Task: Scanning...`, `BLE Task: Advertising...`) et les distances reçues (`Received from STeaMi-…: … mm`).

Écart avec le programme MicroPython : la console MicroPython disait « cm » pour une distance en mm.

**En MicroPython** : [ble/STeaMi_adv](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/STeaMi_adv).

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-adv/ble-steami-adv.ino

```

<EssayerExemple id="activites/ble-steami-adv" source="sample" />

### Dialogue BLE, côté périphérique {#ble-steami-talk-peripheral}

La carte, serveur GATT, s'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse et met à disposition la distance mesurée par son capteur, en mm : lecture et notification chaque seconde. Le central qui se connecte écrit son nom (`Client-XXXX`) dans une seconde caractéristique. Les identifiants sont ceux du programme MicroPython : service 0x181A (Environmental Sensing), apparence 768 (thermomètre), caractéristique 0x2A6E pour la distance, comme l'original qui passe la distance par l'identifiant de la température, et `12345678-1234-5678-1234-56789abcdef0` pour le nom du client.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté central](#ble-steami-talk-central), ou le programme MicroPython central.

**Ce qu'on observe** : l'écran montre le nom de la carte, la distance et la liste des clients connectés (« No device » sans client) ; A et B parcourent cette liste, MENU ne fait rien. Le moniteur série écrit chaque connexion et le nom reçu.

Écarts avec le programme MicroPython : A et B ne font rien sans client (l'original s'arrêtait sur une division par zéro), un client parti sans avoir donné son nom ne retire plus rien de la liste, et la sélection reste dans la liste après une déconnexion.

**En MicroPython** : [ble/STeaMi_talk/peripheral](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/STeaMi_talk/peripheral).

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-talk-peripheral/ble-steami-talk-peripheral.ino

```

<EssayerExemple id="activites/ble-steami-talk-peripheral" source="sample" />

### Dialogue BLE, côté central {#ble-steami-talk-central}

La carte, client GATT, cherche les cartes dont le nom commence par `STeaMi` pendant une seconde et les liste à l'écran. Connectée, elle écrit son nom `Client-XXXX` chez le périphérique, puis lit chaque seconde la distance qu'il mesure.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté périphérique](#ble-steami-talk-peripheral), ou le programme MicroPython peripheral.

**Ce qu'on observe** : A et B choisissent une carte de la liste, MENU s'y connecte ; l'écran affiche alors la distance lue, et MENU se déconnecte et relance la recherche. Une carte qui n'accepte pas de connexion, comme une balise, échoue au bout de 5 s (`Connection timeout`). Sans carte trouvée, l'écran affiche « No device ».

Écart avec le programme MicroPython : la sélection reste dans la liste quand celle-ci raccourcit ; l'original pouvait s'arrêter sur un indice hors de la liste.

**En MicroPython** : [ble/STeaMi_talk/central](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/STeaMi_talk/central).

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-talk-central/ble-steami-talk-central.ino

```

<EssayerExemple id="activites/ble-steami-talk-central" source="sample" />

### Relevé de thermomètres Xiaomi {#ble-thermometer-scanner}

La carte écoute les thermo-hygromètres Xiaomi LYWSD03MMC à portée : jusqu'à 8 capteurs et 100 mesures chacun. Pour le capteur choisi, l'écran montre la courbe d'une grandeur, son minimum et son maximum, la dernière valeur et le temps écoulé depuis le démarrage. Le décodage des trames est dans les fichiers `xiaomi_ble.h` et `xiaomi_ble.cpp` du [dossier du croquis](https://github.com/steamicc/arduino-steami-sample/tree/v1.11.0/examples/activites/ble-thermometer-scanner).

**Matériel** : une carte, V1a, V1b ou V1c, et un ou plusieurs thermomètres Xiaomi LYWSD03MMC avec le micrologiciel [pvvx](https://github.com/pvvx/ATC_MiThermometer), dans l'un de ses formats : « custom » (pvvx), « atc1441 » ou BTHome v2 non chiffré. Le micrologiciel Xiaomi d'origine chiffre ses données : il est ignoré.

**Ce qu'on observe** : « Scanning ... » tant qu'aucun thermomètre n'est entendu, puis la courbe. A change de capteur, B change de grandeur : température, humidité, tension de la pile, pile en %. Le moniteur série écrit chaque mesure reçue.

Écart avec le programme MicroPython : un appui tenu sur A ou B ne fait plus défiler toutes les 100 ms ; un appui fait un pas.

**En MicroPython** : [ble/Thermometer_Scanner](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/Thermometer_Scanner).

```cpp file=.external/arduino-steami-sample/examples/activites/ble-thermometer-scanner/ble-thermometer-scanner.ino

```

<EssayerExemple id="activites/ble-thermometer-scanner" source="sample" />

## Scénarios à plusieurs cartes

Trois scénarios Bluetooth où chaque carte tient un rôle : un capteur mesure une distance, des relais la transmettent, un actionneur allume une LED. Chaque rôle a son croquis. Les annonces sont non connectables, sans réponse de scan, et identiques octet pour octet à celles des programmes MicroPython : une classe peut mêler des cartes des deux langages dans un même scénario. Chaque carte demande la pile radio (voir [Bluetooth](#bluetooth)) ; les textes à l'écran et du moniteur série sont en anglais.

Deux défauts des programmes MicroPython sont gardés tels quels, pour que les réseaux mêlant les deux langages se comportent de la même façon. La distance vaut −1 quand le capteur ne voit rien, et les relais la prennent alors pour une présence proche. Le code d'un octet n'a pas le même sens dans les deux premiers scénarios : 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner ces deux scénarios à portée l'un de l'autre.

### Scénario 1 : capteur {#scenario-1-peripheral-1}

Le scénario 1 compte trois cartes : le capteur `STeaMi-S`, le relais `STeaMi-R` et l'actionneur `STeaMi-A`. Le capteur mesure la distance toutes les secondes et l'annonce : son nom, puis la distance en mm dans les données fabricant (entier signé de 2 octets, petit-boutiste, sans identifiant de fabricant). Chaque annonce dure 1 s, puis la carte se tait 200 ms.

**Matériel** : trois cartes, V1a, V1b ou V1c, une par rôle : celle-ci, [Scénario 1 : relais](#scenario-1-relay) et [Scénario 1 : actionneur](#scenario-1-peripheral-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; le moniteur série suit les annonces.

**En MicroPython** : [scenario/scenario_1/peripheral_1](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_1/peripheral_1).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-1-peripheral-1/scenario-1-peripheral-1.ino

```

<EssayerExemple id="activites/scenario-1-peripheral-1" source="sample" />

### Scénario 1 : relais {#scenario-1-relay}

Le relais `STeaMi-R` écoute 500 ms les annonces des cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il en tire une commande d'un octet, 0 au-delà de 300 mm, 1 sinon, qu'il annonce 500 ms sous son nom. Comme dans l'original, il attend encore 550 ms après la fin de l'écoute avant d'annoncer.

**Matériel** : trois cartes, V1a, V1b ou V1c (voir [Scénario 1 : capteur](#scenario-1-peripheral-1)).

**Ce qu'on observe** : la LED verte s'allume pour la commande 1 (présence proche), la rouge pour la commande 0. L'écran montre les 3 dernières cartes entendues et le courant de la batterie ; le moniteur série suit l'écoute et les annonces.

**En MicroPython** : [scenario/scenario_1/relay](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_1/relay).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-1-relay/scenario-1-relay.ino

```

<EssayerExemple id="activites/scenario-1-relay" source="sample" />

### Scénario 1 : actionneur {#scenario-1-peripheral-2}

L'actionneur `STeaMi-A` écoute 500 ms. Quand un `STeaMi-R` annonce une commande d'un octet, il fait clignoter 200 ms la LED verte (commande 1 : présence proche) ou la LED rouge (sinon). Il garde aussi les distances des cartes `STeaMi` qu'il entend directement.

**Matériel** : trois cartes, V1a, V1b ou V1c (voir [Scénario 1 : capteur](#scenario-1-peripheral-1)).

**Ce qu'on observe** : la LED clignote en vert quand un objet est à moins de 300 mm du capteur, en rouge sinon. L'écran montre les 3 dernières cartes entendues et le courant de la batterie ; le moniteur série suit l'écoute et les commandes.

**En MicroPython** : [scenario/scenario_1/peripheral_2](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_1/peripheral_2).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-1-peripheral-2/scenario-1-peripheral-2.ino

```

<EssayerExemple id="activites/scenario-1-peripheral-2" source="sample" />

### Scénario 2 : capteur {#scenario-2-peripheral-1}

Le scénario 2 compte quatre cartes : le capteur `STeaMi-S`, le premier relais `STeaMi-R1`, le second relais `STeaMi-R2` et l'actionneur `STeaMi-A`. Le capteur est celui du scénario 1, avec un écran redessiné toutes les 0,3 s au lieu de 0,5 s.

**Matériel** : quatre cartes, V1a, V1b ou V1c, une par rôle : celle-ci, [Scénario 2 : premier relais](#scenario-2-relay-1), [Scénario 2 : second relais](#scenario-2-relay-2) et [Scénario 2 : actionneur](#scenario-2-peripheral-2).

**Ce qu'on observe** : l'écran montre le nom, la distance et le courant de la batterie ; le moniteur série suit les annonces.

**En MicroPython** : [scenario/scenario_2/peripheral_1](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_2/peripheral_1).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-peripheral-1/scenario-2-peripheral-1.ino

```

<EssayerExemple id="activites/scenario-2-peripheral-1" source="sample" />

### Scénario 2 : premier relais {#scenario-2-relay-1}

Le premier relais `STeaMi-R1` écoute 500 ms les cartes `STeaMi` qui portent une distance et retient la dernière reçue d'un `STeaMi-S`. Il la classe sur trois niveaux, 0 sous 300 mm, 1 sous 600 mm, 2 au-delà, et annonce ce code d'un octet 500 ms sous son nom.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la LED rouge s'allume pour le code 0, la verte pour le code 1, la bleue pour le code 2. L'écran montre les 4 dernières cartes entendues et le courant de la batterie ; le moniteur série suit l'écoute et les annonces.

**En MicroPython** : [scenario/scenario_2/relay_1](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_2/relay_1).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-relay-1/scenario-2-relay-1.ino

```

<EssayerExemple id="activites/scenario-2-relay-1" source="sample" />

### Scénario 2 : second relais {#scenario-2-relay-2}

Le second relais `STeaMi-R2` écoute 500 ms le code d'un octet d'un `STeaMi-R` (en pratique R1), allume la LED qui lui correspond et réannonce ce code 500 ms sous son nom. Tout code autre que 0 et 1 est réannoncé comme 2.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la LED rouge (0), verte (1) ou bleue (2) reprend celle du premier relais. L'écran montre le courant de la batterie et les 4 dernières cartes entendues, avec leur distance ou le code reçu d'un relais.

**En MicroPython** : [scenario/scenario_2/relay_2](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_2/relay_2).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-relay-2/scenario-2-relay-2.ino

```

<EssayerExemple id="activites/scenario-2-relay-2" source="sample" />

### Scénario 2 : actionneur {#scenario-2-peripheral-2}

L'actionneur `STeaMi-A` écoute 500 ms le code d'un octet de `STeaMi-R2` et fait clignoter 200 ms la LED rouge (0 : sous 300 mm), verte (1 : de 300 à 600 mm) ou bleue (2 : au-delà de 600 mm). Comme dans l'original, il n'écoute que R2, ce qui oblige le message à passer par les deux relais.

**Matériel** : quatre cartes, V1a, V1b ou V1c (voir [Scénario 2 : capteur](#scenario-2-peripheral-1)).

**Ce qu'on observe** : la couleur de la LED suit la distance mesurée par le capteur, avec le retard des deux relais. L'écran montre les 4 dernières cartes entendues et le courant de la batterie.

**En MicroPython** : [scenario/scenario_2/peripheral_2](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_2/peripheral_2).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-2-peripheral-2/scenario-2-peripheral-2.ino

```

<EssayerExemple id="activites/scenario-2-peripheral-2" source="sample" />

### Scénario 3 : périphérique P1 {#scenario-3-peripheral-1}

Le scénario 3 est un petit maillage de six cartes : trois périphériques, `STeaMi-P1` à `STeaMi-P3`, et trois relais, `STeaMi-R1` à `STeaMi-R3`. P1 envoie sa distance à P2, P2 à P3 et P3 à P1, à travers les relais : un message arrive même quand le destinataire est hors de portée de l'émetteur. Les messages font 6 octets, masqués par un XOR avec 0x5A, après l'identifiant de fabricant 0xFFFF ; ils portent un numéro de séquence et le nombre de relais traversés. Leur format est dans le fichier `mesh.h`, recopié dans le dossier de chacun des six croquis ([dossier de ce croquis](https://github.com/steamicc/arduino-steami-sample/tree/v1.11.0/examples/activites/scenario-3-peripheral-1)).

Chaque périphérique mesure la distance et l'annonce 500 ms pour le suivant de la chaîne, puis écoute les relais 1 s. Il allume sa LED quand la distance reçue du précédent est sous 300 mm, et l'éteint sinon. La LED de P1 est la verte.

**Matériel** : six cartes, V1a, V1b ou V1c : les trois périphériques ([P2](#scenario-3-peripheral-2), [P3](#scenario-3-peripheral-3)) et les trois relais ([R1](#scenario-3-relay-1), [R2](#scenario-3-relay-2), [R3](#scenario-3-relay-3)).

**Ce qu'on observe** : la LED verte de P1 s'allume quand un objet est à moins de 300 mm du capteur de P3. L'écran montre « Peripheral node » et le nom de la carte ; le moniteur série suit les envois et les réceptions.

**En MicroPython** : [scenario/scenario_3/peripheral_1](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3/peripheral_1).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-peripheral-1/scenario-3-peripheral-1.ino

```

<EssayerExemple id="activites/scenario-3-peripheral-1" source="sample" />

### Scénario 3 : périphérique P2 {#scenario-3-peripheral-2}

Le périphérique P2 reçoit la distance de P1 et envoie la sienne à P3. Sa LED est la rouge.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la LED rouge de P2 s'allume quand un objet est à moins de 300 mm du capteur de P1. L'écran montre « Peripheral node » et le nom de la carte.

**En MicroPython** : [scenario/scenario_3/peripheral_2](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3/peripheral_2).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-peripheral-2/scenario-3-peripheral-2.ino

```

<EssayerExemple id="activites/scenario-3-peripheral-2" source="sample" />

### Scénario 3 : périphérique P3 {#scenario-3-peripheral-3}

Le périphérique P3 reçoit la distance de P2 et envoie la sienne à P1. Sa LED est la bleue.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : la LED bleue de P3 s'allume quand un objet est à moins de 300 mm du capteur de P2. L'écran montre « Peripheral node » et le nom de la carte.

**En MicroPython** : [scenario/scenario_3/peripheral_3](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3/peripheral_3).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-peripheral-3/scenario-3-peripheral-3.ino

```

<EssayerExemple id="activites/scenario-3-peripheral-3" source="sample" />

### Scénario 3 : relais R1 {#scenario-3-relay-1}

Chaque relais écoute 800 ms toutes les cartes du maillage, puis réannonce 300 ms sous son nom chaque nouveau message, avec un relais de plus dans son compte. Il jette un message déjà passé par 3 relais ou déjà vu. Les trois relais ne diffèrent que par leur nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : l'écran montre le nom de la carte et « Relay mesh node » ; le moniteur série suit les messages relayés.

Écart avec le programme MicroPython : l'original n'a pas de limite au nombre de messages relayés en un tour ; ici, au-delà de `MAX_FORWARD`, les suivants attendent le tour d'après, et un périphérique les réannonce de toute façon.

**En MicroPython** : [scenario/scenario_3/relay_1](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3/relay_1).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-relay-1/scenario-3-relay-1.ino

```

<EssayerExemple id="activites/scenario-3-relay-1" source="sample" />

### Scénario 3 : relais R2 {#scenario-3-relay-2}

Le relais `STeaMi-R2` fonctionne comme [R1](#scenario-3-relay-1), sous son propre nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : l'écran montre le nom de la carte et « Relay mesh node » ; le moniteur série suit les messages relayés.

**En MicroPython** : [scenario/scenario_3/relay_2](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3/relay_2).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-relay-2/scenario-3-relay-2.ino

```

<EssayerExemple id="activites/scenario-3-relay-2" source="sample" />

### Scénario 3 : relais R3 {#scenario-3-relay-3}

Le relais `STeaMi-R3` fonctionne comme [R1](#scenario-3-relay-1), sous son propre nom.

**Matériel** : six cartes, V1a, V1b ou V1c (voir [Scénario 3 : périphérique P1](#scenario-3-peripheral-1)).

**Ce qu'on observe** : l'écran montre le nom de la carte et « Relay mesh node » ; le moniteur série suit les messages relayés.

**En MicroPython** : [scenario/scenario_3/relay_3](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/scenario/scenario_3/relay_3).

```cpp file=.external/arduino-steami-sample/examples/activites/scenario-3-relay-3/scenario-3-relay-3.ino

```

<EssayerExemple id="activites/scenario-3-relay-3" source="sample" />

## Robot KS4034F

Ces activités pilotent le robot Keyestudio KS4034F, une voiture à quatre roues prévue pour la carte micro:bit, avec la STeaMi branchée sur son connecteur. Le pilote du robot, `ks4034f.h` et `ks4034f.cpp`, est recopié dans le dossier de chaque croquis, car un croquis Arduino ne compile que son propre dossier. Il est sous licence GPL-3.0, comme le module MicroPython dont il vient, écrit en s'inspirant de la bibliothèque MakeCode de Keyestudio, citée en référence (ce n'en est pas un portage).

D'après l'en-tête du pilote :

- les moteurs et les deux LED du robot sont commandés par un contrôleur STC15 à l'adresse I²C 0x30, sur le bus I²C externe du connecteur (`Wire`, comme `I2C(3)` en MicroPython) ;
- le servomoteur de la tourelle est sur P0, comme dans le code MicroPython ; la documentation MakeCode parle de P14, à vérifier sur le robot ;
- le capteur à ultrason a son TRIG sur P15 et son ECHO sur P16 ;
- les capteurs de suivi de ligne sont sur P3 (gauche), P4 (centre) et P10 (droite).

Sans robot, ou si rien ne répond à l'adresse 0x30, les croquis écrivent `Robot KS4034F introuvable (pas de réponse à l'adresse I2C 0x30)` et ne font rien d'autre. Le bouton MENU de la carte remplace le Ctrl+C du programme MicroPython pour arrêter les démonstrations sans fin. Les messages du moniteur série sont en français.

Les croquis démarrent dès la mise sous tension, comme les programmes MicroPython : sauf le banc de test complet, ils font partir le robot tout seul. Poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le mettre en marche.

Écart avec le module MicroPython : en MicroPython, P0 n'a pas de canal de timer et le servomoteur ne bouge pas ; en Arduino, la bibliothèque `Servo` du cœur STM32duino le fait bouger.

### Test des moteurs {#robot-ks4034f-control-motors}

Le croquis teste les 4 moteurs un par un : chaque moteur tourne 1 s en avant, puis 1 s en arrière, à 25 %, puis le robot s'arrête. Le test se fait une fois, au démarrage ; le bouton RESET le relance.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : chaque roue tourne dans un sens puis dans l'autre ; le moniteur série nomme le moteur testé.

**En MicroPython** : [robot/KS4034F/control_motors](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/control_motors).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-control-motors/robot-ks4034f-control-motors.ino

```

<EssayerExemple id="activites/robot-ks4034f-control-motors" source="sample" />

### Déplacements de base {#robot-ks4034f-simple}

À 50 %, le robot avance 2 s, recule 2 s, tourne à gauche 1 s puis à droite 1 s, avec un arrêt d'une seconde entre chaque mouvement. La démonstration se fait une fois, au démarrage ; le bouton RESET la relance.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : le robot enchaîne les quatre mouvements ; le moniteur série les annonce.

**En MicroPython** : [robot/KS4034F/example_simple.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_simple.py).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-simple/robot-ks4034f-simple.ino

```

<EssayerExemple id="activites/robot-ks4034f-simple" source="sample" />

### Suivi de ligne {#robot-ks4034f-line-follower}

Le robot suit une ligne noire sur fond blanc avec ses 3 capteurs infrarouges. Il avance si la ligne est au centre, corrige à gauche ou à droite sinon, et s'arrête en faisant clignoter ses LED s'il perd la ligne. S'il voit la ligne à gauche et à droite mais pas au centre (« Intersection ou fin »), il avance tout droit, les deux LED allumées. Comme dans l'original, « Ligne au centre » est testé en premier : les cas « Virage à gauche » et « Virage à droite » ne sont jamais atteints.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, et une ligne noire sur fond blanc, par exemple du ruban adhésif noir sur une feuille.

**Ce qu'on observe** : le robot suit la ligne ; ses LED montrent le sens de la correction. Le moniteur série donne l'état des capteurs toutes les 50 ms. MENU arrête le robot.

**En MicroPython** : [robot/KS4034F/example_line_follower.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_line_follower.py).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-line-follower/robot-ks4034f-line-follower.ino

```

<EssayerExemple id="activites/robot-ks4034f-line-follower" source="sample" />

### Évitement d'obstacles {#robot-ks4034f-ultrasonic}

Le robot avance à 35 % ; sous 20 cm d'un obstacle, il allume ses LED, s'arrête, recule 0,5 s puis tourne à droite 0,7 s. Comme dans l'original, une distance de 0 (pas d'écho) compte comme une voie libre, et sans écho le capteur redonne sa dernière mesure valide.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles et son capteur à ultrason, et quelques obstacles.

**Ce qu'on observe** : le robot évite les obstacles devant lui. Le moniteur série donne la distance toutes les 200 ms. MENU arrête le robot à la fin de la manœuvre en cours.

**En MicroPython** : [robot/KS4034F/example_ultrasonic.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_ultrasonic.py).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-ultrasonic/robot-ks4034f-ultrasonic.ino

```

<EssayerExemple id="activites/robot-ks4034f-ultrasonic" source="sample" />

### Radar à ultrason {#robot-ks4034f-servo-scanner}

Le servomoteur tourne le capteur à ultrason de −90° à +90° (7 angles). Le robot pivote vers l'angle le plus dégagé, puis avance 2 s ; si tout est à moins de 30 cm, il recule et tourne. En cas d'égalité, la direction la plus à gauche est choisie. Le pivot est estimé au temps : 1 s pour 90° à 50 %.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, sa tourelle à servomoteur et son capteur à ultrason.

**Ce qu'on observe** : la tourelle balaie, puis le robot part vers l'espace le plus libre ; ses LED montrent la direction choisie. Le moniteur série montre un histogramme des distances. MENU arrête le robot à la fin du mouvement en cours.

**En MicroPython** : [robot/KS4034F/example_servo_scanner.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_servo_scanner.py).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-servo-scanner/robot-ks4034f-servo-scanner.ino

```

<EssayerExemple id="activites/robot-ks4034f-servo-scanner" source="sample" />

### Banc de test complet {#robot-ks4034f-complete}

Un banc de test des moteurs, des mouvements, des LED, du servomoteur, des capteurs de ligne et du capteur à ultrason, et deux démonstrations de 20 s chacune : évitement d'obstacles et suivi de ligne. Au démarrage, le croquis lance tous les tests de base ; comme dans l'original, seul le test du servomoteur y est actif, les autres sont en commentaire. Il attend ensuite un chiffre sur le port série : 1 à 6 lancent un test (`testMotors`, `testMovements`, `testLeds`, `testServo`, `testLineTracking`, `testUltrasonic`), 7 et 8 les démonstrations, 0 tous les tests de base. Dans l'original, ces fonctions s'appelaient depuis la console MicroPython.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, et un terminal série qui envoie des caractères, comme le moniteur série de l'Arduino IDE.

**Ce qu'on observe** : au démarrage, seule la tourelle bouge ; le moniteur série affiche le menu des tests. MENU arrête le test ou la démonstration en cours : le croquis écrit `Interruption par l'utilisateur`, arrête le robot et réaffiche le menu.

**En MicroPython** : [robot/KS4034F/example_complete.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_complete.py).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-complete/robot-ks4034f-complete.ino

```

<EssayerExemple id="activites/robot-ks4034f-complete" source="sample" />

## Activités du Wiki@LAB {#activites-du-lab}

Dans le cadre du projet I-NOVMICRO #2 (Action ExAO), le Laboratoire d'Aix-périmentation et de Bidouille (LAB) publie un parcours de fiches pédagogiques progressives pour la carte STeaMi sur le [Wiki@LAB](https://wiki.labaixbidouille.com/projets/inovmicro-exao) (licence CC BY-SA 4.0). Ces fiches utilisent MicroPython (avec Thonny, VS Code ou Vittascience) et couvrent la prise en main de la carte, les entrées/sorties, les capteurs, l'écran, le son, un servomoteur, un minuteur électronique et la collecte de données en CSV.
