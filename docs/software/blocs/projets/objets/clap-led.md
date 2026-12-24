---
title: Interrupteur à claquement
sidebar_position: 7
description: "Taper dans les mains allume la LED, recommencer l'éteint."
---

<!-- cspell:ignore activites projets -->

# Interrupteur à claquement

Allumer et éteindre une lumière en tapant dans ses mains.

**Matériel** : la carte seule.

## Essayer

[![Un claquement dépasse 80 dB : la LED s'allume. Pendant 0,3 seconde, le bruit est ignoré : l'écho ne compte pas. Le claquement suivant éteint la LED](/img/diagrams/projet-claquement.svg)](pathname:///img/diagrams/projet-claquement.svg)

1. Taper une fois dans ses mains, près de la carte : la LED bleue s'allume.
2. Taper encore : elle s'éteint.
3. S'éloigner peu à peu. Jusqu'à quelle distance la carte entend-elle ?

## À l'écran

<video src="/img/software/micropython/projets/clap-led-video.webm" poster="/img/software/micropython/projets/clap-led-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : quatre claquements de mains ; à chacun, la LED bleue change d'état, ON ou OFF s'affiche et le nombre augmente"></video>

ON ou OFF, selon l'état de la LED, et le nombre de claquements entendus.

## Le programme

<Blocs sample="activites/clap-led" alt="Programme en blocs : au démarrage, éteindre la LED bleue, démarrer le microphone et, sans microphone, afficher CLAQUEMENTS et Pas de micro puis attendre sans fin ; régler la fenêtre de mesure à 10 millisecondes ; consigne vaut Applaudir sur un petit écran et Taper des mains sinon ; une fonction dessiner qui efface l'écran, dessine le titre CLAQUEMENTS, la valeur ON en bleu ou OFF en gris selon l'état de la LED, le sous-titre Nombre : et le nombre de claquements puis la consigne, et actualise l'écran ; allumee vaut faux et claquements 0 ; dessiner, écrire Taper des mains près de la carte. dans la console ; répéter indéfiniment, si une fenêtre de mesure est finie et que le son dépasse 80 dB SPL, noter l'instant, ajouter 1 aux claquements, inverser allumee, allumer ou éteindre la LED bleue, écrire dans la console le numéro du claquement et l'état de la LED, dessiner, attendre que 300 ms se soient écoulées depuis l'instant noté, lire le niveau pour oublier la fenêtre de l'écho ; attendre 1 milliseconde" />

## Comprendre le programme

- **Comment la carte reconnaît-elle un claquement ?** Elle mesure le bruit par tranches très courtes, de 10 millisecondes. Une tranche de plus de 80 dB compte comme un claquement.
- **Pourquoi ignorer le bruit ensuite ?** L'écho d'un claquement peut dépasser 80 dB lui aussi. Pendant 0,3 seconde, le bruit est ignoré : un claquement ne compte qu'une fois.
- **La LED change toute seule ?** La pièce est bruyante : augmenter le nombre 80. **Elle ne réagit pas ?** Se rapprocher, ou diminuer ce nombre.
- **Quel seuil choisir ?** Mesurer d'abord la pièce avec le [sonomètre](/docs/software/blocs/projets/instruments/sound-meter), puis prendre un nombre nettement plus grand.

**En MicroPython** : le programme est le même. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/clap-led).

**Pour comprendre** : [Le niveau sonore](/docs/software/blocs/explorer/son/microphone/niveau).
