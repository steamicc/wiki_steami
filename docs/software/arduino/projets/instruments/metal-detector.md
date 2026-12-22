---
title: Le détecteur de métaux
sidebar_position: 10
description: 'Le magnétomètre repère un aimant ou un objet en fer.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le détecteur de métaux

Approcher la carte d'un aimant ou d'un objet en fer : la barre de la console se remplit et le buzzer bipe, d'autant plus aigu que l'objet est proche. Au démarrage, garder la carte immobile, loin de tout métal, pendant la mesure de référence.

**Ce qu'on observe** : la console écrit `Exemple de détecteur de métaux LIS2MDL` et `Garder la carte loin de tout métal pendant la mesure de référence.` ; pendant un peu plus de trois secondes, la carte doit rester immobile, loin de tout objet métallique. Elle écrit ensuite le champ de référence, `Intensité de référence : … uT`, puis `Approcher un objet métallique du capteur.`. Ensuite, environ cinq fois par seconde, elle écrit une ligne `CALME` avec l'intensité du champ (`|B|=`), l'écart à la référence (`ecart=`), en µT, et une barre de 20 caractères, par exemple `[--------------------]`, qui se remplit de `#` en proportion de l'écart, un `#` par 3 µT, et qui est pleine à 60 µT. Quand on approche un aimant ou un objet en fer ou en acier (ciseaux, tournevis) tout près de la carte, l'écart grandit ; à partir de 8 µT, les lignes commencent par `ALERTE` et le buzzer bipe, d'autant plus aigu et plus long que l'écart est grand.

**Matériel** : un aimant, ou un objet en fer ou en acier (ciseaux, tournevis).

```cpp file=.external/arduino-steami-sample/examples/lis2mdl/metal-detector/metal-detector.ino

```

**Comment ça marche** : ce détecteur ne cherche pas le métal lui-même : il guette une **variation de l'intensité du champ magnétique**. Un aimant ajoute son propre champ ; un objet en fer ou en acier concentre et dévie le champ terrestre autour de lui. L'aluminium, le cuivre, l'or ou l'acier inoxydable de certains couverts ne modifient pratiquement pas un champ qui ne varie pas : ce détecteur ne les voit pas.

Au démarrage, le programme fait la moyenne de 30 intensités lues avec `magnitudeUt()`, une toutes les 100 ms : c'est la référence, le champ sans objet. Dans `loop()`, il calcule l'écart entre chaque intensité et cette référence, en valeur absolue. `printBar()` remplit la barre en proportion de cet écart, jusqu'à 60 µT (`MAX_ALERT_DELTA_UT`), où elle est pleine. Le seuil d'alerte est fixe : 8 µT (`MIN_ALERT_DELTA_UT`).

À partir du seuil, `alertTone()` joue un bip avec `tone(SPEAKER, …)` sur le buzzer (voir [Jouer un son](/docs/software/arduino/apprendre/premiers-programmes/son)). Sa fréquence monte d'environ 1090 Hz au seuil de 8 µT jusqu'à 3000 Hz pour un écart de 60 µT ou plus, et sa durée d'environ 50 ms à 120 ms : la formule part de 800 Hz et 40 ms pour un écart nul, qui ne déclenche pas de bip. `tone()` arrête le bip tout seul, sans bloquer le programme : `alertTone()` attend quand même la fin du bip, puis la boucle attend encore 100 ms. Chaque bip est ainsi suivi d'un silence, et les bips ne se fondent jamais en un son continu. Sans alerte, la boucle attend 200 ms avant la mesure suivante.

Le champ n'est pas calibré : la référence contient le champ propre de la carte. Comme dans [BasicReader](/docs/software/arduino/reference/exemples/lis2mdl#basicreader), l'intensité mesurée change avec l'orientation de la carte, puisque ce champ propre n'est pas retiré. Pencher ou retourner la carte, surtout, fait bouger par rapport à elle la forte composante verticale du champ terrestre, et peut suffire à déclencher l'alerte sans aucun objet. Pour que la détection ait un sens, garder la carte dans l'orientation qu'elle avait pendant la mesure de la référence et approcher l'objet d'elle. L'effet d'un objet en fer diminue très vite avec la distance : l'approcher tout près de la carte, en cherchant l'endroit où la réaction est la plus forte.

**En MicroPython** : [Le détecteur de métaux](/docs/software/micropython/projets/instruments/metal-detector).

<EssayerExemple id="lis2mdl/metal-detector" source="sample" />

**Pour comprendre** : [Boussole](/docs/software/arduino/explorer/mouvement/boussole).
