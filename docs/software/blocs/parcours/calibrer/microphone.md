---
title: Calibrer le microphone
sidebar_position: 4
description: "Comparer le niveau à celui d'un sonomètre."
---

<!-- cspell:ignore activites projets -->

# Calibrer le microphone

Comparer le niveau du microphone à celui d'un sonomètre, corriger l'écart, puis vérifier : c'est la [démarche](/docs/software/blocs/parcours/calibrer#demarche) commune aux quatre capteurs. Le programme des élèves n'écrit rien sur la carte : la correction disparaît quand il s'arrête (voir [Calibrer les capteurs](/docs/software/blocs/parcours/calibrer)).

**Ce que mesure le capteur** : le microphone donne une estimation du niveau sonore, en dB SPL, calculée d'après la sensibilité de sa fiche technique, sans étalonnage (voir [Microphone](/docs/software/blocs/explorer/son/microphone)).

**Pourquoi il se trompe** : la sensibilité réelle d'un microphone s'écarte de quelques dB de celle de la fiche technique.

**La référence** : un sonomètre ; une application de téléphone suffit, souvent en dB(A).

![Un haut-parleur joue un son devant la carte et un sonomètre, posés l’un contre l’autre. La carte lit 86 dB en moyenne, le sonomètre 82 dB : l’écart est de 4 dB. Avec un son plus fort, la carte lit 96 dB et affiche 96 − 4 = 92 dB.](/img/diagrams/parcours-calibrer-microphone.svg)

**Matériel** : une carte, V1a, V1b ou V1c, un sonomètre et un haut-parleur qui joue un bruit filtré sur un tiers d'octave autour de 1 kHz (un générateur de bruit en ligne en produit). Autour de 1 kHz, la pondération A du sonomètre change ce son de moins de 1 dB. Éviter un son pur : les réflexions de la salle changent son niveau de plusieurs dB à quelques centimètres près. Le son doit dépasser d'au moins 15 dB le bruit de la salle, et le téléphone doit être tout contre le microphone de la carte.

## Mesurer un son de référence {#microphone-mesurer}

Jouer le son et lire le niveau du sonomètre, puis l'écrire dans le bloc <Selon vittascience="affecter à reference" makecode="définir reference à" /> (70 dB dans l'exemple) et envoyer le programme à la carte. Jouer de nouveau le même son, sans changer le volume, et appuyer sur **A** : le programme fait la moyenne de 25 mesures, en 5 secondes.

<Blocs sample="activites/calibration-microphone" alt="Programme en blocs : au démarrage, reference vaut 70 et ecart 0 ; répéter indéfiniment, mesure reçoit le niveau sonore ; si le bouton A a été appuyé, somme reçoit 0, répéter 25 fois ajouter à somme le niveau sonore et attendre 200 millisecondes, puis ecart reçoit somme divisée par 25 moins reference ; effacer l'écran, afficher le titre Son, afficher la valeur mesure moins ecart arrondie en dB, attendre 200 millisecondes" altMakecode="Programme en blocs : au démarrage, reference vaut 70 et ecart 0 ; quand le bouton A est appuyé, somme reçoit 0, répéter 25 fois ajouter à somme le niveau sonore et attendre 200 millisecondes, puis ecart reçoit somme divisée par 25 moins reference ; répéter indéfiniment : mesure reçoit le niveau sonore, effacer l'écran, afficher le titre Son, afficher la valeur mesure moins ecart arrondie en dB, attendre 200 millisecondes" />

## Corriger le niveau {#microphone-corriger}

Après l'appui sur **A**, l'écran affiche le niveau corrigé, mesure − écart. **A** refait la mesure.

## Vérifier avec un autre son {#microphone-verifier}

Changer le volume du haut-parleur, de 10 à 20 dB : le niveau corrigé doit suivre le sonomètre. Un son grave ou aigu s'en écarte davantage, à cause de la pondération A du sonomètre et de la réponse du microphone. Les niveaux restent des estimations : ils ne remplacent pas un sonomètre étalonné.

:::tip Au lycée

L'échelle des décibels est logarithmique : 20 dB de plus, c'est une pression acoustique 10 fois plus grande, et 6 dB de plus, à peu près 2 fois plus grande. Un écart constant en dB correspond donc à un facteur constant sur la pression : c'est bien un gain, que le logarithme transforme en décalage.

:::

## Enregistrer la calibration du microphone {#microphone-enseignant}

Pour l'enseignant : aucun bloc n'enregistre la calibration du microphone. L'outil MicroPython `calibrate_microphone.py` le fait, et le bloc <Selon vittascience="[IMP34DT05] niveau sonore (dB)" makecode="niveau sonore (dB)" /> applique ensuite la correction de lui-même : voir [Enregistrer la calibration du microphone](/docs/software/micropython/parcours/calibrer/microphone#microphone-enseignant).
