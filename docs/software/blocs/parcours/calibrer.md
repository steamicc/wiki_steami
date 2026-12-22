---
title: Calibrer les capteurs
sidebar_position: 6
description: Une activité en blocs pour comprendre et faire la calibration des capteurs de la carte STeaMi, capteur par capteur, du collège au lycée.
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

# Calibrer les capteurs

Un capteur ne mesure jamais exactement la grandeur qu'il vise. Son composant a ses propres défauts, et la carte qui le porte le perturbe : elle chauffe, elle porte des pièces aimantées. **Calibrer** un capteur, c'est comparer sa mesure à une **référence** connue, en déduire une **correction**, puis vérifier que la mesure corrigée est juste.

Cette activité suit cette démarche pour les quatre capteurs dont la carte sait garder une calibration : l'accéléromètre, le capteur de température, la boussole et le microphone. Chaque section donne un programme en blocs pour les élèves, puis un encart pour le lycée et une partie pour l'enseignant, qui enregistre la calibration sur la carte.

Les programmes en blocs restent courts : la valeur de référence s'écrit dans le bloc **affecter à reference** avant de téléverser, et le bouton **A** mesure l'écart. Les programmes de la même activité [en MicroPython](../../micropython/parcours/calibrer.md) font davantage : réglage de la référence aux boutons, correction à deux points pour le lycée, enregistrement sur la carte.

:::note Ce que les programmes modifient

Les programmes en blocs de cette page n'écrivent rien sur la carte, sauf le dernier bloc de la [boussole](#boussole-enseignant) quand le choix **enregistrer dans la carte** y est fait.

Les blocs des capteurs appliquent la calibration déjà enregistrée sur la carte (voir [Les calibrations des capteurs](../explorer/fichiers/calibrations.md)). Une carte neuve n'en a aucune : les blocs donnent alors la mesure du capteur seul. Sur une carte déjà calibrée, la mesure est déjà corrigée, et l'écart trouvé est proche de zéro. Faire l'activité avec les élèves d'abord, enregistrer ensuite.

:::

Les textes de l'écran sont sans accents, pour l'écran de la V1a et de la V1b.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## La démarche {#demarche}

Pour chaque capteur, les cinq mêmes étapes :

1. **Constater** : le capteur affiche une valeur qui n'est pas tout à fait celle attendue.
2. **Choisir une référence** : une valeur connue de la grandeur mesurée. Elle vient d'un phénomène physique (la pesanteur, le champ magnétique terrestre) ou d'un instrument plus juste (un thermomètre, un sonomètre).
3. **Mesurer l'écart** : faire la moyenne de plusieurs mesures, pour que le hasard d'une seule mesure ne compte pas, puis calculer l'**écart = valeur mesurée − valeur de référence**.
4. **Corriger** : retirer l'écart à chaque nouvelle mesure, **valeur corrigée = valeur mesurée − écart**.
5. **Vérifier** : dans une autre situation, la valeur corrigée doit rester proche de la référence. Sinon, la correction ne vaut que pour la situation de départ.

Par exemple, un capteur qui affiche 25,3 °C à côté d'un thermomètre qui indique 23,1 °C a un écart de 25,3 − 23,1 = 2,2 °C. Corrigée, sa mesure suivante de 25,0 °C devient 25,0 − 2,2 = 22,8 °C.

Les programmes de cette page suivent tous le même plan :

- **Au démarrage**, la variable `reference` reçoit la valeur de référence et la variable `ecart` vaut 0.
- **Répéter indéfiniment**, la mesure du capteur va dans la variable `mesure`, et l'écran affiche `mesure − ecart`. Tant que **A** n'a pas été appuyé, c'est la mesure elle-même.
- **Si le bouton A a été appuyé**, un bloc **répéter** additionne plusieurs mesures dans la variable `somme`. Leur moyenne, `somme` divisée par le nombre de mesures, moins `reference`, donne l'écart. L'écran affiche ensuite la mesure corrigée.

