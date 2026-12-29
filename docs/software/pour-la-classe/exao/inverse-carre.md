---
title: 'Deux fois plus loin de la lampe, combien de lumière en moins ?'
sidebar_label: Lumière et distance
sidebar_position: 17
description: "S'éloigner d'une lampe, mesurer la lumière à chaque distance, et découvrir la loi en carré inverse avec la carte STeaMi. Montage, exemple de calcul et limites."
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter halogène DECALAGE lumiere corrigee diffusante exao -->

# Deux fois plus loin de la lampe, combien de lumière en moins ?

![Près de la lampe, une puce est éblouie ; loin d'elle, une autre plisse les yeux pour lire dans la pénombre](/img/software/exao/inverse-carre-banniere.webp)

Le soir, pour mieux lire, on rapproche son livre de la lampe. Quelques dizaines de centimètres suffisent à tout changer. À l'autre bout de la chambre, la même lampe ne permet presque plus de lire, et pourtant elle brille toujours autant.

Avant de commencer, faire parier la classe : si l'on se place **deux fois plus loin** de la lampe, reçoit-on **deux fois**, **trois fois** ou **quatre fois** moins de lumière ? Noter les votes au tableau. Beaucoup choisissent « deux fois », et c'est bien naturel.

:::info En bref

- **Pour qui** : au collège, comparer la lumière quand la distance double ; au lycée, retrouver la loi en 1/d² et discuter ses limites.
- **Disciplines** : physique-chimie, mathématiques.
- **Durée** : environ 1 h 30, dont 30 minutes de montage.
- **Matériel, par groupe** : une carte STeaMi, le module Solar Sensor (capteur de lumière) du Climate Action Kit de Forward Education et un câble long du kit, une petite lampe à LED, un carton clair et rigide de 50 cm de côté, une boîte solide d'environ 40 cm de large et 18 cm de haut, des livres pour surélever la lampe et caler le carton, un mètre ruban, de l'adhésif, du papier ou du tissu sombre.
- **Salle** : à assombrir, avec environ 1,50 m de table dégagée.

:::

:::note Une fiche à essayer avant la classe

Le programme n'a tourné que dans une simulation : il n'a pas encore été essayé sur une carte avec les vrais modules. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : la même lumière, étalée sur plus de surface

La lumière d'une lampe ne s'use pas en chemin : elle s'étale. Imaginer un faisceau qui éclaire juste un carreau. Deux fois plus loin, il est deux fois plus large **et** deux fois plus haut : il couvre quatre carreaux.

[![Un faisceau part d'une lampe et traverse trois écrans. À la première distance, il couvre 1 carreau. Deux fois plus loin, 4 carreaux, qui reçoivent chacun 4 fois moins de lumière. Trois fois plus loin, 9 carreaux, qui en reçoivent chacun 9 fois moins](/img/diagrams/exao-inverse-carre-idee.svg)](pathname:///img/diagrams/exao-inverse-carre-idee.svg)

Voilà la prédiction à vérifier. Quand la distance est multipliée par 2, la lumière reçue est divisée par 2 × 2 = 4. C'est la **loi en carré inverse**.

La carte fait deux mesures à la fois. Le Solar Sensor regarde la lampe et donne la lumière reçue. Le [capteur de distance](../../../hardware/main-components/sensors/vl53l1x.md) de la carte dit à combien elle se trouve : il envoie une lumière invisible, sans danger pour les yeux, qui rebondit sur un carton placé à côté de la lampe.

La lumière s'affiche en **pourcentage**, de 0 dans le noir à 100 pour la plus grande valeur du module. Ce ne sont pas des lux, l'unité d'éclairement des physiciens. Ce nombre sert à comparer des places entre elles.

## Le montage

[![Vue de dessus. À gauche, la lampe et un carton de 50 cm de large sont côte à côte, sur le même trait. En face, une boîte porte la carte, tournée vers le carton, et le Solar Sensor, tourné vers la lampe, à 30 cm l'un de l'autre. La boîte recule en ligne droite, de 20 à 100 cm](/img/diagrams/exao-inverse-carre-montage.svg)](pathname:///img/diagrams/exao-inverse-carre-montage.svg)

<!-- EN ATTENTE : photo du montage ; longueur du câble long du kit (un peu plus de 30 cm nécessaires entre la carte et le module) -->

La page [Le capteur solaire Jacdac](../../micropython/parcours/jacdac/soleil.md) montre le module en photo.

:::warning Une lampe à LED, pas d'éblouissement, pas de câble qui traîne

Le carton touche la lampe : choisir une **lampe à LED**, qui chauffe peu. Une ampoule halogène ou à filament devient brûlante, pour les doigts comme pour le carton.

Ne pas regarder la lampe de près, et ne pas se pencher à la place du module. L'écran regarde le carton : pour le lire, se placer sur le côté de la table, **du côté de la carte et non de la lampe**, sans se tourner vers la lampe.

Dans une salle sombre, un câble au sol fait trébucher. Faire passer ceux de la lampe et de la carte derrière la table, ou les coller au sol. Laisser du mou à celui de la carte, qui va reculer de 80 cm.

:::

1. **Tracer un trait sur la table**, en travers. Poser la lampe sur des livres, son centre à 25 cm de haut, et amener sa face éclairante juste au-dessus du trait. C'est de là que partent toutes les distances. Avec une ampoule ronde, mettre son centre au-dessus du trait.
2. **Dresser le carton sur ce même trait**, contre le bord de la lampe, et le caler par-derrière avec des livres. La carte mesure la distance du carton : s'il est devant ou derrière la lampe, toutes les distances sont fausses.
3. **Installer la carte et le module sur la boîte**, au bord, bien alignés. La carte est debout. Son capteur de distance, deux petits rectangles dorés à droite de l'écran, vise le milieu du carton. Le Solar Sensor est à 30 cm de ce capteur, sa face marquée « Solar » vers la lampe. Les fixer avec de l'adhésif : ils bougeront ensemble.
4. **Brancher le Solar Sensor** sur le connecteur Jacdac de la carte, avec un câble long. S'il est trop court, le Cable Extender du kit relie deux câbles bout à bout. Ne pas brancher sur la carte le Breakout Board du kit, qui a sa propre batterie.
5. **Vérifier les hauteurs** : le capteur de distance, le module et le centre de la lampe sont tous à 25 cm au-dessus de la table.
6. **Marquer les places** avec de l'adhésif, à 20, 25, 30, 40, 60, 80 et 100 cm du trait. L'avant de la boîte viendra sur ces marques. Le mètre ruban sert à la placer ; la carte mesurera la vraie distance.
7. **Calmer la pièce** : stores baissés, autres lampes éteintes, écran de l'ordinateur tourné ailleurs, table couverte de sombre. Les murs clairs doivent être loin de la lampe, car ils renvoient sa lumière.

Pourquoi un si grand carton, et pourquoi 25 cm de haut ? Le capteur de distance ne vise pas un point. La zone qu'il voit s'élargit comme le faisceau d'une lampe de poche : elle mesure environ la moitié de la distance.

[![Deux vues de côté, avec le carton à 100 cm. À gauche, le capteur est à 25 cm de haut : la zone qu'il voit tombe tout entière sur le carton. À droite, la carte est posée sur la table : la zone vue touche la table dès 28 cm environ, et la distance peut être trop courte](/img/diagrams/exao-inverse-carre-hauteur.svg)](pathname:///img/diagrams/exao-inverse-carre-hauteur.svg)

Rien d'autre que le carton ne doit entrer dans cette zone : ni la table, ni une main, ni les livres ou le pied de la lampe. Pour un montage plus petit, s'arrêter à 60 cm : un carton de 30 cm, une hauteur de 15 cm et 20 cm entre la carte et le module suffisent alors.

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/inverse-carre) et le lancer [dans le simulateur](./index.md#simulateur).

Un seul point, pour apprendre les gestes. Placer la boîte à 40 cm et laisser la lampe **éteinte**.

```python file=.external/micropython-steami-sample/examples/exao/inverse-carre/main.py replie confirm="Nomme le fichier du disque USB CARRE.CSV et y ajoute une ligne par point ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

1. Brancher la carte à l'ordinateur et cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même** : la page prévient que le programme écrit dans le fichier de mesures. La première fois, ce bouton installe aussi la bibliothèque `jacdac`, qui permet à la carte de parler au module.
2. Appuyer sur le **bouton B** de la carte, puis retirer la main. Au bout de 6 secondes environ, l'écran affiche « fond mesuré ». Le **fond** est la lumière qui reste sans la lampe : celle de la pièce et celle de l'écran.
3. Allumer la lampe. L'écran donne la lumière du moment et la distance, par exemple « à 40.2 cm ».
4. Vérifier cette distance au mètre ruban, du trait jusqu'au module. Un écart de 2 cm ou plus se corrige avant de continuer : voir [Si ça ne marche pas](#si-ça-ne-marche-pas).
5. Appuyer sur le **bouton A**, puis retirer la main. La carte attend 2 secondes, puis fait 20 lectures en 4 secondes. Ne plus bouger jusqu'au résultat.

<video src="/img/software/exao/inverse-carre-video.webm" poster="/img/software/exao/inverse-carre-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : lampe éteinte, un appui sur B mesure le fond. La lampe s'allume, puis un appui sur A enregistre un point à 20, 40 et 80 centimètres. À chaque fois que la distance double, la lumière affichée est divisée par 4 environ, et le produit change peu"></video>

_Le vrai programme, avec une lampe simulée. Les mesures sont accélérées._

**Ce qu'on doit voir** : pendant 6 secondes, un résultat comme celui-ci.

```text
20.48 %
1 : 40.2 cm
prod. 33096
```

En grand, la lumière due à la lampe seule : la carte a déjà retiré le fond. Dessous, le numéro du point et la distance. La dernière ligne est le **produit** : la lumière multipliée par la distance en centimètres, deux fois de suite. Il servira à tester la loi.

<!-- EN ATTENTE : rien n'est encore essayé sur une carte avec le vrai Solar Sensor (ni avec le Light Sensor de KittenBot, que la bibliothèque accepte aussi) : pourcentages obtenus à 20 et 100 cm, saturation, linéarité, distance comparée à une règle, carton près d'une lampe allumée, scintillement -->

## L'expérience

Pour partir d'un fichier vide, redémarrer le programme en tenant le **bouton B** jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)). Lâcher B, attendre que la lumière s'affiche, puis commencer.

1. **Mesurer le fond**, lampe éteinte, avec **B**. La carte l'oublie quand elle redémarre. Le refaire aussi si la lumière de la pièce change.
2. **Allumer la lampe** et attendre que la lumière affichée ne bouge plus. Ne plus toucher à son réglage : seule la distance doit changer.
3. **Prendre un point à 20 cm** avec **A**. Si l'écran répond « Capteur saturé », la lumière dépasse ce que le module sait mesurer : régler la lampe moins fort, ou commencer plus loin.
4. **Reculer la boîte** à la place suivante, bien droit, le module toujours face à la lampe. Appuyer sur **A**.
5. **Continuer jusqu'à 100 cm.** Pendant chaque mesure, tout le monde reste immobile : une ombre ou un vêtement clair change la lumière reçue.
6. **Revenir à 40 cm** et refaire un point. S'il ressemble au premier, la lampe n'a pas changé pendant la séance.

Pas besoin d'atteindre la marque au millimètre, puisque la carte écrit la distance mesurée. Noter quand même les résultats, avec une prédiction **avant** chaque point, à partir du deuxième :

| Point | Place (cm) | Lumière prévue (%) | Lumière affichée (%) | Distance affichée (cm) | Produit |
| :---: | :--------: | :----------------: | :------------------: | :--------------------: | :-----: |
|   1   |     20     |                    |                      |                        |         |
|   2   |     25     |                    |                      |                        |         |
|   3   |     30     |                    |                      |                        |         |
|   …   |            |                    |                      |                        |         |

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés** : le vrai programme a tourné avec une lampe calculée, plate et large de 8 cm, dans une pièce qui renvoie un peu de lumière. Le module y est supposé parfait. Les mesures de la classe seront moins régulières.

[Télécharger ces sept points (CSV)](/docs/exao/inverse-carre-simulee.csv), pour s'exercer au tableur.

<!-- EN ATTENTE : remplacer par la courbe et le CSV relevés -->

Imaginons un groupe qui a pris un point à chacune des sept places. Il a [récupéré le fichier](./index.md#recuperer-les-mesures) `CARRE.CSV` :

```text
point;distance_cm;lumiere_pct;fond_pct;corrigee_pct;produit
1;20.4;80.13;1.20;78.93;32848
2;25.3;51.78;1.20;50.58;32376
3;30.2;37.04;1.20;35.84;32688
4;40.2;21.68;1.20;20.48;33096
5;59.8;10.58;1.20;9.38;33543
6;79.8;6.59;1.20;5.39;34324
7;100.3;4.69;1.20;3.49;35110
```

**Lire une ligne.** Au point 4, le module a reçu 21,68 %. Le fond compte pour 1,20 %. La lampe seule a donc apporté 21,68 − 1,20 = 20,48 % : c'est la colonne `corrigee_pct`.

**Comparer deux places.** Du point 1 au point 4, la distance passe de 20,4 à 40,2 cm : elle a presque doublé. La lumière, elle, passe de 78,93 à 20,48 %. Elle est divisée par 78,93 ÷ 20,48 ≈ 3,9. De 40,2 à 79,8 cm, on double encore : 20,48 ÷ 5,39 = 3,8. Presque 4 à chaque fois !

**Faire le produit.** Si la lumière est divisée par 4 quand la distance double, alors la lumière multipliée par le carré de la distance ne change pas. Au point 4 : 20,48 × 40,2 × 40,2 ≈ 33 096. C'est la dernière colonne.

[![Mesures simulées. De 20 à 100 cm, la lumière est divisée par 23, alors que le produit reste entre 32 376 et 35 110. Il est un peu bas de près, car la lampe n'est pas un point, et un peu haut de loin, car les murs renvoient de la lumière](/img/diagrams/exao-inverse-carre-produit.svg)](pathname:///img/diagrams/exao-inverse-carre-produit.svg)

**Le résultat du groupe** : du premier au dernier point, la lumière est divisée par 23. Le produit, lui, reste entre 32 376 et 35 110, à 5 % environ de sa moyenne, 33 426. La loi en carré inverse décrit bien ces mesures.

**Et ce qui dépasse ?** Le produit n'est pas tout à fait constant : il monte doucement, de 32 600 environ de près à 35 100 de loin. Ce n'est pas du hasard. Dans cette simulation, il y a deux causes :

- **De près, la lampe n'est pas un point.** Ses bords sont plus loin du module que son centre, et elle éclaire un peu moins que prévu.
- **De loin, la pièce s'en mêle.** Les murs et la table renvoient un peu de lumière de la lampe. Quand il n'en arrive presque plus en direct, ce petit supplément se voit.

## Exploiter les mesures

### Au collège

Le tableau suffit, sans formule savante.

1. Chercher deux points dont l'un est deux fois plus loin que l'autre : 20 et 40 cm, 30 et 60 cm, 40 et 80 cm.
2. Diviser la plus grande lumière par la plus petite. Le résultat est-il plus proche de 2, de 3 ou de 4 ?
3. Tracer la lumière en fonction de la distance. La courbe plonge, puis s'aplatit : le même pas de 20 cm change beaucoup la lumière près de la lampe, et très peu loin d'elle.

Avec l'exemple, de 20 à 40 cm, on perd 58 points de pourcentage. De 80 à 100 cm, moins de 2.

### Au lycée

Si la lumière _E_ est proportionnelle à 1/_d_², les points de _E_ en fonction de 1/_d_² s'alignent sur une droite qui passe par l'origine.

[![Mesures simulées. À gauche, la lumière en fonction de la distance plonge puis s'aplatit : 78,9 % à 20 cm, 20,5 % à 40 cm, 5,4 % à 80 cm. À droite, la même lumière en fonction de 1/d² suit une droite qui passe par zéro, de pente 3,27](/img/diagrams/exao-inverse-carre-courbes.svg)](pathname:///img/diagrams/exao-inverse-carre-courbes.svg)

Une fois le fichier [ouvert dans le tableur](./index.md#ouvrir-le-fichier-dans-un-tableur) :

1. En `G2`, calculer 1/_d_², avec _d_ en mètres : `=10000/B2^2`. Recopier vers le bas.
2. En `H2`, recopier la lumière corrigée : `=E2`. Le tableur prend la colonne de gauche pour l'axe horizontal ; elle est ainsi du bon côté.
3. Sélectionner les colonnes G et H, puis demander un graphique en nuage de points.
4. Ajouter une droite de tendance qui passe par l'origine, et afficher son équation. Dans l'exemple, la pente vaut 3,27 : c'est la lumière, en pourcentage, attendue à 1 m.

Les points éloignés se tassent près de zéro : cette droite est surtout guidée par les points proches de la lampe. Regarder aussi la colonne `produit`, qui montre mieux les petits écarts.

**Et si l'on ne connaissait pas la loi ?** Tracer la lumière (colonne E) en fonction de la distance (colonne B), puis demander une courbe de tendance de type **puissance**. Le tableur cherche seul l'exposant. Dans l'exemple, il trouve −1,96, tout près de −2.

### Questions pour la classe

1. Qui a gagné le pari ?
2. Pourquoi retirer le fond ?
3. Avec la lampe de l'exemple, que lirait-on à 2 m ? Pourrait-on le mesurer ?
4. Mars est environ 1,5 fois plus loin du Soleil que la Terre. Combien de fois moins de lumière un panneau solaire y reçoit-il ?
5. Un bureau est mal éclairé. Vaut-il mieux une lampe deux fois plus puissante, ou la même deux fois plus près ?

<details>
<summary>Réponses attendues</summary>

1. « Quatre fois ». La lumière s'étale en largeur et en hauteur : il faut multiplier 2 par 2. Dans l'exemple, on trouve 3,8 à 3,9, un peu moins que 4, à cause de la largeur de la lampe, de la pièce et des distances, qui n'ont pas exactement doublé.
2. Le fond ne vient pas de la lampe et ne diminue pas quand on recule. Au dernier point de l'exemple, il représente 1,20 sur 4,69, soit un quart de la lumière reçue. Sans cette correction, la lumière semblerait divisée par 17 au lieu de 23 entre le premier et le dernier point.
3. Le produit vaut environ 33 000. À 200 cm : 33 000 ÷ (200 × 200) ≈ 0,8 %. C'est moins que le fond, donc très difficile à mesurer. De plus, le capteur de distance s'arrête vers 1,3 m.
4. 1,5 × 1,5 = 2,25 : un peu plus de deux fois moins. Ce calcul ne compte pas l'effet de l'air et des poussières.
5. La même, deux fois plus près : elle éclaire environ quatre fois plus, sans consommer davantage. La lampe deux fois plus puissante ne fait que doubler la lumière.

</details>

## Si ça ne marche pas

Quand un point est refusé, l'écran dit pourquoi, et rien n'est écrit dans le fichier.

| Ce que montre l'écran                     | Ce qui se passe                                                  | Que faire                                                                                                             |
| ----------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| « Fond à mesurer »                        | La carte ne connaît pas encore le fond                           | Éteindre la lampe et appuyer sur **B**                                                                                |
| « Capteur saturé »                        | La lumière dépasse ce que le module sait mesurer                 | Reculer. Ou régler la lampe moins fort, mais refaire alors **tous** les points                                        |
| « Lumière varie »                         | Une ombre est passée, ou la lampe scintille                      | Rester immobile et recommencer. Si le message revient, essayer une autre lampe                                        |
| « Distance varie »                        | La boîte a bougé pendant la mesure                               | Retirer la main plus tôt, mieux caler la boîte                                                                        |
| « Carton non vu »                         | Le carton est absent, trop petit, de travers ou trop loin        | Le redresser, rester à moins de 1,3 m. Si le message reste, redémarrer la carte                                       |
| « Trop sombre »                           | La lampe n'ajoute presque rien au fond                           | L'allumer, ou se rapprocher. Si elle éclaire bien, le fond a été pris lampe allumée : le refaire                      |
| « Solar absent »                          | Le module est débranché                                          | Vérifier son câble                                                                                                    |
| Une distance trop courte                  | La table, une main ou le pied de la lampe entre dans la zone vue | Dégager la zone, ou monter la boîte                                                                                   |
| Toujours 2 cm de trop peu, par exemple    | Le module et la carte ne sont pas alignés                        | Les remettre sur la même ligne, ou écrire `DECALAGE_MM = 20` en haut du programme, avec **Ouvrir dans STeaMi Python** |
| La même lumière à deux places différentes | Le module est peut-être saturé, sans que la carte le sache       | Reculer jusqu'à ce que la lumière baisse, et ne pas garder les points trop proches                                    |
| « Autre fichier »                         | La carte garde les mesures d'une autre activité                  | Les [copier](./index.md#recuperer-les-mesures), relancer, puis appuyer sur **B** pour les effacer                     |
| « fichier plein »                         | Il n'y a plus de place, après au moins 400 points                | Copier le fichier, puis l'effacer avec **B** au démarrage                                                             |
| « sans fichier »                          | Le point est bon, mais n'est pas enregistré                      | Le noter à la main ; la carte réessaie au point suivant                                                               |

Un appui sur **A** pendant une mesure l'arrête, sans rien écrire. Après un redémarrage, la numérotation repart de 1, et une ligne vide sépare les anciens points des nouveaux.

## Jusqu'où croire la mesure

- **On ne sait pas si le module compte juste.** Rien ne garantit que son pourcentage double quand la lumière double. Un produit qui change peut donc venir du module, et pas de la loi. L'exemple simulé suppose un module parfait : il ne prouve rien sur le vrai.
- **La loi vaut pour une petite source.** Pour une lampe plate et diffusante, le calcul donne 1 % d'écart quand on est à cinq fois sa largeur, et 4 % à deux fois et demie. Pour une lampe de 8 cm, cela fait 40 cm et 20 cm. Une lampe à réflecteur, comme une lampe de poche, s'en écarte bien davantage : elle concentre sa lumière.
- **La distance compte double.** Une erreur de 1 % sur la distance en fait 2 % sur le produit. À 20 cm, se tromper de 5 mm fausse le produit de 5 %.
- **Retirer le fond ne retire pas la lumière des murs.** Le fond est pris lampe éteinte. Or les murs ne renvoient la lumière de la lampe que lorsqu'elle est allumée. Dans la simulation, ce supplément n'est que de 0,2 %, mais il gonfle de 6 % le produit à 100 cm.
- **Certaines lampes scintillent.** Branchées sur le secteur, elles peuvent varier 100 fois par seconde, trop vite pour l'œil. La carte fait la moyenne de 20 lectures pour limiter cet effet. Régler une lampe à LED moins fort peut aussi la faire scintiller. Si l'écran répond souvent « Lumière varie », essayer une lampe sur batterie, bien chargée.

## Pour aller plus loin

- **Tester le module.** Sans bouger la boîte, mesurer une lampe seule, puis une deuxième seule, puis les deux ensemble. Si le module compte juste, la dernière lumière est la somme des deux autres. C'est une vraie enquête : la réponse n'est pas connue d'avance.
- **Démasquer la lumière des murs.** À une place donnée, laisser la lampe allumée et tenir un petit cache entre elle et le module, juste assez grand pour lui faire de l'ombre. Appuyer sur **B** : ce nouveau fond contient la lumière des murs. Enlever le cache, puis appuyer sur **A**. Le produit à 100 cm rejoint-il les autres ? Refaire ce fond à chaque place.
- **Essayer une lampe de poche.** Son réflecteur resserre le faisceau. Le produit reste-t-il constant ? Faire parier la classe avant.
- **Passer à l'électricité.** Remplacer le module par une petite cellule solaire et un petit moteur. La lampe suffit-elle à le faire tourner, même de tout près ? Et le soleil ?
- **Lire le module en quelques lignes.** [Le capteur solaire Jacdac](../../micropython/parcours/jacdac/soleil.md) présente un programme bien plus court.

**Dossier du programme** : <LienSample id="exao/inverse-carre" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il n'a tourné que sur un ordinateur, pas encore sur une carte.
- Pour corriger la distance avec `DECALAGE_MM`, [modifier les réglages](./index.md#arduino-reglages) du croquis.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/inverse-carre/inverse-carre.ino

```

<EssayerExemple id="exao/inverse-carre" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB CARRE.CSV et y ajoute une ligne par point ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/inverse-carre" langage="arduino" />.

_Activité nouvelle, qui prolonge la fiche [Étudier l'énergie de la lumière](https://wiki.labaixbidouille.com/ressources/thedexterlab/lumiere-energie) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). La fiche d'origine montre que la lumière transporte de l'énergie ; celle-ci mesure comment la lumière reçue change avec la distance._
