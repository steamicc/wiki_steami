---
title: 'À quelle vitesse tourne une éolienne selon le vent ?'
sidebar_label: Vitesse d'une éolienne
sidebar_position: 6
description: "Éloigner un ventilateur d'une petite éolienne et mesurer, en tours par minute, comment elle ralentit, jusqu'au moment où elle s'arrête."
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter néodyme anémomètre MOYENNE eolienne exao -->

# À quelle vitesse tourne une éolienne selon le vent ?

![Une puce tient un ventilateur qui souffle sur une petite éolienne ; une autre, penchée dans le vent, regarde tourner les pales](/img/software/exao/eolienne-tours-banniere.webp)

Au bord de la route, une rangée d'éoliennes. Certains jours, elles tournent toutes ; d'autres jours, aucune ne bouge, alors qu'on sent de l'air sur le visage. C'est qu'une éolienne a besoin d'un vent minimal pour démarrer : de l'ordre de 10 à 15 km/h pour les grandes. À l'inverse, vers 90 km/h, on les arrête pour les protéger.

Une petite éolienne de classe se comporte-t-elle ainsi ? Avant d'allumer le ventilateur, faire parier les élèves : si on le place **deux fois plus loin**, l'éolienne tournera-t-elle deux fois moins vite ? Et finira-t-elle par s'arrêter ?

:::info En bref

