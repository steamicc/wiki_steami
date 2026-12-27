---
title: "Exemple compass_demo.py : boussole à l'écran"
sidebar_position: 10
sidebar_label: "Boussole à l'écran"
description: 'Exemple compass_demo.py de la bibliothèque steami_screen de MicroPython : une rose des vents qui tourne avec le cap du magnétomètre, après une calibration au démarrage.'
---

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemple compass_demo.py : boussole à l'écran

Exemple `compass_demo.py` de la bibliothèque `steami_screen` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/examples)).

**Objectif** : afficher une rose des vents qui tourne avec le cap mesuré par le magnétomètre, après une calibration faite au démarrage du programme.

## Ce qu'on observe

La console écrit `Calibrate the magnetometer by moving it flat.`. Tourner alors lentement la carte à plat, écran vers le haut, d'au moins un tour complet, pendant un peu plus de 6 secondes, jusqu'à `Calibration complete.`. Sur une V1c, l'écran reste noir pendant ce temps.

<video src="/img/software/micropython/exemples/boussole-video.webm" poster="/img/software/micropython/exemples/boussole-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte vue de dessus, une flèche rouge montrant le nord : la carte tourne vers l'est, le sud, l'ouest puis revient au nord ; sur son écran, l'aiguille et la lettre N restent toujours du côté du nord"></video>

Une rose des vents remplit ensuite l'écran : deux cercles gris foncé, huit graduations et les lettres `N`, en blanc, `E`, `S` et `W`, en gris. Une aiguille la traverse : sa moitié nord, en gris clair, pointe vers `N`, l'autre moitié est gris foncé. Toute la rose tourne pour que `N` et l'aiguille montrent le nord magnétique, et les lettres restent droites. Quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, `N` est en haut ; quand il pointe vers l'est, `N` est à gauche. La console écrit le cap à chaque image, par exemple `Cap: 273.4561 °`. Sur une V1a ou une V1b, la même rose s'affiche en niveaux de gris sur l'écran de 128 pixels.

Si le magnétomètre ne répond pas, le programme s'arrête sur une `OSError` dès la création du driver, avant la calibration.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/compass_demo.py

```

## Comment ça marche

Le programme crée lui-même le driver `LIS2MDL` sur le bus I²C interne, `I2C("I2CINT")`, sans passer par la classe `Compass`. Le driver mesure le champ magnétique 10 fois par seconde, son réglage par défaut.

- `calibrate_minmax_2d()` fait 300 mesures, séparées par une pause de 20 ms, et retient le minimum et le maximum des axes X et Y, ceux du plan de la carte. Leur milieu est le décalage dû au champ propre de la carte, qui tourne avec elle alors que le champ terrestre garde sa direction ; les deux axes reçoivent la même échelle, la moyenne de leurs deux demi-écarts. Pendant ce temps, le programme est bloqué. La calibration reste dans le driver, en mémoire vive, et se perd à l'arrêt du programme : rien n'est écrit dans la carte, et la calibration `cm` enregistrée dans la zone de configuration n'est pas appliquée, puisque le programme n'utilise pas la couche `steami`.
- `set_heading_filter(0.2)` lisse le cap : chaque nouvelle lecture compte pour 20 % dans le cap affiché, ce qui calme l'aiguille d'une carte immobile mais la fait suivre une rotation avec un peu de retard.
- `heading_flat_only()` mesure le champ et renvoie le cap, de 0 à 360°, compté depuis le nord magnétique dans le sens des aiguilles d'une montre : la direction vers laquelle pointe le haut de l'écran. Il ne tient pas compte de l'inclinaison : une carte penchée donne un cap faux (voir [Boussole](../../../../explorer/mouvement/boussole/index.md)).
- `compass(angle)` dessine la rose tournée de ce cap, arrondi au degré, dans l'autre sens : à 90°, le nord est à gauche. Le widget est décrit dans [Boussole](../../../../explorer/ecran/widgets/boussole.md).

La boucle refait l'image toutes les 50 ms, plus le temps de l'envoyer : l'aiguille suit la carte sans à-coups. Le programme de la page [Boussole](../../../../explorer/ecran/widgets/boussole.md) fait de même avec la classe `Compass`, et applique la calibration enregistrée dans la carte.

## En Arduino

Le même exemple s'appelle [ScreenCompass](../../../../../arduino/reference/exemples/steami-board/ecran/boussole.md) dans la bibliothèque Arduino : la même rose, dessinée avec la classe `SteamiCompass`, sans calibration au démarrage. Il applique seulement la calibration enregistrée dans la carte.
