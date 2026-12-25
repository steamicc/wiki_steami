---
title: 'À quel moment de la journée reçoit-on le plus de lumière ?'
sidebar_label: Ensoleillement
sidebar_position: 6
description: 'Relever la lumière reçue toutes les deux minutes, du matin au soir, et tracer la courbe de la journée.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter lumiere -->

# À quel moment de la journée reçoit-on le plus de lumière ?

Un panneau solaire dépend de la lumière qu'il reçoit, et elle change sans cesse. Un capteur posé au même endroit du matin au soir montre à quel moment il y en a le plus.

:::info En bref

- **Disciplines** : physique-chimie, SVT, technologie.
- **Niveau indicatif** : collège et lycée.
- **Durée** : 30 minutes d'installation, une journée de relevé sans surveillance, puis 1 h d'exploitation.
- **Matériel** : une carte STeaMi, le module Light Sensor (capteur de lumière) du kit Jacdac A de KittenBot et son câble, un chargeur USB, de l'adhésif, une feuille de papier blanc, un tableur.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## Le montage

:::danger Ne jamais regarder le Soleil

Ne jamais regarder le Soleil en face, même un instant, même avec des lunettes de soleil, et surtout pas à travers un instrument. Pour orienter le module, observer son **ombre**, jamais le Soleil.

:::

<!-- EN ATTENTE : photo du montage -->

