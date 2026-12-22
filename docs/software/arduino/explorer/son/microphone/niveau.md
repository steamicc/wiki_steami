---
title: Le niveau sonore
sidebar_position: 1
description: "Mesurer le bruit en dB, l'afficher, compter des claquements de mains."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import exemplesArduino from '@site/exemples-arduino.json';

<!-- cspell:ignore activites projets dbfs -->

# Le niveau sonore

Ce croquis est un sonomètre : il mesure le bruit autour de la carte et l'affiche sur l'écran, en décibels. Parler ou taper dans les mains pour voir la jauge monter.

```cpp file=.external/arduino-steami-sample/examples/microphone/sonometre/sonometre.ino

```

<EssayerExemple id="microphone/sonometre" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Son en titre, une jauge en arc de 30 à 100, 61.2 dB SPL au centre](/img/software/arduino/jumelles/microphone-sonometre-v1c.webp)

</Release>
</ReleaseTabs>

À chaque fenêtre de 200 ms, le croquis écrit le niveau sonore estimé sur le moniteur série, dans une ligne comme `Niveau : 52.3 dB SPL`, et l'affiche sur l'écran, en grands chiffres, sous le titre `Son`, avec une jauge ronde de 30 à 100 dB SPL. Sans mesure, l'écran écrit `--` à la place du nombre. L'écran est démarré avant le microphone (voir [Afficher le niveau sur l'écran](#afficher-le-niveau-sur-lécran)). Si le microphone n'envoie aucun son, le programme écrit `Microphone non détecté`, après le message de la bibliothèque décrit plus bas, et s'arrête.

La bibliothèque a aussi son exemple, **STeaMi → STEAMI_BOARD → Microphone** : il écrit cinq fois par seconde le niveau sonore estimé, le plus fort échantillon et, quand le son est assez fort, la fréquence dominante. La page [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/batterie-son/microphone) le montre, l'explique et l'envoie sur la carte.

Comme les autres classes (voir [La forme commune](/docs/software/arduino/explorer/avance/carte/toutes-les-cartes#la-forme-commune)), déclarer un objet `SteamiMicrophone` ne touche pas à la carte. `begin()`, ou la première lecture, démarre le microphone ; il tourne ensuite en continu, jusqu'à `end()`. `chip()` renvoie `"IMP34DT05"`. Tous les objets `SteamiMicrophone` d'un programme lisent le même flot, celui du driver partagé (voir [Avec le pilote IMP34DT05](/docs/software/arduino/explorer/son/microphone/pilote)).

Si le microphone n'envoie aucun son, `begin()` renvoie `false`, `error()` renvoie `"no answer"`, et la bibliothèque écrit une fois sur le moniteur série `[STeaMi] SteamiMicrophone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)`. Les lectures renvoient ensuite `NAN` (affiché `nan`), 0 ou `false`. Le <a href={`https://github.com/steamicc/arduino-steami-lib/blob/${exemplesArduino.version}/lib/steami_board/README.md`}>README de la bibliothèque <code>steami_board</code></a> décrit toute l'API de `SteamiMicrophone`, en anglais.

Le microphone mesure le niveau sur une **fenêtre** de temps, 100 ms par défaut (voir [La fenêtre](#la-fenêtre)). Chaque lecture donne la dernière fenêtre terminée :

```cpp
float db = micro.read();        // niveau estimé en dB SPL, décalages compris
float pleine = micro.dbfs();    // niveau du signal numérique, en dBFS
uint16_t crete = micro.peak();  // plus fort échantillon de la fenêtre
```

- `read()` renvoie le niveau estimé en dB SPL, un nombre à virgule, décalage compris (voir [Le décalage et la calibration](#le-décalage-et-la-calibration)) ;
- `dbfs()` renvoie le niveau du signal numérique en dBFS : 0 dBFS correspond au son le plus fort que le microphone peut coder, et la valeur ne descend pas sous −120 ;
- `peak()` renvoie le plus fort échantillon de la fenêtre, en valeur absolue, de 0 à 32 768 ;
- `isLoud()` renvoie `true` quand `read()` dépasse 70 dB SPL ; `isLoud(80)` change ce seuil.

`levelReady()` renvoie `true` quand une fenêtre s'est terminée depuis la dernière lecture du niveau, faite par n'importe quel objet `SteamiMicrophone` ou par le driver partagé. Elle ne remet pas cet indicateur à zéro : `read()`, `dbfs()`, `peak()` et `isLoud()` le font. Une boucle plus rapide que la fenêtre qui lit sans attendre `levelReady()` obtient deux fois la même fenêtre.

La première lecture après le démarrage attend la fin de la première fenêtre, au plus la durée de la fenêtre plus 20 ms ; les suivantes n'attendent jamais. Sans microphone, `read()` et `dbfs()` renvoient `NAN`, `peak()` renvoie 0, `levelReady()` et `isLoud()` renvoient `false`.

Une version plus courte du sonomètre affiche le niveau arrondi à l'unité, en dB, sous le titre « Son », sans jauge, et l'écrit dans le moniteur série deux fois par seconde :

```cpp file=.external/arduino-steami-sample/examples/microphone/niveau/niveau.ino

```

<EssayerExemple id="microphone/niveau" source="sample" />

Dans une pièce calme, avec un ordinateur qui tourne à côté, l'écran montre :

![Écran rond de 240 pixels d'une V1c : Son en titre, 62 dB au centre](/img/software/blocs/microphone-niveau-v1c.webp)

Quand le microphone ne répond pas, l'écran écrit `--` et le moniteur série `nan`. Le moniteur écrit le niveau avec deux décimales.

## Ce que vaut l'estimation

La classe calcule le niveau en dB SPL à partir du niveau en dBFS, avec la sensibilité de la fiche technique (−26 dBFS pour 94 dB SPL) et le [volume](#le-volume) `v` :

```text
dB SPL = dBFS − 20 × log10(2 × v) + 120 + décalage
```

Au volume par défaut, 5, cela donne `dBFS + 100`. La lecture va alors d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL, où le signal numérique sature.

C'est une **estimation**, pas une mesure de sonomètre :

- la sensibilité varie d'un microphone à l'autre : sans [calibration](#le-décalage-et-la-calibration), la valeur absolue peut s'écarter de celle d'un sonomètre ;
- le niveau n'est **pas pondéré** (pondération Z) : un sonomètre réglé en dB(A) atténue les sons graves comme l'oreille, la classe ne le fait pas. Un grondement grave, comme celui d'une ventilation, lit donc plus fort que sur le sonomètre.

Mesuré sur une V1c, sans étalonnage, avec les exemples [Microphone](/docs/software/arduino/reference/exemples/steami-board/batterie-son/microphone) et [ScreenSoundLevel](/docs/software/arduino/reference/exemples/steami-board/ecran/sonometre) : une pièce calme, carte posée à côté d'un ordinateur allumé, lit entre 50 et 55 dB SPL, soit −50 à −45 dBFS au volume par défaut. Le niveau d'une pièce « calme » dépend de ce qui y fonctionne. Ces chiffres montrent l'ordre de grandeur des lectures, pas leur exactitude.

Sur une V1c, un étalonnage fait le 2 décembre 2026 a pris pour référence le sonomètre d'un téléphone, réglé en dB(A) et posé à côté du microphone. La source était un bruit blanc filtré en bande de tiers d'octave autour de 1 kHz, joué par un haut-parleur : dans cette bande, la pondération A change le niveau de moins de 1 dB, et les dB(A) du sonomètre se comparent donc aux dB SPL non pondérés de la carte. Avant l'étalonnage, la carte lisait de 86,5 à 86,8 dB SPL pour 82,5 dB(A) au sonomètre : elle surestimait le niveau d'environ 4 dB. Un décalage de −3,95 dB, l'écart entre la référence et la moyenne mesurée pendant l'étalonnage, a été enregistré comme [calibration `mi`](#le-décalage-et-la-calibration). À la vérification, après relecture de la zone de configuration, la carte lisait 82,2 dB SPL pour 82,5 dB(A).

Pour étalonner :

- ne pas prendre de son pur : les réflexions de la pièce font varier son niveau de plusieurs dB d'un point à un autre distant de quelques centimètres, et le sonomètre ne reçoit pas le même niveau que le microphone. Lors de cet étalonnage, un son pur de 1 kHz a donné un écart faux de 9 dB ;
- avec un sonomètre réglé en dB(A), ne pas prendre de bruit large bande, comme un bruit rose : la pondération A en atténue les graves, que la carte compte en entier. Prendre plutôt un bruit limité à une bande autour de 1 kHz ;
- jouer la source nettement au-dessus du bruit de la pièce, d'au moins 15 dB.

## La fenêtre

`setWindow(ms)` règle la durée de la fenêtre, de 1 à 4000 ms : une valeur hors de ces bornes est ramenée à la plus proche. `window()` la renvoie. Une longue fenêtre donne un niveau stable ; une courte fenêtre suit les bruits brefs :

- 200 ms pour un sonomètre affiché à l'écran ;
- 10 à 20 ms pour attraper un claquement de mains.

La fenêtre vaut pour le microphone, donc pour tous les objets `SteamiMicrophone` du programme. `setWindow()` peut s'appeler avant `begin()`. La prendre au moins aussi longue que le tour de la boucle : une lecture ne donne que la dernière fenêtre terminée, et celles d'entre deux sont perdues.

Ce programme compte les claquements de mains, avec une fenêtre de 20 ms :

```cpp file=.external/arduino-steami-sample/examples/microphone/claquements/claquements.ino

```

<EssayerExemple id="microphone/claquements" source="sample" />

Un son compte une seule fois, au moment où le niveau passe au-dessus du seuil. Si la pièce est bruyante, ou si chaque claquement compte double, monter le seuil : `isLoud(80)`. L'exemple **STeaMi → IM34DT05 → ClapDetector** fait de même avec le driver, et allume ou éteint la LED (voir [ClapDetector](/docs/software/arduino/reference/exemples/imp34dt05#clapdetector)).

## Le volume

`setVolume(v)` règle le gain numérique du filtre, égal à `2 × v`, avec `v` de 0 à 6 ; le volume par défaut est 5. Elle renvoie `false` pour une valeur hors de ces bornes, sans rien changer. `volume()` renvoie le volume en cours. Le volume vaut pour le microphone, donc pour tous les objets `SteamiMicrophone`, et s'applique aussi aux échantillons de [`readInto()`](/docs/software/arduino/explorer/son/microphone/echantillons).

La formule du niveau tient compte du volume : changer le volume ne change pas, en principe, le niveau estimé, mais déplace la saturation. Dans un lieu très bruyant, par exemple avec un buzzer tout près de la carte, `setVolume(1)` repousse la saturation vers 114 dB SPL, au lieu de 100. Au volume 0, le microphone est muet : `read()` et `frequency()` renvoient `NAN`, et `dbfs()` renvoie −120.

## Le décalage et la calibration

Une **calibration** enregistrée dans la zone de configuration du DAPLink, sous la clé `mi`, corrige l'estimation d'après un sonomètre. Elle est appliquée d'elle-même au démarrage du microphone, par `begin()` ou par le driver partagé, comme les autres calibrations (voir [Calibrations](/docs/software/arduino/explorer/avance/carte#calibrations)), et vaut pour tous les objets `SteamiMicrophone`. L'exemple **STeaMi → STEAMI_CONFIG → calibrate_microphone** la mesure et l'enregistre : voir [calibrate_microphone](/docs/software/arduino/reference/exemples/steami-config/calibrations#calibrate_microphone).

`micro.setOffset(-3)` ajoute en plus un décalage, en dB, à chaque `read()` de cet objet, par-dessus la calibration enregistrée ; `offset()` le renvoie. Ce décalage reste en mémoire vive : rien n'est enregistré, et il se perd au redémarrage de la carte. `dbfs()` et `peak()` ne tiennent compte d'aucun décalage.

`Steami.calibrated(SteamiChip::IMP34DT05)` indique si la calibration `mi` a été appliquée. `Steami.printInfo()` n'a pas de ligne pour le microphone, qui n'est pas sur le bus I²C. `Steami.calibrate(SteamiChip::IMP34DT05)`, appelé avant le démarrage du microphone, renvoie `false` ; la calibration est essayée de nouveau au démarrage.

## Afficher le niveau sur l'écran

Le premier programme de cette page affiche le niveau sur une jauge ronde, de 30 à 100 dB SPL, la plage de lecture au volume par défaut, avec une fenêtre de 200 ms. L'exemple **STeaMi → STEAMI_BOARD → ScreenSoundLevel** de la bibliothèque fait de même, et passe la jauge au rouge au-dessus de 85 dB : voir [ScreenSoundLevel](/docs/software/arduino/reference/exemples/steami-board/ecran/sonometre), avec ses photos. Les fonctions de dessin sont décrites sur la page [Écran](/docs/software/arduino/explorer/ecran).

Dans ces deux programmes, l'écran est démarré au tout début de `setup()`, avant le microphone. Sur une V1c, l'image de l'écran demande 115 200 octets d'un seul tenant, pris dans la mémoire libre au moment de `begin()` : ce bloc s'obtient plus facilement tant que rien d'autre n'a été réservé. Quand il manque, la bibliothèque écrit `[STeaMi] SteamiScreen: not enough RAM for the colour screen (115200 bytes in one block). Call screen.begin() first in setup(). (E31)`. Garder cet ordre, l'écran d'abord, dans un programme qui utilise les deux ; le microphone, lui, ne prend pas sa mémoire à ce moment-là (voir [La mémoire et l'arrêt](/docs/software/arduino/explorer/son/microphone#la-mémoire-et-larrêt)).
