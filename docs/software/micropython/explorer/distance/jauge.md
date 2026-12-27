---
title: Une jauge de distance à l'écran
sidebar_position: 4
description: "Un anneau qui se remplit quand un objet s'approche, et la distance au centre."
---

<!-- cspell:ignore activites projets proximite -->

# Une jauge de distance à l'écran

![Loin d'un grand anneau, le personnage le voit presque vide ; tout près, l'anneau est presque plein](/img/software/explorer/distance-jauge-banniere.webp)

Ce programme fait de la carte un radar de recul : un anneau se remplit sur l'écran quand un objet s'approche, et la distance s'écrit au centre.

**Matériel** : la carte seule.

**À l'écran** : `RADAR` s'écrit en gris en haut, la distance en grands chiffres blancs au centre, par exemple `412`, avec `mm` en gris clair en dessous, et `Proximité` en gris foncé en bas. Un anneau gris foncé, ouvert en bas, suit le bord de l'écran : il se remplit depuis le bas à gauche, dans le sens des aiguilles d'une montre. L'image est refaite à chaque nouvelle mesure.

`0` et `1000` s'écrivent en petits chiffres gris aux deux bouts de l'anneau : ce sont les bornes de la proximité, pas celles de la distance. `0`, au bout où l'anneau commence, correspond à un objet à 1 m ; `1000`, au bout où il finit, à un objet contre le capteur.

Sur une V1c, l'écran est l'écran rond en couleur. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels. Les trois couleurs de l'anneau s'y distinguent à peine : le gris et le rouge y deviennent le même gris, et le gris clair n'a qu'un niveau de plus, sur 16. La longueur de l'anneau reste alors le seul repère.

La console n'écrit rien : les distances ne s'affichent que sur l'écran. Après **Arrêter**, l'écran est effacé. Si le capteur ne répond pas, le programme écrit `VL53L1X absent :` suivi de la raison et s'arrête avant son premier dessin.

```python file=.external/micropython-steami-sample/examples/vl53l1x/radar-screen/main.py

```

**Dossier** : <LienSample id="vl53l1x/radar-screen" />.

## Essayer

[![Quatre écrans : à plus de 1 m, anneau vide et Hors de portée ; à 80 cm, anneau peu rempli et gris ; à 45 cm, à moitié rempli et gris clair ; à 15 cm, presque plein et rouge](/img/diagrams/distance-jauge.svg)](pathname:///img/diagrams/distance-jauge.svg)

1. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Sans rien à moins de 1 m, l'anneau reste vide et l'écran affiche `----`, puis `Hors de portée` en bas.
2. Placer une main à environ 80 cm au-dessus : la distance s'affiche et l'anneau commence à se remplir, en gris.
3. Descendre la main sous 60 cm : l'anneau s'allonge et passe au gris clair.
4. Descendre sous 30 cm : l'anneau passe au rouge. Il est presque plein quand la main arrive tout contre le capteur.

## Comment ça marche

Le dessin utilise la classe `Screen` de la couche `steami` (voir [Écran](/docs/software/micropython/explorer/ecran#premier-programme)), qui choisit l'écran de la release : chaque mesure refait toute l'image, de `clear()` à `show()`, puis le programme fait une pause de 50 ms. `begin()` de l'écran vient en premier, avant la création du capteur : l'image de l'écran occupe 28 800 octets d'un seul bloc sur une V1c, 8 192 sur une V1a ou une V1b, plus faciles à trouver tant que la mémoire est encore libre. L'exemple ne teste pas ce que renvoie `begin()` de l'écran. Le capteur est lu avec la classe `Distance` : `read()` attend chaque nouvelle mesure.

- `calculer_affichage()` calcule `proximite = DISTANCE_MAX_MM - mesure`, qui retourne la distance : la proximité vaut 0 pour un objet à 1 m et grandit quand il s'approche. Elle choisit aussi la couleur du remplissage : `RED` quand la proximité dépasse 700 mm, `LIGHT` quand elle dépasse 400 mm, `GRAY` sinon. Au-delà de 1 m, elle renvoie `(None, None)`.
- `gauge(proximite, min_val=0, max_val=DISTANCE_MAX_MM, color=couleur)` trace l'anneau (voir [Jauge](/docs/software/micropython/explorer/ecran/widgets/jauge)) et en remplit la fraction `proximite / 1000`. Sur l'écran en niveaux de gris, la partie remplie est éclaircie au besoin pour rester au moins 4 niveaux au-dessus du fond gris foncé : c'est ce qui rend le gris et le rouge identiques sur une V1a ou une V1b.
- Hors de portée, l'anneau est tracé avec une valeur de 0 : il reste vide, et sa couleur, `DARK`, ne se voit pas. `value("----", unit="mm")` écrit le texte tel quel à la place du nombre ; `value(str(mesure), unit="mm")` écrit la distance, un entier, sans décimale.
- La jauge vient juste après `clear()` : le titre, la valeur et le sous-titre s'écrivent ensuite par-dessus l'anneau.

Quand rien n'est à portée, la mesure n'est pas valable et le pilote donne une distance de `0` (voir [Le pilote en bref](/docs/software/micropython/reference/exemples/vl53l1x#le-driver-en-bref)) : `Distance.read()` la renvoie sous la forme −1, et le programme affiche alors `----` et `Hors de portée`, comme le croquis Arduino.

**En Arduino** : le croquis Arduino de la page [Une jauge de distance à l'écran](/docs/software/arduino/explorer/distance/jauge) fait le même dessin.

**Voir aussi** : [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer).
