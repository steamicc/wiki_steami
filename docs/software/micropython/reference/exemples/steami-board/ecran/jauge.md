---
title: 'Exemple gauge_demo.py : jauge'
sidebar_position: 7
sidebar_label: 'Jauge'
description: "Exemple gauge_demo.py de la bibliothèque steami_screen de MicroPython : une jauge en anneau dont la couleur et l'épaisseur suivent la distance mesurée par le capteur."
---

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemple gauge_demo.py : jauge

Exemple `gauge_demo.py` de la bibliothèque `steami_screen` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/examples)).

**Objectif** : afficher la distance mesurée devant la carte sur une jauge en anneau dont la couleur et l'épaisseur changent avec la distance, en ne redessinant que ce qui change.

## Ce qu'on observe

L'écran devient noir, puis un anneau gris foncé, ouvert en bas, suit le bord de l'écran. Il se remplit depuis le bas à gauche, dans le sens des aiguilles d'une montre, en proportion de la distance mesurée devant la carte : vide à 0 mm, plein à 500 mm et au-delà. `0` et `500` s'écrivent en petits chiffres gris aux deux bouts de l'anneau. Au centre, la distance s'écrit en blanc avec son unité, par exemple `182 mm`, et `Distance` en gris foncé en bas. Une main qui s'approche du capteur, sur le bord de la partie ronde à droite de l'écran, vide l'anneau, l'épaissit et change sa couleur :

- blanc à moins de 150 mm ;
- jaune de 150 à 349 mm ;
- gris clair à partir de 350 mm.

<video src="/img/software/micropython/exemples/jauge-video.webm" poster="/img/software/micropython/exemples/jauge-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran : la main s'approche, l'anneau se vide, s'épaissit et passe du gris clair au jaune puis au blanc ; elle s'éloigne et l'anneau se remplit de nouveau"></video>

L'écran ne change que quand la distance a bougé d'au moins 10 mm. Sur une V1a ou une V1b, la même disposition s'affiche sur l'écran de 128 pixels, et les trois couleurs deviennent trois gris proches : blanc, gris très clair et gris clair. L'épaisseur de l'anneau reste alors le signe le plus visible de la distance.

La console ne reçoit que la ligne de la release : l'exemple n'écrit rien. Si le capteur ne répond pas, le programme s'arrête sur une `OSError` dès la création du driver.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/gauge_demo.py

```

## Comment ça marche

Le programme crée lui-même le driver `VL53L1X` sur le bus I²C interne, `I2C("I2CINT")`, sans passer par la classe `Distance` (voir [Distance](../../../../explorer/distance/index.md)). `sensor.read()` renvoie la distance en millimètres ; le driver attend au besoin la mesure suivante du capteur, si bien que l'écran change au rythme des mesures plutôt qu'au rythme de la pause de 30 ms. Quand le capteur ne donne pas de mesure à temps, `read()` lève une `OSError` : le programme s'arrête, après avoir effacé l'écran dans son bloc `finally`.

Le widget est décrit dans [Jauge](../../../../explorer/ecran/widgets/jauge.md) ; voici ce que cet exemple y règle.

- `dist_to_color()` choisit la couleur selon la distance, et `dist_to_arc_width()` l'épaisseur : `screen.u(5 + ratio * 12)`, avec `ratio` qui va de 1 tout contre le capteur à 0 à 500 mm et au-delà. L'anneau fait ainsi de 5 à 17 pixels d'épaisseur sur l'écran de 128, de 9 à 31 sur celui de 240.
- `gauge(dist, min_val=0, max_val=500, color=…, arc_width=…)` trace l'anneau et ses deux bornes. La partie remplie couvre la fraction `dist / 500` de l'anneau, ramenée entre 0 et 1.
- `text(f"{dist} mm", at="CENTER")` écrit la distance au centre, en blanc par défaut, avec la police de [Le texte](../../../../explorer/ecran/dessiner/texte.md).

Ce programme ne refait pas toute l'image à chaque mesure : il ne redessine que ce qui change, comme le décrit [Rafraîchir l'écran](../../../../explorer/ecran/index.md#rafraîchir-lécran). Quand la couleur ou l'épaisseur change, `redraw_gauge()` efface tout l'intérieur de l'écran avec un disque noir, `circle(…, BLACK, fill=True)`, puis redessine l'anneau et le sous-titre. À chaque changement de distance, `redraw_text()` efface seulement le rectangle du texte central, assez large pour `1234 mm`, puis réécrit la distance. `show()` envoie quand même toute l'image à l'écran.

## En Arduino

Le même exemple s'appelle [ScreenGauge](../../../../../arduino/reference/exemples/steami-board/ecran/jauge.md) dans la bibliothèque Arduino. Il trace la même jauge de 0 à 500 mm, mais d'une seule couleur et d'une épaisseur fixe, avec la distance en grands chiffres : il refait toute l'image à chaque tour.
