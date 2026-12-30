---
title: Calibrer la boussole
sidebar_position: 3
description: 'Faire tourner la carte pour trouver le champ à retirer.'
---

<!-- cspell:ignore activites projets -->

# Calibrer la boussole

Trouver le champ propre de la carte en la faisant tourner, le retirer, puis vérifier le cap : c'est la [démarche](/docs/software/blocs/parcours/calibrer#demarche) commune aux quatre capteurs. Les programmes n'écrivent rien sur la carte, sauf si l'[enregistrement](#boussole-enseignant) est demandé (voir [Calibrer les capteurs](/docs/software/blocs/parcours/calibrer)).

**Ce que mesure le capteur** : le magnétomètre mesure le champ magnétique selon trois axes, en µT. La boussole en déduit le cap.

**Pourquoi il se trompe** : le magnétomètre mesure aussi le champ des pièces aimantées de la carte et de ses composants, qui tournent avec elle. Ce champ s'ajoute à celui de la Terre (de 25 à 65 µT selon le lieu), et il est souvent plus fort que lui : sans calibration, le cap est faux.

**La référence** : une propriété du champ terrestre. Quand la carte tourne à plat, le champ terrestre garde la même intensité ; mesuré sur x et y, il décrit un cercle **centré sur zéro**. Le champ de la carte, qui tourne avec elle, décale ce cercle. Le centre du cercle est donc l'écart à corriger : sur chaque axe, il vaut (minimum + maximum) / 2.

![La carte tourne à plat sur la table. Les points mesurés, champ sur x et champ sur y, forment un cercle décalé : son centre est le champ propre de la carte. En retirant ce centre à chaque mesure, le cercle se retrouve centré sur zéro.](/img/diagrams/parcours-calibrer-boussole.svg)

**Matériel** : une carte, V1a, V1b ou V1c, loin des aimants, des câbles et des pièces métalliques (pieds de table, ordinateur). Une boussole, ou l'application boussole d'un téléphone, pour vérifier.

## Faire tourner la carte {#boussole-mesurer}

Le programme garde le minimum et le maximum du champ sur x et sur y, dans quatre variables, et affiche le centre : celui de x en grand, celui de y en dessous. Les valeurs de départ, 1000 et −1000 µT, sont remplacées dès la première mesure.

Envoyer le programme à la carte, la poser à plat, appuyer sur **A** pour repartir de zéro, puis tourner lentement la carte à plat sur la table, sur au moins un tour complet. Le centre bouge pendant le premier tour, puis se stabilise.

<Blocs sample="activites/calibration-boussole" alt="Programme en blocs : au démarrage, x_min et y_min valent 1000, x_max et y_max -1000 ; répéter indéfiniment, si le bouton A a été appuyé, les quatre variables reprennent ces valeurs ; x et y reçoivent le champ magnétique x et y ; si x est plus petit que x_min, x_min reçoit x, et de même pour x_max, y_min et y_max ; centre_x reçoit x_min plus x_max divisé par 2, centre_y de même ; effacer l'écran, afficher le titre Centre x, afficher la valeur centre_x arrondi en uT, afficher le sous-titre y : centre_y arrondi uT, attendre 100 millisecondes" altMakecode="Programme en blocs : au démarrage, x_min et y_min valent 1000, x_max et y_max -1000 ; quand le bouton A est appuyé, les quatre variables reprennent ces valeurs ; répéter indéfiniment : x et y reçoivent le champ magnétique x et y ; si x est plus petit que x_min, x_min reçoit x, et de même pour x_max, y_min et y_max ; centre_x reçoit x_min plus x_max divisé par 2, centre_y de même ; effacer l'écran, afficher le titre Centre x, la valeur centre_x arrondie en uT et le sous-titre y : centre_y arrondi uT, attendre 100 millisecondes" />

## Corriger le champ {#boussole-corriger}

Le champ corrigé est la mesure moins le centre, sur chaque axe. C'est ce que fait le bloc <Selon vittascience="[LIS2MDL] calibrer (boussole) pendant … s et ne pas enregistrer" makecode="étalonner la boussole pendant … s" /> : pendant 12 secondes, il garde le minimum et le maximum de chaque axe, en déduit le centre, puis le retire à chaque mesure. Le bloc <Selon vittascience="[LIS2MDL] cap (°)" makecode="cap de la boussole (°)" /> utilise ensuite le champ corrigé.

## Vérifier le cap {#boussole-verifier}

Ce programme lance l'étalonnage au démarrage : pendant les 12 secondes où l'écran affiche « Tourner », tourner lentement la carte dans toutes les directions. Il dessine ensuite une rose des vents qui suit le cap. Pointer le haut de l'écran vers des directions connues, avec une boussole ou un plan de la salle : la rose doit les suivre.

<Blocs sample="activites/calibration-verifier-cap" alt="Programme en blocs : au démarrage, effacer l'écran, afficher le titre Tourner, calibrer la boussole pendant 12 s sans enregistrer ; répéter indéfiniment, effacer l'écran, afficher la boussole au cap (°), attendre 200 millisecondes" />

Le cap vise le nord magnétique, qui s'écarte du nord géographique de quelques degrés au plus en France métropolitaine (voir [Nord géographique](/docs/software/blocs/explorer/mouvement/boussole/a-plat#nord-géographique)).

:::tip Au lycée

Le demi-axe, (maximum − minimum) / 2, de chaque axe donne le rayon du cercle. Des demi-axes différents sur x et y montrent un cercle écrasé en ellipse, par des pièces métalliques de la carte : un facteur d'échelle par axe le corrige. Le bloc d'étalonnage calcule aussi ces facteurs, sur les trois axes.

:::

## Enregistrer la calibration de la boussole {#boussole-enseignant}

Pour l'enseignant : dans le programme de [Vérifier le cap](#boussole-verifier), <Selon vittascience="choisir enregistrer dans la carte" makecode="ouvrir le + du bloc et mettre et enregistrer sur oui" />, dans le bloc d'étalonnage. La correction est alors écrite dans la zone de configuration de la carte et appliquée à chaque démarrage, sans refaire l'étalonnage (voir [Enregistrer la calibration](/docs/software/blocs/explorer/mouvement/boussole/a-plat#enregistrer-la-calibration)).
