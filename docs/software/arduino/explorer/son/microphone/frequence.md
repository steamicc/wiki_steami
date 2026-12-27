---
title: La fréquence dominante
sidebar_position: 4
description: "La hauteur d'un son : un sifflement, une note."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import exemplesArduino from '@site/exemples-arduino.json';

<!-- cspell:ignore activites projets -->

# La fréquence dominante

![Un gros tuba produit une onde large ; une petite flûte, une onde serrée](/img/software/explorer/microphone-frequence-banniere.webp)

Ce croquis écrit dans le moniteur série, environ quatre fois par seconde, la fréquence du son le plus fort, par exemple `440 Hz`, ou `son trop faible`.

```cpp file=.external/arduino-steami-sample/examples/microphone/frequence/frequence.ino

```

<EssayerExemple id="microphone/frequence" source="sample" />

## Essayer

[![Un son grave de 500 Hz fait 5 vagues en 10 millisecondes, un son aigu de 1000 Hz en fait 10 ; un son trop faible, sous 50 dB, n'a pas de fréquence à lire](/img/diagrams/son-frequence.svg)](pathname:///img/diagrams/son-frequence.svg)

1. Lancer le croquis sans faire de bruit. Dans une pièce assez calme, le moniteur série écrit `son trop faible`. Sinon, le bruit de fond donne des nombres qui sautent.
2. Siffler une note et la tenir : la valeur reste à peu près la même, par exemple `1200 Hz`.
3. Siffler plus aigu, puis plus grave : la valeur monte, puis descend.
4. Avec un générateur de sons sur un téléphone ou un ordinateur, jouer un son de 500 Hz, puis de 1000 Hz : le moniteur série écrit environ `500 Hz`, puis `1000 Hz`.
5. Parler : la valeur saute d'une ligne à l'autre.

## Comment ça marche

`frequency()` enregistre 512 nouveaux échantillons, soit 32 ms de son, et renvoie leur fréquence la plus forte, en hertz. L'appel bloque le programme 35 ms environ. Il renvoie `NAN` sans microphone, au volume 0, ou quand le niveau de ces échantillons, en dB SPL, décalages compris, reste sous 50 dB SPL : `frequency(40)` abaisse ce seuil. Ce son n'est pas celui de la fenêtre de `read()` : c'est le son qui suit l'appel. Le calcul prend environ 5 Ko sur la pile pendant l'appel (les 512 échantillons et deux tableaux de 512 nombres à virgule), puis les rend.

La fréquence est mesurée d'après l'horloge du microphone, tirée de l'oscillateur interne du STM32WB55 : d'après le <a href={`https://github.com/steamicc/arduino-steami-lib/blob/${exemplesArduino.version}/lib/im34dt05/README.md`}>README du pilote</a>, l'erreur absolue peut atteindre 1 % environ. Une voix ou un bruit n'a pas de fréquence unique : la valeur saute alors d'une composante à l'autre. Pour un son joué sous 2 kHz, le buzzer de la carte fait surtout entendre une harmonique proche de 3 kHz : l'exemple [BuzzerSelfTest](/docs/software/arduino/reference/exemples/imp34dt05#buzzerselftest) joue donc de 2 à 4 kHz.
