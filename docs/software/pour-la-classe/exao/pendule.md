---
title: "De quoi dépend la période d'un pendule ?"
sidebar_label: Période d'un pendule
sidebar_position: 5
description: 'Fil plus long, masse plus lourde : chercher ce qui ralentit un pendule, avec un aimant et la carte STeaMi comme chronomètre.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter Christiaan Huygens RACINE néodyme periode exao -->

# De quoi dépend la période d'un pendule ?

![Une puce vient de lâcher la bille d'un pendule ; une autre suit des yeux son aller-retour](/img/software/exao/pendule-banniere.webp)

Une balançoire, un lustre, le balancier d'une vieille horloge : tout ce qui pend au bout d'un fil se balance à son propre rythme. Au XVII<sup>e</sup> siècle, Christiaan Huygens s'est servi de cette régularité pour construire les premières horloges précises.

Mais qu'est-ce qui fixe ce rythme ? Avant de commencer, faire voter la classe : pour ralentir le balancement, vaut-il mieux **allonger le fil** ou **alourdir la masse** ? Beaucoup d'élèves parient sur la masse. L'expérience va trancher.

:::info En bref

- **Pour qui** : au collège, comparer les réglages ; au lycée, retrouver la loi et la valeur de g.
- **Disciplines** : physique-chimie, mathématiques.
- **Durée** : environ 1 h 30, dont 20 minutes de montage.
- **Matériel, par groupe** : une carte STeaMi, le module Magnet Sensor (capteur d'aimant) du kit Jacdac A de KittenBot et son câble, un petit aimant, 1,20 m de fil peu extensible, deux ou trois masses différentes, un support stable, un mètre ruban, de l'adhésif.

:::

:::note Une fiche à essayer avant la classe

Le programme démarre sur une vraie carte, mais l'expérience n'a pas encore été faite en vrai, avec le module. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : un chronomètre qui voit passer l'aimant

La **période** est la durée d'un aller-retour complet. À la main, il faut appuyer sur le chronomètre au bon moment, et le temps de réaction, jamais tout à fait le même, fausse la mesure. Ici, personne n'appuie : un aimant est collé sous la masse, et un capteur signale à la carte chacun de ses passages.

[![La masse passe devant le capteur : passage 1. Elle monte à droite, repasse : passage 2, une demi-période. Elle monte à gauche, repasse : passage 3, une période entière](/img/diagrams/exao-pendule-passages.svg)](pathname:///img/diagrams/exao-pendule-passages.svg)

La masse passe **deux fois** devant le capteur par aller-retour, une fois dans chaque sens. La carte attend 21 passages, soit dix périodes, puis divise la durée totale par dix.

## Le montage

[![Le pendule vu de face : un support fixe, un fil d'environ un mètre, une masse avec un aimant collé à plat dessous, et le Magnet Sensor posé sous le point le plus bas, relié à la carte](/img/diagrams/exao-pendule-montage.svg)](pathname:///img/diagrams/exao-pendule-montage.svg)

<!-- EN ATTENTE : photo du montage -->

1. **Attacher le fil** à un support qui ne bouge pas quand la masse se balance. Si le support tremble, la période change un peu.
2. **Suspendre la masse**, puis coller l'aimant dessous avec de l'adhésif, bien à plat, une face vers le capteur. Régler le fil pour avoir 1 m entre le point d'attache et le **centre** de la masse : c'est la longueur L.
3. **Brancher le Magnet Sensor** sur le connecteur Jacdac de la carte, avec son câble.
4. **Glisser le module sous la masse au repos**, et le fixer avec de l'adhésif. L'aimant doit passer tout près, sans toucher.
5. **Écarter les objets en fer ou en acier**, comme des ciseaux ou un pied métallique : ils attirent l'aimant et dévient le pendule.

Inutile de placer le module au millimètre. S'il est un peu à côté du point le plus bas, l'aller paraît plus long que le retour, mais l'aller-retour garde la même durée.

:::warning Un petit aimant puissant n'est pas un jouet

Avaler des aimants au néodyme est dangereux, surtout s'il y en a plusieurs : ils s'attirent à travers l'intestin. Ne pas non plus en approcher d'un appareil médical implanté, comme un stimulateur cardiaque. Compter les aimants à la fin de la séance.

:::

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/pendule) et le lancer [dans le simulateur](./index.md#simulateur).

Avant de mesurer pour de bon, faire une série juste pour voir.

```python file=.external/micropython-steami-sample/examples/exao/pendule/main.py replie confirm="Nomme le fichier du disque USB PENDULE.CSV et y ajoute une ligne par série ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

1. Brancher la carte à l'ordinateur et cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même** : la page prévient que le programme écrit dans le fichier de mesures. La première fois, ce bouton installe aussi la bibliothèque `jacdac`, qui permet à la carte de parler au module.
2. Écarter la masse d'une main ouverte, soit 17 cm environ pour 1 m de fil, et la **lâcher sans la pousser**. Elle doit aller et venir sur une ligne, sans tourner en rond.
3. Appuyer sur le **bouton A** de la carte.
4. Regarder le nombre à l'écran : il doit augmenter de un à chaque passage de la masse. Le 20 n'apparaît jamais, c'est normal. À 21, la période s'affiche.

<video src="/img/software/exao/pendule-video.webm" poster="/img/software/exao/pendule-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : la masse se balance au-dessus du capteur, l'écran compte les passages de 1 à 21, puis affiche une période de 1,421 seconde"></video>

_Le vrai programme, avec un pendule simulé de 50 cm. Le milieu est accéléré trois fois._

Si l'écran annonce autre chose, la réponse est sans doute dans [Si ça ne marche pas](#si-ça-ne-marche-pas).

## L'expérience

Un seul réglage change à la fois : c'est la condition pour savoir lequel agit. Tenir le **bouton B** pendant le démarrage du programme, jusqu'au message « Effacement », pour partir d'un fichier vide (voir [Les gestes communs](./index.md#les-gestes-communs)).

### Changer la longueur

1. Régler L à 1 m, écarter la masse d'une dizaine de degrés, la lâcher, puis appuyer sur **A**.
2. Noter la période, puis refaire un essai sans rien changer. Deux résultats proches donnent confiance ; deux résultats éloignés demandent un troisième essai.
3. Recommencer avec 75 cm, 50 cm et 25 cm, **avec la même masse et le même angle**. Pour garder l'angle, écarter la masse d'autant de fois 17 cm qu'il y a de mètres de fil : 13 cm pour 75 cm, 9 cm pour 50 cm, 4 cm pour 25 cm.
4. À chaque nouvelle longueur, **remettre le module juste sous la masse** : avec un fil plus court, elle pend plus haut. Le poser par exemple sur une boîte ou une pile de livres, bien calée.

La carte ne connaît pas la longueur du fil. La noter à chaque essai, en face du numéro affiché :

| Essai | Longueur L (m) | Masse (g) | Période T (s) |
| :---: | :------------: | :-------: | :-----------: |
|   1   |      1,00      |           |               |
|   2   |      1,00      |           |               |
|   3   |      0,75      |           |               |
|   …   |                |           |               |

### Changer la masse

1. Revenir à 50 cm et changer de masse.
2. **Mesurer de nouveau la longueur.** Une masse plus grosse a son centre plus bas : le pendule s'est allongé sans que le fil ait bougé. C'est le piège de cette expérience.
3. Régler le fil pour retrouver 50 cm, replacer le module juste sous l'aimant, puis faire deux essais par masse.

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés** : un pendule calculé a remplacé le vrai. Ils montrent la démarche ; ceux de la classe seront moins réguliers.

[Télécharger ces huit essais (CSV)](/docs/exao/pendule-simulee.csv). Les longueurs sont, dans l'ordre, 1 m, 75 cm, 50 cm et 25 cm, avec deux essais chacune.

<!-- EN ATTENTE : remplacer par la courbe et le CSV relevés -->

Imaginons un groupe qui a fait deux essais pour chacune des quatre longueurs. Il a [récupéré le fichier](./index.md#recuperer-les-mesures) `PENDULE.CSV`, qui contient une ligne par essai :

```text
essai;passages;periode_s
1;21;2.009
2;21;2.010
3;21;1.741
4;21;1.740
5;21;1.421
6;21;1.421
7;21;1.004
8;21;1.005
```

La colonne `passages` vaut toujours 21. Le groupe ajoute la longueur notée sur sa feuille et fait la moyenne des deux essais :

| Longueur L (m) | Période T (s) | T² (s²) |
| :------------: | :-----------: | :-----: |
|      0,25      |     1,00      |  1,01   |
|      0,50      |     1,42      |  2,02   |
|      0,75      |     1,74      |  3,03   |
|      1,00      |     2,01      |  4,04   |

**Première observation** : un fil deux fois plus long ne donne pas une période deux fois plus longue. De 0,50 m à 1 m, elle passe de 1,42 s à 2,01 s, soit 1,4 fois plus. Il faut un fil **quatre fois** plus long, de 0,25 m à 1 m, pour doubler la période.

**Deuxième observation** : la colonne T², elle, est presque proportionnelle à la longueur. Sur un graphique, cela saute aux yeux :

[![Mesures simulées. À gauche, la période en fonction de la longueur : une courbe qui s'aplatit. À droite, la période au carré : une droite qui passe par zéro, de pente 4,04 environ](/img/diagrams/exao-pendule-courbes.svg)](pathname:///img/diagrams/exao-pendule-courbes.svg)

**Le résultat du groupe** : la pente de la droite vaut 4,04 s²/m. La loi du pendule permet d'en tirer l'intensité de la pesanteur : g = 4π² / 4,04 ≈ 9,8 N/kg. Avec un bout de fil et un aimant !

## Exploiter les mesures

### Au collège

Comparer les périodes du tableau, d'abord quand la longueur change, puis quand la masse change. Les périodes de deux masses différentes sont rarement tout à fait égales : l'écart est-il plus grand qu'entre deux essais identiques ? Sinon, rien ne permet de dire que la masse joue un rôle.

### Au lycée

Pour de petites oscillations, une petite masse au bout d'un fil léger suit cette loi :

```text
T = 2π × √(L / g)
```

T est en secondes, L en mètres, et g = 9,81 N/kg. En élevant au carré, T² = (4π² / g) × L : les points de T² en fonction de L s'alignent sur une droite qui passe par l'origine.

Une fois le fichier [ouvert dans le tableur](./index.md#ouvrir-le-fichier-dans-un-tableur), avec les longueurs en colonne D et les périodes en colonne C :

1. En `E2`, calculer T² : `=C2*C2`, puis recopier vers le bas.
2. Tracer E en fonction de D, avec un graphique en nuage de points.
3. Demander une droite de tendance qui passe par l'origine, et afficher son équation.
4. Calculer g à partir de la pente : `=4*PI()^2/4,04`, avec la pente trouvée à la place de 4,04.

Pour comparer chaque mesure à la loi : `=2*PI()*RACINE(D2/9,81)`.

### Questions pour la classe

1. Le vote du début était-il le bon ?
2. Quelle longueur donne une période d'exactement 1 seconde ?
3. Pourquoi mesurer dix périodes plutôt qu'une seule ?
4. Une horloge à balancier retarde. Faut-il raccourcir ou allonger son balancier ?

<details>
<summary>Réponses attendues</summary>

1. La longueur change la période, la masse non : elle n'apparaît pas dans la loi. Une masse plus lourde est plus attirée par la Terre, mais aussi plus difficile à mettre en mouvement. Les deux effets se compensent exactement.
2. L = g × T² / (4π²), soit environ 0,25 m.
3. Une petite erreur sur l'instant de départ ou d'arrivée se partage entre les dix périodes : elle compte dix fois moins.
4. Si l'horloge retarde, son balancier est trop lent : il faut le raccourcir.

</details>

## Si ça ne marche pas

| Ce que montre l'écran                              | Ce qui se passe                                    | Que faire                                                                                         |
| -------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Le compteur reste à `0/21`                         | L'aimant passe trop loin                           | Arrêter avec **A**, rapprocher le module                                                          |
| Le compteur avance de deux, ou un passage sur deux | Des passages sont comptés en double, ou manqués    | Vérifier que l'aimant est collé bien à plat, une face vers le capteur, puis changer la distance   |
| « Passage manqué »                                 | Un passage a été oublié ou compté deux fois        | Régler la distance, puis recommencer la série                                                     |
| « Série annulée »                                  | Aucun passage pendant 5 secondes                   | Le pendule s'est arrêté, ou s'est mis à tourner : le relancer                                     |
| « Capteur absent »                                 | Le module est débranché                            | Le rebrancher : la série repart seule de zéro                                                     |
| « Autre fichier »                                  | La carte garde les mesures d'une autre activité    | Les [copier](./index.md#recuperer-les-mesures), relancer, puis appuyer sur **B** pour les effacer |
| « fichier plein »                                  | Il n'y a plus de place, après environ 1 200 séries | Copier le fichier, puis l'effacer avec **B** au démarrage                                         |
| « sans fichier »                                   | La période est bonne, mais n'est pas enregistrée   | La noter à la main                                                                                |

Le compteur saute toujours le nombre 20 : la carte se tient prête pour le dernier passage. Une série arrêtée ou annulée n'écrit rien dans le fichier.

## Jusqu'où croire la mesure

- **La longueur compte plus que le chronomètre.** Se tromper de 5 mm sur un fil de 25 cm change la période de 1 %, soit 0,01 s. Soigner le mètre ruban avant tout.
- **Rester à petit angle.** La loi suppose de petites oscillations. Par le calcul, la période augmente de 0,2 % pour un départ à 10°, et de 1,7 % pour un départ à 30°.
- **Trois décimales ne font pas une précision au millième.** Comparer deux essais identiques et ne garder que les chiffres qui se répètent.
- **Une période deux fois trop courte ou trop longue**, à tous les essais, vient de passages mal comptés du début à la fin. La carte ne peut pas le deviner : c'est pour cela qu'on surveille le compteur au premier essai.

<!-- EN ATTENTE : régularité du Magnet Sensor (essai de 21 passages) et comparaison à un chronomètre -->

## Pour aller plus loin

- **Battre la seconde.** Calculer la longueur d'un pendule qui passe au plus bas toutes les secondes (période de 2 s), la régler, puis la vérifier. Combien de temps reste-t-il d'accord avec une montre ?
- **Traquer l'effet de l'angle.** Garder la longueur et partir de 5°, 10°, 20°, puis 30°. L'écart attendu est petit : se voit-il ?
- **Suivre l'énergie.** Au plus haut, la masse s'arrête un instant ; au plus bas, elle va le plus vite. La fiche [Mettre les énergies en perspective](https://wiki.labaixbidouille.com/ressources/steamcity/energy-perspectives) du Wiki@LAB aborde cet échange, parmi d'autres.
- **Regarder le capteur de plus près.** [Le capteur d'aimant Jacdac](../../micropython/parcours/jacdac/aimant.md) montre comment lire la force de l'aimant.

**Dossier du programme** : <LienSample id="exao/pendule" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il démarre sur une vraie carte, mais l'expérience n'a pas encore été faite avec lui.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/pendule/pendule.ino

```

<EssayerExemple id="exao/pendule" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB PENDULE.CSV et y ajoute une ligne par série ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/pendule" langage="arduino" />.

_Adapté de la fiche [Mesurer le temps au pendule](https://wiki.labaixbidouille.com/ressources/thedexterlab/mesurer-temps-pendule) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
