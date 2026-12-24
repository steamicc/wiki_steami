---
title: Sonomètre
sidebar_position: 8
description: 'Le niveau sonore sur une jauge verte, jaune ou rouge.'
---

<!-- cspell:ignore activites projets -->

# Sonomètre

Mesurer le bruit autour de soi : dans la classe, dans la cour, pendant une récréation.

**Matériel** : la carte seule.

## Essayer

[![La jauge va de 30 à 100 dB. Elle est verte jusqu'à 60 dB, jaune de 60 à 80 dB et rouge au-delà](/img/diagrams/projet-sonometre.svg)](pathname:///img/diagrams/projet-sonometre.svg)

1. Faire silence et lire le niveau de la pièce.
2. Parler normalement, puis plus fort : la jauge monte et change de couleur.
3. Taper dans ses mains, puis lire le maximum en bas de l'écran.
4. Comparer plusieurs endroits. Redémarrer le programme pour remettre le maximum à zéro.

## À l'écran

<video src="/img/software/micropython/projets/sound-meter-video.webm" poster="/img/software/micropython/projets/sound-meter-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le bruit augmente et la jauge passe du vert au jaune, puis au rouge ; quand il baisse, le maximum reste écrit en bas"></video>

Au centre, le niveau du bruit en décibels (dB). Tout autour, une jauge verte, jaune ou rouge. En bas, le niveau le plus fort depuis le départ. Sur une V1a ou une V1b, les couleurs sont des gris.

## Le programme

<Blocs sample="activites/sound-meter" alt="Programme en blocs : au démarrage, démarrer le microphone et, sans microphone, afficher SONOMÈTRE et Pas de micro puis attendre sans fin ; régler la fenêtre de mesure à 200 millisecondes ; écrire dans la console le nom de la puce ; une fonction couleur qui renvoie rouge à partir de 80, jaune à partir de 60, sinon vert ; une fonction dessiner qui efface l'écran, dessine une jauge de 30 à 100 de la couleur du niveau, le titre SON, la valeur du niveau arrondie en dB SPL (ou -- quand le niveau est indisponible) et le sous-titre max avec le niveau le plus fort ; le_plus_fort vaut 0 ; répéter indéfiniment, si une nouvelle fenêtre de mesure est finie, db reçoit le niveau, le_plus_fort garde le plus grand niveau, écrire les deux dans la console, dessiner ; attendre 10 millisecondes" />

## Comprendre le programme

- **Que mesure la carte ?** Le microphone écoute pendant 0,2 seconde, puis donne le niveau moyen du bruit. La carte recommence aussitôt : cinq mesures par seconde.
- **Le nombre est-il exact ?** Non, c'est une estimation, faite sans étalonnage. Elle convient pour comparer deux endroits, pas pour vérifier un règlement.
- **Quelles sont ses limites ?** Autour de 30 dB, le microphone n'entend plus que son propre bruit. Au-delà de 100 dB, il est dépassé et la jauge reste pleine.

**En MicroPython** : le programme est le même. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/sound-meter).

**Pour comprendre la mesure** : [Le niveau sonore](/docs/software/blocs/explorer/son/microphone/niveau).
