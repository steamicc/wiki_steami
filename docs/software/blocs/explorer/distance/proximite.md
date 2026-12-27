---
title: Détecter un objet proche
sidebar_position: 2
description: "Savoir si un objet est là, sans s'occuper de la distance."
---

<!-- cspell:ignore activites projets -->

# Détecter un objet proche

![Une porte coulissante s'ouvre devant un personnage qui arrive ; un autre lit sur un banc, plus loin](/img/software/explorer/distance-proximite-banniere.webp)

Ce programme allume la LED rouge quand un objet passe à moins de 10 cm du capteur, et l'éteint sinon :

<Blocs sample="distance/proximite" alt="Programme en blocs : répéter indéfiniment, si objet à moins de 100 mm, allumer la LED rouge, sinon éteindre la LED rouge, attendre 100 millisecondes" />

## Essayer

[![Main au-dessus du capteur : à 15 cm, la LED est éteinte ; à 5 cm, sous le seuil de 10 cm, la LED rouge est allumée](/img/diagrams/distance-proximite-led.svg)](pathname:///img/diagrams/distance-proximite-led.svg)

1. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Placer une main à environ 15 cm au-dessus : la LED reste éteinte.
2. Descendre la main à environ 5 cm : la LED rouge s'allume.
3. Remonter la main au-dessus de 10 cm : la LED s'éteint.
