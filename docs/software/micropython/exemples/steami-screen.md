---
title: Exemples STEAMI_SCREEN
sidebar_label: STEAMI_SCREEN (écran haut niveau)
jumelle: aucune
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemples STEAMI_SCREEN : écran haut niveau

Les exemples STEAMI_SCREEN ne portent pas sur un composant : ils montrent la bibliothèque `steami_screen`, qui dessine sur l'écran rond de la carte. Elle ajoute aux formes et au texte des **widgets** qui se placent seuls sur l'écran rond : titre, valeur, barre, jauge, graphe, menu, boussole, montre et visages. Les exemples passent par la classe `Screen` de la couche `steami`, qui reconnaît la release de la carte, choisit son écran et offre toute l'interface de `steami_screen` : le même programme dessine la même image sur les deux écrans de la STeaMi, mise à l'échelle.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Sur la **V1c**, l'écran est un TFT couleur de 240 × 240 pixels (contrôleur GC9A01) ; sur la **V1a** et la **V1b**, un OLED de 128 × 128 pixels en 16 niveaux de gris (contrôleur SSD1327) (voir [Les écrans de la carte](/docs/hardware/main-components/display) et [Révisions de la carte](/docs/hardware/revisions)). Les treize exemples marchent sur les trois releases ; sur une V1a ou une V1b, les couleurs deviennent des niveaux de gris. Les composants qu'ils lisent sont aussi sur les trois releases, sauf pour la température, l'humidité et la pression : le BME280 les mesure seul sur la V1c, le WSEN-HIDS et le WSEN-PADS se les partagent sur la V1a et la V1b. Les autres sont le VL53L1X (distance), le LIS2MDL (champ magnétique), la jauge de batterie BQ27441, l'extenseur MCP23009E du D-PAD et le microphone IMP34DT05. Aucun exemple n'utilise l'APDS-9960, absent de la V1c.