1. Choisir un endroit d'où le ciel est bien dégagé : un rebord de fenêtre, ou dehors par temps sec.
2. Brancher le Light Sensor sur le connecteur Jacdac de la carte. [Jacdac](../../micropython/parcours/jacdac/index.md#brancher) est un système de modules qui se branchent par un simple câble, sans plaque d'essai.
3. Fixer le module à plat avec de l'adhésif, capteur vers le haut. Il ne doit plus bouger de la journée.
4. Mettre la carte **à l'ombre et à l'abri de la pluie** : seul le module doit être exposé.
5. Une fois le programme enregistré sur la carte (voir [Le programme](#le-programme)), alimenter la carte avec un chargeur USB. Si le module est dehors, laisser le chargeur et la prise **à l'intérieur, au sec** : seul le câble USB sort. Rentrer le montage si la pluie menace.

Derrière une fenêtre, noter vers quel point cardinal elle est orientée : la courbe en dépend.

<!-- EN ATTENTE : autonomie sur batterie pour un relevé d'une journée -->

## Le programme

L'écran suit la lumière en continu. Après un appui sur **A**, la carte en enregistre la valeur toutes les 2 minutes.

```python file=.external/micropython-steami-sample/examples/exao/ensoleillement/main.py confirm="Nomme le fichier du disque USB SOLEIL.CSV et y ajoute une ligne toutes les 2 minutes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

**Dossier** : <LienSample id="exao/ensoleillement" />.

Le bouton **Essayer sur la carte** installe aussi la bibliothèque `jacdac`, qui fait dialoguer la carte et le module. Avec un autre outil, l'[installer](../../micropython/parcours/jacdac/index.md#installer) d'abord.

Ce bouton convient pour un essai. Pour une journée loin de l'ordinateur, enregistrer le programme sur la carte :

1. Cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du code. Cet [éditeur en ligne](../../micropython/outils/steami-python/index.md) montre un aperçu du programme.
2. Cliquer sur **Ouvrir dans un nouveau projet**.
3. Connecter la carte, puis cliquer sur **Envoyer** (voir [Envoyer sur la carte](../../micropython/outils/steami-python/carte.md#envoyer-sur-la-carte)).
4. Débrancher la carte de l'ordinateur et la brancher au chargeur : le programme démarre avec elle.

:::warning Un seul fichier de mesures sur la carte

Les mesures vont dans `SOLEIL.CSV`. Si l'écran affiche « Autre fichier », la carte contient encore les mesures d'une autre activité : **B** les efface pour de bon, **A** continue sans rien enregistrer. Les [récupérer](./index.md#recuperer-les-mesures) avant de les effacer.

:::

## Le protocole

### Avant le relevé

1. Démarrer le programme en tenant **B** jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)), pour partir d'un fichier vide.
2. L'écran affiche la lumière en pourcentage, mise à jour chaque seconde. Passer la main au-dessus du module : la valeur doit baisser.
3. Si possible, faire un essai en plein soleil. Si l'écran reste bloqué à sa valeur la plus haute, le module est peut-être **saturé** : il ne distingue plus les fortes lumières. Le couvrir d'une feuille de papier blanc, et garder la même feuille pendant tout le relevé.

### Le relevé

1. Le matin, appuyer sur **A** et **noter l'heure** : la carte ne la connaît pas, elle compte les secondes depuis cet appui. La première mesure est écrite aussitôt, puis une toutes les 2 minutes.
2. Vérifier que l'écran affiche « 1 mesure », puis « 2 mesures » deux minutes plus tard.
3. Laisser la carte jusqu'au soir sans rien déplacer. Noter de temps en temps l'heure et le ciel : dégagé, voilé, couvert.
4. Le soir, appuyer sur **A** pour mettre en pause avant de débrancher.

Le fichier contient au moins 22 heures de mesures. Ensuite, plus rien n'est enregistré.

Si le courant est coupé, le programme enregistré sur la carte redémarre avec elle, mais il attend un nouvel appui sur **A**, et le temps repart de 0. Une ligne vide sépare alors les deux relevés dans le fichier : noter aussi la nouvelle heure de départ.

### Ce que dit l'écran

| Message       | Signification                                                                          |
| ------------- | -------------------------------------------------------------------------------------- |
| `--`          | le module est débranché ; la mesure reprend seule au rebranchement                     |
| 3 mesures     | le relevé est en cours : nombre de mesures enregistrées depuis le démarrage            |
| en pause      | rien n'est enregistré, le temps continue de compter ; **A** reprend le relevé          |
| sans fichier  | la lumière s'affiche, mais n'est pas enregistrée                                       |
| fichier plein | plus rien n'est enregistré : copier le fichier, puis l'effacer avec **B** au démarrage |

## Les résultats

<!-- EN ATTENTE : courbe et CSV relevés -->

Le fichier `SOLEIL.CSV` a deux colonnes :

| Colonne       | Contenu                                                             |
| ------------- | ------------------------------------------------------------------- |
| `temps_s`     | les secondes depuis le premier appui sur **A**, pauses comprises    |
| `lumiere_pct` | la lumière reçue, en pourcentage de la plus grande valeur du module |

Pour ouvrir ce fichier sur l'ordinateur, voir [Récupérer les mesures](./index.md#recuperer-les-mesures).

## Exploiter les mesures

1. Dans le tableur, écrire l'heure de départ dans la cellule `E1`, par exemple `08:15`.
2. Dans une colonne « heure », calculer `=$E$1+A2/86400` et recopier la formule vers le bas. Un jour compte 86 400 secondes, et le tableur compte les heures en fractions de jour. Mettre la colonne au format heure.
3. Tracer `lumiere_pct` en fonction de l'heure, avec un graphique en nuage de points.
4. Reporter sur la courbe les observations du ciel.

**Le modèle.** Par ciel dégagé, l'énergie solaire reçue chaque seconde par une surface horizontale dépend surtout de la hauteur du Soleil au-dessus de l'horizon. Pour un même rayonnement direct, elle est proportionnelle au sinus de cette hauteur : un faisceau rasant s'étale sur une plus grande surface. L'air absorbe aussi davantage de lumière quand le Soleil est bas. La courbe attendue est donc une cloche, la plus haute au **midi solaire**, quand le Soleil est au plus haut. Des nuages la creusent.

**Ordres de grandeur** : en plein soleil, une surface face au Soleil reçoit environ 1 000 W/m² au niveau du sol. Une salle de classe éclairée reçoit quelques centaines de lux (l'unité d'éclairement), le plein soleil d'été environ 100 000 lux.

### Questions pour la classe

1. À quelle heure la lumière est-elle la plus forte ? Est-ce à 12 h ?
2. Comment reconnaître le passage d'un nuage sur la courbe ?
3. La lumière est-elle nulle quand le ciel est couvert ?
4. Combien reçoit une surface horizontale quand le Soleil est à 30° de hauteur, par rapport à 60°, pour un même rayonnement direct ?
5. À quel moment faire fonctionner une machine à laver alimentée par des panneaux solaires ?

<details>
<summary>Réponses attendues</summary>

1. Par ciel dégagé et avec un module à plat dans un lieu dégagé, le maximum est proche du midi solaire. En France métropolitaine, il a lieu entre 12 h 05 et 13 h 35 environ en heure d'hiver, et à peu près une heure plus tard en heure d'été, selon la date et la longitude. Derrière une fenêtre, l'orientation peut le déplacer : le matin à l'est, l'après-midi à l'ouest.
2. La lumière baisse brusquement, puis remonte, alors que la hauteur du Soleil change lentement.
3. Non. Les nuages diffusent une partie de la lumière dans toutes les directions.
4. sin 30° / sin 60° ≈ 0,50 / 0,87 ≈ 0,58, soit un peu moins de 60 %.
5. Autour du maximum de la courbe, si les panneaux sont orientés comme le module.

</details>

## Limites et incertitudes

- **Un pourcentage n'est ni un éclairement en lux, ni une énergie.** C'est une fraction de la plus grande valeur que le module sait donner. Il sert à comparer des moments mesurés avec le même module, au même endroit et dans la même direction.
- **La proportionnalité** entre ce pourcentage et la lumière reçue n'a pas été vérifiée : 40 % ne veut pas forcément dire deux fois plus de lumière que 20 %.
- **La saturation** aplatit le haut de la courbe. Un palier parfaitement plat en plein soleil est suspect.
- **L'entourage** compte : l'ombre d'un arbre ou d'un mur, un reflet, la vitre.
- **Une mesure toutes les 2 minutes** peut manquer un nuage rapide, ou n'en montrer qu'un seul point.
- **Un module débranché** laisse un trou dans le relevé, qui reprend seul au rebranchement. Après une coupure de quelques secondes, rien ne se voit dans le fichier : remettre le module exactement à la même place.

<!-- EN ATTENTE : pourcentages en plein soleil, module nu puis derrière une feuille blanche -->

## Pour aller plus loin

- **Comparer deux journées**, l'une dégagée, l'autre couverte, ou deux saisons, sans changer le montage.
- **Comparer deux orientations** : deux cartes et deux modules, l'un à plat, l'autre incliné vers le sud. Placer d'abord les deux modules côte à côte pour voir l'écart entre eux.
- **Ajouter un panneau solaire** : mesurer en même temps la tension d'une petite cellule branchée sur une résistance, avec un multimètre, et comparer les deux courbes.
- **Le capteur** : [Le capteur de lumière Jacdac](../../micropython/parcours/jacdac/lumiere.md) présente un programme plus court.

_Adapté des fiches [Étudier un panneau solaire sur une journée](https://wiki.labaixbidouille.com/ressources/thedexterlab/panneau-solaire-journee) et [Étudier l'énergie de la lumière](https://wiki.labaixbidouille.com/ressources/thedexterlab/lumiere-energie) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
