---
title: 'Exemple ScreenSoundLevel : sonomètre'
sidebar_position: 14
sidebar_label: 'Sonomètre'
description: 'Exemple ScreenSoundLevel de la bibliothèque STeaMi : afficher le niveau sonore du microphone dans un anneau qui passe au rouge au-dessus de 85 dB.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenSoundLevel : sonomètre

Exemple **ScreenSoundLevel** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : afficher le niveau sonore mesuré par le microphone dans un anneau qui se remplit et passe au rouge au-dessus de 85 dB.

## Ce qu'on observe

Un sonomètre sur l'écran. L'anneau de [ScreenGauge](./jauge.md) suit le bord de l'écran, de `30` à `100` : il se remplit de gris clair en proportion du niveau sonore, et passe au rouge au-dessus de 85 dB. À l'intérieur, `Sound level` en haut, le niveau en grands chiffres blancs, par exemple `55.3`, avec `dB` en dessous, et `IMP34DT05` en gris foncé en bas. L'image est refaite environ quatre fois par seconde sur une V1c. Une voix près de la carte remplit l'anneau ; dans le silence, il redescend. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels, et le rouge y devient un gris.

Comme pour [Microphone](../batterie-son/microphone.md), le niveau est une estimation en dB SPL, corrigée seulement si la carte a reçu un étalonnage. Le commentaire de l'exemple donne 30 à 50 dB pour une pièce calme ; sur la V1c des photos, posée à côté d'un ordinateur allumé, le calme donne 50 à 55 dB.

L'exemple n'écrit rien dans la console. Seule la bibliothèque y écrit la ligne de la release, puis le message `E10` de `SteamiMicrophone` si le microphone n'envoie aucun son (voir [Microphone](../batterie-son/microphone.md)) : l'anneau reste alors vide, l'écran affiche `--` à la place du niveau, sans nom en bas.

![Écran rond d'une V1c pendant l'exemple ScreenSoundLevel, dans le calme : Sound level en haut, 57.2 en grands chiffres blancs et dB en dessous ; l'anneau, de 30 en bas à gauche à 100 en bas à droite, est rempli de gris clair sur son premier tiers ; le nom du microphone, IMP34DT05, en gris en bas](/img/software/arduino/steami-board-screen-sound-level.webp)

![Le même écran pendant un son de 1 kHz joué fort par le haut-parleur d'un ordinateur : 73.4, et l'anneau rempli au-delà du haut](/img/software/arduino/steami-board-screen-sound-level-fort.webp)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenSoundLevel/ScreenSoundLevel.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenSoundLevel" />

## Comment ça marche

`screen.begin()` vient au tout début de `setup()`, comme dans [ScreenTemperature](./temperature.md), puis `setWindow(200)` et `begin()` démarrent le microphone, comme dans [Microphone](../batterie-son/microphone.md). L'exemple ne teste pas ce que renvoient les deux `begin()`.

À chaque tour, le programme lit une seule fois le niveau, dans `db` : l'anneau et le nombre viennent de la même mesure. `read()` n'attend pas : il rend le niveau de la dernière fenêtre de 200 ms terminée. Avec la pause de 200 ms et le temps de dessiner l'écran, chaque image montre en général une nouvelle fenêtre.

- `gauge(db, 30, 100, couleur)` trace l'anneau, comme dans [ScreenGauge](./jauge.md) et la page [Jauge](../../../../explorer/ecran/widgets/jauge.md), avant le texte, qui s'écrit par-dessus. La couleur se choisit à chaque image : `db > 85.0f ? STEAMI_RED : STEAMI_LIGHT` vaut le rouge au-dessus de 85 dB, le gris clair sinon. Sous 30 dB, l'anneau reste vide ; au-dessus de 100 dB, il reste plein. `NAN` le laisse vide.
- `value(db, "dB")` écrit le niveau avec un chiffre après le point, et `--` pour `NAN`.
- `subtitle(microphone.chip())` écrit `IMP34DT05` en bas ; quand le microphone manque, `chip()` renvoie un texte vide, que `subtitle()` n'écrit pas.

La conversion du son tourne en continu pendant que l'écran se dessine : elle ralentit un peu le dessin (voir [Le pilote en bref](../../imp34dt05.md#le-driver-en-bref) de la page IMP34DT05).

## En MicroPython

Le même exemple s'appelle [Sonomètre](../../../../../micropython/reference/exemples/steami-board/ecran/sonometre.md) en MicroPython.
