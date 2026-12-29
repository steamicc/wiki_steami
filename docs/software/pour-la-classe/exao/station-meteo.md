---
title: 'La pression de l’air annonce-t-elle la pluie ?'
sidebar_label: Station météo
sidebar_position: 10
description: 'Construire une petite station météo avec la carte STeaMi, la laisser travailler plusieurs jours, puis chercher si la pression annonçait la pluie.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';
import micropython from '@site/micropython.json';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter SteamCity exao meteo humidite vent_tr_min lumiere releve suivi -->

# La pression de l'air annonce-t-elle la pluie ?

![Du soleil à la pluie : entre les deux, une puce prend des notes à côté d'un baromètre à aiguille](/img/software/exao/station-meteo-banniere.webp)

Sur les vieux baromètres de salon, une aiguille va de « Tempête » à « Beau temps ». Pourtant, l'appareil ne voit ni les nuages ni la pluie. Il ne mesure qu'une chose : la pression de l'air.

Peut-on vraiment prévoir la pluie ainsi ? Faire parier la classe : si la pression baisse aujourd'hui, pleuvra-t-il demain **à coup sûr**, **souvent**, ou **ni plus ni moins** que d'habitude ? Une station météo installée à la fenêtre va aider à trancher.

:::info En bref

- **Pour qui** : au collège, lire des courbes et les comparer au temps observé ; au lycée, calculer une tendance et l'effet de l'altitude.
- **Disciplines** : physique-chimie, SVT, géographie, technologie, mathématiques.
- **Durée** : environ 1 h 30 pour installer et essayer, au moins deux jours où la carte travaille seule, puis 1 h pour exploiter.
- **Matériel, par station** : une carte STeaMi, un chargeur USB, le module Env Sensor (température et humidité) du kit Jacdac B de KittenBot et son câble, un gobelet blanc, de la ficelle, de la mousse, une montre. Et un ordinateur, avec Chrome ou Edge, pour envoyer le programme et ouvrir le fichier.
- **En option** : un anémomètre (appareil qui tourne avec le vent) équipé d'un aimant, avec le module Magnet Sensor (capteur d'aimant), et un module Light Sensor (capteur de lumière), tous deux du kit Jacdac A.

:::

:::note Une fiche à essayer avant la classe

