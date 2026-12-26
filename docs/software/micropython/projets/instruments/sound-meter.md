---
title: Sonomètre
sidebar_position: 8
description: 'Le niveau sonore sur une jauge verte, jaune ou rouge.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Sonomètre

Mesurer le bruit autour de soi : dans la classe, dans la cour, pendant une récréation.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le sonomètre dans la page.

## Essayer

[![La jauge va de 30 à 100 dB. Elle est verte jusqu'à 60 dB, jaune de 60 à 80 dB et rouge au-delà](/img/diagrams/projet-sonometre.svg)](pathname:///img/diagrams/projet-sonometre.svg)

1. Faire silence et lire le niveau de la pièce.
2. Parler normalement, puis plus fort : la jauge monte et change de couleur.
3. Taper dans ses mains, puis lire le maximum en bas de l'écran.
4. Comparer plusieurs endroits. Redémarrer le programme pour remettre le maximum à zéro.

## À l'écran

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : SON en haut d'une jauge en arc graduée de 30 à 100, remplie sur un peu moins de la moitié, le niveau 62 en grands chiffres, dB SPL en dessous et max 62 en bas](/img/software/micropython/activites/sound-meter-v1b.webp)

</Release>
<Release releases="v1c">

<video src="/img/software/micropython/projets/sound-meter-video.webm" poster="/img/software/micropython/projets/sound-meter-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le bruit augmente et la jauge passe du vert au jaune, puis au rouge ; quand il baisse, le maximum reste écrit en bas"></video>

</Release>
</ReleaseTabs>

Au centre, le niveau du bruit en décibels (dB). Tout autour, une jauge verte, jaune ou rouge. En bas, le niveau le plus fort depuis le départ. Sur une V1a ou une V1b, les couleurs sont des gris.

## Le programme

```python file=.external/micropython-steami-sample/examples/activites/sound-meter/main.py simuler consigne="Bouger le curseur Bruit : la jauge le suit et change de couleur."

```

## Comprendre le programme

- **Que mesure la carte ?** Le microphone écoute pendant 0,2 seconde, puis donne le niveau moyen du bruit. La carte recommence aussitôt : cinq mesures par seconde.
- **Le nombre est-il exact ?** Non, c'est une estimation, faite sans étalonnage. Elle convient pour comparer deux endroits, pas pour vérifier un règlement.
- **Quelles sont ses limites ?** Autour de 30 dB, le microphone n'entend plus que son propre bruit. Au-delà de 100 dB, il est dépassé et la jauge reste pleine.

**Dossier** : <LienSample id="activites/sound-meter" />.

**En Arduino** : [Sonomètre](/docs/software/arduino/projets/instruments/sound-meter).

**Pour comprendre la mesure** : [Le niveau sonore](/docs/software/micropython/explorer/son/microphone/niveau).
