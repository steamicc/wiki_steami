---
title: Afficher la température à l'écran
sidebar_position: 5
description: "Une mesure sur l'écran rond."
---

# Afficher la température à l'écran

[Écrire à l'écran](/docs/software/micropython/apprendre/premiers-programmes/texte) montre comment placer un texte. Ici, le texte est une mesure, et il change.

Chaque seconde, ce programme efface l'écran, dessine le titre « Bonjour » et la température au centre, puis l'écrit dans la console. Poser un doigt sur le capteur : la valeur monte.

```python file=.external/micropython-steami-sample/examples/carte/premier-programme/main.py simuler consigne="Faire glisser Température : l'écran suit, une fois par seconde."

```

**Dossier** : <LienSample id="carte/premier-programme" />.

![Écran rond de 240 pixels d'une V1c : Bonjour en haut, 26.4 °C au centre](/img/software/blocs/premier-programme-v1c.webp)

Trois lignes vont toujours ensemble : `clear()` efface l'image, les fonctions comme `title()` et `value()` y dessinent, puis `show()` l'envoie à l'écran. Sans `clear()`, les chiffres se superposent d'un tour à l'autre. Sans `show()`, rien n'apparaît.

Pour aller plus loin, [Écran](/docs/software/micropython/explorer/ecran) présente les formes, les couleurs et les affichages tout prêts.

La page [Un thermomètre très lisible](/docs/software/micropython/apprendre/mesurer/thermometre) ajoute une jauge et un message de confort.

**La suite** : [Bases de Python](/docs/software/micropython/apprendre/bases)