Le programme a tourné sur une vraie carte, mais avec des modules imités par une seconde carte, et pas encore avec les vrais. Sa [version Arduino](#arduino), elle, a déjà lu un vrai Env Sensor. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : peser l'air

L'air a un poids. La **pression atmosphérique** vient de tout l'air empilé au-dessus de nous. Elle se mesure en hectopascals (hPa), et tourne autour de 1013 hPa au niveau de la mer.

[![Deux dessins. Haute pression : beaucoup d'air au-dessus de l'école, l'air descend et le ciel se dégage souvent. Basse pression : moins d'air au-dessus, l'air monte et des nuages se forment souvent](/img/diagrams/exao-station-meteo-idee.svg)](pathname:///img/diagrams/exao-station-meteo-idee.svg)

Dans une zone de basse pression, l'air monte, se refroidit, et sa vapeur d'eau forme des nuages. Une **baisse** de la pression signale donc souvent qu'une zone de mauvais temps approche.

La carte mesure la pression elle-même. Les modules, dehors, s'occupent du reste. Toutes les 10 minutes, tout est noté dans un fichier.

## Le montage

[![Vue de côté. Dehors, l'Env Sensor est suspendu sous un gobelet blanc percé de trous. Son câble pend plus bas que la fenêtre, puis entre par un espace bouché. Dedans, la carte est posée sur une table et branchée à un chargeur USB. Un anémomètre facultatif se trouve dehors](/img/diagrams/exao-station-meteo-montage.svg)](pathname:///img/diagrams/exao-station-meteo-montage.svg)

{/*
EN ATTENTE : photo du montage, et longueur du câble du kit
*/}

1. **Choisir une fenêtre à l'ombre toute la journée**, au nord si possible, sous une avancée du toit. Au soleil, le capteur chauffe et annonce une température bien plus haute que celle de l'air. La fenêtre doit s'atteindre sans se pencher dehors : préférer le rez-de-chaussée.
2. **Garder la carte à l'intérieur**, près de la fenêtre, avec son chargeur. La pression y est pratiquement la même que dehors, et la carte reste au sec.
3. **Préparer l'abri.** Percer le gobelet de quelques trous : l'air doit circuler, sinon le capteur mesure l'air du gobelet. Y suspendre l'Env Sensor, ouverture vers le bas, à quelques centimètres du mur.
4. **Brancher le module** sur un connecteur Jacdac de la carte. Le capteur est loin d'elle pour une bonne raison : elle chauffe, et fausserait la température.
5. **Laisser pendre le câble** plus bas que la fenêtre avant de le faire entrer : la pluie qui coule dessus s'égoutte dehors, au lieu d'arriver sur la carte.
6. **Boucher l'espace autour du câble** avec de la mousse. L'air de la salle, qui s'échappe par là, réchaufferait le capteur.

Pour le vent, la fiche sur l'éolienne montre [où coller l'aimant d'un anémomètre](./eolienne-tours.md#pas-déolienne--un-anémomètre-convient-aussi). Son Magnet Sensor se branche sur l'autre connecteur Jacdac de la carte. L'abriter dans un petit sachet en plastique, ouverture vers le bas : l'aimant agit à travers. Le Light Sensor, lui, reste à l'intérieur, à plat contre la vitre. Avec trois modules, il faut un concentrateur Jacdac, une sorte de multiprise. Sans ces modules, la station marche très bien : leurs cases restent vides.

:::warning Ni pluie, ni orage

La carte et les modules ne sont pas étanches. Aucun ne doit recevoir d'eau, et le chargeur reste toujours à l'intérieur. Fixer solidement ce qui est dehors, pour que rien ne tombe sur un passant. Rentrer le matériel si un orage ou une tempête s'annonce. Une fenêtre qui reste entrouverte la nuit demande l'accord de l'établissement.

:::

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/station-meteo) et le lancer [dans le simulateur](./index.md#simulateur).

### Envoyer le programme

Le programme tient en trois fichiers. C'est trop pour le bouton **Essayer sur la carte** des autres pages. Il s'enregistre donc sur la carte, et démarre ensuite tout seul dès qu'elle est alimentée.

1. [Préparer la carte](../../preparer/preparer-cartes/index.md) avec MicroPython {micropython.version} ou une version plus récente.
2. Ouvrir [le programme dans STeaMi Python](https://python.steami.cc/?exemple=exao/station-meteo), l'[éditeur en ligne](../../micropython/outils/steami-python/index.md), puis cliquer sur **Ouvrir dans un nouveau projet**. Les trois fichiers, `main.py`, `releve.py` et `suivi.py`, arrivent ensemble.
3. Connecter la carte et cliquer sur **Envoyer** (voir [Envoyer sur la carte](../../micropython/outils/steami-python/carte.md#envoyer-sur-la-carte)). L'éditeur installe aussi `jacdac`, la bibliothèque qui permet à la carte de parler aux modules. Le programme remplace celui que la carte contenait.

{/*
EN ATTENTE : essayer l'envoi des trois fichiers sur une carte
*/}

### Voir la station réagir

[![La carte vue de face. L'écran montre une grandeur à la fois. La croix, en bas à gauche, passe de la température à l'humidité, à la pression, au vent puis à la lumière. Le bouton A démarre le relevé, puis le met en pause](/img/diagrams/exao-station-meteo-ecran.svg)](pathname:///img/diagrams/exao-station-meteo-ecran.svg)

Faire cet essai sur une table, avant l'installation :

1. Brancher l'Env Sensor à la carte, et attendre que l'écran affiche une température.
2. Pousser la **croix** vers la droite : l'humidité apparaît, puis la pression, le vent et la lumière. Vers la gauche, on revient en arrière.
3. Afficher l'humidité et souffler doucement vers l'Env Sensor : le nombre monte, car l'haleine contient beaucoup de vapeur d'eau.
4. Avec l'anémomètre, afficher le vent et faire tourner les coupelles à la main. La vitesse se met à jour toutes les 10 secondes.

<video src="/img/software/exao/station-meteo-video.webm" poster="/img/software/exao/station-meteo-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : l'écran passe de la température à la pression, puis le bouton A démarre le relevé. En accéléré, la pression baisse de 1006,7 à 987,2 hPa ; il pleut pendant la baisse et l'anémomètre tourne plus vite. Puis la pression remonte, et une averse tombe quand même le mercredi"></video>

_Le vrai programme, avec trois jours de météo simulés. Le relevé est très accéléré._

Ce qu'on doit voir : le titre « Météo », une température proche de celle de la salle, une pression voisine de 1000 hPa en plaine, et `--` pour chaque module absent. Rien ne s'enregistre avant l'appui sur le **bouton A**.

{/*
EN ATTENTE : essayer le programme MicroPython avec les vrais modules (il a tourné sur une V1c avec des modules imités ; la version Arduino a tourné avec un vrai Env Sensor, voir arduino-steami-sample#293) : souffle sur l'Env Sensor, vitesse maximale de l'anémomètre, relevé de plusieurs jours
*/}

### Pourquoi le bulletin annonce un autre nombre

[![Au niveau de la mer, le bulletin annonce 1021 hPa. À l'école, 120 mètres plus haut, la colonne d'air est plus courte et la carte affiche 1006.7 hPa](/img/diagrams/exao-station-meteo-altitude.svg)](pathname:///img/diagrams/exao-station-meteo-altitude.svg)

La carte affiche presque toujours moins que le bulletin météo, et elle a raison. Plus on monte, moins il reste d'air au-dessus : la pression perd environ **1 hPa tous les 8 m**. Pour comparer les villes entre elles, les bulletins calculent la pression qu'il y aurait au niveau de la mer. La carte, elle, donne celle du lieu. Ici, ce sont ses **variations** qui comptent.

## L'expérience

1. **Installer la station**, puis tenir le **bouton B** en appuyant brièvement sur **Reset**, au dos de la carte. Lâcher B au message « Effacement » : le fichier est vide.
2. **Attendre une dizaine de minutes** que le capteur prenne la température du dehors.
3. **Appuyer sur A et noter l'heure exacte.** La carte ne connaît pas l'heure : elle compte les secondes depuis cet appui.
4. **Tenir le journal du temps**, trois fois par jour au moins. C'est la moitié de l'expérience : sans lui, impossible de savoir quand il a plu.

   | Jour et heure | Ciel | Pluie | Vent ressenti | Durée affichée |
   | ------------- | ---- | ----- | ------------- | -------------- |
   |               |      |       |               |                |

5. **Parier chaque soir.** Afficher la pression, la comparer à celle du matin, et écrire la prévision du lendemain avant de partir.
6. **Récupérer le fichier** au bout de deux jours. Appuyer sur **A** pour mettre en pause. Débrancher la carte (et sa batterie s'il y en a une), puis la brancher à l'ordinateur. Appuyer sur **A** pendant le compte à rebours, pour que le relevé ne reparte pas. Copier ensuite `METEO.CSV` depuis le lecteur **STEAMI**.

Le fichier a de la place pour deux jours et demi au moins. Pour une semaine, dans STeaMi Python, remplacer `PERIODE_S = 600` par `PERIODE_S = 1800` dans `main.py`, avant l'envoi : la carte écrit alors une ligne toutes les 30 minutes.

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés** : le vrai programme a tourné avec une météo calculée. Une vraie courbe sera moins régulière.

[Télécharger ces trois jours (CSV)](/docs/exao/station-meteo-simulee.csv) : 361 lignes, une toutes les 10 minutes, à partir du lundi à 8 h.

{/*
EN ATTENTE : remplacer par la courbe et le CSV relevés
*/}

Imaginons une école à 120 m d'altitude, en mars. Le groupe appuie sur **A** lundi à 8 h. Il a un anémomètre, mais pas de Light Sensor. Le fichier commence ainsi :

```text
temps_s;reprise;temperature_c;humidite_pct;pression_hpa;vent_tr_min;lumiere_pct
0;0;6.4;81.3;1006.7;;
600;0;6.8;80.0;1006.7;33.0;
1200;0;6.9;78.8;1006.7;28.4;
```

`reprise` augmente de 1 à chaque redémarrage de la carte. Le vent est une moyenne sur 10 minutes, d'où la case vide de la première ligne. La colonne de la lumière reste vide.

[![Quatre courbes simulées, de lundi 8 h à mercredi 20 h. La pression baisse jusqu'à 987,2 hPa mardi à 14 h 10, puis remonte. Il pleut mardi de 5 h à 14 h 30. À la fin de la pluie, la température chute et le vent est au plus fort. Une averse tombe mercredi à 10 h 20, pendant la remontée](/img/diagrams/exao-station-meteo-releve.svg)](pathname:///img/diagrams/exao-station-meteo-releve.svg)

_En bleu, les heures de pluie notées dans le journal._

**La baisse.** De lundi 8 h à mardi 14 h 10, la pression passe de 1006,7 à 987,2 hPa. Elle perd 19,5 hPa.

**L'avance.** Les météorologues regardent la **tendance** : de combien la pression a changé en trois heures. Le groupe lit trois lignes de son fichier :

| Heure      | `temps_s` | Pression (hPa) | Changement en 3 h (hPa) |
| ---------- | :-------: | :------------: | :---------------------: |
| lundi 23 h |   54000   |     1000,3     |                         |
| mardi 2 h  |   64800   |     997,4      |          −2,9           |
| mardi 5 h  |   75600   |     994,6      |          −2,8           |

La pluie commence à 5 h. Dans tout le fichier, le groupe cherche la première baisse de 2 hPa en trois heures, l'alerte qu'il s'est fixée. Il la trouve lundi à 23 h 10 : presque six heures avant la pluie. **Ici, la pression a prévenu.**

**La fin de la pluie.** Vers 14 h 30, de l'air froid remplace l'air doux : la température passe de 10,5 °C à 14 h à 8,2 °C à 15 h 30, le vent se renforce et la pression remonte. C'est le passage d'un **front froid**.

**Le piège.** Mercredi à 10 h 20, une averse tombe, alors que la pression monte depuis la veille. Aucune alerte, et pourtant il pleut ! Conclusion : une forte baisse annonce _souvent_ la pluie, mais une hausse ne promet pas un ciel sec.

## Exploiter les mesures

Ouvrir le fichier [dans le tableur](./index.md#ouvrir-le-fichier-dans-un-tableur), puis :

1. En `J1`, taper la date et l'heure de l'appui sur **A**.
2. En `H2`, calculer l'heure de la mesure : `=$J$1+A2/86400`. Un jour compte 86 400 secondes. Choisir le format « date et heure » et recopier vers le bas.
3. Tracer un nuage de points, avec l'heure en X et la pression, en colonne E, en Y. Si la courbe paraît plate, faire partir l'axe vertical près de la plus petite valeur.
4. Reporter les heures de pluie du journal sur le graphique.

Si le courant a été coupé, `reprise` augmente, et la carte n'a pas compté la durée de la coupure. Supprimer la ligne vide laissée dans le fichier, puis ajouter cette durée aux heures calculées pour les lignes suivantes.

### Au collège

Entourer sur la courbe la plus longue baisse et la plus longue hausse. Que dit le journal pendant chacune ? Comparer ensuite la température et l'humidité : l'après-midi, quand l'une monte, l'autre baisse souvent. L'air chaud peut contenir davantage de vapeur d'eau. Pour la même vapeur, l'humidité, qui est un pourcentage de ce maximum, diminue.

### Au lycée

Avec une mesure toutes les 10 minutes, deux mesures prises à trois heures d'intervalle sont à dix-huit lignes l'une de l'autre. En `I20`, calculer la tendance : `=E20-E2`, puis recopier vers le bas. Compter les baisses de 2 hPa ou plus suivies de pluie dans les douze heures, et celles qui ne le sont pas. Une baisse qui dure ne compte qu'une fois.

Pour retrouver le nombre du bulletin, avec une altitude de 120 m : `=E2*(1-120/44330)^-5,255`. Pour 1006,7 hPa, on obtient 1021 hPa.

### S'entraîner sur deux vraies journées {#deux-journees}

En attendant le relevé de la classe, voici de vraies mesures. Elles ne viennent pas d'une carte STeaMi, mais de la station professionnelle d'Uccle, à Bruxelles, tenue par l'Institut royal météorologique de Belgique (IRM). La règle reste celle de l'exemple : **alerte si la pression perd au moins 2 hPa en trois heures**.

Chaque ligne résume l'heure écoulée : « 10 h » donne la pression moyenne et la pluie tombée entre 9 h et 10 h. Comme sur la carte, la pression est celle du lieu, sans correction d'altitude. Pour trouver le changement en trois heures, soustraire à une pression celle qui se trouve trois lignes plus haut.

| Heure | Pression le 21/11/2022 (hPa) | Pluie le 21 (mm) | Pression le 13/11/2022 (hPa) | Pluie le 13 (mm) |
| ----- | :--------------------------: | :--------------: | :--------------------------: | :--------------: |
| 5 h   |            994,7             |       0,0        |            1012,3            |       0,0        |
| 6 h   |            994,5             |       0,0        |            1012,0            |       0,0        |
| 7 h   |            993,9             |       0,0        |            1011,5            |       0,0        |
| 8 h   |            993,2             |       0,0        |            1011,1            |       0,0        |
| 9 h   |            992,7             |       0,0        |            1010,9            |       0,0        |
| 10 h  |            991,8             |       0,0        |            1010,9            |       0,0        |
| 11 h  |            991,0             |       0,0        |            1010,6            |       0,0        |
| 12 h  |            990,1             |       0,0        |            1010,0            |       0,0        |
| 13 h  |            988,3             |       0,0        |            1009,2            |       0,0        |
| 14 h  |            987,0             |       0,0        |            1008,4            |       0,0        |
| 15 h  |            985,5             |       0,0        |            1007,8            |       0,0        |
| 16 h  |            983,8             |       0,0        |            1007,3            |       0,0        |
| 17 h  |            982,9             |       0,0        |            1006,9            |       0,0        |
| 18 h  |            981,8             |       0,7        |            1006,4            |       0,0        |
| 19 h  |            980,5             |       0,5        |            1006,2            |       0,0        |

1. Le 21 novembre, à quelle heure la règle donne-t-elle l'alerte ? Combien de temps avant la pluie ?
2. Chercher de même l'alerte du 13 novembre. La règle a-t-elle raison ?
3. Avec une règle plus sévère, 3 hPa en trois heures, que se passe-t-il ces deux jours-là ? Faut-il l'adopter ?

<details>
<summary>Réponses attendues, avec les courbes</summary>

[![Relevés réels d'Uccle, sur deux graphiques aux mêmes échelles. Lundi 21 novembre 2022 : la pression passe de 995 à 979 hPa, l'alerte tombe à 10 h et la pluie arrive entre 17 h et 18 h, après quelques gouttes dans la nuit. Dimanche 13 et lundi 14 : la pression passe de 1015 à 996 hPa, plus lentement ; l'alerte tombe le 13 à 14 h et il ne pleut pas](/img/diagrams/exao-station-meteo-uccle.svg)](pathname:///img/diagrams/exao-station-meteo-uccle.svg)

1. À 10 h : 991,8 − 993,9 = −2,1 hPa. À 9 h, la baisse n'était que de 1,8 hPa. La pluie arrive entre 17 h et 18 h, au moins sept heures plus tard. La règle a prévenu à temps. Les petites barres bleues de la nuit sont quelques gouttes tombées avant l'alerte ; celles de 5 h à 6 h, 0,03 mm, sont arrondies à 0,0 dans le tableau.
2. L'alerte tombe à 14 h : 1008,4 − 1010,6 = −2,2 hPa. Pourtant, la station ne relève aucune pluie ce jour-là, ni le lendemain. La règle s'est trompée. La pression continuait de baisser, mais une baisse ne suffit pas toujours à faire pleuvoir.
3. Le 21, l'alerte tombe à 13 h : 988,3 − 991,8 = −3,5 hPa. C'est encore au moins quatre heures avant la pluie. Le 13, il n'y en a plus : la plus forte baisse en trois heures est de 2,2 hPa. La règle semble parfaite, mais elle vient d'être choisie **pour** ces deux journées. Il faut l'essayer sur d'autres jours avant d'y croire. Plus sévère, elle prévient aussi plus tard.

L'averse de l'exemple simulé tombait sans alerte ; ici, une alerte reste sans pluie. Une règle de prévision peut se tromper dans les deux sens. Elle reste utile si elle a raison assez souvent, et seul un long relevé permet de compter.

</details>

_Source : [IRM, observations horaires des stations automatiques](https://opendata.meteo.be/geonetwork/srv/api/records/RMI_DATASET_AWS_1HOUR), station 6447 (Uccle), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr). Modifications : valeurs arrondies au dixième, heures passées du temps universel à l'heure d'hiver (une heure de plus), courbes tracées pour cette fiche._

### Questions pour la classe

1. Qui a gagné le pari du début ?
2. La carte affiche 1006,7 hPa et le bulletin 1021 hPa. À quelle altitude se trouve l'école, à peu près ?
3. Pourquoi faut-il plusieurs jours de mesure, et pas une seule valeur ?
4. Un groupe a oublié de tenir son journal. Que peut-il encore conclure ?

<details>
<summary>Réponses attendues</summary>

1. « Souvent » est la réponse la plus raisonnable. Un relevé de deux ou trois jours ne le prouve pas : il montre un cas favorable et un piège. Il faudrait compter les réussites et les échecs sur plusieurs semaines.
2. L'écart est d'environ 14 hPa. À 8 m par hectopascal, cela donne 14 × 8 = 112 m, soit un peu plus de 100 m.
3. C'est la variation qui renseigne. Une valeur seule dépend surtout de l'altitude.
4. Il peut décrire ses courbes, mais pas les relier à la pluie. L'humidité proche de 95 % est un indice, pas une preuve : le brouillard la fait monter aussi.

</details>

## Autre mission : choisir un lieu à végétaliser

Où planter dans la cour ? La même station aide à décider. Installer une carte par lieu, avec un Env Sensor et un Light Sensor, **les mêmes jours et aux mêmes heures**. Avant cela, laisser les stations une heure côte à côte : un écart entre elles vient alors des capteurs, pas des lieux.

Dans la cour, la carte n'a plus de fenêtre pour la protéger. Choisir des jours secs et l'alimenter par une batterie, jamais par un chargeur ou une rallonge posés dehors. La mettre dans une boîte à l'ombre, à distance de l'Env Sensor, et tout rentrer si la pluie menace. Essayer la veille combien de temps la batterie tient.

[![Mesures simulées sur 24 heures en juin. Le pied du mur sud atteint 30 degrés et reçoit beaucoup de lumière en milieu de journée. Sous les arbres, il fait 26 degrés au plus, avec peu de lumière. Le pied du mur nord ne reçoit le soleil que tôt et tard](/img/diagrams/exao-station-meteo-lieux.svg)](pathname:///img/diagrams/exao-station-meteo-lieux.svg)

Voici trois lieux, eux aussi **simulés** : le pied d'un mur tourné vers le sud, l'ombre des arbres et le pied d'un mur tourné vers le nord, avec deux feuilles blanches sur chaque Light Sensor :

| Lieu             | Température à 16 h | Humidité à 16 h | Temps passé au-dessus de 20 % de lumière |
| ---------------- | :----------------: | :-------------: | :--------------------------------------: |
| Pied du mur sud  |      30,2 °C       |      32 %       |                  8 h 10                  |
| Sous les arbres  |      25,8 °C       |      44 %       |                   0 h                    |
| Pied du mur nord |      26,9 °C       |      40 %       |                  1 h 50                  |

Le mur sud convient à des plantes de plein soleil, qui supportent la chaleur et la sécheresse. Les deux autres lieux demandent des plantes d'ombre ou de mi-ombre. Et si le but est de **rafraîchir** la cour, c'est le mur sud qui en a le plus besoin. La carte ne mesure ni le sol ni l'arrosage : à la classe de compléter l'enquête.

Les trois journées sont à télécharger, toutes avec un départ à minuit : [mur sud (CSV)](/docs/exao/station-meteo-mur-sud-simulee.csv), [sous les arbres (CSV)](/docs/exao/station-meteo-arbres-simulee.csv) et [mur nord (CSV)](/docs/exao/station-meteo-mur-nord-simulee.csv).

## Si ça ne marche pas

| Ce que montre l'écran       | Ce qui se passe                                  | Que faire                                                                                                |
| --------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| « Capteur absent »          | L'Env Sensor ne répond pas                       | Vérifier son câble. La mesure reprend seule ; en attendant, la pression s'enregistre                     |
| « Sans pression »           | Le capteur de pression de la carte ne répond pas | Redémarrer la carte. Sur une V1a ou une V1b, passer par STeaMi Python, qui installe le pilote nécessaire |
| `--` sous un module branché | La carte ne trouve pas ce module                 | Vérifier le câble, attendre quelques secondes                                                            |
| Le vent reste à 0           | L'aimant passe trop loin du capteur              | Rapprocher le module, sans qu'il touche                                                                  |
| « Autre fichier »           | La carte garde les mesures d'une autre activité  | Les [copier](./index.md#recuperer-les-mesures), redémarrer, puis appuyer sur **B** pour les effacer      |
| « Reprise : 30 s »          | La carte a redémarré                             | Noter l'heure et laisser faire : le relevé repart seul. **A** l'en empêche                               |
| « 2 en attente »            | Deux lignes ne sont pas encore écrites           | Attendre : la carte réessaie seule                                                                       |
| « 1 perdue »                | Une ligne ne sera jamais écrite                  | Continuer : il manquera un point                                                                         |
| « Sans fichier »            | Rien ne s'enregistre                             | Redémarrer la carte avant de la laisser seule                                                            |
| « Fichier plein »           | Le relevé est terminé                            | Copier le fichier **avant** de l'effacer avec **B**                                                      |

## Jusqu'où croire la mesure

- **Trois jours ne font pas une loi.** Une seule perturbation passe pendant le relevé. Il en faut une dizaine pour commencer à parler de « souvent ».
- **La pression respire toute seule.** Même par beau temps, elle monte et descend légèrement deux fois par jour, de 1 à 2 hPa au plus sous nos latitudes. Ne rien conclure d'une variation aussi petite.
- **L'emplacement compte autant que le capteur.** Un mur chauffé par le soleil ou une fenêtre mal bouchée peut décaler la température de plusieurs degrés. Comparer avec un thermomètre posé à côté, à l'ombre.
- **Le vent n'est pas en km/h.** La carte compte des tours par minute, en moyenne sur 10 minutes : une rafale de 5 secondes y disparaît. Pour passer aux km/h, il faudrait comparer l'anémomètre à un appareil de référence.

## Pour aller plus loin

- **Affronter les professionnels.** Pendant un mois, comparer chaque soir la prévision de la classe et celle du bulletin. Qui gagne ?
- **Mesurer un escalier avec l'air.** Avec une batterie, monter du rez-de-chaussée au dernier étage en regardant la pression. Combien de mètres, à 8 m par hectopascal ?
- **Relier deux écoles.** Deux classes éloignées mesurent les mêmes jours : la baisse arrive-t-elle partout à la même heure ?
- **Chasser la rosée.** Le [point de rosée](../../micropython/explorer/environnement/point-de-rosee.md) dit à quelle température la buée apparaît.

<details>
<summary>Voir le programme</summary>

```python file=.external/micropython-steami-sample/examples/exao/station-meteo/main.py norun confirm="Nomme le fichier du disque USB METEO.CSV et y ajoute une ligne toutes les 10 minutes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

</details>

**Dossier du programme** : <LienSample id="exao/station-meteo" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Le relevé a été essayé sur une vraie carte, mais ni pendant plusieurs jours, ni avec un anémomètre.
- Pour écrire une ligne toutes les demi-heures, [modifier `PERIODE_S`](./index.md#arduino-reglages) dans le croquis.
- Sur l'écran plus petit des V1a et V1b, « Capteur absent » devient « Sans capteur ».

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/station-meteo/station-meteo.ino

```

<EssayerExemple id="exao/station-meteo" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB METEO.CSV et y ajoute une ligne toutes les 10 minutes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/station-meteo" langage="arduino" />.

_Adapté des fiches [Construire une station météo complète](https://wiki.labaixbidouille.com/ressources/thedexterlab/solution-meteo) du projet The Dexter Lab (Erasmus+) et [Végétaliser la ville](https://wiki.labaixbidouille.com/ressources/steamcity/plants-city) du projet SteamCity (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
