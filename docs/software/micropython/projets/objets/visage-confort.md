---
title: Un visage pour le confort
sidebar_position: 2.5
description: 'Content, triste ou en colère : la carte dit si la pièce est agréable.'
---

<!-- cspell:ignore activites projets -->

# Un visage pour le confort

Fait-il bon dans la pièce ? La carte mesure la température et l'humidité, et un visage donne la réponse.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, montre le visage dans la page.

## Essayer

[![Un graphique de la température et de l'humidité. Sous 15 °C, froid, visage triste ; au-dessus de 30 °C, chaud, visage en colère. Entre les deux : humide au-dessus de 75 %, sec sous 25 %, idéal et content de 18 à 26 °C et de 40 à 60 %, correct et neutre ailleurs](/img/diagrams/projet-visage-confort.svg)](pathname:///img/diagrams/projet-visage-confort.svg)

1. Lancer le programme et poser la carte sur une table, loin d'un radiateur et du soleil.
2. Attendre une dizaine de minutes que la carte soit chaude, puis lire la température et l'humidité sous le visage.
3. Souffler doucement sur la carte : l'humidité monte et le visage change.
4. Emporter la carte, sur sa batterie, dans une autre pièce ou dehors, et comparer.

## À l'écran

<video src="/img/software/micropython/projets/visage-confort-video.webm" poster="/img/software/micropython/projets/visage-confort-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : un visage vert et content, puis rouge et en colère quand l'air devient humide, bleu et triste quand il fait froid, rouge quand il fait chaud, et jaune et neutre entre les deux"></video>

En haut, le mot qui résume ; au centre, le visage ; en bas, la température et l'humidité de la pièce.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/visage-confort/main.py simuler consigne="Régler la Température et l'Humidité : le visage change. L'écran indique 4,7 °C de moins que le réglage."

```

## Comprendre le programme

- **Pourquoi retirer 4,7 °C ?** La carte chauffe en fonctionnant, et son capteur avec elle : il indique plus que l'air de la pièce. `ECART` corrige cette différence. Elle change un peu d'une carte à l'autre : pour la régler, poser un thermomètre à côté.
- **Pourquoi augmenter l'humidité ?** L'air chaud peut contenir plus de vapeur d'eau que l'air froid. Réchauffé par la carte, le même air paraît donc plus sec : environ 7 % de moins par degré.
- **L'ordre des questions compte-t-il ?** Oui. Le programme s'arrête à la première réponse vraie. S'il fait 35 °C et très humide, il écrit CHAUD et ne regarde pas l'humidité.
- **Ces limites sont-elles exactes ?** Non, ce sont des repères. Le confort dépend aussi des vêtements, de l'activité et des courants d'air. Les changer pour qu'elles correspondent à sa classe fait partie du jeu.

**Défi** : allumer la LED verte quand tout est idéal.

<details>
<summary>Une solution</summary>

Importer `Led` et créer la LED avec les autres objets, puis ajouter trois lignes à la fin de `afficher()` :

```python norun
from steami import Humidity, Led, Screen, Temperature

led = Led()
```

```python norun
    led.off()
    if mot == 'IDEAL':
        led.on(Led.GREEN)
```

</details>

**Dossier** : <LienSample id="projets/visage-confort" />.

**En Arduino** : [Un visage pour le confort](/docs/software/arduino/projets/objets/visage-confort).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer).
