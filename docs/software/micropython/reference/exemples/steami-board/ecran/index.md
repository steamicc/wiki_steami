---
title: 'Exemples de la couche steami : écran'
sidebar_position: 7
sidebar_label: 'Écran'
---

import DocCardList from '@theme/DocCardList';
import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

# Exemples de la couche steami : écran

Les exemples de ce groupe montrent l'écran rond : formes, texte et widgets, avec les classes `Screen`. Chaque exemple tourne sur toutes les cartes : la classe choisit le composant de la carte (voir [Un programme, toutes les cartes, tous les langages](../../../../../un-programme/index.md)). Les mêmes exemples [en Arduino](../../../../../arduino/reference/exemples/steami-board/ecran/index.md).

![Sept écrans ronds, un par widget : un titre avec une valeur et une barre, une jauge en arc, un graphe, un menu dont une ligne est choisie, une boussole, une montre à aiguilles et un visage souriant.](/img/diagrams/accueil-widgets.svg)

<DocCardList />

Les exemples STEAMI_SCREEN ne portent pas sur un composant : ils montrent la bibliothèque `steami_screen`, qui dessine sur l'écran rond de la carte. Elle ajoute aux formes et au texte des **widgets** qui se placent seuls sur l'écran rond : titre, valeur, barre, jauge, graphe, menu, boussole, montre et visages. Les exemples passent par la classe `Screen` de la couche `steami`, qui reconnaît la release de la carte, choisit son écran et offre toute l'interface de `steami_screen` : le même programme dessine la même image sur les deux écrans de la STeaMi, mise à l'échelle.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Le schéma de l'écran

Ces exemples n'appellent pas le driver de l'écran : ils passent par `steami.Screen`, qui utilise le driver de l'écran de la release, le GC9A01 sur une V1c, le SSD1327 sur une V1a ou une V1b. Ils suivent tous le même schéma :

