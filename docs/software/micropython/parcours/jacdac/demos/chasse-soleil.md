---
title: 'Chasse au soleil'
sidebar_label: 'Chasse au soleil'
sidebar_position: 25
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : trouver la direction la plus lumineuse pour un panneau solaire.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar -->

# Chasse au soleil

![Un personnage oriente un petit panneau solaire ; un autre lui montre le soleil](/img/software/jacdac/demo-chasse-soleil-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Où orienter un panneau solaire ? Tourner lentement le module dans toutes les directions : l'écran montre la lumière reçue et garde le record. La jauge est verte tant que la mesure reste à 3 points ou moins du record, et jaune sinon : après un tour complet, elle ne redevient verte que dans la meilleure direction. Le bouton A efface le record, pour recommencer à une autre heure ou dans une autre pièce.

<video src="/img/software/jacdac/chasse-soleil.webm" poster="/img/software/jacdac/chasse-soleil.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : le module fait un tour complet, puis revient vers le soleil et la jauge redevient verte"></video>

## Matériel

- [capteur solaire](../soleil.md) (Solar Sensor).

:::warning Protéger ses yeux

Ne jamais regarder le soleil en face : c'est l'écran qu'il faut regarder.

:::

## Montage

[![Le capteur solaire est branché sur la carte. Au départ, la jauge est verte et le record vaut la première mesure. Face à la lumière, le record monte. Plus loin, la jauge devient jaune et le record reste. De retour face à la lumière, elle redevient verte](/img/diagrams/jacdac-chasse-soleil.svg)](pathname:///img/diagrams/jacdac-chasse-soleil.svg)

1. Brancher le capteur solaire sur le connecteur Jacdac de la carte.
2. S'installer près d'une fenêtre, ou dans une pièce éclairée par une seule lampe.
3. Poser la carte, écran visible, et tenir le module à la main.

## Essayer

1. Lancer le programme. L'écran affiche la lumière et « Record », avec la même valeur ou presque. La jauge est verte.
2. Tourner lentement le module. Quand il reçoit plus de lumière, le record monte. Quand il en reçoit moins, le record reste et la jauge devient jaune.
3. Finir le tour, puis revenir en arrière en regardant l'écran. S'arrêter quand la jauge redevient verte : le module est dans la meilleure direction.
4. Cacher le module avec la main : la lumière baisse, la jauge devient jaune et le record ne change pas.
5. Changer de place et appuyer sur le bouton A : le record est effacé et la chasse recommence.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-chasse-soleil/main.py

```

**Dossier** : <LienSample id="communication/jacdac-chasse-soleil" />.

## Comment ça marche

- `nouveau_record()` garde la plus grande des deux valeurs. Une mesure `nan`, quand le module est débranché, ne change rien : aucune comparaison avec `nan` n'est vraie.
- `bonne_direction()` accepte 3 points d'écart avec le record : la lumière varie un peu, même sans bouger le module.
- `gauge()` dessine la mesure sous forme d'arc.

## Pour aller plus loin

- Refaire la chasse le matin, à midi et le soir, et comparer les directions trouvées.
- Noter la lumière tous les 30 degrés et tracer la courbe.
