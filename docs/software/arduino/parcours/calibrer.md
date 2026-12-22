---
title: Calibrer les capteurs
sidebar_position: 6
description: Une activité pour comprendre et faire la calibration des capteurs de la carte STeaMi, capteur par capteur, du collège au lycée.
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites accelerometre boussole -->

# Calibrer les capteurs

Un capteur ne mesure jamais exactement la grandeur qu'il vise. Son composant a ses propres défauts, et la carte qui le porte le perturbe : elle chauffe, elle porte des pièces aimantées. **Calibrer** un capteur, c'est comparer sa mesure à une **référence** connue, en déduire une **correction**, puis vérifier que la mesure corrigée est juste.

Cette activité suit cette démarche pour les quatre capteurs dont la carte sait garder une calibration : l'accéléromètre, le capteur de température, la boussole et le microphone. Chaque section propose un croquis pour les élèves, au collège comme au lycée, puis un encart pour le lycée et une partie pour l'enseignant, qui enregistre la calibration sur la carte.

:::note Ce que les programmes modifient

Les croquis des élèves n'écrivent rien sur la carte : la correction qu'ils trouvent disparaît à l'arrêt du croquis. Seuls les outils de la partie enseignant enregistrent une calibration, dans la zone de configuration de la carte (voir [Les calibrations des capteurs](../explorer/fichiers/calibrations.md)) ; le bouton **Essayer sur la carte** demande alors une confirmation.

Une carte neuve n'a aucune calibration enregistrée : faire l'activité avec les élèves d'abord, enregistrer ensuite. Sur une carte déjà calibrée, les croquis des élèves mesurent quand même le capteur seul, sans la calibration enregistrée, et disent au démarrage qu'elle existe.

:::

Les croquis sont dans le dossier `examples/activites` du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), jumeaux des programmes MicroPython de la même activité : mêmes étapes, mêmes boutons, mêmes textes. Chacun contient ses fonctions de calcul et de saisie aux boutons. Les messages vont au moniteur série, à 115200 bauds. Les textes de l'écran sont sans accents, pour l'écran de la V1a et de la V1b.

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

:::tip Au lycée

Un écart constant ne suffit pas toujours : un capteur peut aussi se tromper un peu plus quand la grandeur augmente. La correction devient alors une fonction affine, **valeur corrigée = valeur mesurée × gain + décalage**. Deux points de mesure (m₁, r₁) et (m₂, r₂), chacun avec sa référence, la déterminent : gain = (r₂ − r₁) / (m₂ − m₁), puis décalage = r₁ − gain × m₁. Les deux points doivent être assez éloignés : trop proches, une petite erreur de mesure donne un gain absurde.

