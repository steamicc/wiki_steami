---
title: Instruments de mesure
sidebar_position: 2
description: 'Un sonomètre en blocs pour la carte STeaMi.'
---

<!-- cspell:ignore activites projets -->

# Instruments de mesure

La carte devient un instrument de mesure, avec son affichage sur l'écran rond. Le programme téléversé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Ce que fait Téléverser](../outils/fonctionnement.md#ce-que-fait-téléverser)).

## Sonomètre {#sound-meter}

Le microphone mesure le son sur des fenêtres de 200 ms. À chaque fenêtre, l'écran montre le niveau sur une jauge de 30 à 100 dB SPL, verte, jaune à partir de 60 dB puis rouge à partir de 80 dB, avec le niveau le plus fort depuis le départ. La console donne les deux valeurs à chaque fenêtre.

**Matériel** : une carte. Sur une V1a ou une V1b, les trois couleurs de la jauge deviennent des niveaux de gris.

<Blocs sample="activites/sound-meter" alt="Programme en blocs : au démarrage, démarrer le microphone et, sans microphone, afficher SONOMÈTRE et Pas de micro puis attendre sans fin ; régler la fenêtre de mesure à 200 millisecondes ; écrire dans la console le nom de la puce ; une fonction couleur qui renvoie rouge à partir de 80, jaune à partir de 60, sinon vert ; une fonction dessiner qui efface l'écran, dessine une jauge de 30 à 100 de la couleur du niveau, le titre SON, la valeur du niveau arrondie en dB SPL (ou -- quand le niveau est indisponible) et le sous-titre max avec le niveau le plus fort ; le_plus_fort vaut 0 ; répéter indéfiniment, si une nouvelle fenêtre de mesure est finie, db reçoit le niveau, le_plus_fort garde le plus grand niveau, écrire les deux dans la console, dessiner ; attendre 10 millisecondes" />

Parler, taper dans les mains ou jouer de la musique près de la carte : la jauge suit le bruit ambiant en une fenêtre et change de couleur avec lui. Au-dessus d'environ 100 dB SPL, le microphone sature au volume par défaut et la jauge reste pleine.

**Différences avec MicroPython** : le programme est le même. Voir le [sonomètre en MicroPython](../../micropython/projets/instruments.md#sound-meter).

## Voir aussi

- La même page [en MicroPython](../../micropython/projets/instruments.md) et [en Arduino](../../arduino/projets/instruments.md).
