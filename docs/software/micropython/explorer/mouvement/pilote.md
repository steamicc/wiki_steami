---
title: Avec le pilote ISM330DL
sidebar_position: 4
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

<!-- cspell:ignore activites projets -->

# Avec le pilote ISM330DL

Le pilote ISM330DL lit le capteur directement, sans passer par `Accelerometer` ni `Gyroscope`. Ce programme écrit deux fois par seconde l'accélération, la vitesse de rotation et la température du capteur.

Le programme de cette page vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](/docs/software/micropython/reference/capteurs#aller-plus-loin--les-pilotes)).

```python file=.external/micropython-steami-lib/lib/ism330dl/examples/basic_read.py

```

Le pilote règle l'accéléromètre sur ±2 g et le gyroscope sur ±250 °/s ; `configure_accel()` et `configure_gyro()` changent ces plages. `orientation()` renvoie la position de la carte en texte, par exemple `"SCREEN_UP"` posée à plat, écran vers le haut : c'est elle que lit `Accelerometer.orientation()`.

Trois projets s'en servent : [Le niveau à bulle](/docs/software/micropython/projets/instruments/spirit-level), [Le labyrinthe à incliner](/docs/software/micropython/projets/jeux/maze-game) et [Les blocs qui tombent](/docs/software/micropython/projets/jeux/falling-blocks). Tous les trois lisent l'inclinaison de la carte.

Exemples à essayer sur la carte : [Exemples ISM330DL](/docs/software/micropython/reference/exemples/ism330dl).
