---
title: Une boussole à l'écran avec le pilote
sidebar_position: 4
description: 'Une calibration à plat, puis une rose des vents qui suit le nord.'
---

<!-- cspell:ignore activites projets minmax -->

# Une boussole à l'écran avec le pilote

![Une rose des vents tourne entre un personnage qui lit une carte et un autre qui pivote sur lui-même](/img/software/explorer/boussole-ecran-banniere.webp)

Ce programme calibre la boussole à plat, puis dessine sur l'écran une rose des vents qui suit le nord et écrit le cap dans la console.

```python file=.external/micropython-steami-sample/examples/lis2mdl/compass-display/main.py

```

**Dossier** : <LienSample id="lis2mdl/compass-display" />.

## Essayer

[![Tourner la carte à plat sur plusieurs tours : les points mesurés dessinent un cercle décalé par le champ de la carte ; une fois ce décalage retiré, l'angle du point donne le cap](/img/diagrams/boussole-ecran.svg)](pathname:///img/diagrams/boussole-ecran.svg)

1. Poser la carte à plat, loin des aimants et du métal, et lancer le programme : l'écran affiche `BOUSSOLE`, `Calibration...`, puis `Tourner` et `à plat` en bas.
2. Quand la console demande `Faire tourner la carte à plat sur un tour complet pour la calibration, pendant environ 25 secondes...`, faire tourner la carte posée à plat, écran vers le haut, sur plusieurs tours complets, jusqu'au message `Calibration terminée.`. Rien d'autre ne s'écrit pendant ce temps.
3. L'écran affiche alors une rose des vents, avec les lettres `N`, `E`, `S` et `W` et une aiguille. Tourner la carte : la rose tourne dans l'autre sens, et le `N` et l'aiguille restent tournés vers le nord magnétique.
4. Lire la console : elle écrit environ quatre lignes par seconde, avec le cap en degrés et la direction, par exemple `92.4,E`. Après un quart de tour rapide, le cap met quelques secondes à rattraper la carte.

Si la carte n'a pas assez tourné, la console écrit `Un axe n'a pas assez tourné : réinitialiser la carte et recommencer.` à la place de `Calibration terminée.`, et `Erreur de lecture : calibration inchangée.` si une lecture a échoué. Dans tous les cas, elle écrit ensuite `Faire tourner la carte à plat sur un tour complet pour un meilleur résultat.` et la ligne de titres `cap_deg,direction`.

## Comment ça marche

Quand la carte tourne à plat, seules les composantes x et y du champ terrestre changent : le point (x, y) décrit un cercle. Le champ propre de la carte, lui, tourne avec elle : il s'ajoute toujours de la même façon à x et à y, et déplace tout le cercle loin de l'origine. C'est ce qu'on appelle l'effet **fer dur** (_hard iron_). Sans correction, le cap calculé est faux.

`calibrate_minmax_2d(samples=1000, delay_ms=20)` lit le champ 1000 fois, une fois toutes les 20 ms (d'où le réglage à 50 mesures par seconde avec `set_continuous(50)`), soit 20 secondes de pauses plus le temps des lectures, environ 25 secondes comme l'annonce le message, en notant le minimum et le maximum de x et de y. Le milieu de chaque intervalle donne le centre du cercle : ce sont les décalages `x_off` et `y_off`, que le pilote retire ensuite de chaque mesure. Le pilote calcule aussi une échelle, la moitié de l'étendue de chaque axe, mais il donne aux deux axes la moyenne des deux : x et y sont divisés par le même nombre, ce qui ne change pas l'angle. Cette calibration ne corrige donc que le décalage. Il faut des tours complets : sans eux, le minimum ou le maximum manque, et le centre est mal placé. `unturned_axis(flat=True)` vérifie ensuite que x et y ont assez varié pendant la calibration (voir [Le pilote en bref](/docs/software/micropython/reference/exemples/lis2mdl#le-driver-en-bref)). Pour recommencer la calibration, cliquer sur **Arrêter**, puis relancer le programme.

Ensuite, toutes les 250 ms, `heading_flat_only()` retire le décalage, puis calcule l'angle entre le haut de l'écran et la composante horizontale du champ à partir de x et de y. `direction_label()` traduit ce cap en direction. Le cap n'est juste que carte à plat : une carte penchée mélange au calcul une part de la composante verticale du champ, qui est forte en France. Il est compté par rapport au nord magnétique, pas au nord géographique (voir [Nord géographique](/docs/software/micropython/explorer/mouvement/boussole/a-plat#nord-géographique)).

`set_heading_filter(0.2)` lisse le cap : chaque nouvel angle ne compte que pour 20 % dans le cap renvoyé, le reste vient des précédents. Le cap affiché tremble moins, mais il met quelques secondes à rattraper un changement d'orientation. Le pilote ne fait pas la moyenne des angles eux-mêmes, mais des directions qu'ils représentent : une moyenne de 359° et de 1° donnerait 180°, le sud, alors que le filtre donne un cap proche de 0°, autour du nord.

L'écran est piloté par `steami.Screen`, qui marche sur les trois releases : l'écran rond GC9A01 de la V1c comme l'écran SSD1327 des V1a et V1b. Le programme crée l'écran et appelle `screen.begin()` avant tout le reste : son image demande un grand bloc de mémoire vive, plus facile à trouver au début du programme (voir [Écran](/docs/software/micropython/explorer/ecran)). Dans la boucle, `screen.compass(cap_deg)` dessine le widget [Boussole](/docs/software/micropython/explorer/ecran/widgets/boussole) : deux cercles, les quatre lettres et un trait tous les 45°, tournés d'autant que le cap, pour que le `N` montre le nord, et une aiguille claire vers le nord, dont l'autre moitié est sombre. `screen.show()` envoie l'image à l'écran.

Quand le programme est interrompu, l'exception `KeyboardInterrupt` est interceptée, et le bloc `finally` efface en principe l'écran : un second Ctrl-C reçu pendant cet effacement l'interromprait à son tour, et l'écran garderait la dernière boussole.

Le croquis Arduino de la page [Une boussole à l'écran avec le pilote](/docs/software/arduino/explorer/mouvement/boussole/ecran) fait la même calibration et écrit les mêmes messages sur la console, mais il dessine sur l'écran SSD1327 seulement, donc sur les V1a et V1b : sur une V1c, il n'écrit que sur la console. Il y affiche le cap et la direction en texte, sans rose des vents.
