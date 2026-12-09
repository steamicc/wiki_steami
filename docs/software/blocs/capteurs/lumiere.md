---
title: Lumière, couleur et gestes
sidebar_position: 5
description: Mesurer la lumière et la couleur, et détecter les gestes, avec les blocs de la carte STeaMi V1a et V1b.
---

# Lumière, couleur et gestes (V1a et V1b)

Le capteur de lumière, de couleur et de gestes n'existe que sur les V1a et V1b. Sur une V1c, ces blocs ne mesurent rien : la lumière et la couleur valent 0, et la console l'explique une fois. Voir [Reconnaître la carte](../carte.md).

| Bloc (Capteurs › STeaMi)                 | Ce qu'il donne                                   |
| ---------------------------------------- | ------------------------------------------------ |
| **lumière ambiante**                     | une valeur qui grandit avec la lumière           |
| **canal de couleur rouge / vert / bleu** | la part de chaque couleur dans la lumière reçue  |
| **geste détecté**                        | le dernier geste de la main au-dessus du capteur |

## Mesurer la lumière et la couleur

<Blocs sample="lumiere/couleur" alt="Programme en blocs : répéter indéfiniment, écrire la lumière ambiante dans la console, écrire le canal de couleur rouge dans la console, attendre 1 seconde" />

## Détecter les gestes

<Blocs sample="lumiere/gestes" alt="Programme en blocs : répéter indéfiniment effacer l'écran, dessiner en titre le geste détecté, actualiser l'écran" />

## Avec le pilote APDS-9960

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote APDS-9960 donne accès à ce qu'elle ne propose pas, comme la proximité infrarouge et les réglages du capteur. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote APDS-9960](../../micropython/capteurs/lumiere.md#avec-le-pilote-apds-9960).

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/lumiere.md) et [en Arduino](../../arduino/capteurs/lumiere.md).
- [Lumière, couleur et gestes en MicroPython](../../micropython/capteurs/lumiere.md) : les valeurs des gestes et le pilote APDS-9960.
