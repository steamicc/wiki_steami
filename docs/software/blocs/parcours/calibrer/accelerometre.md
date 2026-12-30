---
title: Calibrer l'accéléromètre
sidebar_position: 1
description: "Poser la carte à plat et corriger l'écart à la pesanteur."
---

<!-- cspell:ignore activites projets -->

# Calibrer l'accéléromètre

Comparer l'accéléromètre à la pesanteur, corriger son décalage, puis vérifier : c'est la [démarche](/docs/software/blocs/parcours/calibrer#demarche) commune aux quatre capteurs. Le programme des élèves n'écrit rien sur la carte : la correction disparaît quand il s'arrête (voir [Calibrer les capteurs](/docs/software/blocs/parcours/calibrer)).

**Ce que mesure le capteur** : l'accéléromètre mesure l'accélération selon trois axes, en g (1 g ≈ 9,81 m/s²). Immobile, il mesure la pesanteur.

**Pourquoi il se trompe** : chaque axe a un petit décalage, de quelques centièmes de g, qui vient du composant lui-même et de son montage sur la carte.

**La référence** : la pesanteur. Posée à plat sur une table horizontale, écran vers le haut, la carte devrait mesurer −1 g sur l'axe z, car la pesanteur tire vers le bas, à travers l'écran. La variable `reference` vaut donc −1.

![La carte vue de côté dans trois positions. À plat, écran vers le haut, l’axe z doit donner −1 g : c’est la mesure de départ. Sur un bord, 0 g ; écran vers le bas, +1 g : ces positions servent à vérifier. Exemple de calcul : une mesure de −0,97 g pour une référence de −1,00 g donne un écart de +0,03 g ; la mesure corrigée vaut −1,00 g.](/img/diagrams/parcours-calibrer-accelerometre.svg)

**Matériel** : une carte, V1a, V1b ou V1c, et une table bien horizontale ; un niveau à bulle, ou l'application niveau d'un téléphone, aide à le vérifier.

## Mesurer à plat {#accelerometre-mesurer}

Assembler le programme, l'envoyer à la carte, poser la carte à plat, écran vers le haut, puis appuyer sur **A** sans toucher la carte. Le programme fait la moyenne de 50 mesures de l'axe z, en une seconde environ.

<Blocs sample="activites/calibration-accelerometre" alt="Programme en blocs : au démarrage, reference vaut -1 et ecart 0 ; répéter indéfiniment, mesure reçoit l'accélération z ; si le bouton A a été appuyé, somme reçoit 0, répéter 50 fois ajouter à somme l'accélération z et attendre 20 millisecondes, puis ecart reçoit somme divisée par 50 moins reference ; effacer l'écran, afficher le titre Axe z, afficher la valeur mesure moins ecart arrondie à 2 décimales en g, attendre 200 millisecondes" altMakecode="Programme en blocs : au démarrage, reference vaut -1 et ecart 0 ; quand le bouton A est appuyé, somme reçoit 0, répéter 50 fois ajouter à somme l'accélération z et attendre 20 millisecondes, puis ecart reçoit somme divisée par 50 moins reference ; répéter indéfiniment : mesure reçoit l'accélération z, effacer l'écran, afficher le titre Axe z, afficher la valeur mesure moins ecart arrondie à 2 décimales en g, attendre 200 millisecondes" />

## Corriger la mesure {#accelerometre-corriger}

Après l'appui sur **A**, l'écran affiche l'accélération corrigée, mesure − écart. Carte toujours à plat, elle doit valoir −1,00 g. Un nouvel appui sur **A** refait la mesure, par exemple après avoir mieux calé la carte.

## Vérifier dans une autre position {#accelerometre-verifier}

Retourner la carte, écran vers le bas : la valeur corrigée doit être proche de +1 g. Poser la carte sur un de ses bords : elle doit être proche de 0. Si la carte était penchée pendant la mesure, l'écart contient cette pente, et la vérification le montre.

:::tip Au lycée

Avec la mesure de z écran vers le haut et celle écran vers le bas, deux points de référence (−1 g et +1 g) donnent le gain et le décalage de l'axe z. Un gain proche de 1 montre que la sensibilité du capteur est juste et que seul son décalage compte. Le [programme MicroPython](/docs/software/micropython/parcours/calibrer/accelerometre) fait ce calcul, avec le bouton **B**.

:::

## Enregistrer la calibration de l'accéléromètre {#accelerometre-enseignant}

Pour l'enseignant : aucun bloc n'enregistre la calibration de l'accéléromètre. L'outil MicroPython `calibrate_accelerometer.py` le fait, carte à plat écran vers le haut, et le bloc <Selon vittascience="[ISM330DL] accélération X / Y / Z" makecode="accélération … (g)" /> applique ensuite la correction de lui-même : voir [Enregistrer la calibration de l'accéléromètre](/docs/software/micropython/parcours/calibrer/accelerometre#accelerometre-enseignant).
