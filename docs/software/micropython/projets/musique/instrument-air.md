---
title: Un instrument à air
sidebar_position: 4.5
description: 'Jouer cinq notes et trois octaves sans toucher la carte.'
---

<!-- cspell:ignore activites projets medium pentatonique penta -->

# Un instrument à air

La main, au-dessus de la carte, choisit la note. L'inclinaison choisit l'octave. Ces notes vont bien ensemble : jouées au hasard, elles font déjà une musique.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance l'instrument dans la page.

## Essayer

[![À gauche, la main au-dessus du capteur de distance : DO de 5 à 11 cm, puis RE, MI, SOL et LA, un tous les 6 cm, jusqu'à 35 cm. À droite, l'octave : grave quand la carte penche à gauche, medium à plat, aigu quand elle penche à droite](/img/diagrams/projet-instrument-air.svg)](pathname:///img/diagrams/projet-instrument-air.svg)

1. Lancer le programme et poser la carte à plat.
2. Placer une main à 8 cm au-dessus du capteur de distance : la carte joue un DO.
3. Monter la main doucement jusqu'à 35 cm : RE, MI, SOL, LA.
4. De l'autre main, pencher la carte à gauche, puis à droite : la même note devient plus grave, puis plus aiguë.
5. Retirer la main : silence. Inventer ensuite une petite mélodie.

## À l'écran

<video src="/img/software/micropython/projets/instrument-air-video.webm" poster="/img/software/micropython/projets/instrument-air-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la main s'éloigne et les cinq lames se remplissent l'une après l'autre, de DO à LA ; la carte penche à droite, puis à gauche, et l'octave passe à aigu, puis à grave"></video>

Cinq lames, comme celles d'un xylophone : les plus longues sont les plus graves, et celle qui joue est remplie. En haut, le nom de la note ; en bas, l'octave.

## Dans la console

Une ligne à chaque nouvelle note, avec sa fréquence, par exemple `SOL medium : 784 Hz`.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/instrument-air/main.py simuler consigne="Activer le son, puis bouger le curseur Distance entre 50 et 350 mm : la note change. Inclinaison gauche / droite change l'octave."

```

## Comprendre le programme

- **Pourquoi ces cinq notes-là ?** DO, RE, MI, SOL et LA forment une gamme **pentatonique** : « penta » veut dire cinq en grec. Il n'y a pas de demi-ton entre elles, donc aucune ne sonne faux à côté d'une autre. Beaucoup de musiques du monde s'en servent.
- **Comment change-t-on d'octave ?** En doublant la fréquence. DO vaut 262 Hz, puis 523 Hz, puis 1046 Hz.
- **Pourquoi le son n'hésite-t-il pas entre deux notes ?** Une main bouge toujours un peu. Pour changer de note, elle doit dépasser la limite d'un centimètre : c'est `MARGE`. Mettre `MARGE` à 0 pour entendre la différence.
- **Pourquoi ignorer deux mesures manquées ?** Le capteur perd parfois la main pendant un instant. Couper le son à chaque fois le ferait hacher.

**Défi** : changer la gamme pour DO, RE, FA, SOL, LA. Le FA vaut 349,2 Hz.

<details>
<summary>Une solution</summary>

Remplacer la ligne `NOTES` :

```python norun
NOTES = [('DO', 261.6), ('RE', 293.7), ('FA', 349.2), ('SOL', 392), ('LA', 440)]
```

</details>

**Dossier** : <LienSample id="projets/instrument-air" />.

**Voir aussi** : [Un thérémine](/docs/software/micropython/projets/musique/theremine), où le son glisse au lieu de sauter d'une note à l'autre.

**En Arduino** : [Un instrument à air](/docs/software/arduino/projets/musique/instrument-air).

**Pour comprendre** : [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer) et [Orientation et chute](/docs/software/micropython/explorer/mouvement/orientation).
