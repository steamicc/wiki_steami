---
title: Le niveau sonore
sidebar_position: 1
description: "Mesurer le bruit autour de la carte, en dB, et l'afficher."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import exemplesArduino from '@site/exemples-arduino.json';

<!-- cspell:ignore activites projets dbfs lécran -->

# Le niveau sonore

![Trois personnages : l'un chuchote, l'autre parle, le dernier crie dans un porte-voix](/img/software/explorer/microphone-niveau-banniere.webp)

Ce croquis mesure le bruit autour de la carte. Deux fois par seconde, il affiche le niveau sonore sur l'écran, en décibels (dB), et l'écrit dans le moniteur série avec deux décimales.

**Matériel** : la carte seule.

```cpp file=.external/arduino-steami-sample/examples/microphone/niveau/niveau.ino

```

<EssayerExemple id="microphone/niveau" source="sample" />

## Essayer

[![Échelle de 30 à 100 dB : une pièce calme avec un ordinateur allumé se place environ entre 50 et 60, une voix près de la carte à 70 ou plus ; 30 est le bruit propre du microphone, et à 100 le microphone est dépassé](/img/diagrams/son-niveau.svg)](pathname:///img/diagrams/son-niveau.svg)

1. Poser la carte et faire silence : le nombre au centre de l'écran est le bruit de la pièce. Le moniteur série écrit le même niveau, avec ses décimales.
2. Parler près de la carte : le nombre monte, par exemple à 70 dB ou plus.
3. Taper plusieurs fois dans les mains : le nombre fait un bond. Un claquement tombé entre deux lectures ne se voit pas, car la carte n'affiche que deux mesures par seconde.
4. Approcher la carte d'un ordinateur allumé, puis l'éloigner : comparer les deux nombres.

Dans une pièce calme, avec un ordinateur qui tourne à côté, l'écran montre :

![Écran rond de 240 pixels d'une V1c : Son en titre, 62 dB au centre](/img/software/blocs/microphone-niveau-v1c.webp)

## Comment ça marche

Le croquis lit le niveau avec `read()`, l'arrondit pour l'écran et l'écrit avec deux décimales dans le moniteur série, puis attend 500 ms.

Si le microphone n'envoie aucun son, `begin()` renvoie `false`, `error()` renvoie `"no answer"`, et la bibliothèque écrit une fois sur le moniteur série `[STeaMi] SteamiMicrophone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)`. Les lectures renvoient ensuite `NAN` (affiché `nan`), 0 ou `false`. L'écran écrit alors `--` à la place du nombre.

## Avec une jauge {#afficher-le-niveau-sur-lécran}

Ce croquis ajoute une jauge ronde autour du nombre, et mesure le son sur une fenêtre de 200 ms.

```cpp file=.external/arduino-steami-sample/examples/microphone/sonometre/sonometre.ino

```

<EssayerExemple id="microphone/sonometre" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Son en titre, une jauge en arc de 30 à 100, 61.2 dB SPL au centre](/img/software/arduino/jumelles/microphone-sonometre-v1c.webp)

</Release>
</ReleaseTabs>

À chaque fenêtre de 200 ms, le croquis écrit le niveau sonore estimé sur le moniteur série, dans une ligne comme `Niveau : 52.3 dB SPL`, et l'affiche sur l'écran, en grands chiffres, sous le titre `Son`, avec une jauge ronde de 30 à 100 dB SPL. Sans mesure, l'écran écrit `--` à la place du nombre. Si le microphone n'envoie aucun son, le programme écrit `Microphone non détecté`, après le message de la bibliothèque décrit plus haut, et s'arrête.

La jauge va de 30 à 100 dB SPL, la plage de lecture au volume par défaut. L'exemple **STeaMi → STEAMI_BOARD → ScreenSoundLevel** de la bibliothèque fait de même, et passe la jauge au rouge au-dessus de 85 dB : voir [ScreenSoundLevel](/docs/software/arduino/reference/exemples/steami-board/ecran/sonometre), avec ses photos. Les fonctions de dessin sont décrites sur la page [Écran](/docs/software/arduino/explorer/ecran).

Dans tous ces programmes, l'écran est démarré au tout début de `setup()`, avant le microphone. Sur une V1c, l'image de l'écran demande 115 200 octets d'un seul tenant, pris dans la mémoire libre au moment de `begin()` : ce bloc s'obtient plus facilement tant que rien d'autre n'a été réservé. Quand il manque, la bibliothèque écrit `[STeaMi] SteamiScreen: not enough RAM for the colour screen (115200 bytes in one block). Call screen.begin() first in setup(). (E31)`. Garder cet ordre, l'écran d'abord, dans un programme qui utilise les deux ; le microphone, lui, ne prend pas sa mémoire à ce moment-là (voir [La mémoire et l'arrêt](/docs/software/arduino/explorer/son/microphone#la-mémoire-et-larrêt)).

## Ce que vaut l'estimation

La classe calcule le niveau en dB SPL à partir du niveau en dBFS, avec la sensibilité de la fiche technique (−26 dBFS pour 94 dB SPL) et le [volume](/docs/software/arduino/explorer/son/microphone/reglages#le-volume) `v` :

```text
dB SPL = dBFS − 20 × log10(2 × v) + 120 + décalage
```

Au volume par défaut, 5, cela donne `dBFS + 100`. La lecture va alors d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL, où le signal numérique sature.

C'est une **estimation**, pas une mesure de sonomètre :

- la sensibilité varie d'un microphone à l'autre : sans [calibration](/docs/software/arduino/explorer/son/microphone/reglages#le-décalage-et-la-calibration), la valeur absolue peut s'écarter de celle d'un sonomètre ;
- le niveau n'est **pas pondéré** (pondération Z) : un sonomètre réglé en dB(A) atténue les sons graves comme l'oreille, la classe ne le fait pas. Un grondement grave, comme celui d'une ventilation, lit donc plus fort que sur le sonomètre.

Mesuré sur une V1c, sans étalonnage, avec les exemples [Microphone](/docs/software/arduino/reference/exemples/steami-board/batterie-son/microphone) et [ScreenSoundLevel](/docs/software/arduino/reference/exemples/steami-board/ecran/sonometre) : une pièce calme, carte posée à côté d'un ordinateur allumé, lit entre 50 et 55 dB SPL, soit −50 à −45 dBFS au volume par défaut. Le niveau d'une pièce « calme » dépend de ce qui y fonctionne. Ces chiffres montrent l'ordre de grandeur des lectures, pas leur exactitude.

Pour corriger l'écart avec un sonomètre, voir [Calibrer le microphone](/docs/software/arduino/parcours/calibrer/microphone).

## Les fonctions de lecture

Comme les autres classes (voir [La forme commune](/docs/software/arduino/explorer/avance/carte/classes#la-forme-commune)), déclarer un objet `SteamiMicrophone` ne touche pas à la carte. `begin()`, ou la première lecture, démarre le microphone ; il tourne ensuite en continu, jusqu'à `end()`. `chip()` renvoie `"IMP34DT05"`. Tous les objets `SteamiMicrophone` d'un programme lisent le même flot, celui du pilote partagé (voir [Avec le pilote IMP34DT05](/docs/software/arduino/explorer/son/microphone/pilote)).

Le <a href={`https://github.com/steamicc/arduino-steami-lib/blob/${exemplesArduino.version}/lib/steami_board/README.md`}>README de la bibliothèque <code>steami_board</code></a> décrit toute l'API de `SteamiMicrophone`, en anglais.

Le microphone mesure le niveau sur une **fenêtre** de temps, 100 ms par défaut (voir [La fenêtre](/docs/software/arduino/explorer/son/microphone/reglages#la-fenêtre)). Chaque lecture donne la dernière fenêtre terminée :

```cpp
float db = micro.read();        // niveau estimé en dB SPL, décalages compris
float pleine = micro.dbfs();    // niveau du signal numérique, en dBFS
uint16_t crete = micro.peak();  // plus fort échantillon de la fenêtre
```

- `read()` renvoie le niveau estimé en dB SPL, un nombre à virgule, décalage compris (voir [Le décalage et la calibration](/docs/software/arduino/explorer/son/microphone/reglages#le-décalage-et-la-calibration)) ;
- `dbfs()` renvoie le niveau du signal numérique en dBFS : 0 dBFS correspond au son le plus fort que le microphone peut coder, et la valeur ne descend pas sous −120 ;
- `peak()` renvoie le plus fort échantillon de la fenêtre, en valeur absolue, de 0 à 32 768 ;
- `isLoud()` renvoie `true` quand `read()` dépasse 70 dB SPL ; `isLoud(80)` change ce seuil.

`levelReady()` renvoie `true` quand une fenêtre s'est terminée depuis la dernière lecture du niveau, faite par n'importe quel objet `SteamiMicrophone` ou par le pilote partagé. Elle ne remet pas cet indicateur à zéro : `read()`, `dbfs()`, `peak()` et `isLoud()` le font. Une boucle plus rapide que la fenêtre qui lit sans attendre `levelReady()` obtient deux fois la même fenêtre.

La première lecture après le démarrage attend la fin de la première fenêtre, au plus la durée de la fenêtre plus 20 ms ; les suivantes n'attendent jamais. Sans microphone, `read()` et `dbfs()` renvoient `NAN`, `peak()` renvoie 0, `levelReady()` et `isLoud()` renvoient `false`.

La bibliothèque a aussi son exemple, **STeaMi → STEAMI_BOARD → Microphone** : il écrit cinq fois par seconde le niveau sonore estimé, le plus fort échantillon et, quand le son est assez fort, la fréquence dominante. La page [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/batterie-son/microphone) le montre, l'explique et l'envoie sur la carte.

**En faire un projet** : [Sonomètre](/docs/software/arduino/projets/instruments/sound-meter).
