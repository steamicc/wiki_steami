---
title: Son
sidebar_position: 2
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites -->

# Son

Quatre activités avec le microphone de la carte, présent sur les trois releases, et la classe `steami.Microphone` (voir [Microphone](../capteurs/microphone.md)). Les textes à l'écran et les messages de la console sont en français.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Sonomètre {#sound-meter}

Le microphone mesure le son sur des fenêtres de 200 ms (`set_window(200)`). À chaque fenêtre, l'écran montre le niveau sur une jauge de 30 à 100 dB SPL, verte, jaune à partir de 60 dB puis rouge à partir de 80 dB, avec le niveau le plus fort depuis le départ. La mesure est une estimation en dB SPL, d'environ 30 (une pièce calme, le bruit du microphone) à 100 (la saturation numérique) au volume par défaut. Elle n'est pas pondérée A : un grondement grave paraît plus fort que sur un sonomètre en dB(A).

**Matériel** : une carte, V1a, V1b ou V1c. Sur une V1a ou une V1b, les trois couleurs de la jauge deviennent des niveaux de gris.

**Ce qu'on observe** : la jauge suit le bruit ambiant et change de couleur avec lui ; le niveau maximal reste affiché. La console donne les deux valeurs à chaque fenêtre.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : SON en haut d'une jauge en arc graduée de 30 à 100, remplie sur son premier tiers, le niveau 62 en grands chiffres, dB SPL en dessous et max 62 en bas](/img/software/micropython/activites/sound-meter-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : SON en haut d'une jauge en arc graduée de 30 à 100, remplie en vert sur son premier tiers, le niveau 59 en grands chiffres, dB SPL en dessous et max 59 en bas](/img/software/micropython/activites/sound-meter-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/sound-meter/main.py

```

**Dossier** : <LienSample id="activites/sound-meter" />.

**En Arduino** : [Sonomètre](../../arduino/activites/son.md#sound-meter).

## Interrupteur à claquement {#clap-led}

Chaque claquement de mains allume ou éteint la LED bleue. Le microphone mesure le son sur des fenêtres courtes de 10 ms : un claquement, son fort de quelques millisecondes, ressort du bruit de fond. Une fenêtre plus forte que 80 dB SPL (`CLAP_DB`, testé avec `is_loud()`) compte comme un claquement. Ensuite, le programme ignore le son pendant 300 ms (`HOLD_OFF_MS`), pour que l'écho du même claquement ne compte pas deux fois.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : un claquement de mains près de la carte allume la LED bleue, le suivant l'éteint. L'écran montre ON ou OFF et le nombre de claquements. Dans une pièce bruyante, monter `CLAP_DB` ; pour un claquement lointain, le baisser.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CLAQUEMENTS en haut, OFF en grands caractères gris, puis Nombre : 0 et Applaudir en gris](/img/software/micropython/activites/clap-led-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CLAQUEMENTS en haut, OFF en grands caractères gris, puis Nombre : 0 et Taper des mains en gris](/img/software/micropython/activites/clap-led-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/clap-led/main.py

```

**Dossier** : <LienSample id="activites/clap-led" />.

**En Arduino** : [Interrupteur à claquement](../../arduino/activites/son.md#clap-led).

## Accordeur {#tuner}

`frequency()` enregistre 512 échantillons (32 ms) et trouve leur fréquence la plus forte. Le programme la convertit en la note la plus proche de la gamme tempérée (la 4 = A4 = 440 Hz) et en écart en cents (100 cents font un demi-ton).

**Matériel** : une carte, V1a, V1b ou V1c, et une source de son : siffler, chanter ou jouer une note près de la carte.

**Ce qu'on observe** : l'écran montre la note (`A4`, `C#5`…), la fréquence et l'écart en cents. La note est verte à moins de 5 cents de la hauteur exacte, jaune sinon. Sous 60 dB SPL (`MIN_DB`), la fréquence la plus forte d'un son faible n'est que du bruit : `frequency()` renvoie `nan` et l'écran montre « -- ». Le programme ignore aussi les fréquences sous 100 Hz (`MIN_HZ`, cases de 31 Hz trop larges pour lire juste une note plus grave : le mi grave de la guitare n'est pas affiché) et n'affiche une note que si deux mesures consécutives donnent la même : l'affichage a une mesure de retard (32 ms).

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

**En Arduino** : [Accordeur](../../arduino/activites/son.md#tuner).

## Auto-test du buzzer {#buzzer-self-test}

La carte écoute son propre buzzer. Le programme joue 2000, 3000 et 4000 Hz avec `steami.tone()` et, pour chaque son, mesure la fréquence la plus forte entendue par le microphone, placé à côté du buzzer. Un son réussit quand la fréquence mesurée est à 1 % près de celle jouée (`TOLERANCE`). Les sons restent entre 2000 et 4000 Hz, la plage utile du buzzer, un petit transducteur électromagnétique qui résonne vers 3 kHz. Quand la fréquence mesurée est un multiple de celle jouée, le programme dit quelle harmonique il a entendue.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : trois bips, puis un écran OK ou ÉCHEC. La console donne, pour chaque son, la fréquence mesurée, le niveau et le verdict.

![Écran rond de 240 pixels d'une V1c après le test : TEST BUZZER en haut, OK en grands caractères verts, puis 3/3 sons et RESET : refaire en gris](/img/software/micropython/activites/buzzer-self-test-v1c.webp)

Le croquis Arduino passe la tolérance à 2 % : avec le cœur STM32duino, l'horloge du microphone vient de l'oscillateur interne, moins précis que le quartz.

```python file=.external/micropython-steami-sample/examples/activites/buzzer-self-test/main.py

```

**Dossier** : <LienSample id="activites/buzzer-self-test" />.

**En Arduino** : [Auto-test du buzzer](../../arduino/activites/son.md#buzzer-self-test).