Ces exemples sont ceux de la bibliothèque micropython-steami-lib, dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/steami_screen/examples`}><code>lib/steami_screen/examples</code></a>, à la version suivie par le wiki, sauf `station_env.py`, un programme du dépôt d'exemples [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), que le lien **Dossier** sous son code ouvre. Ils écrivent leurs messages en anglais, sauf ce dernier, écrit en français. Sur un firmware trop ancien, `drawing_demo.py` s'arrête sur une erreur, faute de `text_width()` : le bouton **Essayer sur la carte** propose alors d'installer la version suivie par le wiki (voir [Premier essai pas à pas](../premier-essai.md)).

La bibliothèque Arduino n'a pas de page d'exemples à part pour l'écran : ses exemples d'écran, **Drawing** et ceux dont le nom commence par **Screen**, sont sur la page [STEAMI_BOARD](../../arduino/exemples/steami-board.md), avec les classes `SteamiDisplay` et `SteamiScreen`. Chaque section ci-dessous renvoie à l'exemple Arduino qui dessine le même écran ou s'en rapproche. La page [Écran](../ecran/index.md) présente les mêmes fonctions une à une, avec des programmes plus courts.

Chaque exemple a un bouton **Essayer sur la carte**. Aucun ne modifie la carte : rien n'est écrit dans la mémoire flash ni dans la zone de configuration. Aucun ne s'arrête de lui-même, sauf sur une erreur : ils tournent jusqu'à un clic sur **Arrêter**. Ce bouton interrompt le programme comme un Ctrl-C, par une exception `KeyboardInterrupt`, puis redémarre MicroPython. Les exemples qui ont un bloc `finally`, `drawing_demo.py`, `battery_demo.py`, `station_env.py`, `gauge_demo.py` et `sound_level_demo.py`, y effacent d'abord l'écran ; les autres s'arrêtent sans l'effacer, et leur dernière image peut y rester affichée.

## Le driver en bref

Ces exemples n'appellent pas le driver de l'écran : ils passent par `steami.Screen`, qui utilise le driver de l'écran de la release, le GC9A01 sur une V1c, le SSD1327 sur une V1a ou une V1b. Ils suivent tous le même schéma :

- `from steami import Screen` importe la classe ; les couleurs, comme `GREEN` ou `WHITE`, viennent de `steami_screen`.
- `Screen()` crée l'objet, sans toucher au matériel.
- `screen.begin()`, au tout début du programme, reconnaît la release de la carte, démarre l'écran et réserve en mémoire vive l'image dans laquelle le programme dessine : 28 800 octets d'un seul bloc sur une V1c, 8 192 sur une V1a ou une V1b. Plus tard, la mémoire est morcelée par les autres objets, et ce bloc peut ne plus se trouver. La reconnaissance de la release écrit la première ligne de la console, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)` (voir [Reconnaître la carte](../carte.md)). Seul `drawing_demo.py` teste ce que renvoie `begin()`.
- Chaque tour de boucle refait l'image : `clear()` la remplit de noir, les fonctions dessinent dans l'ordre des appels, un dessin plus tardif passant par-dessus les précédents, puis `show()` envoie toute l'image à l'écran. Rien n'apparaît avant `show()`. L'envoi prend environ 74 ms sur une V1c (voir [Rafraîchir l'écran](../ecran/index.md#rafraîchir-lécran)).

Si l'écran ne démarre pas, `begin()` renvoie `False` et la bibliothèque écrit un message codé ; les fonctions de dessin et `show()` ne font ensuite plus rien, sans erreur Python, et le programme continue. Quand la release reste inconnue, le message est `[STeaMi] Screen: cannot tell if this board is a V1a/V1b or a V1c. Call Steami.begin("V1c") (or "V1b") at the start of the program. (E30)`, et `error()` vaut `unknown board`. Quand l'image ne trouve pas sa place, il est `[STeaMi] Screen: not enough RAM for the screen (28800 bytes in one block). Call begin() on the Screen first in the program. (E31)` sur une V1c, et `error()` vaut `no memory` (voir [Si l'écran ne démarre pas](../ecran/index.md#si-lécran-ne-démarre-pas)).

Les coordonnées sont des pixels : `(0, 0)` en haut à gauche, `x` vers la droite, `y` vers le bas. `screen.center` et `screen.radius` donnent le centre et le rayon de l'écran rond, `(120, 120)` et 120 sur une V1c, `(64, 64)` et 64 sur une V1a ou une V1b. Les widgets sont conçus pour l'écran de 128 pixels, puis agrandis sur celui de 240 : leurs positions dans le rapport 240/128, leurs traits et leurs caractères par le facteur `screen.k`, qui vaut 2 sur une V1c et 1 sur une V1a ou une V1b. `screen.u(v)` convertit de la même façon une longueur donnée pour l'écran de 128 pixels (voir [Coordonnées et mise à l'échelle](../ecran/dessiner.md#coordonnées-et-mise-à-léchelle)).

Une couleur est un triplet `(rouge, vert, bleu)`. Sur une V1c, l'image garde pour chaque pixel l'une des 16 couleurs d'une palette fixe, qui contient toutes les constantes de `steami_screen` ; sur une V1a ou une V1b, chaque couleur devient l'un des 16 niveaux de gris, d'après sa luminosité (voir [Les couleurs](../ecran/dessiner.md#les-couleurs)). Les widgets éclaircissent au besoin, sur l'écran en niveaux de gris, la partie remplie d'une barre ou d'une jauge et l'élément sélectionné d'un menu, pour qu'ils restent visibles sur leur fond.

Le texte s'écrit dans la police Spleen sur une V1c, des caractères de 8 pixels de large et 16 de haut, avec les lettres accentuées ; sur une V1a ou une V1b, dans la police de 8 × 8 pixels de `framebuf`, où une lettre accentuée devient sa lettre de base (voir [Le texte](../ecran/dessiner.md#le-texte)).

Trois exemples lisent leur composant par son driver plutôt que par une classe de la couche `steami` : `gauge_demo.py` le VL53L1X, `compass_demo.py` le LIS2MDL et `ddap_menu.py` l'extenseur MCP23009E. Ces drivers lèvent une `OSError` quand le composant ne répond pas : le programme s'arrête alors sur l'erreur. Les classes de la couche `steami`, elles, écrivent un message codé et renvoient une valeur d'absence, comme `nan` (voir [Avant de commencer](../capteurs/index.md#avant-de-commencer)).

## `drawing_demo.py` {#drawing}

**Ce qu'on observe** : l'écran affiche une galerie de formes, centrée sur la partie ronde de la carte. Un cercle gris foncé suit le bord de l'écran, et une jauge en arc de cercle, ouverte vers le bas, est remplie de vert sur sa moitié gauche. En haut, `STeaMi` s'écrit en blanc et, juste en dessous, `20°C é` en jaune. Au milieu, un rectangle bleu dans un cadre gris clair, à gauche, fait face à un disque rouge, à droite. En bas, un trait gris horizontal passe au-dessus d'un triangle jaune pointe en haut. Sur une V1a ou une V1b, la même scène s'affiche en niveaux de gris, à la taille de l'écran, et la seconde ligne s'écrit `20°C e`, sans accent.

L'image ne change plus ensuite. Après la ligne de la release, la console écrit toutes les deux secondes le temps mis à envoyer l'image à l'écran, en microsecondes : `show(): <durée> us`, environ 74 000 sur une V1c. Si l'écran ne démarre pas, elle écrit `No screen:` suivi du texte de `error()`, par exemple `No screen: unknown board`, et le programme s'arrête.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/drawing_demo.py

```

**Comment ça marche** : c'est l'équivalent de l'exemple Arduino [Drawing](../../arduino/exemples/steami-board.md#drawing), avec la même scène, dessinée avec les fonctions de dessin de `Screen`, en pixels réels (voir [Les formes](../ecran/dessiner.md#les-formes)). `draw_gallery()` place chaque forme à partir du centre `(cx, cy)` et du rayon `r` de l'écran, avec des fractions du rayon : le même code dessine la même scène sur les deux écrans. `s`, égal à `screen.k`, ne règle que la jauge : son épaisseur (6 × s) et son écart au bord de l'écran (4 × s).

- `circle(x, y, rayon, couleur)` trace un cercle ; avec `fill=True`, un disque plein.
- `arc(x, y, rayon, début, étendue, couleur, épaisseur)` trace un morceau d'anneau. Les angles sont en degrés : 0 en haut, comme midi sur une montre, en tournant dans le sens des aiguilles. `rayon` est le bord extérieur, et l'épaisseur va vers l'intérieur. La jauge part de 225°, en bas à gauche : le fond, gris très foncé (`GRID_DARK`, importé de `steami_screen.const`), s'étend sur 270° jusqu'en bas à droite ; le vert, sur 135°, s'arrête en haut.
- `text(texte, at=(x, y), color=…)` écrit un texte dont le coin en haut à gauche du premier caractère est `(x, y)`. `text_width(texte)` donne sa largeur en pixels, 8 par caractère sur les deux écrans, en comptant les caractères et non les octets : `°` et `é` occupent deux octets chacun en UTF-8, mais un seul caractère. Le programme s'en sert pour centrer les deux textes. `text_height()` donne la hauteur d'une ligne, 16 pixels sur une V1c et 8 sur une V1a ou une V1b : la seconde ligne commence une ligne et demie sous la première. `°` a son propre dessin sur les deux écrans.
- `rect(x, y, w, h, couleur)` trace le contour d'un rectangle de `w` pixels de large et `h` de haut, dont le coin en haut à gauche est `(x, y)` ; avec `fill=True`, un rectangle plein. Le rectangle bleu est plein, 2 pixels à l'intérieur du cadre gris clair.
- `triangle(x0, y0, x1, y1, x2, y2, couleur, fill=True)` remplit le triangle de ces trois sommets, et `line(x1, y1, x2, y2, couleur)` trace un segment.

Ce qui dépasse de l'écran est coupé, sans erreur. `draw_gallery()` dessine la scène une seule fois et l'envoie avec `show()` ; la boucle renvoie ensuite la même image toutes les deux secondes, seulement pour mesurer `show()` avec `ticks_us()` et `ticks_diff()`. Toutes les couleurs de la scène sont dans la palette de la V1c : elles s'y affichent telles quelles.

## `comfort_bar_demo.py` {#screentemperature}

**Ce qu'on observe** : `Temp` s'écrit en gris en haut, puis la température en grands chiffres blancs au centre, par exemple `23.4`, sous le petit mot `TEMP` en gris et au-dessus de `C` en gris clair. En dessous, une barre horizontale se remplit de vert depuis la gauche, en proportion de la température : vide à 0 °C, pleine à 40 °C et au-delà. L'image est refaite environ toutes les 100 ms, plus le temps de la dessiner et de l'envoyer. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels.

La console ne reçoit que les lignes de la bibliothèque. Si aucun capteur de température ne répond, elle reçoit un message de `Temperature` : `E11` quand la release vient de la zone de configuration (le cas habituel), `E10` sinon. L'écran affiche alors `--` à la place de la valeur, sans barre.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/comfort_bar_demo.py

```

**Comment ça marche** : `Temperature` utilise le BME280 sur une V1c, le WSEN-HIDS, puis le WSEN-PADS si le premier ne répond pas, sur une V1a ou une V1b (voir [Pression, humidité et température](../capteurs/environnement.md)). `read()` renvoie des degrés Celsius, ou `nan` quand la mesure manque : `math.isnan()` le reconnaît, et le programme écrit alors `--` sans tracer la barre.

- `title("Temp")` écrit une ligne centrée en haut de l'écran, en gris (`GRAY`) par défaut.
- `value(temp, unit="C", label="TEMP")` écrit la valeur au centre, en blanc, son unité centrée en dessous, en gris clair, et l'étiquette au-dessus, en petites lettres grises. `value()` écrit le nombre tel que `str()` le donne : `round(celsius, 1)` le limite donc à un chiffre après le point.
- `bar(temp, max_val=40, color=GREEN)` trace une barre horizontale centrée, sous le centre de l'écran : 88 × 8 pixels sur l'écran de 128, 165 × 15 sur celui de 240. Son fond est gris très foncé ; la partie remplie, en vert, part de la gauche et couvre la fraction `temp / 40` de la largeur. Une valeur négative laisse la barre vide.

L'exemple Arduino [ScreenTemperature](../../arduino/exemples/steami-board.md#screentemperature) affiche aussi la température au centre, avec `°C` et le nom du capteur en bas, mais sans étiquette ni barre.

## `hello_world.py` {#screenhelloworld}

**Ce qu'on observe** : le plus petit exemple de l'écran. `HELLO` s'écrit en gris en haut, un compteur en grands chiffres blancs au centre, sous le petit mot `Demo` en gris, et deux lignes en gris foncé en bas : `screen`, puis `Hello world`. Le compteur part de `0` et augmente de 1 environ chaque seconde, un peu moins vite en réalité : la pause d'une seconde s'ajoute au temps de dessiner l'image et de l'envoyer à l'écran. Chaque nouveau lancement le fait repartir de `0`. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels.

L'exemple n'utilise aucun capteur et n'écrit rien dans la console : seule la bibliothèque y écrit la ligne de la release, puis le message `E30` ou `E31` si l'écran ne démarre pas.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/hello_world.py

```

**Comment ça marche** : l'exemple Arduino [ScreenHelloWorld](../../arduino/exemples/steami-board.md#screenhelloworld) en est la version Arduino. Chaque tour de boucle suit le schéma de [Le driver en bref](#le-driver-en-bref) : `clear()`, les widgets, puis `show()`.

- `title("HELLO")` écrit le titre en haut, en gris (`GRAY`) par défaut.
- `subtitle("screen", "Hello world")` écrit deux lignes centrées en bas, dans l'ordre des arguments, en gris foncé (`DARK`) par défaut.
- `value(counter, label="Demo")` écrit le compteur au centre, sans unité. L'étiquette, nommée par `label=`, s'écrit au-dessus de la valeur en petites lettres grises ; les autres arguments gardent leur valeur par défaut. Un entier s'écrit sans décimale.

## `battery_demo.py` {#screenbattery}

**Ce qu'on observe** : l'écran affiche `Battery` en haut, puis la charge de la batterie en grands chiffres, par exemple `100`, avec `%` en dessous, et une barre horizontale remplie de vert depuis la gauche, en proportion de la charge. En bas, deux lignes en gris foncé : la tension en millivolts, par exemple `4164 mV`, et `BQ27441`, le nom de la jauge. L'image est refaite chaque seconde. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels, la partie remplie de la barre en gris clair.

La console ne reçoit que les lignes de la bibliothèque. Sans batterie, la jauge ne répond pas : la console écrit `[STeaMi] Battery: the BQ27441 battery gauge (I2C 0x55) did not answer. Plug in a battery, then reset the board. (E10)`, et l'écran affiche `0`, une barre vide, dont seul le fond gris très foncé apparaît, et `--` à la place de la tension. Brancher la batterie, puis relancer l'exemple : une fonction qui a échoué n'est pas réessayée avant le redémarrage du programme.

**Matériel** : une batterie branchée sur la carte.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/battery_demo.py

```

**Comment ça marche** : c'est l'équivalent de l'exemple Arduino [ScreenBattery](../../arduino/exemples/steami-board.md#screenbattery), avec le même écran. `Battery` utilise la [jauge BQ27441](/docs/hardware/main-components/power/bq27441), présente sur les trois releases et alimentée par la batterie : sans batterie, elle ne répond pas (voir [Batterie](../capteurs/batterie.md)). `percent()` renvoie un nombre entier de 0 à 100, ou `0` sans jauge, d'où le `0` à l'écran, et non `--`. `voltage()` renvoie la tension en volts, ou `nan` sans jauge : le programme prépare lui-même le texte de la première ligne du bas, la tension arrondie en millivolts suivie de `mV`, ou `--`.

- `value(percent, unit="%", y_offset=-12)` écrit la charge au centre, remontée de 12 pixels sur l'écran de 128 pixels et de 22 sur celui de 240 : `y_offset` se compte en pixels de l'écran de 128, comme les positions des widgets.
- `bar(percent, max_val=100, y_offset=-12, color=GREEN)` trace la barre de [`comfort_bar_demo.py`](#screentemperature), remontée du même décalage, pour que la valeur, la barre et les deux lignes du bas tiennent ensemble.
- `subtitle(text, "BQ27441")` écrit deux lignes centrées en bas. `BQ27441` est un texte fixe du programme : il reste affiché même sans jauge.

Le programme lit la charge une seule fois par tour : le nombre et la barre viennent de la même lecture. L'exemple Arduino, lui, appelle `percent()` deux fois, une pour le nombre et une pour la barre.

## `station_env.py` {#station-env}

**Ce qu'on observe** : une station de confort sur un seul écran. Une jauge en anneau, ouverte en bas, suit le bord de l'écran, de `0` à `50` : elle se remplit en proportion de la température, dans une couleur qui dépend du confort. À l'intérieur, `CLIMAT` en gris en haut, la température au centre, par exemple `23.4`, avec `C` en dessous, puis deux lignes en gris foncé en bas : l'humidité et la pression, par exemple `H:45%  P:1008hPa`, et le verdict du confort. L'image est refaite chaque seconde. La console écrit au démarrage `Station climat démarrée` et `Ctrl-C pour arrêter.`, puis chaque seconde les trois mesures, par exemple `T:23.4C  H:45.2%  P:1008hPa`.

Le verdict et la couleur de la jauge suivent ces règles, dans cet ordre :

| Verdict   | Couleur de la jauge | Condition                                                                       |
| --------- | ------------------- | ------------------------------------------------------------------------------- |
| `IDEAL`   | vert                | température de 18 à 26 °C, humidité de 40 à 60 % et pression de 1000 à 1025 hPa |
| `CHAUD`   | rouge               | sinon, température au-dessus de 30 °C ou humidité au-dessus de 75 %             |
| `FROID`   | gris                | sinon, température sous 15 °C ou humidité sous 25 %                             |
| `P BASSE` | gris                | sinon, pression sous 1000 hPa                                                   |
| `P HAUTE` | gris clair          | sinon, pression au-dessus de 1025 hPa                                           |
| `OK`      | blanc               | dans les autres cas                                                             |

La pression lue est celle du lieu, et non celle ramenée au niveau de la mer : près du niveau de la mer, elle baisse d'environ 1 hPa tous les 8 m. Dès quelques dizaines de mètres d'altitude, elle peut donc rester sous 1000 hPa même par beau temps, et le verdict ne jamais valoir `IDEAL`.

Si un capteur ne répond pas, la bibliothèque écrit une fois son message codé ; l'écran affiche alors `CLIMAT`, `--` au-dessus de `C` et `pas de mesure` en bas, sans jauge, et la console n'écrit plus de mesures. Au clic sur **Arrêter**, le programme écrit `Station climat arrêtée.` et efface l'écran.

```python file=.external/micropython-steami-sample/examples/steami-screen/station-env/main.py

```

**Dossier** : <LienSample id="steami-screen/station-env" />.

**Comment ça marche** : `Temperature`, `Humidity` et `Pressure` utilisent le BME280 sur une V1c ; sur une V1a ou une V1b, la température vient du WSEN-HIDS (ou du WSEN-PADS), l'humidité du WSEN-HIDS et la pression du WSEN-PADS (voir [Pression, humidité et température](../capteurs/environnement.md)). Chaque `read()` renvoie `nan` quand sa mesure manque : `dessiner_absence()` dessine alors l'écran d'absence. Sinon, le programme ramène l'humidité entre 0 et 100 %, puis `dessiner()` dessine l'écran :

- `gauge(int(temp), min_val=0, max_val=50, color=color)` trace l'anneau de 270° près du bord, avec ses deux bornes, `0` et `50`, en petits chiffres gris à ses deux bouts. Le fond de l'anneau est gris foncé ; la partie remplie, dans la couleur du verdict, couvre la fraction `int(temp) / 50` de l'anneau : la température y compte en degrés entiers, tronquée. La jauge vient juste après `clear()`, pour que le texte s'écrive par-dessus.
- `value("{:.1f}".format(temp), unit="C")` écrit un texte déjà formaté, avec un chiffre après le point.
- `subtitle(…, label)` écrit les deux lignes du bas, en gris foncé (`DARK`) par défaut : seule la jauge prend la couleur du verdict.

`verdict_confort()` renvoie le verdict et sa couleur, en testant les règles du tableau dans l'ordre : `CHAUD` ne s'affiche que si les conditions d'`IDEAL` ne sont pas toutes remplies. Sur une V1a ou une V1b, la partie remplie de la jauge est éclaircie au besoin pour rester visible sur le fond gris foncé.

Le croquis Arduino équivalent est [station-env](../../arduino/exemples/steami-board.md#station-env).

## `gauge_demo.py` {#screengauge}

**Ce qu'on observe** : l'écran devient noir, puis un anneau gris foncé, ouvert en bas, suit le bord de l'écran. Il se remplit depuis le bas à gauche, dans le sens des aiguilles d'une montre, en proportion de la distance mesurée devant la carte : vide à 0 mm, plein à 500 mm et au-delà. `0` et `500` s'écrivent en petits chiffres gris aux deux bouts de l'anneau. Au centre, la distance s'écrit en blanc avec son unité, par exemple `182 mm`, et `Distance` en gris foncé en bas. Une main qui s'approche du capteur, sur le bord de la partie ronde à droite de l'écran, vide l'anneau, l'épaissit et change sa couleur :

- blanc à moins de 150 mm ;
- jaune de 150 à 349 mm ;
- gris clair à partir de 350 mm.

L'écran ne change que quand la distance a bougé d'au moins 10 mm. Sur une V1a ou une V1b, la même disposition s'affiche sur l'écran de 128 pixels, et les trois couleurs deviennent trois gris proches : blanc, gris très clair et gris clair. L'épaisseur de l'anneau reste alors le signe le plus visible de la distance.

La console ne reçoit que la ligne de la release : l'exemple n'écrit rien. Si le capteur ne répond pas, le programme s'arrête sur une `OSError` dès la création du driver.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/gauge_demo.py

```

**Comment ça marche** : le programme crée lui-même le driver `VL53L1X` sur le bus I²C interne, `I2C("I2CINT")`, sans passer par la classe `Distance` (voir [Distance](../capteurs/distance.md)). `sensor.read()` renvoie la distance en millimètres ; le driver attend au besoin la mesure suivante du capteur, si bien que l'écran change au rythme des mesures plutôt qu'au rythme de la pause de 30 ms. Quand le capteur ne donne pas de mesure à temps, `read()` lève une `OSError` : le programme s'arrête, après avoir effacé l'écran dans son bloc `finally`.

- `dist_to_color()` choisit la couleur selon la distance, et `dist_to_arc_width()` l'épaisseur : `screen.u(5 + ratio * 12)`, avec `ratio` qui va de 1 tout contre le capteur à 0 à 500 mm et au-delà. L'anneau fait ainsi de 5 à 17 pixels d'épaisseur sur l'écran de 128, de 9 à 31 sur celui de 240.
- `gauge(dist, min_val=0, max_val=500, color=…, arc_width=…)` trace l'anneau et ses deux bornes. La partie remplie couvre la fraction `dist / 500` de l'anneau, ramenée entre 0 et 1.
- `text(f"{dist} mm", at="CENTER")` écrit la distance au centre, en blanc par défaut, avec la police de [Le texte](../ecran/dessiner.md#le-texte).

Ce programme ne refait pas toute l'image à chaque mesure : il ne redessine que ce qui change, comme le décrit [Rafraîchir l'écran](../ecran/index.md#rafraîchir-lécran). Quand la couleur ou l'épaisseur change, `redraw_gauge()` efface tout l'intérieur de l'écran avec un disque noir, `circle(…, BLACK, fill=True)`, puis redessine l'anneau et le sous-titre. À chaque changement de distance, `redraw_text()` efface seulement le rectangle du texte central, assez large pour `1234 mm`, puis réécrit la distance. `show()` envoie quand même toute l'image à l'écran.

L'exemple Arduino [ScreenGauge](../../arduino/exemples/steami-board.md#screengauge) trace la même jauge de 0 à 500 mm, mais d'une seule couleur et d'une épaisseur fixe, avec la distance en grands chiffres : il refait toute l'image à chaque tour.

## `compass_demo.py` {#screencompass}

**Ce qu'on observe** : la console écrit `Calibrate the magnetometer by moving it flat.`. Tourner alors lentement la carte à plat, écran vers le haut, d'au moins un tour complet, pendant un peu plus de 6 secondes, jusqu'à `Calibration complete.`. Sur une V1c, l'écran reste noir pendant ce temps.

Une rose des vents remplit ensuite l'écran : deux cercles gris foncé, huit graduations et les lettres `N`, en blanc, `E`, `S` et `W`, en gris. Une aiguille la traverse : sa moitié nord, en gris clair, pointe vers `N`, l'autre moitié est gris foncé. Toute la rose tourne pour que `N` et l'aiguille montrent le nord magnétique, et les lettres restent droites. Quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, `N` est en haut ; quand il pointe vers l'est, `N` est à gauche. La console écrit le cap à chaque image, par exemple `Cap: 273.4561 °`. Sur une V1a ou une V1b, la même rose s'affiche en niveaux de gris sur l'écran de 128 pixels.

Si le magnétomètre ne répond pas, le programme s'arrête sur une `OSError` dès la création du driver, avant la calibration.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/compass_demo.py

```

**Comment ça marche** : le programme crée lui-même le driver `LIS2MDL` sur le bus I²C interne, `I2C("I2CINT")`, sans passer par la classe `Compass`. Le driver mesure le champ magnétique 10 fois par seconde, son réglage par défaut.

- `calibrate_minmax_2d()` fait 300 mesures, séparées par une pause de 20 ms, et retient le minimum et le maximum des axes X et Y, ceux du plan de la carte. Leur milieu est le décalage dû au champ propre de la carte, qui tourne avec elle alors que le champ terrestre garde sa direction ; les deux axes reçoivent la même échelle, la moyenne de leurs deux demi-écarts. Pendant ce temps, le programme est bloqué. La calibration reste dans le driver, en mémoire vive, et se perd à l'arrêt du programme : rien n'est écrit dans la carte, et la calibration `cm` enregistrée dans la zone de configuration n'est pas appliquée, puisque le programme n'utilise pas la couche `steami`.
- `set_heading_filter(0.2)` lisse le cap : chaque nouvelle lecture compte pour 20 % dans le cap affiché, ce qui calme l'aiguille d'une carte immobile mais la fait suivre une rotation avec un peu de retard.
- `heading_flat_only()` mesure le champ et renvoie le cap, de 0 à 360°, compté depuis le nord magnétique dans le sens des aiguilles d'une montre : la direction vers laquelle pointe le haut de l'écran. Il ne tient pas compte de l'inclinaison : une carte penchée donne un cap faux (voir [Boussole](../capteurs/boussole.md)).
- `compass(angle)` dessine la rose tournée de ce cap, arrondi au degré, dans l'autre sens : à 90°, le nord est à gauche (voir [Boussole](../ecran/widgets/boussole.md) sur la page Écran).

La boucle refait l'image toutes les 50 ms, plus le temps de l'envoyer : l'aiguille suit la carte sans à-coups. L'exemple Arduino [ScreenCompass](../../arduino/exemples/steami-board.md#screencompass) dessine la même rose avec la classe `SteamiCompass`, sans calibration au démarrage : il applique seulement la calibration enregistrée dans la carte. Le programme de la section [Boussole](../ecran/widgets/boussole.md) de la page Écran fait de même en MicroPython, avec la classe `Compass`.

## `watch.py` {#screenwatch}

**Ce qu'on observe** : une montre à aiguilles. Le cadran gris foncé porte douze graduations, plus longues et gris clair à 12, 3, 6 et 9, et ces quatre chiffres en blanc. Les aiguilles des heures et des minutes sont gris clair, la trotteuse, plus fine, est grise. La montre indique l'heure de l'horloge interne de la carte, et l'image est refaite deux fois par seconde. Sur une V1a ou une V1b, la même montre s'affiche en niveaux de gris sur l'écran de 128 pixels.

Tant que l'horloge interne n'a pas été réglée, elle part de 0 h quand le firmware la démarre, à la mise sous tension de la carte : la montre indique alors le temps écoulé depuis ce démarrage, et non l'heure. La console ne reçoit que la ligne de la release : l'exemple n'utilise aucun capteur.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/watch.py

```

**Comment ça marche** : `RTC()` donne l'horloge temps réel du microcontrôleur, cadencée par le quartz de 32 kHz de la carte. `rtc.datetime()` renvoie `(année, mois, jour, jour de la semaine, heures, minutes, secondes, microsecondes)` : le programme n'en garde que les heures, les minutes et les secondes. Une fois réglée, l'horloge garde l'heure à travers un appui sur Reset et le redémarrage de MicroPython qui suit **Arrêter**. Pour la régler depuis l'ordinateur, `mpremote rtc --set` copie l'heure de l'ordinateur sur la carte ; le bouton **Essayer sur la carte**, lui, ne la règle pas (voir [Horloge temps réel (RTC)](../avance.md#horloge-temps-réel-rtc)).

`watch(h, m, s)` dessine le cadran et les trois aiguilles. L'aiguille des heures avance avec les minutes, et celle des minutes avec les secondes : à 10:30, l'aiguille des heures est à mi-chemin entre 10 et 11. Les heures de 0 à 23 de l'horloge donnent le même angle que leur heure sur 12. Un quatrième argument facultatif, `color=`, change la couleur des aiguilles des heures et des minutes, gris clair (`LIGHT`) par défaut.

L'exemple Arduino [ScreenWatch](../../arduino/exemples/steami-board.md#screenwatch) dessine la même montre, mais part d'une heure écrite dans le programme, 10:10:30, et compte les secondes depuis le démarrage. Le programme de la section [Montre](../ecran/widgets/montre.md) de la page Écran fait de même en MicroPython.

## `face_gallery.py` {#screenfaces}

**Ce qu'on observe** : les sept visages intégrés défilent, un par seconde, seuls sur l'écran, en pixel art jaune : `HAPPY` (souriant), `SAD` (triste), `SURPRISED` (surpris), `SLEEPING` (endormi), `ANGRY` (en colère), `LOVE` (un cœur) et `SKULL` (une tête de mort). Le premier tour les montre en grand, au centre ; le tour suivant, plus petits et un peu remontés ; puis les tours alternent. La console écrit le visage affiché et sa taille, par exemple `Showing face: HAPPY Compact: False`. Sur une V1a ou une V1b, les visages s'affichent en niveaux de gris sur l'écran de 128 pixels.

<ReleaseTabs>
<Release releases="v1c">

<video src="/img/software/micropython/face-gallery-v1c.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de la V1c pendant le programme : l'écran rond montre les sept visages jaunes l'un après l'autre, souriant, triste, surpris, endormi, en colère, un cœur et une tête de mort, d'abord en grand, puis en plus petit">
Vidéo de la V1c pendant le programme : l'écran rond montre les sept visages jaunes l'un après l'autre, souriant, triste, surpris, endormi, en colère, un cœur et une tête de mort, d'abord en grand, puis en plus petit.
</video>

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/face_gallery.py

```

**Comment ça marche** : `faces` associe le nom de chaque visage, que comprend `face()`, au texte écrit dans la console. `compact` change de valeur au début de chaque tour de la liste : il vaut `True` avant la boucle, donc `False` au premier tour.

- `face("happy")` dessine l'un des sept visages intégrés, centré : une grille de 8 × 8 carrés pleins, de 11 pixels de côté sur l'écran de 128 et de 20 sur celui de 240. Il est jaune par défaut, comme les yeux affichés au démarrage ; `color=GREEN` le dessinerait en vert.
- Avec `compact=True`, les carrés font 8 pixels de côté (15 sur l'écran de 240), et le visage est remonté d'un demi-carré, pour laisser de la place à un titre et à un sous-titre, que cet exemple n'écrit pas.
- `face()` accepte aussi un visage personnel : une suite de 8 octets, un par ligne de haut en bas, dont chaque bit allume un carré, le bit de poids fort (`0x80`) à gauche (voir [Visages](../ecran/widgets/visages.md)).

L'exemple Arduino [ScreenFaces](../../arduino/exemples/steami-board.md#screenfaces) est le même programme : les sept visages, une seconde chacun, en grand puis en compact, avec les mêmes lignes dans la console.

## `scroll_text.py` {#screenscroll}

**Ce qu'on observe** : un texte blanc traverse l'écran de droite à gauche, sur la ligne du milieu, comme avec `display.scroll()` de la micro:bit. Le premier, `Hello STeaMi, this text scrolls across the screen`, dure environ 25 secondes sur une V1c et 21 secondes sur une V1a ou une V1b. Après une pause d'une demi-seconde, `Faster, in green` passe plus vite et en vert, en 5 secondes environ sur une V1c et 4 sur une V1a ou une V1b. Puis le programme recommence. Sur une V1a ou une V1b, le vert devient un gris.

Les vidéos montrent le même défilement avec un texte plus court, `Hello STeaMi`, pour rester légères.

<ReleaseTabs>
<Release releases="v1a v1b">

<video src="/img/software/micropython/scroll-text-v1b.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de la V1b pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu">
Vidéo de la V1b pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu.
</video>

</Release>
<Release releases="v1c">

<video src="/img/software/micropython/scroll-text-v1c.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de la V1c pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu">
Vidéo de la V1c pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu.
</video>

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/scroll_text.py

```

**Comment ça marche** : `screen.begin()` réserve la mémoire de l'image dès le début du programme, quand il en reste le plus. La boucle appelle `scroll()` deux fois, avec une pause de 500 ms entre les deux.

- `scroll(texte)` fait défiler une ligne de la droite vers la gauche et ne rend la main qu'une fois le dernier caractère sorti de l'écran. Le texte est écrit comme avec `text(texte, at=(x, y))` à l'échelle 1, à 8 pixels par caractère, sur les lignes du milieu de l'écran, là où l'écran rond est le plus large : 8 lignes de haut sur une V1a ou une V1b, 16 sur une V1c.
- Le texte avance de 2 pixels par image, et une image dure `delay_ms` millisecondes, 80 par défaut. Un texte de n caractères demande donc (largeur + 8 × n) / 2 images, avec une pause après chacune sauf la dernière : 30 ms (`delay_ms=30`) rend le défilement presque trois fois plus rapide.
- `color=` change la couleur du texte, blanc par défaut. Le deuxième appel passe `(0, 255, 0)`.
- Chaque image n'envoie à l'écran que les lignes de la bande du texte. La bande est effacée en noir à chaque image et reste noire à la fin, le reste de l'écran est conservé : `scroll()` convient donc à un fond noir. Un texte vide ne dessine rien.

L'exemple Arduino [ScreenScroll](../../arduino/exemples/steami-board.md#screenscroll) est le même programme, avec les mêmes durées. La page [Écran](../ecran/widgets/texte-defilant.md) décrit `scroll()` avec les autres fonctions de texte.

## `graph_demo.py` {#screengraph}

**Ce qu'on observe** : en haut, la dernière distance mesurée, sans décimale, par exemple `182`, en blanc. En dessous, un cadre : un axe vertical à gauche, un axe horizontal en bas, les bornes `1k` (1000) en haut, `500` au milieu et `0` en bas, en petits chiffres gris foncé, et une ligne pointillée au milieu, à 500 mm. La courbe, en gris clair, relie les 20 dernières mesures, une par seconde : la plus ancienne à gauche, la plus récente à droite. Elle avance donc vers la gauche, et montre à peu près les 20 dernières secondes. En bas, `Distance mm` et `20s window` (fenêtre de 20 secondes) en gris foncé. Approcher la main du capteur, sur le bord de la partie ronde à droite de l'écran, fait plonger la courbe.

Au démarrage, avant la deuxième mesure, le cadre s'affiche sans courbe ; ensuite, la courbe s'étale déjà sur toute la largeur du cadre, avec des points plus espacés, tant que 20 mesures ne sont pas gardées. Une distance au-delà de 1000 mm reste en haut du cadre. Sur une V1c, les bornes s'écrivent à l'intérieur du cadre ; sur une V1a ou une V1b, à gauche de l'axe.

La console ne reçoit que les lignes de la bibliothèque. Si le capteur ne répond pas, elle reçoit le message `E10` de `Distance` : aucune mesure n'est gardée, et l'écran affiche le cadre vide, avec `--` à la place de la dernière valeur.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/graph_demo.py

```

**Comment ça marche** : `Distance` utilise le VL53L1X, présent sur les trois releases (voir [Distance](../capteurs/distance.md)). `read()` renvoie des millimètres, ou `-1` quand le capteur ne répond pas, qu'aucune cible n'est vue ou que l'attente expire : le programme ne garde que les valeurs positives ou nulles.

- `data` est une liste Python qui garde les 20 dernières mesures (`MAX_POINTS`) : `append()` ajoute la plus récente à la fin, et `pop(0)` fait oublier la plus ancienne une fois la liste pleine.
- `graph(data, min_val=0, max_val=1000)` dessine tout le graphe : la partie entière de la dernière valeur au-dessus du cadre, les trois bornes, la ligne pointillée du milieu, les axes et la courbe. Une borne de 1000 ou d'un multiple de 1000 s'écrit avec `k`. Il ne faut pas y ajouter de `value()`, qui écrirait la valeur une seconde fois. Avec moins de 2 valeurs, le cadre s'affiche sans courbe. Un quatrième argument facultatif, `color=`, change la couleur de la courbe, gris clair (`LIGHT`) par défaut.
- `subtitle("Distance mm", "20s window")` écrit deux lignes en bas : la grandeur et son unité, puis la durée que montre la courbe. Le programme n'appelle pas `title()` : sur l'écran de 128 pixels, un titre de plus d'une dizaine de caractères, comme `Distance (mm)`, chevaucherait la dernière valeur (voir [Graphe](../ecran/widgets/graphe.md)).

L'exemple Arduino [ScreenGraph](../../arduino/exemples/steami-board.md#screengraph) trace avec le même widget la pression sur une V1c, ou la lumière sur une V1a ou une V1b, et garde ses mesures dans un `SteamiHistory<20>`, l'équivalent de la liste `data`.

## `ddap_menu.py` {#screenmenu}

**Ce qu'on observe** : `Menu` en haut, puis les éléments de la liste, un par ligne, en gris : `Temperature`, `Humidity`, `Distance`, `Light`, `Battery` et `Proximity`. L'élément sélectionné s'écrit en blanc, précédé de `>`, sur une barre rectangulaire gris foncé. Au démarrage, c'est `Temperature`. Le bouton DOWN du D-PAD descend la sélection d'un élément, UP la remonte, et la liste boucle : DOWN sur `Proximity` revient à `Temperature`, UP sur `Temperature` passe à `Proximity`. Un bouton maintenu enfoncé fait défiler la sélection d'un élément par image : toutes les 250 ms environ, plus le temps de dessiner l'image et de l'envoyer.

Sur une V1c, l'écran de 240 pixels n'affiche que cinq lignes : la liste défile pour garder l'élément sélectionné visible, et `Proximity` n'apparaît que quand la sélection descend. Sur une V1a ou une V1b, l'écran de 128 pixels affiche les six lignes, en niveaux de gris. Aucun bouton ne valide le choix : l'exemple montre seulement le déplacement de la sélection.

La console ne reçoit que la ligne de la release. Si l'extenseur ne répond pas, le programme s'arrête sur une `OSError` dès le réglage des boutons.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/ddap_menu.py

```

**Comment ça marche** : les quatre flèches du D-PAD sont reliées à l'extenseur MCP23009E, sur le bus I²C interne, et non directement au microcontrôleur (voir [Boutons](../io/boutons.md)). Le programme crée lui-même son driver, sans passer par la classe `Buttons` :

- `MCP23009E(i2c, address=MCP23009_I2C_ADDR, reset_pin=reset)` crée le driver à l'adresse `0x20` et redémarre l'extenseur par sa broche de reset, `RST_EXPANDER`.
- `setup(MCP23009_BTN_UP, MCP23009_DIR_INPUT, pullup=MCP23009_PULLUP)` règle la broche du bouton UP en entrée, avec une résistance de tirage vers le haut : relâché, le bouton se lit au niveau haut ; appuyé, il relie la broche à la masse. Même réglage pour DOWN.
- `get_level(MCP23009_BTN_UP)` lit le niveau de la broche : `MCP23009_LOGIC_LOW` quand le bouton est appuyé.

Le programme lit l'état des boutons à chaque tour, sans retenir un appui : un appui très bref, fait pendant que l'image se dessine et s'envoie, peut passer inaperçu. Après un appui, la pause de 200 ms évite qu'un seul appui fasse avancer la sélection de plusieurs éléments. `selected` reste entre 0 et 5 grâce au `% len(items)`, puisque `menu()` ne vérifie pas l'indice.

`menu(items, selected=selected)` écrit les éléments un par ligne et met en valeur celui de l'indice `selected` ; un argument facultatif, `color=`, change la couleur de l'élément sélectionné, blanc (`WHITE`) par défaut (voir [Menu](../ecran/widgets/menu.md)).

L'exemple Arduino [ScreenMenu](../../arduino/exemples/steami-board.md#screenmenu) affiche le même menu, avec la classe `SteamiButtons`, qui retient un appui bref fait entre deux lectures. Le nombre de lignes affichées diffère : six sur une V1c et cinq sur une V1a ou une V1b en Arduino, l'inverse en MicroPython. La barre de l'élément sélectionné, rectangulaire ici, suit en Arduino le cercle de l'écran.

## `sound_level_demo.py` {#screensoundlevel}

**Ce qu'on observe** : un sonomètre sur l'écran. Un anneau gris foncé, ouvert en bas, suit le bord de l'écran, de `30` à `100` : il se remplit de gris clair en proportion du niveau sonore, et passe au rouge au-dessus de 85 dB. À l'intérieur, `Sound level` en haut, le niveau en grands chiffres blancs, par exemple `55.3`, avec `dB` en dessous, et `IMP34DT05` en gris foncé en bas. L'image est refaite moins de cinq fois par seconde : la pause de 200 ms s'ajoute au temps de dessiner l'image et de l'envoyer, environ 74 ms pour l'envoi seul sur une V1c. Une voix près de la carte remplit l'anneau ; dans le silence, il redescend. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels, et le rouge y devient un gris à peine différent du gris clair : le passage des 85 dB s'y voit mal.

Le niveau est une estimation en dB SPL, corrigée seulement si la carte a reçu un étalonnage du microphone (voir [Ce que vaut l'estimation](../capteurs/microphone.md#ce-que-vaut-lestimation)). Le commentaire de l'exemple donne 30 à 50 dB pour une pièce calme ; sur une V1c posée à côté d'un ordinateur allumé, le calme donne plutôt 50 à 53 dB.

L'exemple n'écrit rien dans la console. Seule la bibliothèque y écrit la ligne de la release, puis, si le microphone n'envoie aucun son, `[STeaMi] Microphone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)` : l'anneau reste alors vide, et l'écran affiche `--` à la place du niveau, sans nom en bas.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/sound_level_demo.py

```

**Comment ça marche** : c'est l'équivalent de l'exemple Arduino [ScreenSoundLevel](../../arduino/exemples/steami-board.md#screensoundlevel), avec le même écran. `Microphone` utilise le [microphone IMP34DT05](/docs/hardware/main-components/sensors/imp34dt05), présent sur les trois releases (voir [Microphone](../capteurs/microphone.md)). L'écran est créé et démarré avant le microphone, qui réserve lui aussi de la mémoire vive pour ses tampons (voir [La mémoire et l'arrêt](../capteurs/microphone.md#la-mémoire-et-larrêt)). `set_window(200)` mesure ensuite le niveau sur des fenêtres de 200 ms.

À chaque tour, le programme lit une seule fois le niveau, dans `db` : l'anneau et le nombre viennent de la même mesure. `read()` n'attend pas, sauf au premier appel : il rend le niveau de la dernière fenêtre terminée, ou `nan` sans microphone.

- `gauge(db, min_val=30, max_val=100, color=…)` trace l'anneau, avant le texte, qui s'écrit par-dessus. La couleur se choisit à chaque image : `RED if db > 85 else LIGHT` vaut le rouge au-dessus de 85 dB, le gris clair sinon. Sous 30 dB, l'anneau reste vide ; au-dessus de 100 dB, il reste plein. `nan` le laisse vide.
- `value(round(db, 1), unit="dB")` écrit le niveau avec un chiffre après le point, et `--` pour `nan`.
- `subtitle(microphone.chip())` écrit `IMP34DT05` en bas ; quand le microphone manque, `chip()` renvoie un texte vide, qui n'affiche rien.

Le microphone tourne en continu, y compris pendant que l'écran se dessine : sa conversion, faite à chaque interruption du DMA, prend un peu de temps au processeur. Au clic sur **Arrêter**, le bloc `finally` efface l'écran.
