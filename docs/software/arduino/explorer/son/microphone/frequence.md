---
title: La fréquence dominante
sidebar_position: 4
description: "La hauteur d'un son : un sifflement, une note."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import exemplesArduino from '@site/exemples-arduino.json';

<!-- cspell:ignore activites projets -->

# La fréquence dominante

Ce croquis écrit dans le moniteur série, environ quatre fois par seconde, la fréquence du son le plus fort, par exemple `440 Hz`, ou `son trop faible`. Siffler ou jouer une note près de la carte pour voir la valeur changer.

```cpp file=.external/arduino-steami-sample/examples/microphone/frequence/frequence.ino

```

<EssayerExemple id="microphone/frequence" source="sample" />

`frequency()` enregistre 512 nouveaux échantillons, soit 32 ms de son, et renvoie leur fréquence la plus forte, en hertz. L'appel bloque le programme 35 ms environ. Il renvoie `NAN` sans microphone, au volume 0, ou quand le niveau de ces échantillons, en dB SPL, décalages compris, reste sous 50 dB SPL : `frequency(40)` abaisse ce seuil. Ce son n'est pas celui de la fenêtre de `read()` : c'est le son qui suit l'appel. Le calcul prend environ 5 Ko sur la pile pendant l'appel (les 512 échantillons et deux tableaux de 512 nombres à virgule), puis les rend.

La fréquence est mesurée d'après l'horloge du microphone, tirée de l'oscillateur interne du STM32WB55 : d'après le <a href={`https://github.com/steamicc/arduino-steami-lib/blob/${exemplesArduino.version}/lib/im34dt05/README.md`}>README du pilote</a>, l'erreur absolue peut atteindre 1 % environ. Une voix ou un bruit n'a pas de fréquence unique : la valeur saute alors d'une composante à l'autre. Pour un son joué sous 2 kHz, le buzzer de la carte fait surtout entendre une harmonique proche de 3 kHz : l'exemple [BuzzerSelfTest](/docs/software/arduino/reference/exemples/imp34dt05#buzzerselftest) joue donc de 2 à 4 kHz.
