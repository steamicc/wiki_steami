---
title: Nommer la couleur dominante
sidebar_position: 3
description: "L'écran nomme la couleur dominante d'un objet tenu près du capteur."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Nommer la couleur dominante

![Un personnage montre une pomme rouge ; l'autre répond par une bulle de la même couleur](/img/software/explorer/lumiere-lampe-banniere.webp)

Ce croquis affiche sur l'écran la couleur dominante d'un objet. Il demande une V1a ou une V1b.

```cpp file=.external/arduino-steami-sample/examples/apds9960/color-lamp/color-lamp.ino

```

<EssayerExemple id="apds9960/color-lamp" source="sample" />

## Essayer

[![Quatre écrans : la calibration, capteur découvert ; la lumière de la pièce, sur fond gris clair ; un objet rouge tout près, ROUGE ; le capteur couvert, SOMBRE en blanc sur fond noir](/img/diagrams/lumiere-lampe.svg)](pathname:///img/diagrams/lumiere-lampe.svg)

1. Démarrer dans la lumière habituelle de la pièce, sans couvrir le capteur (au-dessus de l'écran, à droite). Pendant un peu plus de trois secondes, l'écran affiche `Calibration...` et `Ne pas couvrir`. Le moniteur série écrit ensuite `Calibration terminée. Limite fixée à :` suivi d'un nombre.
2. Regarder l'écran : `Dominante :`, le nom de la couleur (`ROUGE`, `VERT`, `BLEU`, `MIXTE` ou `SOMBRE`), puis les quatre canaux, par exemple `R:151` ou `C:412`. `C:` est le canal clair. L'image se renouvelle environ deux fois par seconde. Le fond est gris clair.
3. Approcher un objet rouge tout près du capteur, puis un vert et un bleu, sans bouger ensuite : le nom affiché change. Le fond s'assombrit, car l'objet fait de l'ombre.
4. Couvrir complètement le capteur : l'écran affiche `SOMBRE`, en blanc sur un fond sombre.

## Comment ça marche

Au démarrage, la console écrit une ligne de la bibliothèque qui donne la release de la carte et la façon dont elle a été trouvée (voir [Comment la carte est reconnue](/docs/software/arduino/explorer/avance/carte#comment-la-carte-est-reconnue)). Après la calibration, elle n'écrit plus rien, sauf `Lecture de la lumière impossible.` si une lecture échoue.

`screen.begin()` vient en premier dans `setup()`, tant que la mémoire est encore libre (voir [Écran](/docs/software/arduino/explorer/ecran)) : l'image de l'écran occupe 8 192 octets sur une V1a ou une V1b, et 115 200 octets d'un seul bloc sur une V1c. Pour choisir l'écran, `screen.begin()` reconnaît la release de la carte : c'est ce qui écrit la première ligne de la console. Le programme vérifie ensuite le capteur avec `begin()`. S'il ne répond pas, il écrit `APDS9960 non détecté.` dans la console, `APDS9960` et `non détecté` au centre de l'écran, en blanc sur fond noir, puis s'arrête. Sinon, `enableLightSensor(false)` lance les mesures de lumière et la fonction `calibrate()` mesure la lumière de la pièce.

`calibrate()` lit 30 fois le canal clair, avec une pause de 100 ms après chaque lecture, et fait la moyenne des lectures réussies. Comme chaque lecture attend une nouvelle mesure (voir [Le pilote en bref](/docs/software/arduino/reference/exemples/apds9960#le-driver-en-bref)), une lecture et sa pause prennent environ 103 ms d'après la fiche technique : la calibration dure environ trois secondes, suivies d'une pause d'une demi-seconde. La limite, `maxClearLimit`, vaut cette moyenne plus 10 % ; dans le noir complet, elle vaut 1 au lieu de 0, pour que le calcul du fond ne divise jamais par zéro.

Dans `loop()`, le programme lit les quatre canaux comme [ambient_light](/docs/software/arduino/reference/exemples/apds9960#ambient_light), enchaînés par `&&` : les quatre valeurs viennent de quatre mesures successives. Il calcule ensuite le niveau de gris du fond, de 0 (noir) à 15 (blanc) : le canal clair, ramené entre 10 et la limite, multiplié par 15 et divisé par la limite. Dans la lumière de la calibration, le niveau vaut en général 13, un gris clair ; au-delà de la limite, il vaut 15. `SteamiRgb::gray()` donne la couleur de ce niveau (voir [Les couleurs](/docs/software/arduino/explorer/ecran/dessiner/couleurs)). Le texte s'écrit en noir quand le niveau dépasse 7, en blanc sinon : il passe au blanc quand le canal clair tombe sous les 8/15 de la limite, soit environ 59 % de la lumière mesurée pendant la calibration.

Le nom de la couleur vient de la fonction `dominantName()` :

- `SOMBRE` si le canal clair vaut 10 ou moins (`MIN_CLEAR`), quelle que soit la calibration ;
- `ROUGE` si R dépasse à la fois G et B de plus de 3 (`DOMINANCE_THRESHOLD`) ; `VERT` et `BLEU` de la même façon ;
- `MIXTE` sinon.

L'écart de 3 est petit devant des valeurs de plusieurs centaines : `MIXTE` ne s'affiche que si les deux plus grands canaux colorés sont presque égaux. Comme les trois canaux colorés n'ont pas forcément la même sensibilité (voir [ambient_light](/docs/software/arduino/reference/exemples/apds9960#ambient_light)), une lumière blanche ou un objet gris peut aussi donner `ROUGE`, `VERT` ou `BLEU`. Les valeurs venant de quatre mesures successives, l'objet doit rester immobile pour que le nom ait un sens.

Chaque tour de `loop()` refait toute l'image : `clear()` la remplit du gris du fond, `textCentered()` écrit `Dominante :` et le nom centrés, `textAt()` écrit les quatre canaux, puis `show()` envoie l'image et le programme attend 100 ms (`REFRESH_PERIOD_MS`). Avec les quatre mesures, un tour dure environ 400 ms d'après la fiche technique, d'où deux images par seconde environ. Les positions sont données pour l'écran de 128 pixels et `scaled()` les adapte à la largeur de l'écran : le même dessin conviendrait à l'écran de 240 pixels de la V1c, mais sur cette carte l'exemple s'arrête au message `non détecté`.
