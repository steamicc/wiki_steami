---
title: 'Exemple ddap_menu.py : menu'
sidebar_position: 9
sidebar_label: 'Menu'
description: "Exemple ddap_menu.py de la bibliothèque steami_screen de MicroPython : un menu dont les boutons UP et DOWN du D-PAD déplacent la sélection, lus directement sur l'extenseur MCP23009E."
---

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemple ddap_menu.py : menu

Exemple `ddap_menu.py` de la bibliothèque `steami_screen` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/examples)).

**Objectif** : déplacer la sélection d'un menu avec les boutons UP et DOWN du D-PAD, lus directement sur l'extenseur MCP23009E.

## Ce qu'on observe

`Menu` en haut, puis les éléments de la liste, un par ligne, en gris : `Temperature`, `Humidity`, `Distance`, `Light`, `Battery` et `Proximity`. L'élément sélectionné s'écrit en blanc, précédé de `>`, sur une barre rectangulaire gris foncé. Au démarrage, c'est `Temperature`. Le bouton DOWN du D-PAD descend la sélection d'un élément, UP la remonte, et la liste boucle : DOWN sur `Proximity` revient à `Temperature`, UP sur `Temperature` passe à `Proximity`. Un bouton maintenu enfoncé fait défiler la sélection d'un élément par image : toutes les 250 ms environ, plus le temps de dessiner l'image et de l'envoyer.

<video src="/img/software/micropython/exemples/menu-video.webm" poster="/img/software/micropython/exemples/menu-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et du D-PAD : DOWN descend la sélection jusqu'à Proximity, la liste défile d'une ligne, puis UP la remonte"></video>

Sur une V1c, l'écran de 240 pixels n'affiche que cinq lignes : la liste défile pour garder l'élément sélectionné visible, et `Proximity` n'apparaît que quand la sélection descend. Sur une V1a ou une V1b, l'écran de 128 pixels affiche les six lignes, en niveaux de gris. Aucun bouton ne valide le choix : l'exemple montre seulement le déplacement de la sélection.

La console ne reçoit que la ligne de la release. Si l'extenseur ne répond pas, le programme s'arrête sur une `OSError` dès le réglage des boutons.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/ddap_menu.py

```

## Comment ça marche

Les quatre flèches du D-PAD sont reliées à l'extenseur MCP23009E, sur le bus I²C interne, et non directement au microcontrôleur (voir [Boutons](../../../../explorer/led-boutons/boutons/index.md)). Le programme crée lui-même son driver, sans passer par la classe `Buttons` :

- `MCP23009E(i2c, address=MCP23009_I2C_ADDR, reset_pin=reset)` crée le driver à l'adresse `0x20` et redémarre l'extenseur par sa broche de reset, `RST_EXPANDER`.
- `setup(MCP23009_BTN_UP, MCP23009_DIR_INPUT, pullup=MCP23009_PULLUP)` règle la broche du bouton UP en entrée, avec une résistance de tirage vers le haut : relâché, le bouton se lit au niveau haut ; appuyé, il relie la broche à la masse. Même réglage pour DOWN.
- `get_level(MCP23009_BTN_UP)` lit le niveau de la broche : `MCP23009_LOGIC_LOW` quand le bouton est appuyé.

Le programme lit l'état des boutons à chaque tour, sans retenir un appui : un appui très bref, fait pendant que l'image se dessine et s'envoie, peut passer inaperçu. Après un appui, la pause de 200 ms évite qu'un seul appui fasse avancer la sélection de plusieurs éléments. `selected` reste entre 0 et 5 grâce au `% len(items)`, puisque `menu()` ne vérifie pas l'indice.

Le widget est décrit dans [Menu](../../../../explorer/ecran/widgets/menu.md). `menu(items, selected=selected)` y met en valeur l'élément de l'indice `selected` ; un argument facultatif, `color=`, change la couleur de l'élément sélectionné, blanc (`WHITE`) par défaut.

## En Arduino

Le même menu s'appelle [ScreenMenu](../../../../../arduino/reference/exemples/steami-board/ecran/menu.md) dans la bibliothèque Arduino, avec la classe `SteamiButtons`, qui retient un appui bref fait entre deux lectures. Le nombre de lignes affichées diffère : six sur une V1c et cinq sur une V1a ou une V1b en Arduino, l'inverse en MicroPython. La barre de l'élément sélectionné, rectangulaire ici, suit en Arduino le cercle de l'écran.
