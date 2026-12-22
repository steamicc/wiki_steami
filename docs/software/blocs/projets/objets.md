---
title: Objets et animations
sidebar_position: 4
description: "Une lampe qui s'allume en tapant dans les mains, en blocs, pour la carte STeaMi."
---

<!-- cspell:ignore activites projets -->

# Objets et animations

La carte devient un objet qui réagit à ce qui l'entoure. Le programme téléversé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Ce que fait Téléverser](../outils/fonctionnement.md#ce-que-fait-téléverser)).

## Interrupteur à claquement {#clap-led}

Chaque claquement de mains allume ou éteint la LED bleue. Le microphone mesure le son sur des fenêtres courtes de 10 ms : un claquement, son fort de quelques millisecondes, ressort du bruit de fond. Une fenêtre plus forte que 80 dB SPL compte comme un claquement. Ensuite, le programme ignore le son pendant 300 ms, pour que l'écho du même claquement ne compte pas deux fois. L'écran montre ON ou OFF et le nombre de claquements.

**Matériel** : une carte.

<Blocs sample="activites/clap-led" alt="Programme en blocs : au démarrage, éteindre la LED bleue, démarrer le microphone et, sans microphone, afficher CLAQUEMENTS et Pas de micro puis attendre sans fin ; régler la fenêtre de mesure à 10 millisecondes ; consigne vaut Applaudir sur un petit écran et Taper des mains sinon ; une fonction dessiner qui efface l'écran, dessine le titre CLAQUEMENTS, la valeur ON en bleu ou OFF en gris selon l'état de la LED, le sous-titre Nombre : et le nombre de claquements puis la consigne, et actualise l'écran ; allumee vaut faux et claquements 0 ; dessiner, écrire Taper des mains près de la carte. dans la console ; répéter indéfiniment, si une fenêtre de mesure est finie et que le son dépasse 80 dB SPL, noter l'instant, ajouter 1 aux claquements, inverser allumee, allumer ou éteindre la LED bleue, écrire dans la console le numéro du claquement et l'état de la LED, dessiner, attendre que 300 ms se soient écoulées depuis l'instant noté, lire le niveau pour oublier la fenêtre de l'écho ; attendre 1 milliseconde" />

Un claquement de mains près de la carte allume la LED bleue, le suivant l'éteint. Dans une pièce bruyante, monter le seuil de 80 dB SPL ; pour un claquement lointain, le baisser. Il doit rester bien au-dessus du niveau de la pièce, que montre le [sonomètre](./instruments.md#sound-meter).

**Différences avec MicroPython** : le programme est le même. Voir l'[interrupteur à claquement en MicroPython](../../micropython/projets/objets.md#clap-led).

## Voir aussi

- La même page [en MicroPython](../../micropython/projets/objets.md) et [en Arduino](../../arduino/projets/objets.md).
