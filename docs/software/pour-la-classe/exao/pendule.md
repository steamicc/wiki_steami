---
title: "De quoi dépend la période d'un pendule ?"
sidebar_label: Période d'un pendule
sidebar_position: 3
description: "Mesurer la période d'un pendule avec un aimant et un capteur, selon la longueur du fil puis selon la masse."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter RACINE néodyme periode -->

# De quoi dépend la période d'un pendule ?

Allonger le fil, alourdir la masse : lequel des deux ralentit le balancement ? Un aimant fixé à la masse passe devant un capteur, et la carte chronomètre dix allers-retours.

:::info En bref

- **Disciplines** : physique-chimie, mathématiques.
- **Niveau indicatif** : collège pour comparer les réglages, lycée pour la loi et son exploitation.
- **Durée** : environ 1 h 30, montage compris.
- **Matériel** : une carte STeaMi, le module Magnet Sensor (capteur d'aimant) du kit Jacdac A de KittenBot et son câble, un petit aimant, du fil peu extensible, deux ou trois masses, un support stable, un mètre ruban, de l'adhésif, un tableur.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## Le montage

<!-- EN ATTENTE : photo du montage -->

1. Attacher le fil à un support qui ne bouge pas quand le pendule oscille. Prévoir environ 1 m de fil.
2. Suspendre la masse et fixer l'aimant dessous avec de l'adhésif.
3. Brancher le Magnet Sensor sur le connecteur Jacdac de la carte. [Jacdac](../../micropython/parcours/jacdac/index.md#brancher) est un système de modules qui se branchent par un simple câble, sans plaque d'essai.
4. Fixer le module sous le pendule, là où la masse passe au plus bas. L'aimant doit passer tout près, sans toucher.
5. Éloigner les objets en fer ou en acier : ils attirent l'aimant et modifient le mouvement.

Le module n'a pas besoin d'être exactement au point le plus bas. S'il est un peu à côté, les demi-périodes paraissent tour à tour plus longues et plus courtes, mais leur somme sur des allers-retours complets reste juste.

Un petit aimant puissant (néodyme) est dangereux s'il est avalé, et ne doit pas s'approcher d'un appareil médical implanté.

## Le programme

La carte note l'instant de chaque passage de l'aimant devant le capteur. Une série compte 21 passages, soit 10 allers-retours, puis l'écran donne la période : la durée d'un aller-retour.

```python file=.external/micropython-steami-sample/examples/exao/pendule/main.py confirm="Nomme le fichier du disque USB PENDULE.CSV et y ajoute une ligne par série ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

**Dossier** : <LienSample id="exao/pendule" />.

Le bouton **Essayer sur la carte** installe aussi la bibliothèque `jacdac`, qui fait dialoguer la carte et le module. Avec un autre outil, l'[installer](../../micropython/parcours/jacdac/index.md#installer) d'abord.

:::warning Un seul fichier de mesures sur la carte

Les mesures vont dans `PENDULE.CSV`. Si l'écran affiche « Autre fichier », la carte contient encore les mesures d'une autre activité : **B** les efface pour de bon, **A** continue sans rien enregistrer. Les [récupérer](./index.md#recuperer-les-mesures) avant de les effacer.

:::

## Le protocole

### Effet de la longueur

1. Régler la longueur à 1 m environ. La mesurer **du point d'attache au centre de la masse**, et la noter.
2. Lancer le programme en tenant **B** jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)), pour partir d'un fichier vide.
3. Écarter la masse d'un petit angle, 10° environ : 17 cm de côté pour 1 m de fil. La lâcher sans la pousser. Elle doit osciller dans un plan, sans tourner.
4. Appuyer sur **A**. L'écran compte les passages de l'aimant, jusqu'à 21. Pendant la première série, vérifier que le nombre augmente de un à chaque passage de la masse.
5. Lire la période en secondes. Noter le numéro d'essai affiché et la longueur : le programme ne connaît pas les réglages du pendule.
6. Refaire un essai avec la même longueur.
7. Recommencer avec 75 cm, 50 cm et 25 cm, en gardant la même masse et le même angle.

### Effet de la masse

1. Revenir à 50 cm.
2. Changer de masse et **mesurer de nouveau la longueur** : le centre d'une masse plus grosse n'est pas à la même hauteur. Régler le fil pour retrouver 50 cm.
3. Faire deux essais par masse, avec le même angle.

### Ce que dit l'écran

| Message         | Signification                                                                                                                                 |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `0/21` passages | aucun passage n'a encore été vu, et la série ne s'annule pas seule : si ce nombre ne change pas, l'arrêter avec **A** et rapprocher le module |
| `7/21` passages | la série est en cours ; **A** l'arrête. Le nombre 20 n'est jamais affiché, c'est voulu                                                        |
| Passage manqué  | un passage a été manqué ou compté deux fois : rapprocher le module ou tourner l'aimant, puis recommencer                                      |
| Série annulée   | aucun passage pendant 5 secondes en cours de série : le pendule s'est arrêté ou passe trop loin                                               |
| Capteur absent  | le module est débranché ; au rebranchement, la série repart de zéro au premier passage                                                        |
| sans fichier    | la période s'affiche, mais n'est pas enregistrée : la recopier                                                                                |

Une série arrêtée ou annulée n'écrit rien dans le fichier.

## Les résultats

<!-- EN ATTENTE : courbe et CSV relevés -->

Chaque série complète ajoute une ligne à `PENDULE.CSV`, qui a trois colonnes :

| Colonne     | Contenu                                                                          |
| ----------- | -------------------------------------------------------------------------------- |
| `essai`     | le numéro de la série ; il repart de 1 à chaque démarrage du programme           |
| `passages`  | toujours 21, soit 20 demi-périodes, donc 10 périodes                             |
| `periode_s` | la période en secondes : la durée entre le 1er et le 21e passage, divisée par 10 |

Pour ouvrir ce fichier sur l'ordinateur, voir [Récupérer les mesures](./index.md#recuperer-les-mesures).

## Exploiter les mesures

Dans le tableur, ajouter une colonne avec la longueur L de chaque essai, en mètres, puis une colonne T² (la période au carré). Tracer T en fonction de L, puis T² en fonction de L, et demander pour ce second nuage de points une droite de tendance.

**La loi.** Pour de petites oscillations, la période d'un pendule simple (une masse très petite au bout d'un fil léger) est :

```text
T = 2π × √(L / g)
```

T est en secondes, L en mètres, et g = 9,81 m/s² est l'intensité de la pesanteur (9,81 N/kg). Dans le tableur, avec la longueur en `D2` : `=2*PI()*RACINE(D2/9,81)`.

Ces valeurs sont **calculées** avec cette loi ; elles servent d'ordre de grandeur :

| Longueur (m) | Période calculée (s) |
| :----------: | :------------------: |
|     0,25     |         1,00         |
|     0,50     |         1,42         |
|     0,75     |         1,74         |
|     1,00     |         2,01         |

Pendant le mouvement, l'énergie potentielle, la plus grande quand la masse est au plus haut, se change en énergie cinétique, la plus grande au point le plus bas, puis l'inverse ; la fiche [Mettre les énergies en perspective](https://wiki.labaixbidouille.com/ressources/steamcity/energy-perspectives) du Wiki@LAB utilise le pendule pour observer cet échange.

### Questions pour la classe

1. La période double-t-elle quand la longueur double ?
2. Comment vérifier que les mesures suivent la loi ?
3. Que vaut g d'après les mesures ?
4. La masse change-t-elle la période ?
5. Quelle longueur donne une période de 1 seconde ?
6. Pourquoi mesurer dix périodes plutôt qu'une ?

<details>
<summary>Réponses attendues</summary>

1. Non. Elle est multipliée par √2, soit environ 1,41. Il faut une longueur quatre fois plus grande pour doubler la période.
2. D'après la loi, T² = (4π² / g) × L : les points de T² en fonction de L doivent s'aligner sur une droite qui passe par l'origine.
3. La pente a de la droite vaut 4π² / g, donc g = 4π² / a. Avec g = 9,81 m/s², la pente attendue est d'environ 4,02 s²/m.
4. Non, d'après la loi : la masse n'y figure pas. Les écarts entre deux masses doivent être du même ordre que ceux entre deux essais identiques. Un écart plus grand vient souvent d'une longueur qui a changé avec la masse.
5. L = g × T² / (4π²), soit environ 0,25 m.
6. Une erreur sur l'instant de départ ou d'arrivée se partage entre les dix périodes : son effet sur le résultat est dix fois plus petit.

</details>

## Limites et incertitudes

- **La longueur** est souvent la première source d'erreur. Une erreur relative sur L compte pour moitié sur T : 5 mm sur 25 cm font 2 % sur L et 1 % sur T.
- **L'angle** : la loi ne vaut que pour de petites oscillations. D'après le calcul, la vraie période dépasse celle de la loi d'environ 0,2 % pour un angle de départ de 10°, 0,8 % pour 20° et 1,7 % pour 30°.
- **Le modèle** : une masse longue ou large, ou un fil lourd, s'éloigne du pendule simple.
- **Les décimales** : l'écran en montre trois, ce qui ne garantit pas une exactitude au millième de seconde. Comparer les essais identiques et ne garder que les chiffres qui se répètent.
- **Un passage faux** peut échapper au contrôle, au tout début ou à la toute fin d'une série. Refaire un essai qui s'écarte nettement des autres.
- **Une période deux fois trop courte ou deux fois trop longue**, dans tous les essais, vient sans doute de passages toujours comptés deux fois, ou manqués une fois sur deux. Le programme ne le voit pas, car la série paraît régulière. Si le nombre affiché n'augmente pas de un à chaque passage, changer la distance ou le sens de l'aimant.
- **Un débranchement bref**, de moins de 2 secondes environ, n'est pas vu : refaire la série.

<!-- EN ATTENTE : régularité du Magnet Sensor (essai de 21 passages) et comparaison à un chronomètre -->

## Pour aller plus loin

- **L'amplitude** : garder la longueur et mesurer la période pour des angles de 5°, 10°, 20° et 30°. L'écart attendu est petit : se voit-il dans les mesures ?
- **Une horloge** : calculer la longueur d'un pendule qui passe au point le plus bas toutes les secondes (période de 2 s, environ 0,99 m), la régler, puis vérifier.
- **Le capteur** : [Le capteur d'aimant Jacdac](../../micropython/parcours/jacdac/aimant.md) montre comment lire la force du champ.

_Adapté de la fiche [Mesurer le temps au pendule](https://wiki.labaixbidouille.com/ressources/thedexterlab/mesurer-temps-pendule) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
