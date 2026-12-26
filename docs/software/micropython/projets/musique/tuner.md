---
title: Accordeur
sidebar_position: 7
description: 'Trouver la note jouée et de combien elle est fausse.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Accordeur

Trouver le nom d'une note sifflée, chantée ou jouée, et savoir si elle est juste.

**Matériel** : la carte et une source de son : la voix, un sifflement ou un instrument.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance l'accordeur dans la page.

## Essayer

[![La carte cherche la note la plus proche. Un son de 446 hertz est entre le la, 440 hertz, et le la dièse, 466 hertz. Il est plus près du la : la carte affiche A4, 23 cents trop haut](/img/diagrams/projet-accordeur.svg)](pathname:///img/diagrams/projet-accordeur.svg)

1. Siffler une note près de la carte et la tenir : son nom s'affiche.
2. Monter ou descendre un peu : l'écart change.
3. Chercher la note juste : le nom passe du jaune au vert.

La carte affiche « -- » quand le son est trop faible, trop grave ou trop bref.

## À l'écran

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : ACCORDEUR en haut, la note C7 au centre, puis 2093.1 Hz et +0 cents en gris](/img/software/micropython/activites/tuner-v1b.webp)

</Release>
<Release releases="v1c">

<video src="/img/software/micropython/projets/tuner-video.webm" poster="/img/software/micropython/projets/tuner-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : quatre notes ; le nom s'affiche avec la fréquence et l'écart, et l'écran affiche deux tirets pendant les silences"></video>

</Release>
</ReleaseTabs>

Le nom de la note, sa fréquence en hertz et son écart. Les noms sont en notation anglaise :

| C   | D   | E   | F   | G   | A   | B   |
| --- | --- | --- | --- | --- | --- | --- |
| do  | ré  | mi  | fa  | sol | la  | si  |

Le signe `#` veut dire dièse, et le nombre est celui de l'octave : `A4` est le la à 440 Hz.

## Le programme

```python file=.external/micropython-steami-sample/examples/activites/tuner/main.py simuler consigne="Monter Bruit au-dessus de 60 dB, puis bouger Fréquence du son : le nom de la note s'affiche."

```

## Comprendre le programme

- **Comment la carte trouve-t-elle la note ?** Elle enregistre un très court morceau de son, 32 millisecondes, et y cherche la fréquence la plus forte. Puis elle prend la note la plus proche.
- **Qu'est-ce qu'un cent ?** Un centième de l'écart entre deux notes voisines. À +50 cents, le son est à mi-chemin de la note suivante. Le nom est vert à 5 cents ou moins.
- **Pourquoi certaines notes graves manquent-elles ?** Sous 100 Hz, la mesure n'est plus assez précise. Le mi grave d'une guitare, par exemple, ne s'affiche pas.
- **Pourquoi faut-il tenir la note ?** La carte attend deux mesures identiques de suite, pour ne pas afficher n'importe quel bruit.

**Dossier** : <LienSample id="activites/tuner" />.

**En Arduino** : [Accordeur](/docs/software/arduino/projets/musique/tuner).

**Pour comprendre** : [La fréquence dominante](/docs/software/micropython/explorer/son/microphone/frequence).
