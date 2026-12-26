---
title: Une boussole à l'écran avec le pilote
sidebar_position: 4
description: 'Une calibration à plat, puis le cap en texte (écran des V1a et V1b).'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets Demarrage -->

# Une boussole à l'écran avec le pilote

![Une rose des vents tourne entre un personnage qui lit une carte et un autre qui pivote sur lui-même](/img/software/explorer/boussole-ecran-banniere.webp)

Ce croquis écrit le cap en texte sur l'écran des V1a et V1b, et dans le moniteur série sur toutes les cartes.

```cpp file=.external/arduino-steami-sample/examples/lis2mdl/compass-display/compass-display.ino

```

<EssayerExemple id="lis2mdl/compass-display" source="sample" />

## Essayer

[![Tourner la carte à plat sur plusieurs tours : les points mesurés dessinent un cercle décalé par le champ de la carte ; une fois ce décalage retiré, l'angle du point donne le cap](/img/diagrams/boussole-ecran.svg)](pathname:///img/diagrams/boussole-ecran.svg)

1. Poser la carte à plat, loin des aimants et du métal, et téléverser le croquis. Sur une V1a ou une V1b, l'écran affiche `Demarrage`, `boussole...`, puis `Calibration`, `a plat`. Sur une V1c, suivre le moniteur série.
2. Quand le moniteur série demande `Faire tourner la carte à plat sur un tour complet pour la calibration, pendant environ 25 secondes...`, faire tourner la carte posée à plat, écran vers le haut, sur plusieurs tours complets, jusqu'au message `Calibration terminée.`. Rien d'autre ne s'écrit pendant ce temps.
3. Tourner la carte et lire le moniteur série : environ quatre lignes par seconde, avec le cap en degrés et la direction, par exemple `92.4,E`. L'écran d'une V1a ou d'une V1b montre la même chose, sous le titre `Boussole`.
4. Faire un quart de tour rapide, puis ne plus bouger : le cap met quelques secondes à rattraper la carte.

Si la carte n'a pas assez tourné, le moniteur série affiche `Un axe n'a pas assez tourné : réinitialiser la carte et recommencer.` à la place de `Calibration terminée.`, et `Erreur de lecture : calibration inchangée.` si une lecture a échoué. Dans tous les cas, il affiche ensuite `Faire tourner la carte à plat sur un tour complet pour un meilleur résultat.` et la ligne de titres `cap_deg,direction`.

## Comment ça marche

Quand la carte tourne à plat, seules les composantes x et y du champ terrestre changent : le point (x, y) décrit un cercle. Le champ propre de la carte, lui, tourne avec elle : il s'ajoute toujours de la même façon à x et à y, et déplace tout le cercle loin de l'origine. C'est ce qu'on appelle l'effet **fer dur**. Sans correction, le cap calculé est faux.

`calibrateMinmax2d(1000, 20)` lit le champ 1000 fois, une fois toutes les 20 ms (d'où le réglage à 50 mesures par seconde), soit 20 secondes de pauses plus le temps des lectures, environ 25 secondes comme l'annonce le message, en notant le minimum et le maximum de x et de y. Le milieu de chaque intervalle donne le centre du cercle : ce sont les décalages `xOff` et `yOff`, que le pilote retire ensuite de chaque mesure. Le pilote calcule aussi une échelle, la moitié de l'étendue de chaque axe, mais il donne aux deux axes la moyenne des deux : x et y sont divisés par le même nombre, ce qui ne change pas l'angle. Cette calibration ne corrige donc que le décalage. Il faut des tours complets : sans eux, le minimum ou le maximum manque, et le centre est mal placé. `unturnedAxis(true)` vérifie ensuite que x et y ont assez varié pendant la calibration (voir [Le pilote en bref](/docs/software/arduino/reference/exemples/lis2mdl#le-driver-en-bref)). Pour recommencer la calibration, appuyer sur le bouton Reset de la carte.

Ensuite, toutes les 250 ms, `headingFlatOnly()` retire le décalage, puis calcule l'angle entre le haut de l'écran et la composante horizontale du champ à partir de x et de y, avec la fonction `atan2()`. `directionLabel()` traduit ce cap en direction. Le cap n'est juste que carte à plat : une carte penchée mélange au calcul une part de la composante verticale du champ, qui est forte en France. Il est compté par rapport au nord magnétique, pas au nord géographique (voir [Nord géographique](/docs/software/arduino/explorer/mouvement/boussole/a-plat#nord-géographique)).

`setHeadingFilter(0.2f)` lisse le cap : chaque nouvel angle ne compte que pour 20 % dans le cap renvoyé, le reste vient des précédents. Le cap affiché tremble moins, mais il met quelques secondes à rattraper un changement d'orientation. Le pilote ne fait pas la moyenne des angles eux-mêmes, mais des directions qu'ils représentent : une moyenne de 359° et de 1° donnerait 180°, le sud, alors que le filtre donne un cap proche de 0°, autour du nord.

L'écran OLED rond des V1a et V1b est un SSD1327, piloté par le pilote `SteamiSSD1327`. La V1c a un écran couleur GC9A01, que cet exemple ne pilote pas. Le pilote SSD1327 ne vérifie pas la présence de son écran : `begin()` renvoie toujours `true`, et le message `Écran SSD1327 introuvable, sortie série seulement.` ne s'affiche jamais. Sur une V1c, le programme envoie donc quand même ses commandes, prévues pour un SSD1327 ; ce que montre alors l'écran couleur n'a pas été vérifié.