- **Pour qui** : au collège, comparer des vents et tracer un graphique ; au lycée, passer des tours par minute à la vitesse d'une pale.
- **Disciplines** : physique-chimie, technologie.
- **Durée** : environ 1 h, avec une éolienne déjà construite.
- **Matériel, par groupe** : une carte STeaMi, le module Magnet Sensor (capteur d'aimant) du kit Jacdac A de KittenBot et son câble, un petit aimant, une petite éolienne sur un support lourd, un ventilateur avec sa grille, un mètre ruban, de la colle, de l'adhésif, un peu de pâte à modeler, une gommette.

:::

:::note Une fiche à essayer avant la classe

Le programme démarre sur une vraie carte, mais l'expérience n'a pas encore été faite en vrai, avec le module. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : un aimant qui signale chaque tour

Compter les tours à l'œil devient vite impossible : à 90 tours par minute, un tour dure moins d'une seconde. Un aimant s'en charge. Collé sur une pale, il passe devant un capteur **une fois par tour**, et la carte note l'instant de chaque passage.

[![En haut, une hélice vue de face : l'aimant collé sur une pale passe devant le capteur une fois par tour. En bas, un relevé de 5 secondes : 8 tours en 5,33 secondes, soit 90 tours par minute](/img/diagrams/exao-eolienne-tours-principe.svg)](pathname:///img/diagrams/exao-eolienne-tours-principe.svg)

La carte fait un **relevé** toutes les 5 secondes : elle mesure la durée des tours, puis calcule combien il y en aurait en une minute. C'est la **vitesse de rotation**, en tours par minute.

## Le montage

:::danger Des pales en mouvement

- Utiliser un ventilateur muni de sa grille.
- Garder les doigts loin des pales. Attacher les cheveux longs, retirer écharpes et cordons.
- Ne jamais se tenir sur le côté de l'hélice, dans l'alignement des pales : une pièce qui se détache part dans cette direction. Rester plutôt derrière l'éolienne, un peu à l'écart.
- Éteindre le ventilateur et attendre l'arrêt complet avant de toucher au montage.

:::

[![Le montage vu de côté : un ventilateur avec sa grille souffle vers une éolienne. L'aimant est collé à l'arrière d'une pale, près du centre. Le Magnet Sensor est fixé au support, juste derrière, et relié à la carte](/img/diagrams/exao-eolienne-tours-montage.svg)](pathname:///img/diagrams/exao-eolienne-tours-montage.svg)

<!-- EN ATTENTE : photo du montage -->

1. **Coller l'aimant**, la veille si possible, à l'arrière d'une pale, près du centre. Plus il est loin de l'axe, plus il risque de se détacher en tournant : préférer la colle à l'adhésif, et la laisser sécher. Poser une gommette à l'avant de cette pale, pour la suivre des yeux.
2. **Rééquilibrer l'hélice.** Si la pale de l'aimant retombe toujours en bas, coller un petit poids non magnétique, comme de la pâte à modeler, à l'opposé de l'aimant.
3. **Brancher le Magnet Sensor** sur le connecteur Jacdac de la carte, avec son câble.
4. **Fixer le module au support** avec de l'adhésif, juste derrière le passage de l'aimant. Tout près, mais sans toucher.
5. **Faire un tour à la main**, ventilateur éteint. Rien ne doit frotter, et le câble doit rester loin des pales.
6. **Placer le ventilateur** à 1 m, bien en face. Mesurer toujours la distance de la grille aux pales.

:::warning Un petit aimant puissant n'est pas un jouet

Avaler des aimants au néodyme est dangereux, surtout s'il y en a plusieurs : ils s'attirent à travers l'intestin. Ne pas non plus en approcher d'un appareil médical implanté, comme un stimulateur cardiaque. Compter les aimants à la fin de la séance.

:::

### Pas d'éolienne ? Un anémomètre convient aussi

Un **anémomètre** mesure la vitesse du vent. Le modèle à coupelles se fabrique avec quatre gobelets, deux pailles et un crayon : la fiche [Construire une machine éolienne à 50 g](https://wiki.labaixbidouille.com/ressources/thedexterlab/machine-vent-poids) du Wiki@LAB montre comment. L'aimant se colle alors sous un bras.

[![Un anémomètre vu de côté : les gobelets sont couchés au bout des bras. L'aimant est collé sous un bras, près de l'axe, et le Magnet Sensor est fixé au pied, juste sous son passage](/img/diagrams/exao-eolienne-tours-anemometre.svg)](pathname:///img/diagrams/exao-eolienne-tours-anemometre.svg)

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/eolienne-tours) et le lancer [dans le simulateur](./index.md#simulateur).

```python file=.external/micropython-steami-sample/examples/exao/eolienne-tours/main.py replie confirm="Nomme le fichier du disque USB EOLIENNE.CSV et y ajoute une ligne toutes les 5 secondes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

1. Brancher la carte à l'ordinateur et cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même**. La première fois, ce bouton installe aussi la bibliothèque `jacdac`, qui permet à la carte de parler au module.
2. Allumer le ventilateur et attendre que l'éolienne tourne régulièrement.
3. Appuyer sur le **bouton A** de la carte. L'écran affiche « mesure... ».
4. Patienter 5 secondes : la première vitesse s'affiche, puis change toutes les 5 secondes.
5. Appuyer de nouveau sur **A** pour mettre en pause.

<video src="/img/software/exao/eolienne-tours-video.webm" poster="/img/software/exao/eolienne-tours-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : ventilateur à 1,50 m, l'éolienne tourne lentement et l'écran affiche 27,4 tours par minute. Après une pause, le ventilateur est rapproché à 1 m : l'éolienne accélère et l'écran affiche 91,7 tours par minute"></video>

_Le vrai programme, avec une éolienne simulée. Le déplacement du ventilateur est accéléré deux fois._

Pour s'assurer que la carte compte juste, choisir un vent faible et compter les passages de la gommette pendant 30 secondes. Multiplier par 2 : le résultat doit être proche de l'écran. S'il est très différent, voir [Si ça ne marche pas](#si-ça-ne-marche-pas).

## L'expérience

Le réglage du ventilateur ne change pas : seule la **distance** varie. Tenir le **bouton B** pendant le démarrage du programme, jusqu'au message « Effacement », pour partir d'un fichier vide (voir [Les gestes communs](./index.md#les-gestes-communs)).

1. Placer le ventilateur à 50 cm et l'allumer. Attendre une vingtaine de secondes : l'éolienne met du temps à atteindre sa vitesse.
2. Appuyer sur **A** et laisser tourner **une minute**, soit une douzaine de relevés.
3. Noter le temps affiché au premier et au dernier relevé, avant la pause qui l'efface de l'écran. La carte ne connaît pas la distance : sans ces notes, impossible de savoir à quoi correspondent les nombres du fichier.
4. Appuyer sur **A** pour mettre en pause, puis éteindre le ventilateur. Le temps continue de défiler pendant la pause : c'est normal.
5. Reculer le ventilateur à 1 m, le rallumer sur la même vitesse et attendre que la rotation soit régulière. Reprendre avec **A**.
6. Recommencer à 1,50 m, puis à 2 m. Si l'éolienne ne démarre pas, faire quand même la minute de mesure : l'écran affiche `0.0`, et c'est l'un des résultats les plus intéressants.

| Distance (m) | Du relevé (s) | Au relevé (s) | Vitesse moyenne (tours/min) |
| :----------: | :-----------: | :-----------: | :-------------------------: |
|     0,50     |               |               |                             |
|     1,00     |               |               |                             |
|     1,50     |               |               |                             |
|     2,00     |               |               |                             |

La dernière colonne se remplit plus tard, avec le tableur. S'il reste du temps, revenir à 1 m et comparer les vitesses 1, 2 et 3 du ventilateur.

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés** : une éolienne calculée a remplacé la vraie. Ils montrent la démarche ; ceux de la classe seront différents, et sans doute moins réguliers.

[Télécharger ces mesures (CSV)](/docs/exao/eolienne-tours-simulee.csv) : 47 lignes, une toutes les 5 secondes, avec des pauses entre les séries.

<!-- EN ATTENTE : remplacer par la courbe et le CSV relevés -->

Imaginons un groupe qui a mesuré une minute à chaque distance. Il a [récupéré le fichier](./index.md#recuperer-les-mesures) `EOLIENNE.CSV`. En voici quelques lignes :

```text
temps_s;tours_min
5;192.5
10;189.7
15;191.3
…
60;186.7
103;91.6
108;90.6
…
```

La première colonne est le temps depuis le premier appui sur **A**, la seconde la vitesse de rotation. Entre 60 et 103 secondes, rien : le groupe était en pause pour déplacer le ventilateur. Grâce à sa feuille, il sait que les lignes jusqu'à 60 s correspondent à 50 cm, et les suivantes à 1 m.

Il calcule ensuite la moyenne de chaque série :

| Distance (m) | Du relevé (s) | Au relevé (s) | Plus petite | Plus grande | Moyenne (tours/min) |
| :----------: | :-----------: | :-----------: | :---------: | :---------: | :-----------------: |
|     0,50     |       5       |      60       |    186,7    |    202,9    |         195         |
|     1,00     |      103      |      158      |    88,1     |    96,2     |         92          |
|     1,50     |      202      |      257      |    21,7     |    31,6     |         28          |
|     2,00     |      300      |      355      |     0,0     |     0,0     |          0          |

[![Mesures simulées. À gauche, la vitesse au cours du temps : quatre paliers de plus en plus bas. À droite, la moyenne selon la distance : 195, 92, 28, puis 0 tour par minute](/img/diagrams/exao-eolienne-tours-courbes.svg)](pathname:///img/diagrams/exao-eolienne-tours-courbes.svg)

**Première observation** : à gauche, chaque distance dessine un **palier**, une suite de points presque à la même hauteur. Les petites vagues viennent du vent, qui n'est jamais parfaitement régulier.

**Deuxième observation** : de 50 cm à 1 m, la distance double et la vitesse passe de 195 à 92 tours par minute. Elle est divisée par 2,1. Le pari « deux fois moins vite » semble presque gagné !

**Troisième observation** : la suite le contredit. De 1 m à 1,50 m, la vitesse est divisée par plus de 3. À 2 m, l'éolienne ne tourne plus du tout, alors que le ventilateur souffle encore.

**La conclusion du groupe** : l'éolienne ralentit quand le vent faiblit, mais pas en proportion de la distance. Sous un certain vent, les frottements l'emportent et elle reste immobile, comme les grandes éoliennes des jours calmes.

## Exploiter les mesures

### Au collège

[Ouvrir le fichier dans un tableur](./index.md#ouvrir-le-fichier-dans-un-tableur) en suivant bien les réglages indiqués : sinon, `192.5` est pris pour du texte et aucun calcul ne marche. Le temps est alors en colonne A et la vitesse en colonne B.

1. Tracer B en fonction de A, avec un graphique en nuage de points, pour voir les paliers.
2. Calculer la moyenne du premier palier : `=MOYENNE(B2:B13)` pour les lignes 2 à 13. Faire de même pour les autres.
3. Calculer l'écart entre le plus grand et le plus petit relevé : `=MAX(B2:B13)-MIN(B2:B13)`.
4. Tracer la moyenne en fonction de la distance. Pour comparer les vitesses 1, 2 et 3 du ventilateur, préférer un graphique en barres.

Deux distances donnent-elles vraiment deux vitesses différentes ? Oui, si leurs paliers ne se chevauchent pas. Dans l'exemple, le plus petit relevé à 50 cm (186,7) reste loin au-dessus du plus grand à 1 m (96,2).

### Au lycée

Toute la pale fait le même nombre de tours par minute. Pourtant, son extrémité va plus vite que son milieu, car elle parcourt un cercle plus grand dans le même temps.

[![Une pale et deux cercles. À 5 cm de l'axe, un tour fait 31 cm : 0,47 mètre par seconde à 90 tours par minute. À 10 cm, un tour fait 63 cm : 0,94 mètre par seconde](/img/diagrams/exao-eolienne-tours-rayon.svg)](pathname:///img/diagrams/exao-eolienne-tours-rayon.svg)

Un point à la distance R de l'axe parcourt 2πR à chaque tour. Avec N tours par minute, sa vitesse est :

```text
v = 2π × R × N / 60
```

R est en mètres et v en mètres par seconde. Avec des pales de 10 cm, les 195 tours par minute de l'exemple donnent 2π × 0,10 × 195 / 60 ≈ 2,0 m/s au bout de la pale, soit environ 7 km/h. Dans le tableur : `=2*PI()*0,10*B2/60`.

### Questions pour la classe

1. À 120 tours par minute, combien de temps dure un tour ?
2. La carte pourrait compter les passages pendant 5 secondes et multiplier par 12. Pourquoi mesure-t-elle plutôt des durées ?
3. Pourquoi attendre avant de mesurer, après avoir déplacé le ventilateur ?
4. Les gobelets d'un anémomètre vont-ils aussi vite que le vent ?
5. Une éolienne qui tourne plus vite qu'une autre est-elle forcément plus puissante ?

<details>
<summary>Réponses attendues</summary>

1. 120 tours en 60 secondes font 2 tours par seconde : un tour dure 0,5 s.
2. On ne compte que des tours entiers. Pour une éolienne à 90 tours par minute, on compterait tantôt 7 passages, tantôt 8, soit 84 ou 96 tours par minute. En mesurant la durée exacte de ces tours, la carte trouve 90.
3. L'éolienne a de l'**inertie** : comme un vélo, elle met du temps à prendre de la vitesse et à la perdre. Mesurer trop tôt donne une valeur entre l'ancienne vitesse et la nouvelle.
4. Non, ils vont moins vite. L'air pousse aussi contre les gobelets qui reviennent face au vent, et les frottements freinent l'ensemble. Pour connaître le vent, il faut **étalonner** l'anémomètre, c'est-à-dire le comparer à un appareil de référence.
5. Non. La puissance dépend aussi de la force avec laquelle l'axe tourne, que les physiciens appellent le **couple**. Une éolienne peut tourner vite à vide et s'arrêter dès qu'on lui demande un effort. L'activité [Puissance d'une éolienne](./eolienne-levage.md) mesure cette puissance, en lui faisant soulever une masse.

</details>

### S'entraîner sur un vrai étalonnage {#etalonnage}

Pour convertir la rotation d'un anémomètre en vitesse du vent, il faut l'**étalonner** : le placer dans le même vent qu'un appareil de référence, et noter les deux valeurs. L'équipe du projet The Dexter Lab l'a fait avec un anémomètre à coupelles, devant un ventilateur. Voici ses mesures, en centimètres par seconde (100 cm/s = 1 m/s = 3,6 km/h). Le modèle de l'appareil de référence n'est pas précisé.

La vitesse des coupelles se calcule à partir des tours par minute, avec la formule de la partie [Au lycée](#au-lycée) : R est alors la distance entre l'axe et le centre d'un gobelet.

| Vitesse des coupelles (cm/s) | Vitesse du vent, appareil de référence (cm/s) |
| :--------------------------: | :-------------------------------------------: |
|              0               |                       0                       |
|             106              |                      353                      |
|             112              |                      383                      |
|             119              |                      414                      |
|             126              |                      422                      |
|             134              |                      467                      |
|             144              |                      492                      |
|             155              |                      511                      |
|             167              |                      561                      |
|             183              |                      589                      |
|             201              |                      628                      |
|             223              |                      717                      |
|             250              |                      731                      |

_Données : fiche [Construire une station météo complète](https://wiki.labaixbidouille.com/ressources/thedexterlab/solution-meteo), projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Les questions et le graphique des réponses ont été ajoutés ici. Ce n'est pas un relevé de la carte STeaMi._

1. Tracer la vitesse du vent en fonction de celle des coupelles. Les coupelles vont à 150 cm/s : quel est le vent ?
2. Diviser la vitesse du vent par celle des coupelles, pour 106, 119 et 250 cm/s. La fiche d'origine conseille de « multiplier par 3 » : est-ce une bonne règle ?
3. Les coupelles vont à 20 cm/s. Peut-on en déduire le vent ?

<details>
<summary>Réponses attendues</summary>

[![Mesures du projet The Dexter Lab. À gauche, la vitesse du vent selon celle des coupelles : à 150 cm/s, on lit environ 500 cm/s. Il n'y a aucune mesure entre 0 et 106 cm/s. À droite, le rapport entre les deux vitesses : 3,33 à 106 cm/s, 3,48 à 119 cm/s, 2,92 à 250 cm/s](/img/diagrams/exao-eolienne-tours-etalonnage.svg)](pathname:///img/diagrams/exao-eolienne-tours-etalonnage.svg)

1. Environ 500 cm/s, soit 5 m/s ou 18 km/h. Le point cherché tombe entre deux mesures voisines, 492 et 511 : lire entre elles s'appelle **interpoler**.
2. On trouve 3,33, puis 3,48, puis 2,92 : le rapport n'est pas constant, et il a tendance à baisser quand le vent forcit. Multiplier par 3 donne donc un ordre de grandeur. À 119 cm/s, on obtient 357 au lieu de 414, soit 14 % de moins : c'est à peu près le plus grand écart du tableau. Lire sur le graphique est plus juste.
3. Non. La valeur 20 tombe bien entre deux lignes du tableau, 0 et 106, mais elles sont trop éloignées pour interpoler. Multiplier par 3 donnerait 60 cm/s ; la droite de tendance du tableur, environ 100 cm/s. Rien ne permet de choisir. La ligne « 0 et 0 » n'aide pas : elle ne dit pas à partir de quel vent les coupelles se mettent à tourner, car les frottements les retiennent par vent très faible. Au-delà de 250 cm/s, il n'y a plus de mesure du tout : prolonger la courbe s'appelle **extrapoler**, et c'est tout aussi risqué.

Ces nombres ne valent que pour cet anémomètre. Celui de la classe aura d'autres gobelets, d'autres bras et d'autres frottements : il lui faut son propre étalonnage.

</details>

## Si ça ne marche pas

| Ce que montre l'écran                   | Ce qui se passe                                             | Que faire                                                                                              |
| --------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `0.0` alors que l'éolienne tourne       | L'aimant passe trop loin du capteur                         | Éteindre le ventilateur, rapprocher le module                                                          |
| La vitesse chute quand le vent augmente | Le capteur manque sans doute des passages                   | Rapprocher le module, ou choisir un vent plus faible                                                   |
| « Trop lent »                           | Trop peu de passages en 5 secondes pour calculer            | Attendre le relevé suivant, car celui-ci n'est pas enregistré ; si le message revient, voir ci-dessous |
| « Capteur absent »                      | Le module est débranché                                     | Le rebrancher : la mesure reprend seule                                                                |
| « Autre fichier »                       | La carte garde les mesures d'une autre activité             | Les [copier](./index.md#recuperer-les-mesures), relancer, puis appuyer sur **B** pour les effacer      |
| « sans fichier »                        | La vitesse est bonne, mais n'est pas enregistrée            | La noter à la main                                                                                     |
| « fichier plein »                       | Le fichier contient déjà un peu plus de 2 heures de relevés | Le copier, puis relancer le programme en tenant **B** pour l'effacer                                   |

**Pour une éolienne très lente**, sous 12 tours par minute, l'aimant peut ne pas passer du tout pendant un relevé : l'écran affiche alors `0.0` à tort. Des relevés de 15 secondes permettent de descendre jusqu'à 4 tours par minute :

1. Cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du code, puis sur **Ouvrir dans un nouveau projet**.
2. En tête du programme, remplacer `FENETRE_S = 5` par `FENETRE_S = 15`.
3. Lancer le programme **depuis cet éditeur** (voir [Essayer ou envoyer](../../micropython/outils/steami-python/carte.md#essayer-ou-envoyer)). Le bouton de cette page relancerait la version d'origine.

La ligne `AIMANTS_PAR_TOUR` se change de la même façon, si plusieurs aimants sont répartis régulièrement autour de l'axe.

## Jusqu'où croire la mesure

- **Un passage manqué ne se voit pas.** La carte affiche alors une vitesse trop basse, sans message. Le comptage à l'œil du premier essai le vérifie pour un vent faible, pas pour un vent fort. Une vitesse qui baisse quand on rapproche le ventilateur doit alerter.
- **La distance n'est pas la vitesse du vent.** À 1 m, deux ventilateurs différents ne soufflent pas pareil. Pour comparer deux groupes, utiliser le même ventilateur, à la même place.
- **La décimale est trompeuse.** L'écran peut afficher 91,6, mais les relevés de l'exemple à 1 m vont de 88 à 96. Écrire « environ 92 tours par minute » est plus honnête.
- **Un câble débranché moins de 2 secondes** peut passer inaperçu et donner un relevé trop bas. Dans le doute, refaire la minute de mesure.

<!-- EN ATTENTE : vitesse de rotation la plus grande que le Magnet Sensor suit, à mesurer -->

## Pour aller plus loin

- **Le concours de pales.** Même ventilateur, même distance : qui dessine l'hélice la plus rapide ? Changer une seule chose à la fois, le nombre de pales, leur largeur ou leur inclinaison.
- **Trouver le vent de démarrage.** Reculer le ventilateur de 10 cm en 10 cm jusqu'à l'arrêt, puis le rapprocher jusqu'au redémarrage. Est-ce la même distance ?
- **Fabriquer un vrai anémomètre.** Placer à côté un anémomètre du commerce et noter les deux valeurs pour plusieurs vents. Si les points s'alignent, la droite de tendance convertit les tours par minute en vitesse du vent, entre le plus faible et le plus fort des vents essayés.
- **Sortir dans la cour.** Avec un anémomètre, suivre le vent pendant une récréation, loin des murs et des arbres. À quoi ressemble la courbe d'une rafale ?

**Dossier du programme** : <LienSample id="exao/eolienne-tours" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il démarre sur une vraie carte, mais l'expérience n'a pas encore été faite avec lui.
- Il compte un aimant par tour et relève la vitesse toutes les 5 secondes. Pour changer `AIMANTS_PAR_TOUR` ou `FENETRE_S`, [modifier les réglages](./index.md#arduino-reglages) du croquis.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/eolienne-tours/eolienne-tours.ino

```

<EssayerExemple id="exao/eolienne-tours" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB EOLIENNE.CSV et y ajoute une ligne toutes les 5 secondes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/eolienne-tours" langage="arduino" />.

_Adapté des fiches [Construire une station météo complète](https://wiki.labaixbidouille.com/ressources/thedexterlab/solution-meteo) et [Construire une machine éolienne à 50 g](https://wiki.labaixbidouille.com/ressources/thedexterlab/machine-vent-poids) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
