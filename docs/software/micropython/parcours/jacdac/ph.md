---
title: 'Le capteur de pH Jacdac'
sidebar_label: 'pH'
sidebar_position: 17
description: 'Le module Jacdac pH Sensor sur la carte STeaMi en MicroPython : mesurer si un liquide est acide, neutre ou basique.'
---

<!-- cspell:ignore Jacdac jacdac mpremote -->

# Le capteur de pH Jacdac

![Deux personnages comparent trois verres, rouge à côté d'un citron, vert, et violet à côté d'un savon ; l'un trempe une sonde dans le verre rouge](/img/software/jacdac/jacdac-ph-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](./index.md#installer) d'abord.

:::

Le jus de citron pique la langue, l'eau savonneuse glisse entre les doigts : l'un est acide, l'autre est basique. Pour un liquide inconnu, goûter ou toucher serait dangereux. Le pH donne la réponse par un nombre, de 0 à 14.

Le module pH Sensor de Forward Education mesure ce nombre avec une sonde, qui se branche sur sa prise ronde et trempe dans le liquide.

<PhotosJacdac modules={['ph-sensor']} />

:::warning Choisir des liquides sans danger

- Essayer avec de l'eau, du jus de citron ou de l'eau savonneuse. Pas de produit ménager : l'eau de Javel mélangée à un acide dégage un gaz toxique.
- Seul le bout de la sonde va dans le liquide. Le module, sa prise et la carte restent au sec.
- Le bout de la sonde est souvent en verre fin : ne pas le cogner, ni s'en servir pour remuer.

:::

## Le programme

Ce programme affiche le pH chaque seconde.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-ph/main.py

```

**Dossier** : <LienSample id="communication/jacdac-ph" />.

## Essayer

[![La carte et le module pH, avec sa sonde, sont reliés par un câble. Trois exemples : pH 2,4 dans du jus de citron, 7 dans de l'eau, 9,5 dans de l'eau savonneuse. Sur l'échelle de 0 à 14, l'acide est à gauche, le neutre au milieu, le basique à droite](/img/diagrams/module-ph.svg)](pathname:///img/diagrams/module-ph.svg)

Préparer trois verres : de l'eau du robinet, de l'eau avec du jus de citron, de l'eau avec un peu de savon. Avant de mesurer, les ranger du plus acide au plus basique.

1. Brancher la sonde sur le module et le module sur le connecteur Jacdac de la carte, puis lancer le programme. Tremper le bout de la sonde dans l'eau du robinet. Attendre que la valeur affichée dans la console ne bouge plus : elle est proche de 7.
2. Rincer le bout de la sonde à l'eau, puis le tremper dans l'eau citronnée. La valeur descend nettement sous 7.
3. Rincer encore, puis passer à l'eau savonneuse. La valeur monte au-dessus de 7.
4. Rincer, puis mesurer de nouveau l'eau citronnée après y avoir versé un peu d'eau. La valeur remonte légèrement : le mélange est moins acide.
5. Comparer les mesures avec le classement prévu au départ.

## Comment ça marche

`ph()` renvoie un nombre de 0 à 14 :

| pH         | Le liquide est |
| ---------- | -------------- |
| moins de 7 | acide          |
| 7          | neutre         |
| plus de 7  | basique        |

Un écart de 1 est grand : un liquide de pH 3 est dix fois plus acide qu'un liquide de pH 4.

La première lecture du programme dure près d'une seconde : la bibliothèque cherche les modules branchés, puis réveille le capteur.

## Vérifier la sonde

Une sonde de pH se dérègle avec le temps, et la bibliothèque ne corrige pas ses mesures. Avant une expérience, la tremper dans une solution étalon, un liquide dont le pH est écrit sur le flacon, par exemple 7 puis 4. Noter l'écart entre la valeur affichée et celle du flacon : il dit à combien près croire les mesures suivantes. Pour ranger et entretenir la sonde, suivre sa notice.

## Méthodes

| Méthode              | Rôle                                                                                                                                      |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `PhSensor(number=0)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `ph()`               | le pH du liquide, de 0 (très acide) à 14 (très basique)                                                                                   |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `nan` et le programme continue (voir [Module absent](./index.md#module-absent)).