:::tip Au lycée

Un écart constant ne suffit pas toujours : un capteur peut aussi se tromper un peu plus quand la grandeur augmente. La correction devient alors une fonction affine, **valeur corrigée = valeur mesurée × gain + décalage**. Deux points de mesure (m₁, r₁) et (m₂, r₂), chacun avec sa référence, la déterminent : gain = (r₂ − r₁) / (m₂ − m₁), puis décalage = r₁ − gain × m₁. Les deux points doivent être assez éloignés : trop proches, une petite erreur de mesure donne un gain absurde.

La moyenne réduit le bruit de mesure : la dispersion (l'écart-type) de N mesures indique de combien une mesure isolée s'écarte en général de leur moyenne.

:::

## Accéléromètre {#accelerometre}

**Ce que mesure le capteur** : l'accéléromètre mesure l'accélération selon trois axes, en g (1 g ≈ 9,81 m/s²). Immobile, il mesure la pesanteur.

**Pourquoi il se trompe** : chaque axe a un petit décalage, de quelques centièmes de g, qui vient du composant lui-même et de son montage sur la carte.

**La référence** : la pesanteur. Posée à plat sur une table horizontale, écran vers le haut, la carte devrait mesurer −1 g sur l'axe z, car la pesanteur tire vers le bas, à travers l'écran. La variable `reference` vaut donc −1.

**Matériel** : une carte, V1a, V1b ou V1c, et une table bien horizontale ; un niveau à bulle, ou l'application niveau d'un téléphone, aide à le vérifier.

### Mesurer à plat {#accelerometre-mesurer}

Assembler le programme, le téléverser, poser la carte à plat, écran vers le haut, puis appuyer sur **A** sans toucher la carte. Le programme fait la moyenne de 50 mesures de l'axe z, en une seconde environ.

<Blocs sample="activites/calibration-accelerometre" alt="Programme en blocs : au démarrage, reference vaut -1 et ecart 0 ; répéter indéfiniment, mesure reçoit l'accélération z ; si le bouton A a été appuyé, somme reçoit 0, répéter 50 fois ajouter à somme l'accélération z et attendre 20 millisecondes, puis ecart reçoit somme divisée par 50 moins reference ; effacer l'écran, afficher le titre Axe z, afficher la valeur mesure moins ecart arrondie à 2 décimales en g, actualiser l'écran, attendre 200 millisecondes" />

### Corriger la mesure {#accelerometre-corriger}

Après l'appui sur **A**, l'écran affiche l'accélération corrigée, mesure − écart. Carte toujours à plat, elle doit valoir −1,00 g. Un nouvel appui sur **A** refait la mesure, par exemple après avoir mieux calé la carte.

### Vérifier dans une autre position {#accelerometre-verifier}

Retourner la carte, écran vers le bas : la valeur corrigée doit être proche de +1 g. Poser la carte sur un de ses bords : elle doit être proche de 0. Si la carte était penchée pendant la mesure, l'écart contient cette pente, et la vérification le montre.

:::tip Au lycée

Avec la mesure de z écran vers le haut et celle écran vers le bas, deux points de référence (−1 g et +1 g) donnent le gain et le décalage de l'axe z. Un gain proche de 1 montre que la sensibilité du capteur est juste et que seul son décalage compte. Le [programme MicroPython](../../micropython/parcours/calibrer.md#accelerometre) fait ce calcul, avec le bouton **B**.

:::

### Enregistrer la calibration de l'accéléromètre {#accelerometre-enseignant}

Pour l'enseignant : aucun bloc n'enregistre la calibration de l'accéléromètre. L'outil MicroPython `calibrate_accelerometer.py` le fait, carte à plat écran vers le haut, et le bloc **[ISM330DL] accélération X / Y / Z** applique ensuite la correction de lui-même : voir [Enregistrer la calibration de l'accéléromètre](../../micropython/parcours/calibrer.md#accelerometre-enseignant).

## Température {#temperature}

**Ce que mesure le capteur** : le capteur de température de la carte, en °C.

**Pourquoi il se trompe** : le composant a son propre décalage, mais surtout **la carte chauffe**. Le processeur, l'écran et la radio dégagent de la chaleur, et le capteur mesure la température de la carte, plus chaude que l'air. Sur une V1c de l'équipe, l'écart mesuré était d'environ 4,7 °C, et de 5,3 °C avec la radio Bluetooth en écoute continue : c'est un ordre de grandeur, qui change d'une carte et d'une utilisation à l'autre.

**La référence** : un thermomètre posé à côté de la carte.

**Matériel** : une carte, V1a, V1b ou V1c, et un thermomètre. Laisser la carte, programme lancé, et le thermomètre une dizaine de minutes côte à côte, loin d'une main, d'une lampe, d'une fenêtre au soleil ou d'un ordinateur, avant de mesurer.

### Mesurer à côté d'un thermomètre {#temperature-mesurer}

Téléverser le programme : l'écran affiche la température mesurée. Attendre qu'elle ne bouge plus, puis lire le thermomètre, écrire sa valeur dans le bloc **affecter à reference** (23,1 °C dans l'exemple) et téléverser de nouveau. Attendre que la mesure se stabilise encore, puis appuyer sur **A** : le programme fait la moyenne de 10 mesures, en 5 secondes.

<Blocs sample="activites/calibration-temperature" alt="Programme en blocs : au démarrage, reference vaut 23.1 et ecart 0 ; répéter indéfiniment, mesure reçoit la température ; si le bouton A a été appuyé, somme reçoit 0, répéter 10 fois ajouter à somme la température et attendre 500 millisecondes, puis ecart reçoit somme divisée par 10 moins reference ; effacer l'écran, afficher le titre Temperature, afficher la valeur mesure moins ecart arrondie à 1 décimale en C, actualiser l'écran, attendre 1 seconde" />

### Corriger la température {#temperature-corriger}

Après l'appui sur **A**, l'écran affiche la température corrigée, mesure − écart. Elle suit le thermomètre.

L'écart trouvé contient l'échauffement de la carte : il ne vaut que pour la même utilisation, écran allumé et même alimentation. Une carte qui affiche autre chose, ou qui écoute la radio en continu, chauffe différemment.

### Vérifier sur la durée {#temperature-verifier}

Laisser le programme tourner, puis comparer de nouveau la valeur corrigée au thermomètre après un changement de température de la salle (aération, chauffage). Un écart qui revient montre que la correction ne dépend pas seulement d'un décalage : c'est l'objet de l'encart lycée.

:::tip Au lycée

Placer ensuite la carte et le thermomètre dans un lieu nettement plus chaud ou plus froid, au moins 5 °C d'écart, et noter un second couple (mesure, référence). Les deux points donnent le gain et le décalage, à calculer à la main ou avec des blocs de calcul. Le [programme MicroPython](../../micropython/parcours/calibrer.md#temperature) fait ce calcul et refuse deux points trop proches.

:::

### Enregistrer la correction de la température {#temperature-enseignant}

Pour l'enseignant : aucun bloc n'enregistre la correction de la température. Le programme MicroPython de l'enseignant le fait, après confirmation, et le bloc **[BME280] température** applique ensuite la correction de lui-même : voir [Enregistrer la correction de la température](../../micropython/parcours/calibrer.md#temperature-enseignant).

## Boussole {#boussole}

**Ce que mesure le capteur** : le magnétomètre mesure le champ magnétique selon trois axes, en µT. La boussole en déduit le cap.

**Pourquoi il se trompe** : le magnétomètre mesure aussi le champ des pièces aimantées de la carte et de ses composants, qui tournent avec elle. Ce champ s'ajoute à celui de la Terre (de 25 à 65 µT selon le lieu), et il est souvent plus fort que lui : sans calibration, le cap est faux.

**La référence** : une propriété du champ terrestre. Quand la carte tourne à plat, le champ terrestre garde la même intensité ; mesuré sur x et y, il décrit un cercle **centré sur zéro**. Le champ de la carte, qui tourne avec elle, décale ce cercle. Le centre du cercle est donc l'écart à corriger : sur chaque axe, il vaut (minimum + maximum) / 2.

**Matériel** : une carte, V1a, V1b ou V1c, loin des aimants, des câbles et des pièces métalliques (pieds de table, ordinateur). Une boussole, ou l'application boussole d'un téléphone, pour vérifier.

### Faire tourner la carte {#boussole-mesurer}

Le programme garde le minimum et le maximum du champ sur x et sur y, dans quatre variables, et affiche le centre : celui de x en grand, celui de y en dessous. Les valeurs de départ, 1000 et −1000 µT, sont remplacées dès la première mesure.

Téléverser le programme, poser la carte à plat, appuyer sur **A** pour repartir de zéro, puis tourner lentement la carte à plat sur la table, sur au moins un tour complet. Le centre bouge pendant le premier tour, puis se stabilise.

<Blocs sample="activites/calibration-boussole" alt="Programme en blocs : au démarrage, x_min et y_min valent 1000, x_max et y_max -1000 ; répéter indéfiniment, si le bouton A a été appuyé, les quatre variables reprennent ces valeurs ; x et y reçoivent le champ magnétique x et y ; si x est plus petit que x_min, x_min reçoit x, et de même pour x_max, y_min et y_max ; centre_x reçoit x_min plus x_max divisé par 2, centre_y de même ; effacer l'écran, afficher le titre Centre x, afficher la valeur centre_x arrondi en uT, afficher le sous-titre y : centre_y arrondi uT, actualiser l'écran, attendre 100 millisecondes" />

### Corriger le champ {#boussole-corriger}

Le champ corrigé est la mesure moins le centre, sur chaque axe. C'est ce que fait le bloc **[LIS2MDL] calibrer (boussole) pendant … s et ne pas enregistrer** : pendant 12 secondes, il garde le minimum et le maximum de chaque axe, en déduit le centre, puis le retire à chaque mesure. Le bloc **[LIS2MDL] cap (°)** utilise ensuite le champ corrigé.

### Vérifier le cap {#boussole-verifier}

Ce programme lance l'étalonnage au démarrage : pendant les 12 secondes où l'écran affiche « Tourner », tourner lentement la carte dans toutes les directions. Il dessine ensuite une rose des vents qui suit le cap. Pointer le haut de l'écran vers des directions connues, avec une boussole ou un plan de la salle : la rose doit les suivre.

<Blocs sample="activites/calibration-verifier-cap" alt="Programme en blocs : au démarrage, effacer l'écran, afficher le titre Tourner, actualiser l'écran, calibrer la boussole pendant 12 s sans enregistrer ; répéter indéfiniment, effacer l'écran, afficher la boussole au cap (°), actualiser l'écran, attendre 200 millisecondes" />

Le cap vise le nord magnétique, qui s'écarte du nord géographique de quelques degrés au plus en France métropolitaine (voir [Boussole](../explorer/mouvement/boussole.md#nord-géographique)).

:::tip Au lycée

Le demi-axe, (maximum − minimum) / 2, de chaque axe donne le rayon du cercle. Des demi-axes différents sur x et y montrent un cercle écrasé en ellipse, par des pièces métalliques de la carte : un facteur d'échelle par axe le corrige. Le bloc **[LIS2MDL] calibrer** calcule aussi ces facteurs, sur les trois axes.

:::

### Enregistrer la calibration de la boussole {#boussole-enseignant}

Pour l'enseignant : dans le programme précédent, choisir **enregistrer dans la carte** dans le bloc **[LIS2MDL] calibrer**. La correction est alors écrite dans la zone de configuration de la carte et appliquée à chaque démarrage, sans refaire l'étalonnage (voir [Enregistrer la calibration](../explorer/mouvement/boussole.md#enregistrer-la-calibration)).

## Microphone {#microphone}

**Ce que mesure le capteur** : le microphone donne une estimation du niveau sonore, en dB SPL, calculée d'après la sensibilité de sa fiche technique, sans étalonnage (voir [Microphone](../explorer/son/microphone.md)).

**Pourquoi il se trompe** : la sensibilité réelle d'un microphone s'écarte de quelques dB de celle de la fiche technique.

**La référence** : un sonomètre ; une application de téléphone suffit, souvent en dB(A).

**Matériel** : une carte, V1a, V1b ou V1c, un sonomètre et un haut-parleur qui joue un bruit filtré sur un tiers d'octave autour de 1 kHz (un générateur de bruit en ligne en produit). Autour de 1 kHz, la pondération A du sonomètre change ce son de moins de 1 dB. Éviter un son pur : les réflexions de la salle changent son niveau de plusieurs dB à quelques centimètres près. Le son doit dépasser d'au moins 15 dB le bruit de la salle, et le téléphone doit être tout contre le microphone de la carte.

### Mesurer un son de référence {#microphone-mesurer}

Jouer le son et lire le niveau du sonomètre, puis l'écrire dans le bloc **affecter à reference** (70 dB dans l'exemple) et téléverser le programme. Jouer de nouveau le même son, sans changer le volume, et appuyer sur **A** : le programme fait la moyenne de 25 mesures, en 5 secondes.

<Blocs sample="activites/calibration-microphone" alt="Programme en blocs : au démarrage, reference vaut 70 et ecart 0 ; répéter indéfiniment, mesure reçoit le niveau sonore ; si le bouton A a été appuyé, somme reçoit 0, répéter 25 fois ajouter à somme le niveau sonore et attendre 200 millisecondes, puis ecart reçoit somme divisée par 25 moins reference ; effacer l'écran, afficher le titre Son, afficher la valeur mesure moins ecart arrondie en dB, actualiser l'écran, attendre 200 millisecondes" />

### Corriger le niveau {#microphone-corriger}

Après l'appui sur **A**, l'écran affiche le niveau corrigé, mesure − écart. **A** refait la mesure.

### Vérifier avec un autre son {#microphone-verifier}

Changer le volume du haut-parleur, de 10 à 20 dB : le niveau corrigé doit suivre le sonomètre. Un son grave ou aigu s'en écarte davantage, à cause de la pondération A du sonomètre et de la réponse du microphone. Les niveaux restent des estimations : ils ne remplacent pas un sonomètre étalonné.

:::tip Au lycée

L'échelle des décibels est logarithmique : 20 dB de plus, c'est une pression acoustique 10 fois plus grande, et 6 dB de plus, à peu près 2 fois plus grande. Un écart constant en dB correspond donc à un facteur constant sur la pression : c'est bien un gain, que le logarithme transforme en décalage.

:::

### Enregistrer la calibration du microphone {#microphone-enseignant}

Pour l'enseignant : aucun bloc n'enregistre la calibration du microphone. L'outil MicroPython `calibrate_microphone.py` le fait, et le bloc **[IMP34DT05] niveau sonore (dB)** applique ensuite la correction de lui-même : voir [Enregistrer la calibration du microphone](../../micropython/parcours/calibrer.md#microphone-enseignant).

## Voir aussi

- La même activité [en MicroPython](../../micropython/parcours/calibrer.md) et [en Arduino](../../arduino/parcours/calibrer.md).
- [Fichiers et réglages](../explorer/fichiers/index.md) : ce que la carte garde entre deux démarrages.
- [Boussole](../explorer/mouvement/boussole.md) : le cap, la direction et l'étalonnage en blocs.
