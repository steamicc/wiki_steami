---
title: 'Lecteur de code à barres'
sidebar_label: 'Code à barres'
sidebar_position: 37
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : une bille lit un nombre de 0 à 15 dessiné en barres noires sur une feuille.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot Haptic -->

# Lecteur de code à barres

![Un personnage fait passer une bille devant une grande feuille de barres noires, fines et larges ; un autre attend à la caisse](/img/software/jacdac/demo-code-barres-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

La bille du capteur de ligne roule sur des barres noires et la carte affiche le nombre qu'elles codent, de 0 à 15. L'anneau montre ce nombre en binaire : vert pour 1, bleu pour 0. Si la lecture est mauvaise, l'écran affiche « Relire » et l'anneau devient rouge.

<video src="/img/software/jacdac/code-barres.webm" poster="/img/software/jacdac/code-barres.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la bille traverse sept barres noires, puis l'écran affiche le nombre 5 et l'anneau 0101 en vert et bleu"></video>

:::note Essayé avec des modules simulés

Les essais avec les vrais modules restent à faire : des réglages peuvent encore changer.

:::

## Matériel

- [capteur de ligne](../ligne.md) (Line Sensor) ;
- [anneau de LED](../anneau.md) (LED Lights) ;
- une feuille et un feutre noir, ou le modèle à imprimer.

## Dessiner un code {#dessiner}

Un code a sept barres noires, séparées par des blancs de 1 cm. Une barre étroite (1 cm) vaut 0, une barre large (3 cm) vaut 1 :

1. une barre étroite de départ ;
2. quatre barres pour le nombre en binaire, le bit de poids fort d'abord ;
3. une barre de parité : large ou étroite, pour que le nombre de barres larges soit pair parmi ces cinq barres ;
4. une barre large de fin.

Le nombre 5 s'écrit 0101 en binaire. Il a déjà deux barres larges, donc la parité est étroite :

![Code à barres du nombre 5, de gauche à droite : barre étroite de départ, étroite, large, étroite, large, étroite de parité, large de fin](/img/software/jacdac/code-barres-5.svg)

[Ouvrir le modèle](pathname:///img/software/jacdac/code-barres-5.svg) et l'imprimer à 100 %, sur une feuille en largeur. Laisser au moins 2 cm de blanc avant la première barre et après la dernière.

Pour lire, poser la bille sur le blanc du départ et attendre le petit bip. Rouler ensuite lentement, à environ 3 cm par seconde, jusqu'au blanc de l'autre côté.

## Montage

[![La carte, le capteur de ligne et l'anneau de LED sont sur un même câble. Poser la bille sur le blanc et attendre un bip, rouler sur les barres, puis lire le résultat : le nombre 5 en vert, avec 0101 sur l'anneau, ou Relire en rouge](/img/diagrams/jacdac-code-barres.svg)](pathname:///img/diagrams/jacdac-code-barres.svg)

1. Brancher les deux modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Préparer la feuille du nombre 5 (voir [Dessiner un code](#dessiner)) et la fixer à plat avec du ruban adhésif.
3. Lancer le programme. L'écran affiche « Rouler lentement » et l'anneau est éteint. Si l'écran affiche « Module absent », vérifier le câble du capteur de ligne.

## Essayer

1. Placer la bille à gauche des barres et ne plus bouger : le petit bip vient au bout de 1 seconde.
2. Traverser les sept barres, tout droit et sans s'arrêter. Deux bips aigus : l'écran affiche 5 et « 0101 ».
3. Comparer avec l'anneau : ses quatre premières LED sont bleue, verte, bleue, verte. Les autres restent éteintes.
4. Soulever la bille dès que le résultat s'affiche, la placer cette fois à droite des barres et attendre un nouveau bip. Rouler vers la gauche : l'écran affiche « Relire », l'anneau devient rouge et un bip grave retentit.
5. Dessiner un autre nombre et le faire lire à quelqu'un qui ne le connaît pas.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-code-barres/main.py

```

**Dossier** : <LienSample id="communication/jacdac-code-barres" />.

## Comment ça marche

- `decoder()` compare chaque barre aux blancs voisins : elle est large si elle dure plus de deux fois plus longtemps. La vitesse peut donc changer un peu en route.
- La parité détecte une barre mal lue : le nombre de barres larges devient impair. Deux erreurs à la fois lui échappent.
- Le code commence par une barre étroite et finit par une large. Lu à l'envers, il est refusé.
- Il faut passer sous 40 % de lumière pour entrer dans une barre et au-dessus de 60 % pour en sortir. Un gris au bord d'une barre ne compte pas deux fois.
- Une lecture est abandonnée si la bille reste plus de 2 secondes sur un blanc.
- Le bloc `finally` éteint l'anneau quand le programme s'arrête.

## Pour aller plus loin

- Dessiner les codes de 9 et de 12, puis vérifier la parité à la main avant de les lire.
- Associer un objet à chaque nombre et afficher son nom, comme à la caisse d'un magasin.