La moyenne réduit le bruit de mesure : la dispersion (l'écart-type) de N mesures indique de combien une mesure isolée s'écarte en général de leur moyenne.

:::

## Accéléromètre {#accelerometre}

**Ce que mesure le capteur** : l'accéléromètre ISM330DL mesure l'accélération selon trois axes, en g (1 g ≈ 9,81 m/s²). Immobile, il mesure la pesanteur.

**Pourquoi il se trompe** : chaque axe a un petit décalage, de quelques centièmes de g, qui vient du composant lui-même et de son montage sur la carte.

**La référence** : la pesanteur. Posée à plat sur une table horizontale, écran vers le haut, la carte devrait mesurer (0, 0, −1) g : 0 sur x et y, −1 g sur z, car la pesanteur tire vers le bas, à travers l'écran.

**Matériel** : une carte, V1a, V1b ou V1c, et une table bien horizontale ; un niveau à bulle, ou l'application niveau d'un téléphone, aide à le vérifier.

### Mesurer à plat {#accelerometre-mesurer}

Poser la carte à plat, écran vers le haut, lancer le croquis, puis appuyer sur **A** sans toucher la carte. Le croquis fait la moyenne de 50 lectures sur chaque axe, en une seconde environ, et affiche l'écart à (0, 0, −1) g sur chaque axe, à l'écran et sur le moniteur série.

**En MicroPython** : <LienSample id="activites/calibration-accelerometre" />.

```cpp file=.external/arduino-steami-sample/examples/activites/calibration-accelerometre/calibration-accelerometre.ino

```

<EssayerExemple id="activites/calibration-accelerometre" source="sample" />

### Corriger la mesure {#accelerometre-corriger}

Après la mesure, l'écran affiche en continu l'accélération corrigée, mesure − écart, sur les trois axes. Carte toujours à plat, elle doit être très proche de (0, 0, −1) g. Un nouvel appui sur **A** refait la mesure, par exemple après avoir mieux calé la carte.

### Vérifier dans une autre position {#accelerometre-verifier}

Poser la carte sur un de ses bords, puis sur un autre : un axe doit alors donner +1 ou −1 g, et les deux autres 0. Si la carte était penchée pendant la mesure, l'écart contient cette pente, et la vérification le montre.

:::tip Au lycée

Retourner la carte, écran vers le bas, et appuyer sur **B**, puis la poser dans les 2 secondes : la référence sur z est alors +1 g. Avec les deux mesures de z (écran en haut, écran en bas), le croquis calcule le gain et le décalage de l'axe z, valeur corrigée = mesure × gain + décalage. Un gain proche de 1 montre que la sensibilité du capteur est juste et que seul son décalage compte.

:::

### Enregistrer la calibration de l'accéléromètre {#accelerometre-enseignant}

Pour l'enseignant : l'exemple [`calibrate_accelerometer`](../reference/exemples/steami-config/calibrations.md#calibrate_accelerometer) de la bibliothèque STeaMi fait la même mesure, carte à plat écran vers le haut, et enregistre les décalages des trois axes sur la carte (clé `ca`). La classe `SteamiAccelerometer` les applique ensuite d'elle-même.

## Température {#temperature}

**Ce que mesure le capteur** : le capteur de température de la carte, le BME280 sur une V1c, le WSEN-HIDS sur une V1a ou une V1b, en °C.

**Pourquoi il se trompe** : le composant a son propre décalage, mais surtout **la carte chauffe**. Le processeur, l'écran et la radio dégagent de la chaleur, et le capteur mesure la température de la carte, plus chaude que l'air. Sur une V1c de l'équipe, l'écart mesuré était d'environ 4,7 °C, et de 5,3 °C avec la radio Bluetooth en écoute continue : c'est un ordre de grandeur, qui change d'une carte et d'une utilisation à l'autre.

**La référence** : un thermomètre posé à côté de la carte.

**Matériel** : une carte, V1a, V1b ou V1c, et un thermomètre. Laisser la carte et le thermomètre une dizaine de minutes côte à côte, loin d'une main, d'une lampe, d'une fenêtre au soleil ou d'un ordinateur, avant de mesurer.

### Mesurer à côté d'un thermomètre {#temperature-mesurer}

Le croquis affiche la température du capteur, moyennée sur les 10 dernières secondes. Quand elle ne bouge plus, appuyer sur **MENU** : l'écran propose la valeur mesurée, que **A** (−0,1 °C) et **B** (+0,1 °C) amènent à la valeur lue sur le thermomètre ; **MENU** la valide. Le croquis affiche l'écart, mesure − référence.

**En MicroPython** : <LienSample id="activites/calibration-temperature" />.

```cpp file=.external/arduino-steami-sample/examples/activites/calibration-temperature/calibration-temperature.ino

```

<EssayerExemple id="activites/calibration-temperature" source="sample" />

### Corriger la température {#temperature-corriger}

L'écran affiche ensuite en continu la mesure du capteur et la valeur corrigée, mesure − écart. Celle-ci suit le thermomètre.

L'écart trouvé contient l'échauffement de la carte : il ne vaut que pour la même utilisation, écran allumé et même alimentation. Une carte qui affiche autre chose, ou qui écoute la radio en continu, chauffe différemment.

### Vérifier sur la durée {#temperature-verifier}

Laisser le croquis tourner, puis comparer de nouveau la valeur corrigée au thermomètre après un changement de température de la salle (aération, chauffage). Un écart qui revient montre que la correction ne dépend pas seulement d'un décalage : c'est l'objet de l'encart lycée.

L'humidité relative dépend de la température : à côté d'un hygromètre, la carte, plus chaude que l'air, affiche une humidité plus basse. Pour comparer, ramener l'humidité de l'hygromètre à la température de la carte, avec la formule de Magnus du [point de rosée](../explorer/environnement.md#le-point-de-rosée).

:::tip Au lycée

Après le premier point, placer la carte et le thermomètre dans un lieu nettement plus chaud ou plus froid, au moins 5 °C d'écart (dehors, près d'un radiateur), attendre de nouveau, puis appuyer sur **MENU** pour un second point. Le croquis calcule le gain et le décalage, valeur corrigée = mesure × gain + décalage, puis corrige avec eux. Deux points trop proches sont refusés. Un troisième appui recommence avec un seul point. Les drivers ont aussi une méthode pour cette correction à deux points, `calibrateTemperature(refLow, measuredLow, refHigh, measuredHigh)` (voir [les drivers](../explorer/environnement.md#avec-les-drivers-wsen-pads-wsen-hids-et-bme280)).

:::

### Enregistrer la correction de la température {#temperature-enseignant}

Pour l'enseignant, deux opérations distinctes :

1. **Aligner les capteurs de la carte entre eux.** Le LIS2MDL et l'ISM330DL mesurent aussi une température. L'exemple [`calibrate_temperature`](../reference/exemples/steami-config/calibrations.md#calibrate_temperature) de la bibliothèque STeaMi leur donne un décalage pour qu'ils mesurent comme le capteur de référence. Il ne corrige pas la référence elle-même, et remet sa correction à gain 1 et décalage 0.
2. **Corriger le capteur de référence d'après le thermomètre**, avec le croquis ci-dessous, **après** l'exemple précédent s'il sert aussi. Il affiche en continu la mesure du capteur seul, moyennée sur les 10 dernières secondes ; quand elle ne bouge plus, **MENU** la retient. Il fait ensuite régler la valeur du thermomètre avec **A** et **B**, puis affiche le décalage à enregistrer, référence − mesure, avec un gain de 1. **A** l'enregistre sur la carte (clé `tc`), **B** annule sans rien écrire. Il relit ensuite la zone de configuration et affiche le décalage relu. La classe `SteamiTemperature` applique ensuite cette correction d'elle-même.

**En MicroPython** : <LienSample id="activites/calibration-temperature-reference" />.

```cpp file=.external/arduino-steami-sample/examples/activites/calibration-temperature-reference/calibration-temperature-reference.ino

```

<EssayerExemple id="activites/calibration-temperature-reference" source="sample" confirmation="Écrit la correction du capteur de température de référence (clé tc) dans la zone de configuration du DAPLink, après un appui sur A ; les autres réglages de la zone sont gardés" />

Le croquis ne laisse rien écrit quand la release n'est pas reconnue, quand le capteur ne répond pas, ou quand la zone de configuration est absente ou illisible : il en donne la raison sur le moniteur série, avec les messages de l'exemple `calibrate_temperature`. Il refuse aussi un décalage de plus de 15 °C, plus sûrement une erreur de saisie ou de thermomètre qu'un défaut du capteur : l'écran affiche « Decalage trop grand », rien n'est écrit, et il faut le relancer après avoir vérifié le thermomètre.

## Boussole {#boussole}

**Ce que mesure le capteur** : le magnétomètre LIS2MDL mesure le champ magnétique selon trois axes, en µT. La boussole en déduit le cap.

**Pourquoi il se trompe** : le magnétomètre mesure aussi le champ des pièces aimantées de la carte et de ses composants, qui tournent avec elle. Ce champ s'ajoute à celui de la Terre (de 25 à 65 µT selon le lieu), et il est souvent plus fort que lui : sans calibration, le cap est faux.

**La référence** : une propriété du champ terrestre. Quand la carte tourne à plat, le champ terrestre garde la même intensité ; mesuré sur x et y, il décrit un cercle **centré sur zéro**. Le champ de la carte, qui tourne avec elle, décale ce cercle. Le centre du cercle est donc l'écart à corriger : sur chaque axe, il vaut (minimum + maximum) / 2.

**Matériel** : une carte, V1a, V1b ou V1c, loin des aimants, des câbles et des pièces métalliques (pieds de table, ordinateur). Une boussole, ou l'application boussole d'un téléphone, pour vérifier.

### Faire tourner la carte {#boussole-mesurer}

Appuyer sur **A**, puis, pendant 15 secondes, tourner lentement la carte à plat sur la table, sur au moins un tour complet. Le croquis garde le minimum et le maximum du champ sur x et sur y, puis affiche le centre, à l'écran et sur le moniteur série. Si la carte n'a pas assez tourné (moins de 25 µT entre le minimum et le maximum d'un axe), il demande de recommencer et abandonne la correction précédente.

**En MicroPython** : <LienSample id="activites/calibration-boussole" />.

```cpp file=.external/arduino-steami-sample/examples/activites/calibration-boussole/calibration-boussole.ino

```

<EssayerExemple id="activites/calibration-boussole" source="sample" />

### Corriger le champ {#boussole-corriger}

Le croquis retire ensuite le centre à chaque mesure, champ corrigé = mesure − centre, et affiche en continu le cap calculé avec le champ brut et le cap calculé avec le champ corrigé. Le cap vaut 0 quand le haut de l'écran vise le nord magnétique, 90 quand il vise l'est.

### Vérifier le cap {#boussole-verifier}

L'écran affiche aussi l'intensité du champ corrigé, avec son minimum et son maximum depuis la calibration. Si la correction est bonne, cette intensité change peu quand la carte tourne à plat : le cercle est bien centré. Pointer ensuite le haut de l'écran vers des directions connues, avec une boussole ou un plan de la salle : le cap corrigé doit les suivre, le cap brut beaucoup moins.

Une version plus courte laisse `SteamiCompass` faire l'étalonnage au démarrage : pendant les 12 secondes où l'écran affiche « Tourner », tourner lentement la carte dans toutes les directions. Le croquis dessine ensuite une rose des vents qui suit le cap. Pointer le haut de l'écran vers des directions connues : la rose doit les suivre.

```cpp file=.external/arduino-steami-sample/examples/activites/calibration-verifier-cap/calibration-verifier-cap.ino

```

<EssayerExemple id="activites/calibration-verifier-cap" source="sample" />

Le cap vise le nord magnétique, qui s'écarte du nord géographique de quelques degrés au plus en France métropolitaine (voir [Nord géographique](../explorer/mouvement/boussole.md#nord-géographique)).

:::tip Au lycée

Le moniteur série donne aussi le demi-axe, (maximum − minimum) / 2, de chaque axe. Des demi-axes différents sur x et y montrent un cercle écrasé en ellipse, par des pièces métalliques de la carte : un facteur d'échelle par axe le corrige. En basculant aussi la carte dans toutes les directions pendant la mesure, le demi-axe de z apparaît : la calibration en trois dimensions, avec centres et échelles, est celle que fait `SteamiCompass::calibrate()`.

:::

### Enregistrer la calibration de la boussole {#boussole-enseignant}

Pour l'enseignant : `calibrate(12, true)` de `SteamiCompass` mesure pendant 12 secondes, carte tournée dans toutes les directions, et enregistre les centres et les échelles sur la carte (clé `cm`). L'exemple qui le fait est dans [Enregistrer la calibration](../explorer/mouvement/boussole.md#enregistrer-la-calibration).

## Microphone {#microphone}

**Ce que mesure le capteur** : le microphone IMP34DT05 donne une estimation du niveau sonore, en dB SPL, calculée d'après la sensibilité de sa fiche technique, sans étalonnage (voir [Ce que vaut l'estimation](../explorer/son/microphone.md#ce-que-vaut-lestimation)).

**Pourquoi il se trompe** : la sensibilité réelle d'un microphone s'écarte de quelques dB de celle de la fiche technique.

**La référence** : un sonomètre ; une application de téléphone suffit, souvent en dB(A).

**Matériel** : une carte, V1a, V1b ou V1c, un sonomètre et un haut-parleur qui joue un bruit filtré sur un tiers d'octave autour de 1 kHz (un générateur de bruit en ligne en produit). Autour de 1 kHz, la pondération A du sonomètre change ce son de moins de 1 dB. Éviter un son pur : les réflexions de la salle changent son niveau de plusieurs dB à quelques centimètres près. Le son doit dépasser d'au moins 15 dB le bruit de la salle, et le téléphone doit être tout contre le microphone de la carte.

### Mesurer un son de référence {#microphone-mesurer}

Le croquis affiche le niveau toutes les 200 ms. Jouer le son, puis appuyer sur **MENU** : le croquis fait la moyenne du niveau pendant 5 secondes, sans changer le son. L'écran propose ensuite cette moyenne, que **A** (−1 dB) et **B** (+1 dB) amènent au niveau lu sur le sonomètre ; **MENU** le valide. Le croquis affiche l'écart, mesure − référence.

**En MicroPython** : <LienSample id="activites/calibration-microphone" />.

```cpp file=.external/arduino-steami-sample/examples/activites/calibration-microphone/calibration-microphone.ino

```

<EssayerExemple id="activites/calibration-microphone" source="sample" />

### Corriger le niveau {#microphone-corriger}

L'écran affiche ensuite en continu le niveau mesuré et le niveau corrigé, mesure − écart. **MENU** refait la mesure.

### Vérifier avec un autre son {#microphone-verifier}

Changer le volume du haut-parleur, de 10 à 20 dB : le niveau corrigé doit suivre le sonomètre. Un son grave ou aigu s'en écarte davantage, à cause de la pondération A du sonomètre et de la réponse du microphone. Les niveaux restent des estimations : ils ne remplacent pas un sonomètre étalonné.

:::tip Au lycée

L'échelle des décibels est logarithmique : 20 dB de plus, c'est une pression acoustique 10 fois plus grande, et 6 dB de plus, à peu près 2 fois plus grande. Un écart constant en dB correspond donc à un facteur constant sur la pression : c'est bien un gain, que le logarithme transforme en décalage.

:::

### Enregistrer la calibration du microphone {#microphone-enseignant}

Pour l'enseignant : l'exemple [`calibrate_microphone`](../reference/exemples/steami-config/calibrations.md#calibrate_microphone) de la bibliothèque STeaMi fait la même mesure pendant 5 secondes et enregistre l'écart sur la carte (clé `mi`). Le niveau lu sur le sonomètre s'écrit dans le croquis avant de le téléverser. La classe `SteamiMicrophone` applique ensuite cette correction d'elle-même.

## Voir aussi

- La même activité [en MicroPython](../../micropython/parcours/calibrer.md) et [en blocs](../../blocs/parcours/calibrer.md).
- [Les calibrations des capteurs](../explorer/fichiers/calibrations.md) : ce que la carte enregistre et comment elle l'applique.
- [Exemples STEAMI_CONFIG](../reference/exemples/steami-config/index.md) : les exemples de calibration de la bibliothèque.
