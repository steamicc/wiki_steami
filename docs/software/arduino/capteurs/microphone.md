---
title: Microphone
sidebar_position: 7
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Dbfs dbfs -->

# Microphone

Les croquis de cette page viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Téléverser** sous un croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/capteurs#avant-de-commencer) sur la page Capteurs.

Le microphone IMP34DT05, présent sur toutes les releases, mesure le son en continu. Il n'a pas de classe par fonction : le programme utilise directement son driver, `SteamiIMP34DT05`, de la bibliothèque STeaMi, version 0.39.0 ou plus récente. Le microphone n'est pas sur le bus I²C : le driver se crée sans `Steami.wire()`.

```cpp file=.external/arduino-steami-sample/examples/CAPTEURS/Microphone/Microphone.ino

```

<EssayerExemple id="CAPTEURS/Microphone" source="sample" />

Le driver mesure le niveau sonore sur une **fenêtre** de temps, 100 ms par défaut, réglée ici à 200 ms. `levelReady()` indique qu'une nouvelle fenêtre est terminée, et `levelDbfs()` donne son niveau en dBFS : 0 dBFS correspond au son le plus fort que le microphone peut coder, et une pièce calme donne autour de −60 dBFS. `level()` donne d'un coup la valeur efficace (`rms`), le plus fort échantillon (`peak`), le niveau en dBFS (`dbfs`) et une estimation en dB SPL (`dbSpl`), non étalonnée. Avant la fin de la première fenêtre, `rms`, `dbfs` et `dbSpl` valent `NAN`, et `peak` vaut 0. `dominantFrequencyHz()` enregistre 32 ms de son et renvoie sa fréquence la plus forte, en hertz.

Dans l'Arduino IDE, les exemples sont rangés dans **STeaMi → IM34DT05**, sans le P, pour des raisons historiques : un indicateur de niveau sonore (**SoundLevel**), un détecteur de claquements de mains qui allume ou éteint la LED (**ClapDetector**), un accordeur (**FrequencyMeter**) et un test où la carte écoute son propre buzzer (**BuzzerSelfTest**).

Exemples à essayer sur la carte : [Exemples IMP34DT05](../exemples/imp34dt05), qui expliquent aussi la conversion du son et son coût pour le processeur.