- `from steami import Screen` importe la classe ; les couleurs, comme `GREEN` ou `WHITE`, viennent de `steami_screen`.
- `Screen()` crée l'objet, sans toucher au matériel.
- `screen.begin()`, au tout début du programme, reconnaît la release de la carte, démarre l'écran et réserve en mémoire vive l'image dans laquelle le programme dessine : 28 800 octets d'un seul bloc sur une V1c, 8 192 sur une V1a ou une V1b. Plus tard, la mémoire est morcelée par les autres objets, et ce bloc peut ne plus se trouver. La reconnaissance de la release écrit la première ligne de la console, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)` (voir [Reconnaître la carte](../../../../explorer/avance/carte/index.md)). Seul `drawing_demo.py` teste ce que renvoie `begin()`.
- Chaque tour de boucle refait l'image : `clear()` la remplit de noir, les fonctions dessinent dans l'ordre des appels, un dessin plus tardif passant par-dessus les précédents, puis `show()` envoie toute l'image à l'écran. Rien n'apparaît avant `show()`. L'envoi prend environ 74 ms sur une V1c (voir [Rafraîchir l'écran](../../../../explorer/ecran/index.md#rafraîchir-lécran)).

Si l'écran ne démarre pas, `begin()` renvoie `False` et la bibliothèque écrit un message codé ; les fonctions de dessin et `show()` ne font ensuite plus rien, sans erreur Python, et le programme continue. Quand la release reste inconnue, le message est `[STeaMi] Screen: cannot tell if this board is a V1a/V1b or a V1c. Call Steami.begin("V1c") (or "V1b") at the start of the program. (E30)`, et `error()` vaut `unknown board`. Quand l'image ne trouve pas sa place, il est `[STeaMi] Screen: not enough RAM for the screen (28800 bytes in one block). Call begin() on the Screen first in the program. (E31)` sur une V1c, et `error()` vaut `no memory` (voir [Si l'écran ne démarre pas](../../../../explorer/ecran/index.md#si-lécran-ne-démarre-pas)).

Les coordonnées sont des pixels : `(0, 0)` en haut à gauche, `x` vers la droite, `y` vers le bas. `screen.center` et `screen.radius` donnent le centre et le rayon de l'écran rond, `(120, 120)` et 120 sur une V1c, `(64, 64)` et 64 sur une V1a ou une V1b. Les widgets sont conçus pour l'écran de 128 pixels, puis agrandis sur celui de 240 : leurs positions dans le rapport 240/128, leurs traits et leurs caractères par le facteur `screen.k`, qui vaut 2 sur une V1c et 1 sur une V1a ou une V1b. `screen.u(v)` convertit de la même façon une longueur donnée pour l'écran de 128 pixels (voir [Coordonnées et mise à l'échelle](../../../../explorer/ecran/dessiner/index.md#coordonnées-et-mise-à-léchelle)).

Une couleur est un triplet `(rouge, vert, bleu)`. Sur une V1c, l'image garde pour chaque pixel l'une des 16 couleurs d'une palette fixe, qui contient toutes les constantes de `steami_screen` ; sur une V1a ou une V1b, chaque couleur devient l'un des 16 niveaux de gris, d'après sa luminosité (voir [Les couleurs](../../../../explorer/ecran/dessiner/couleurs.md)). Les widgets éclaircissent au besoin, sur l'écran en niveaux de gris, la partie remplie d'une barre ou d'une jauge et l'élément sélectionné d'un menu, pour qu'ils restent visibles sur leur fond.

Le texte s'écrit dans la police Spleen sur une V1c, des caractères de 8 pixels de large et 16 de haut, avec les lettres accentuées ; sur une V1a ou une V1b, dans la police de 8 × 8 pixels de `framebuf`, où une lettre accentuée devient sa lettre de base (voir [Le texte](../../../../explorer/ecran/dessiner/texte.md)).

Trois exemples lisent leur composant par son driver plutôt que par une classe de la couche `steami` : `gauge_demo.py` le VL53L1X, `compass_demo.py` le LIS2MDL et `ddap_menu.py` l'extenseur MCP23009E. Ces drivers lèvent une `OSError` quand le composant ne répond pas : le programme s'arrête alors sur l'erreur. Les classes de la couche `steami`, elles, écrivent un message codé et renvoient une valeur d'absence, comme `nan` (voir [Avant de commencer](../../../capteurs.md#avant-de-commencer)).

## Avant de lancer

Sur la **V1c**, l'écran est un TFT couleur de 240 × 240 pixels (contrôleur GC9A01) ; sur la **V1a** et la **V1b**, un OLED de 128 × 128 pixels en 16 niveaux de gris (contrôleur SSD1327) (voir [Les écrans de la carte](/docs/hardware/main-components/display) et [Révisions de la carte](/docs/hardware/revisions)). Les douze exemples marchent sur les trois releases ; sur une V1a ou une V1b, les couleurs deviennent des niveaux de gris. Les composants qu'ils lisent sont aussi sur les trois releases, sauf pour la température, l'humidité et la pression : le BME280 les mesure seul sur la V1c, le WSEN-HIDS et le WSEN-PADS se les partagent sur la V1a et la V1b. Les autres sont le VL53L1X (distance), le LIS2MDL (champ magnétique), la jauge de batterie BQ27441, l'extenseur MCP23009E du D-PAD et le microphone IMP34DT05. Aucun exemple n'utilise l'APDS-9960, absent de la V1c.

Ces exemples sont ceux de la bibliothèque micropython-steami-lib, dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/steami_screen/examples`}><code>lib/steami_screen/examples</code></a>, à la version suivie par le wiki. Ils écrivent leurs messages en anglais. Sur un firmware trop ancien, `drawing_demo.py` s'arrête sur une erreur, faute de `text_width()` : le bouton **Essayer sur la carte** propose alors d'installer la version suivie par le wiki (voir [Premier essai pas à pas](../../../../demarrer/premier-essai.md)).

Les exemples d'écran de la bibliothèque Arduino, **Drawing** et ceux dont le nom commence par **Screen**, sont dans le groupe [Écran](../../../../../arduino/reference/exemples/steami-board/ecran/index.md) des exemples Arduino, avec les classes `SteamiDisplay` et `SteamiScreen`. Chaque page d'exemple renvoie à l'exemple Arduino qui dessine le même écran ou s'en rapproche. La page [Écran](../../../../explorer/ecran/index.md) présente les mêmes fonctions une à une, avec des programmes plus courts.

Chaque exemple a un bouton **Essayer sur la carte**. Aucun ne modifie la carte : rien n'est écrit dans la mémoire flash ni dans la zone de configuration. Aucun ne s'arrête de lui-même, sauf sur une erreur : ils tournent jusqu'à un clic sur **Arrêter**. Ce bouton interrompt le programme comme un Ctrl-C, par une exception `KeyboardInterrupt`, puis redémarre MicroPython. Les exemples qui ont un bloc `finally`, `drawing_demo.py`, `battery_demo.py`, `gauge_demo.py` et `sound_level_demo.py`, y effacent d'abord l'écran ; les autres s'arrêtent sans l'effacer, et leur dernière image peut y rester affichée.

## Pour aller plus loin

Un autre programme se sert de ces widgets :

- [Une station climat](/docs/software/micropython/projets/instruments/station-env) : la température, l'humidité et la pression sur un seul écran.
