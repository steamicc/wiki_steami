---
title: Accordeur
sidebar_position: 7
description: 'Trouver la note jouée et de combien elle est fausse.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Accordeur

Siffler, chanter ou jouer une note près de la carte : l'écran donne son nom et dit de combien elle est fausse.

`frequency()` enregistre 512 échantillons (32 ms) et trouve leur fréquence la plus forte. Le programme la convertit en la note la plus proche de la gamme tempérée (la 4 = A4 = 440 Hz) et en écart en cents (100 cents font un demi-ton).

**Matériel** : une carte, V1a, V1b ou V1c, et une source de son : la voix, un sifflement ou un instrument.

**Ce qu'on observe** : l'écran montre la note (`A4`, `C#5`…), la fréquence et l'écart en cents. La note est verte à moins de 5 cents de la hauteur exacte, jaune sinon. Sous 60 dB SPL (`MIN_DB`), la fréquence la plus forte d'un son faible n'est que du bruit : `frequency()` renvoie `nan` et l'écran montre « -- ». Le programme ignore aussi les fréquences sous 100 Hz (`MIN_HZ`, cases de 31 Hz trop larges pour lire juste une note plus grave : le mi grave de la guitare n'est pas affiché) et n'affiche une note que si deux mesures consécutives donnent la même : l'affichage a une mesure de retard (un peu plus de 130 ms : 32 ms d'enregistrement, 100 ms de pause et le temps du dessin).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : ACCORDEUR en haut, la note C7 au centre, puis 2093.1 Hz et +0 cents en gris](/img/software/micropython/activites/tuner-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : ACCORDEUR en haut, la note C7 en vert au centre, puis 2093.1 Hz et +0 cents en gris](/img/software/micropython/activites/tuner-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/tuner/main.py

```

**Dossier** : <LienSample id="activites/tuner" />.

**En Arduino** : [Accordeur](/docs/software/arduino/projets/musique/tuner).

**Pour comprendre** : [La fréquence dominante](/docs/software/micropython/explorer/son/microphone/frequence).
