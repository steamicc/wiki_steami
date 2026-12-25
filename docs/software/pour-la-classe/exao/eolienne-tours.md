---
title: 'À quelle vitesse tourne une éolienne selon le vent ?'
sidebar_label: Vitesse d'une éolienne
sidebar_position: 4
description: "Mesurer la vitesse de rotation d'une éolienne ou d'un anémomètre, en tours par minute, avec un aimant et un capteur."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter néodyme anémomètre MOYENNE -->

# À quelle vitesse tourne une éolienne selon le vent ?

Un vent plus fort fait tourner une éolienne plus vite, mais de combien ? Un aimant collé sur la partie qui tourne passe devant un capteur à chaque tour, et la carte donne la vitesse de rotation.

:::info En bref

- **Disciplines** : physique-chimie, technologie.
- **Niveau indicatif** : collège et lycée.
- **Durée** : environ 1 h, avec une éolienne ou un anémomètre déjà construit.
- **Matériel** : une carte STeaMi, le module Magnet Sensor (capteur d'aimant) du kit Jacdac A de KittenBot et son câble, un petit aimant, une petite éolienne ou un anémomètre, un ventilateur à plusieurs vitesses, un mètre ruban, un tableur.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

Un **anémomètre** est un appareil qui sert à mesurer la vitesse du vent. Le modèle à coupelles, facile à construire avec des gobelets et des pailles, est décrit dans la fiche [Construire une machine éolienne à 50 g](https://wiki.labaixbidouille.com/ressources/thedexterlab/machine-vent-poids) du Wiki@LAB.

## Le montage

:::danger Pales et ventilateur en mouvement

- Utiliser un ventilateur muni de sa grille.
- Garder les doigts loin des pales. Attacher les cheveux longs, retirer écharpes et cordons.
- Se tenir sur le côté, jamais dans le plan où tournent les pales : une pièce mal fixée peut être projetée.
- Couper le ventilateur et attendre l'arrêt complet avant de toucher au montage.

:::

<!-- EN ATTENTE : photo du montage -->

1. Fixer solidement l'aimant sur l'axe ou près du centre, avec de la colle. Il ne doit pas pouvoir se détacher. S'il déséquilibre la rotation, ajouter un contrepoids non aimanté du côté opposé.
2. Brancher le Magnet Sensor sur le connecteur Jacdac de la carte. [Jacdac](../../micropython/parcours/jacdac/index.md#brancher) est un système de modules qui se branchent par un simple câble, sans plaque d'essai.
3. Fixer le module à un support immobile, là où l'aimant passe une fois par tour, tout près et sans toucher.
4. Faire tourner l'axe à la main, ventilateur éteint, pour vérifier que rien ne frotte.
5. Placer le ventilateur en face de l'éolienne et mesurer la distance qui les sépare.

Un petit aimant puissant (néodyme) est dangereux s'il est avalé, et ne doit pas s'approcher d'un appareil médical implanté.

## Le programme

La carte note l'instant de chaque passage de l'aimant. Toutes les 5 secondes, elle en déduit la vitesse de rotation, l'affiche et l'enregistre.

```python file=.external/micropython-steami-sample/examples/exao/eolienne-tours/main.py confirm="Nomme le fichier du disque USB EOLIENNE.CSV et y ajoute une ligne toutes les 5 secondes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

**Dossier** : <LienSample id="exao/eolienne-tours" />.

Le bouton **Essayer sur la carte** installe aussi la bibliothèque `jacdac`, qui fait dialoguer la carte et le module. Avec un autre outil, l'[installer](../../micropython/parcours/jacdac/index.md#installer) d'abord.

Deux réglages sont en tête du programme : `FENETRE_S`, la durée d'un relevé (5 secondes), et `AIMANTS_PAR_TOUR`, à changer si plusieurs aimants sont répartis régulièrement autour de l'axe. Pour les changer, cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du code : cet [éditeur en ligne](../../micropython/outils/steami-python/index.md) montre un aperçu du programme. Cliquer ensuite sur **Ouvrir dans un nouveau projet** : le programme devient modifiable. Il se lance alors depuis l'éditeur (voir [Essayer ou envoyer](../../micropython/outils/steami-python/carte.md#essayer-ou-envoyer)).

:::warning Un seul fichier de mesures sur la carte

Les mesures vont dans `EOLIENNE.CSV`. Si l'écran affiche « Autre fichier », la carte contient encore les mesures d'une autre activité : **B** les efface pour de bon, **A** continue sans rien enregistrer. Les [récupérer](./index.md#recuperer-les-mesures) avant de les effacer.

:::

## Le protocole

1. Lancer le programme en tenant **B** jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)), pour partir d'un fichier vide.
2. Mettre le ventilateur sur sa vitesse la plus faible et attendre que la rotation soit régulière.
3. Appuyer sur **A**. Toutes les 5 secondes, l'écran donne la vitesse en tours par minute, puis le temps écoulé.
4. Laisser tourner une minute, soit une douzaine de relevés. Noter le réglage du ventilateur, le temps du premier relevé et celui du dernier : le programme ne connaît pas le vent.
5. Appuyer sur **A** pour mettre en pause. Changer la vitesse du ventilateur, attendre que la rotation soit régulière, puis reprendre avec **A**. Le temps continue de compter pendant la pause.
6. Recommencer pour chaque vitesse du ventilateur, sans changer la distance.

Pour obtenir plus de vents différents, garder une vitesse du ventilateur et changer la distance.

### Ce que dit l'écran

| Message        | Signification                                                                                          |
| -------------- | ------------------------------------------------------------------------------------------------------ |
| `0.0`          | aucun passage en 5 secondes : l'éolienne est arrêtée, ou l'aimant passe trop loin                      |
| Trop lent      | un seul passage, pas assez pour calculer une vitesse ; rien n'est écrit                                |
| Capteur absent | le module est débranché ; la mesure reprend seule au rebranchement                                     |
| sans fichier   | la vitesse s'affiche, mais n'est pas enregistrée                                                       |
| fichier plein  | après un peu plus de deux heures de mesure ; copier le fichier, puis l'effacer avec **B** au démarrage |

En dessous de 12 tours par minute, l'aimant peut ne pas passer pendant un relevé : augmenter `FENETRE_S` (voir [Le programme](#le-programme)).

## Les résultats

<!-- EN ATTENTE : courbe et CSV relevés -->

Le fichier `EOLIENNE.CSV` a deux colonnes :

| Colonne     | Contenu                                                       |
| ----------- | ------------------------------------------------------------- |
| `temps_s`   | le temps depuis le premier appui sur **A**, pauses comprises  |
| `tours_min` | la vitesse de rotation pendant le relevé, en tours par minute |

Pour ouvrir ce fichier sur l'ordinateur, voir [Récupérer les mesures](./index.md#recuperer-les-mesures).

## Exploiter les mesures

Dans le tableur, tracer `tours_min` en fonction de `temps_s` : chaque vent doit former un palier. Calculer la moyenne de chaque palier avec `=MOYENNE(…)`, sans les relevés où la vitesse change encore, puis tracer un graphique en barres : une barre par réglage du ventilateur.

**De la rotation à la vitesse d'un point.** Un point situé à la distance R de l'axe parcourt un cercle de longueur 2πR à chaque tour. Pour N tours par minute, sa vitesse est :

```text
v = 2π × R × N / 60
```

R est en mètres et v en mètres par seconde. Exemple de calcul : une coupelle à 10 cm de l'axe, à 120 tours par minute, avance à 2π × 0,10 × 120 / 60 ≈ 1,3 m/s.

### Questions pour la classe

1. À 120 tours par minute, combien de tours l'éolienne fait-elle en une seconde ? Combien dure un tour ?
2. Pourquoi ne pas simplement compter les tours pendant 5 secondes ?
3. La vitesse des coupelles d'un anémomètre est-elle celle du vent ?
4. Pourquoi attendre avant de mesurer, après un changement de vent ?
5. Une éolienne qui tourne plus vite qu'une autre est-elle forcément plus puissante ?

<details>
<summary>Réponses attendues</summary>

1. 120 / 60 = 2 tours par seconde. Un tour dure donc 0,5 s.
2. Un tour de plus ou de moins en 5 secondes change le résultat de 12 tours par minute. Le programme mesure plutôt la durée entre deux passages éloignés et la divise par le nombre de tours : le résultat est plus fin.
3. Non. Les coupelles vont moins vite que le vent, à cause des frottements et de l'air qui freine celles qui reviennent face au vent. Il faut étalonner l'anémomètre : comparer sa vitesse à celle d'un appareil de référence, pour plusieurs vents.
4. L'éolienne a une inertie : elle met un certain temps à atteindre sa nouvelle vitesse.
5. Non. La puissance dépend aussi de la force que l'axe peut exercer en tournant, le **couple**. Une éolienne à vide peut tourner vite et s'arrêter à la moindre charge. L'activité [Puissance d'une éolienne](./eolienne-levage.md) mesure cette puissance.

</details>

## Limites et incertitudes

- **Des passages manqués** donnent une vitesse trop basse, sans aucun message. Une vitesse qui baisse d'un coup quand le vent augmente vient sans doute de là : rapprocher le module de l'aimant.
- **Vérifier à vitesse lente** : compter les tours à l'œil pendant 30 secondes, multiplier par 2 et comparer à l'écran.
- **Le vent d'un ventilateur** est irrégulier et change avec la distance et la position. Ne rien déplacer entre deux mesures à comparer.
- **La décimale affichée** ne dit pas l'exactitude. L'écart entre les relevés d'un même palier donne une meilleure idée de l'incertitude.
- **Un débranchement bref** du module, de moins de 2 secondes environ, n'est pas vu et peut donner un relevé trop bas : refaire la série.

<!-- EN ATTENTE : vitesse de rotation la plus grande que le Magnet Sensor suit, à mesurer -->

## Pour aller plus loin

- **La forme des pales** : garder le même vent et changer le nombre de pales, leur largeur ou leur inclinaison. Ne changer qu'une chose à la fois.
- **Étalonner un anémomètre** : placer à côté un anémomètre du commerce et tracer la vitesse du vent en fonction des tours par minute. Si les points s'alignent, la droite de tendance convertit les tours en vitesse du vent, dans l'intervalle mesuré.
- **Dehors** : relever le vent pendant une récréation, dans un endroit dégagé.

_Adapté des fiches [Construire une station météo complète](https://wiki.labaixbidouille.com/ressources/thedexterlab/solution-meteo) et [Construire une machine éolienne à 50 g](https://wiki.labaixbidouille.com/ressources/thedexterlab/machine-vent-poids) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
