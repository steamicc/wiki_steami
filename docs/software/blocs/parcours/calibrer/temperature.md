---
title: Calibrer la température
sidebar_position: 2
description: "Corriger l'échauffement de la carte avec un thermomètre."
---

<!-- cspell:ignore activites projets -->

# Calibrer la température

Comparer la température de la carte à celle d'un thermomètre, corriger l'écart, puis vérifier : c'est la [démarche](/docs/software/blocs/parcours/calibrer#demarche) commune aux quatre capteurs. Le programme des élèves n'écrit rien sur la carte : la correction disparaît quand il s'arrête (voir [Calibrer les capteurs](/docs/software/blocs/parcours/calibrer)).

**Ce que mesure le capteur** : le capteur de température de la carte, en °C.

**Pourquoi il se trompe** : le composant a son propre décalage, mais surtout **la carte chauffe**. Le processeur, l'écran et la radio dégagent de la chaleur, et le capteur mesure la température de la carte, plus chaude que l'air. Sur une V1c de l'équipe, l'écart mesuré était d'environ 4,7 °C, et de 5,3 °C avec la radio Bluetooth en écoute continue : c'est un ordre de grandeur, qui change d'une carte et d'une utilisation à l'autre.

**La référence** : un thermomètre posé à côté de la carte.

![La carte, qui chauffe, affiche 27,8 °C ; à côté d’elle, un thermomètre indique 23,1 °C. L’écart est de 4,7 °C. Retiré à chaque mesure, il ramène la valeur corrigée à 23,1 °C, celle de l’air.](/img/diagrams/parcours-calibrer-temperature.svg)

**Matériel** : une carte, V1a, V1b ou V1c, et un thermomètre. Laisser la carte, programme lancé, et le thermomètre une dizaine de minutes côte à côte, loin d'une main, d'une lampe, d'une fenêtre au soleil ou d'un ordinateur, avant de mesurer.

## Mesurer à côté d'un thermomètre {#temperature-mesurer}

Envoyer le programme à la carte : l'écran affiche la température mesurée. Attendre qu'elle ne bouge plus, puis lire le thermomètre, écrire sa valeur dans le bloc <Selon vittascience="affecter à reference" makecode="définir reference à" /> (23,1 °C dans l'exemple) et envoyer de nouveau le programme. Attendre que la mesure se stabilise encore, puis appuyer sur **A** : le programme fait la moyenne de 10 mesures, en 5 secondes.

<Blocs sample="activites/calibration-temperature" alt="Programme en blocs : au démarrage, reference vaut 23.1 et ecart 0 ; répéter indéfiniment, mesure reçoit la température ; si le bouton A a été appuyé, somme reçoit 0, répéter 10 fois ajouter à somme la température et attendre 500 millisecondes, puis ecart reçoit somme divisée par 10 moins reference ; effacer l'écran, afficher le titre Température, afficher la valeur mesure moins ecart arrondie à 1 décimale en C, attendre 1 seconde" altMakecode="Programme en blocs : au démarrage, reference vaut 23.1 et ecart 0 ; quand le bouton A est appuyé, somme reçoit 0, répéter 10 fois ajouter à somme la température et attendre 500 millisecondes, puis ecart reçoit somme divisée par 10 moins reference ; répéter indéfiniment : mesure reçoit la température, effacer l'écran, afficher le titre Température, afficher la valeur mesure moins ecart arrondie à 1 décimale en C, attendre 1 seconde" />

## Corriger la température {#temperature-corriger}

Après l'appui sur **A**, l'écran affiche la température corrigée, mesure − écart. Elle suit le thermomètre.

L'écart trouvé contient l'échauffement de la carte : il ne vaut que pour la même utilisation, écran allumé et même alimentation. Une carte qui affiche autre chose, ou qui écoute la radio en continu, chauffe différemment.

## Vérifier sur la durée {#temperature-verifier}

Laisser le programme tourner, puis comparer de nouveau la valeur corrigée au thermomètre après un changement de température de la salle (aération, chauffage). Un écart qui revient montre que la correction ne dépend pas seulement d'un décalage : c'est l'objet de l'encart lycée.

:::tip Au lycée

Placer ensuite la carte et le thermomètre dans un lieu nettement plus chaud ou plus froid, au moins 5 °C d'écart, et noter un second couple (mesure, référence). Les deux points donnent le gain et le décalage, à calculer à la main ou avec des blocs de calcul. Le [programme MicroPython](/docs/software/micropython/parcours/calibrer/temperature) fait ce calcul et refuse deux points trop proches.

:::

## Enregistrer la correction de la température {#temperature-enseignant}

Pour l'enseignant : aucun bloc n'enregistre la correction de la température. Le programme MicroPython de l'enseignant le fait, après confirmation, et le bloc <Selon vittascience="[BME280] température" makecode="température (°C)" /> applique ensuite la correction de lui-même : voir [Enregistrer la correction de la température](/docs/software/micropython/parcours/calibrer/temperature#temperature-enseignant).
