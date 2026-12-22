---
title: Musique et sons
sidebar_position: 3
description: 'Des projets musicaux en Arduino pour la carte STeaMi.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Musique et sons

Un accordeur qui écoute une note et montre de combien elle est fausse. Le bouton **Essayer sur la carte** envoie le croquis déjà compilé depuis le navigateur ; il reste sur la carte et repart à chaque démarrage, sur batterie aussi.

## Accordeur {#tuner}

`frequency()` enregistre 512 échantillons (32 ms) et trouve leur fréquence la plus forte avec une FFT. Le croquis la convertit en la note la plus proche de la gamme tempérée (la 4 = A4 = 440 Hz) et en écart en cents (100 cents font un demi-ton).

**Matériel** : une carte, V1a, V1b ou V1c, et une source de son : siffler, chanter ou jouer une note près de la carte.

**Ce qu'on observe** : l'écran montre la note (`A4`, `C#5`…), la fréquence et l'écart en cents ; la note passe au vert quand l'écart est de 5 cents au plus. Sous 60 dB SPL (`MIN_DB`), la fréquence la plus forte d'un son faible n'est que du bruit : l'écran montre « -- ». Le croquis ignore aussi les fréquences sous 100 Hz (`MIN_HZ`, cases de 31 Hz trop larges pour lire juste une note plus grave : le mi grave de la guitare n'est pas affiché) et n'affiche une note que si deux mesures consécutives donnent la même : l'affichage a une mesure de retard.

**En MicroPython** : <LienSample id="activites/tuner" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : ACCORDEUR en haut, -- au centre et Jouer une note en bas](/img/software/arduino/activites/tuner-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/tuner/tuner.ino

```

<EssayerExemple id="activites/tuner" source="sample" />

## Voir aussi

- La même page [en MicroPython](../../micropython/projets/musique.md) et [en blocs](../../blocs/projets/musique.md).
