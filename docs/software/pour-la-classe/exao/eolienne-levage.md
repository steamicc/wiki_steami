---
title: 'Quelle puissance une éolienne fournit-elle pour soulever 50 g ?'
sidebar_label: Puissance d'une éolienne
sidebar_position: 7
description: "Faire soulever une masse par le vent, suivre sa montée avec la carte STeaMi et calculer la puissance d'une petite éolienne."
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter néodyme Betz releve PENTE exao eolienne -->

# Quelle puissance une éolienne fournit-elle pour soulever 50 g ?

![Le vent fait tourner un petit moulin posé au bord d'une table ; son axe enroule un fil et une bille monte](/img/software/exao/eolienne-levage-banniere.webp)

Un moulin tourne dans le vent. À son axe, une corde ; au bout de la corde, un seau d'eau qui monte tout seul. Ici, le moulin tient sur une table, le vent vient d'un ventilateur et le seau est une masse de 50 g.

Avant de mesurer, faire parier la classe : combien en faudrait-il pour égaler la puissance d'une ampoule LED de 5 W, **2, 20 ou 200** ? Noter les votes au tableau. Une réponse se trouve à la fin de [l'exemple](#un-exemple-du-début-à-la-fin).

:::info En bref

- **Pour qui** : en fin de collège, comparer deux vents ; au lycée, relier énergie, vitesse et puissance.
- **Disciplines** : physique-chimie, technologie.
- **Durée** : environ 1 h 30, avec une éolienne déjà construite.
- **Matériel, par groupe** : une carte STeaMi, le module Magnet Sensor (capteur d'aimant) du kit Jacdac A de KittenBot et son câble, un petit aimant, une éolienne dont l'axe enroule un fil, une masse de 50 g avec son crochet, un carton clair et plat, deux cales de même hauteur (boîtes ou piles de livres), une planchette pour la butée, un ventilateur avec sa grille, une balance, une règle.

:::

:::note Une fiche à essayer avant la classe

Le programme démarre sur une vraie carte, mais l'expérience n'a pas encore été faite en vrai, avec le module. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

L'éolienne peut être l'œuvre des élèves : la fiche [Construire une machine éolienne à 50 g](https://wiki.labaixbidouille.com/ressources/thedexterlab/machine-vent-poids) du Wiki@LAB propose plusieurs modèles, et le système qui enroule le fil.

## L'idée : chronométrer un petit ascenseur

[![Le vent fait tourner l'éolienne, qui fait tourner un tambour ; le tambour enroule le fil et la masse monte. Puissance = masse × 9,81 × hauteur ÷ durée. La masse est pesée avant ; la carte mesure la hauteur et la durée](/img/diagrams/exao-eolienne-levage-idee.svg)](pathname:///img/diagrams/exao-eolienne-levage-idee.svg)

Soulever une masse demande de l'**énergie** : d'autant plus que la masse est lourde et qu'elle monte haut. La **puissance** dit à quelle vitesse cette énergie est fournie. Monter le même seau en dix secondes plutôt qu'en une minute demande la même énergie, mais six fois plus de puissance.

Il faut donc trois nombres : la masse, la hauteur et la durée. La balance donne le premier. La carte, posée sous la masse, s'occupe des deux autres : elle mesure la distance qui la sépare de la masse, environ cinq fois par seconde, et repère seule le début et la fin de la montée.

## Le montage

:::danger Des pales qui tournent et une masse en l'air

- Prendre un ventilateur **muni de sa grille**.
- Garder les doigts loin des pales et du fil. Attacher les cheveux longs, retirer écharpes et cordons.
- Se tenir **derrière l'éolienne**, du côté du Magnet Sensor, jamais à côté des pales, dans le plan où elles tournent : une pièce mal fixée y serait projetée.
- Ne pas passer la main sous la masse suspendue. Seule la carte reste dessous, entre deux cales.
- Avant de toucher au montage, couper le ventilateur et **attendre l'arrêt complet** des pales.

:::

[![Le montage vu de côté : le ventilateur souffle sur l'éolienne, dont l'axe porte un tambour. Le fil descend jusqu'à la masse et son carton. La carte est dessous, écran vers le haut, entre deux cales sur lesquelles le carton repose au départ. Une butée arrête la masse après 50 cm. Un aimant tourne avec l'axe devant le Magnet Sensor, relié à la carte](/img/diagrams/exao-eolienne-levage-montage.svg)](pathname:///img/diagrams/exao-eolienne-levage-montage.svg)

<!-- EN ATTENTE : photo du montage -->

<!-- EN ATTENTE : taille du carton qui suffit à 50 cm, à essayer -->

1. **Installer l'éolienne en hauteur**, le tambour à 75 cm au moins au-dessus de la table : la masse doit pouvoir monter d'environ 50 cm.
2. **Poser une butée en haut**, par exemple une planchette percée qui laisse passer le fil mais pas la masse. Le programme attend cet arrêt pour donner la puissance.
3. **Fixer le carton sous la masse**, bien à plat. Le capteur de distance envoie une lumière invisible et mesure le temps qu'elle met à revenir. Une petite masse seule en renvoie trop peu ; un carton clair fait une bonne cible.
4. **Peser ensemble tout ce qui monte** : masse, crochet et carton. Le programme est réglé pour 50 g. Pour une autre valeur, voir [Changer la masse](#changer-la-masse).
5. **Poser la carte à l'aplomb de la masse, écran vers le haut.** Le [capteur de distance](../../../hardware/main-components/sensors/vl53l1x.md) est sur cette face, à côté de l'écran.
6. **Placer une cale de chaque côté de la carte**, haute d'une dizaine de centimètres. Entre deux essais, le carton repose sur les deux cales : la masse part toujours de la même hauteur, sans bouger. Si le fil casse, ce sont elles qui reçoivent le carton, et non l'écran.
7. **Dégager la vue du capteur.** Elle s'élargit comme le faisceau d'une lampe de poche : à 50 cm, elle couvre par le calcul un cercle d'environ 24 cm. Écarter de cette zone les mains, le support et tout ce qui dépasse.
8. **Coller l'aimant sur l'axe** et fixer le Magnet Sensor à un support immobile, juste à côté, sans contact. Chaque passage de l'aimant compte pour un tour. Relier le module au connecteur Jacdac de la carte avec son câble.

:::warning Un petit aimant puissant n'est pas un jouet

Avaler des aimants au néodyme est dangereux, surtout s'il y en a plusieurs : ils s'attirent à travers l'intestin. Ne pas non plus en approcher d'un appareil médical implanté, comme un stimulateur cardiaque. Compter les aimants à la fin de la séance.

:::

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/eolienne-levage) et le lancer [dans le simulateur](./index.md#simulateur).

Commencer **sans vent**, en tournant l'axe à la main, pour vérifier que tout est bien placé.

```python file=.external/micropython-steami-sample/examples/exao/eolienne-levage/main.py replie confirm="Nomme le fichier du disque USB LEVAGE.CSV et y ajoute les mesures à la fin de chaque essai ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

1. Brancher la carte à l'ordinateur et cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même** : la page prévient que le programme écrit dans le fichier de mesures. La première fois, ce bouton installe aussi la bibliothèque `jacdac`, qui permet à la carte de parler au module.
2. Laisser le carton posé sur ses cales, le fil à peine tendu. Appuyer sur le **bouton A** de la carte et ne toucher à rien pendant « Ne pas bouger » : cette position devient la hauteur 0.
3. Quand l'écran affiche « Lancer le vent », tourner l'axe à la main, ventilateur éteint. La hauteur augmente. Après 3 cm, le nombre de tours apparaît : il doit avancer de un à chaque tour.
4. Arrivé à la butée, tenir l'axe sans bouger. Au bout de deux secondes, l'essai se termine : la carte l'enregistre, puis affiche une puissance, celle de la main.
5. Reposer le carton sur ses cales, écarter les mains, puis recommencer avec le ventilateur.

<video src="/img/software/exao/eolienne-levage-video.webm" poster="/img/software/exao/eolienne-levage-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : après un appui sur A, le ventilateur souffle, l'éolienne tourne et la masse monte. L'écran donne sa hauteur, de 0 à 500 millimètres, et le nombre de tours. La masse s'arrête à la butée, puis l'écran affiche une puissance de 23,0 milliwatts, 492 millimètres, 10,5 secondes et 15 tours"></video>

_Le vrai programme, avec une éolienne simulée. L'enregistrement final est accéléré quatre fois._

**Ce qu'on doit voir** : une hauteur qui grandit régulièrement, puis la puissance en milliwatts (mW). Un milliwatt est un millième de watt. Dessous, l'écran rappelle la hauteur, la durée et les tours. Sinon, voir [Si ça ne marche pas](#si-ça-ne-marche-pas).

### Changer la masse {#changer-la-masse}

Si l'ensemble pesé fait 50 g, passer directement à l'expérience. Sinon, donner la vraie masse au programme, car la carte ne peut pas la deviner :

1. Cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du code, puis sur **Ouvrir dans un nouveau projet**. Le programme s'ouvre dans l'[éditeur en ligne](../../micropython/outils/steami-python/index.md).
2. Chercher la ligne qui commence par `MASSE_KG = 0.05`. Remplacer `0.05` par la masse pesée, **en kilogrammes et avec un point** : `0.062` pour 62 g.
3. Choisir **Carte** à côté du bouton **Essayer**, puis cliquer sur **Essayer**.

Ensuite, toujours relancer le programme depuis l'éditeur : le bouton de cette page garde le réglage de 50 g.

## L'expérience

Que change un vent plus fort ? Garder la même masse, la même butée et la même place pour le ventilateur. **Seule sa vitesse change.**

Pour partir d'un fichier vide, tenir le **bouton B** pendant le démarrage du programme, jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)).

1. Carton posé sur ses cales, appuyer sur **A**.
2. À « Lancer le vent », allumer le ventilateur sur sa vitesse la plus forte.
3. **Laisser souffler jusqu'à l'affichage de la puissance**, même quand la masse touche la butée. Si le vent s'arrête trop tôt, elle peut redescendre et l'essai est perdu.
4. Recopier l'écran dans le tableau. **La puissance n'est pas dans le fichier** : il ne contient que le temps, la hauteur et les tours.
5. Couper le ventilateur, attendre l'arrêt des pales, reposer le carton sur ses cales.
6. Faire trois essais, puis trois autres avec un vent plus faible.

| Essai | Vent | Hauteur (mm) | Durée (s) | Tours | Puissance (mW) |
| :---: | :--: | :----------: | :-------: | :---: | :------------: |
|   1   | fort |              |           |       |                |
|   …   |      |              |           |       |                |

Noter aussi les essais ratés : certains sont dans le fichier, sans rien qui les distingue.

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés** : une éolienne calculée a remplacé la vraie. Une autre éolienne donnera d'autres valeurs.

[Télécharger ces essais (CSV)](/docs/exao/eolienne-levage-simulee.csv) : 555 lignes. Le temps repart de 0 à chaque essai.

<!-- EN ATTENTE : remplacer par la courbe et le CSV relevés -->

Imaginons un groupe dont l'ensemble pèse bien 50 g. À la fin du premier essai, son écran affiche **23,0 mW**, puis 492 mm, 10,5 s et 15 tours.

Le groupe [récupère le fichier](./index.md#recuperer-les-mesures) `LEVAGE.CSV`. En voici quelques lignes, une par mesure :

```text
temps_ms;hauteur_mm;tours
190;0;0
392;2;0
…
2292;7;1
2484;13;1
…
12580;489;16
12774;499;16
12968;502;16
```

Le temps est en millisecondes et repart de 0 à chaque essai. La courbe montre tout l'essai :

[![Mesures simulées. La hauteur reste à zéro pendant deux secondes, puis monte presque en ligne droite jusqu'à 500 millimètres et ne change plus. Deux points marquent la montée retenue : 492 millimètres en 10,5 secondes](/img/diagrams/exao-eolienne-levage-courbe.svg)](pathname:///img/diagrams/exao-eolienne-levage-courbe.svg)

La carte a laissé de côté l'attente du vent et l'arrêt à la butée. Elle garde la montée, entre les deux points orange :

- hauteur : 499 − 7 = 492 mm, soit **0,492 m** ;
- durée : 12 774 − 2 292 = 10 482 ms, soit **10,5 s**.

**Refaire le calcul de l'écran** :

1. L'énergie donnée à la masse : 0,050 kg × 9,81 × 0,492 m ≈ 0,241 J. Le joule (J) est l'unité d'énergie.
2. La puissance : 0,241 J ÷ 10,5 s ≈ 0,0230 W, soit **23,0 mW**.

Le groupe continue avec les autres essais :

| Essai | Vent  | Hauteur (mm) | Durée (s) | Tours | Puissance (mW) |
| :---: | :---: | :----------: | :-------: | :---: | :------------: |
|   1   | fort  |     492      |   10,5    |  15   |      23,0      |
|   2   | fort  |     491      |   10,1    |  16   |      23,8      |
|   3   | fort  |     486      |   10,6    |  16   |      22,4      |
|   4   | moyen |     490      |   19,1    |  15   |      12,6      |
|   5   | moyen |     484      |   19,9    |  16   |      11,9      |
|   6   | moyen |     483      |   18,5    |  15   |      12,8      |

[![Mesures simulées. À gauche, la hauteur atteint 500 millimètres en une dizaine de secondes par vent fort, en une vingtaine par vent moyen. À droite, la puissance moyenne : 23,1 milliwatts par vent fort, 12,4 par vent moyen](/img/diagrams/exao-eolienne-levage-vents.svg)](pathname:///img/diagrams/exao-eolienne-levage-vents.svg)

**Ce que le groupe en conclut.** À chaque essai, la masse monte presque d'autant et reçoit la même énergie, 0,24 J environ. Le vent fort la donne presque deux fois plus vite : la puissance passe de 12 à 23 mW. D'un essai à l'autre, avec le même vent, elle change d'environ 1 mW seulement, bien moins que les 11 mW qui séparent les deux vents : l'effet du vent est net.

**Et le pari ?** Par vent fort, 5 W ÷ 0,023 W ≈ 217 : il faudrait un peu plus de **200** éoliennes comme celle-ci pour égaler la puissance de l'ampoule. Par vent moyen, 5 W ÷ 0,0124 W ≈ 403 : il en faudrait 400. À refaire avec les mesures de la classe !

## Exploiter les mesures

### Au collège

Calculer la moyenne des trois essais de chaque vent. Comparer ensuite deux écarts : celui entre les deux moyennes, et celui entre le plus petit et le plus grand essai d'un même vent. Si le premier est nettement plus grand, le vent a bien un effet.

Refaire à la main le calcul d'un essai, comme dans l'exemple. Un écart de 0,1 mW avec l'écran est normal : la carte arrondit la durée affichée, pas celle du calcul.

### Au lycée

L'énergie reçue par la masse est son énergie potentielle de pesanteur, m × g × h. La puissance est cette énergie divisée par la durée :

```text
P = m × g × h / Δt
```

P est en watts, m en kilogrammes, h en mètres, Δt en secondes, et g = 9,81 N/kg. Pendant la montée régulière, h / Δt est la vitesse v de la masse : P = m × g × v.

Dans le tableur, le temps est en colonne A et la hauteur en colonne B :

1. Sélectionner les lignes d'**un seul essai** et tracer la hauteur en fonction du temps, en nuage de points.
2. Repérer la partie bien droite de la montée. Dans l'exemple, elle va de la ligne 22 à la ligne 60.
3. Calculer sa pente : `=PENTE(B22:B60;A22:A60)`. Des millimètres par milliseconde sont aussi des mètres par seconde : l'exemple donne 0,0480, soit une vitesse de 4,8 cm/s.
4. En tirer la puissance en milliwatts : `=0,05*9,81*PENTE(B22:B60;A22:A60)*1000`. L'exemple donne 23,5 mW.

### Questions pour la classe

1. Quelles formes d'énergie se succèdent, du vent à la masse ?
2. Dans l'exemple, la pente donne 23,5 mW et l'écran 23,0 mW. Lequel a raison ?
3. Comment trouver le rayon du tambour sans le mesurer ?
4. Toute l'énergie prise au vent sert-elle à soulever la masse ?

<details>
<summary>Réponses attendues</summary>

1. L'air en mouvement a de l'énergie cinétique. Il en cède une partie à l'éolienne, qui tourne. Le fil la transmet à la masse, qui gagne de l'énergie potentielle de pesanteur en montant. Les frottements en changent une partie en chaleur.
2. Les deux. L'écran fait la moyenne sur toute la montée, y compris le démarrage, plus lent. La pente ne garde que la partie régulière : elle est un peu plus grande.
3. À chaque tour, le fil s'enroule d'une longueur 2πr. Pour N tours, h = N × 2πr, donc r = h / (2πN). Dans l'exemple : 0,492 / (2π × 15) ≈ 0,005 m, soit environ 5 mm.
4. Non. La mesure donne la puissance **utile**, celle qui arrive à la masse. Les frottements de l'axe et du fil en ont déjà pris une part, et l'air garde une grande partie de son énergie après les pales.

</details>

## Si ça ne marche pas

| Ce que montre l'écran         | Ce qui se passe                                                                    | Que faire                                                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| « Magnet Sensor non branché » | L'essai ne peut pas commencer                                                      | Brancher le module, puis appuyer sur **A**                                                                     |
| « Pas de cible »              | Le capteur ne voit pas le carton                                                   | Le placer bien au-dessus de la carte, à plat                                                                   |
| Les tours n'avancent pas      | L'aimant passe trop loin                                                           | Rapprocher le module, sans contact. La puissance reste juste sans les tours                                    |
| « tours : -- »                | Le module s'est débranché en route                                                 | Le rebrancher et refaire l'essai si les tours servent. La puissance reste juste                                |
| « Pas de montée »             | La masse n'a pas monté de 3 cm en une minute                                       | Aider le départ : ventilateur plus proche ou plus fort, moins de frottements. Rien n'est écrit dans le fichier |
| « À recommencer »             | La masse est redescendue, le départ n'a pas été vu, ou la montée a été trop courte | Laisser souffler jusqu'au bout ; ne pas toucher la masse au départ                                             |
| « Durée max. »                | L'essai n'est pas fini après une minute                                            | Allumer le vent plus tôt, ou baisser la butée. Si la masse est arrêtée, le carton se balance : mieux le fixer  |
| Une durée trop longue         | Le carton bouge encore à l'arrivée : la puissance est fausse                       | Mieux fixer le carton, puis refaire l'essai                                                                    |
| « Autre fichier »             | La carte garde les mesures d'une autre activité                                    | Les [copier](./index.md#recuperer-les-mesures), relancer, puis appuyer sur **B** pour les effacer              |
| « sans fichier »              | La puissance est bonne, mais l'essai n'est pas enregistré                          | Noter l'écran à la main                                                                                        |
| « fichier plein »             | Il n'y a plus de place, après une vingtaine d'essais courts                        | Copier le fichier, puis l'effacer avec **B** au démarrage                                                      |

Pendant un essai, **A** l'abandonne. Pendant l'enregistrement, qui dure plusieurs secondes, il ne répond pas : attendre la puissance.

## Jusqu'où croire la mesure

- **La balance compte autant que la carte.** Oublier un carton de 5 g sur 50 g fausse la puissance d'environ 10 %.
- **Viser une montée de 5 à 30 secondes.** La carte mesure environ cinq fois par seconde. Sur une montée de 2 secondes, une seule mesure de décalage change déjà la durée de 10 %. À l'inverse, à moins de 1 cm par seconde, elle peut confondre la montée avec un arrêt.
- **La hauteur affichée est un peu trop petite** : 492 mm au lieu de 500 dans l'exemple. Au départ et à l'arrivée, la carte écarte jusqu'à 1 cm, là où elle distingue mal le mouvement de l'arrêt. Elle retire aussi le temps correspondant : la puissance change très peu.
- **Les tours sont à un près**, et un aimant très rapide peut passer sans être vu. La puissance n'en dépend pas.
- **Un seul essai ne prouve rien.** Donner la moyenne de trois essais au moins, avec l'écart entre le plus petit et le plus grand.

<!-- EN ATTENTE : bruit du capteur de distance sur une masse qui se balance, exactitude à la règle, tours par seconde suivis par le Magnet Sensor -->

## Pour aller plus loin

- **Chercher la meilleure charge.** Essayer 20 g, 50 g, puis 100 g, en changeant [`MASSE_KG`](#changer-la-masse) à chaque fois. Sans masse, la puissance utile est nulle ; avec une masse trop lourde pour monter, aussi. Où est le maximum ?
- **Se comparer à l'éolienne.** Un élève de 50 kg qui monte un étage de 3 m en 10 secondes, sans courir, fournit environ 147 W, comme 6 400 éoliennes de l'exemple. Et chaque élève de la classe ?
- **Calculer le rendement**, au lycée. Le vent qui traverse le disque balayé par les pales a une puissance ½ × ρ × S × v³, avec ρ ≈ 1,2 kg/m³ pour l'air, S la surface du disque en m² et v la vitesse du vent en m/s, lue sur un anémomètre. Avec des pales de 15 cm et un vent de 3 m/s, le calcul donne environ 1,1 W : 23 mW n'en représentent que 2 %. En théorie, une éolienne ne peut pas dépasser 59 % environ : c'est la limite de Betz.
- **Compter les tours par minute.** L'activité [Vitesse d'une éolienne](./eolienne-tours.md) compare plusieurs vents, sans masse à soulever.

**Dossier du programme** : <LienSample id="exao/eolienne-levage" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il démarre sur une vraie carte, mais l'expérience n'a pas encore été faite avec lui.
- La masse est réglée sur 50 g. Pour une autre, [modifier `MASSE_KG`](./index.md#arduino-reglages) dans le croquis.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/eolienne-levage/eolienne-levage.ino

```

<EssayerExemple id="exao/eolienne-levage" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB LEVAGE.CSV et y ajoute les mesures à la fin de chaque essai ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/eolienne-levage" langage="arduino" />.

_Adapté de la fiche [Construire une machine éolienne à 50 g](https://wiki.labaixbidouille.com/ressources/thedexterlab/machine-vent-poids) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
