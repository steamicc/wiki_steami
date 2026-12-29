---
title: 'À quel moment de la journée reçoit-on le plus de lumière ?'
sidebar_label: Ensoleillement
sidebar_position: 8
description: 'Poser un capteur de lumière près d’une fenêtre, le laisser travailler du matin au soir, puis lire la journée sur une courbe : lever, nuages, maximum, coucher.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter lumiere Uccle exao -->

# À quel moment de la journée reçoit-on le plus de lumière ?

![Deux puces assises au bord d'une fenêtre regardent la course du soleil dans le ciel, du matin au soir ; un nuage passe](/img/software/exao/ensoleillement-banniere.webp)

Où poser une plante qui aime le soleil ? À quelle heure lancer la machine à laver quand le toit porte des panneaux solaires ? Pour répondre, il faut savoir comment la lumière change au fil de la journée, et l'œil est mauvais juge : il s'adapte sans prévenir. Une salle de classe bien éclairée paraît claire ; dehors, en plein soleil d'été, il y a pourtant plus de cent fois plus de lumière.

Un capteur, lui, ne s'habitue pas. Avant de l'installer, faire voter la classe : par beau temps, la lumière est-elle la plus forte **à midi pile**, **avant** ou **après** ? Noter les votes au tableau. La réponse viendra le lendemain.

:::info En bref

- **Pour qui** : au collège, lire une courbe et y retrouver la journée ; au lycée, relier la lumière à la hauteur du Soleil.
- **Disciplines** : physique-chimie, SVT, technologie, mathématiques.
- **Durée** : 30 minutes d'installation, une journée où la carte travaille seule, puis 1 h d'exploitation.
- **Matériel** : une carte STeaMi, le module Light Sensor (capteur de lumière) du kit Jacdac A de KittenBot et son câble, un chargeur USB et son câble, de l'adhésif, une feuille de papier blanc. Un seul montage suffit pour toute la classe.

:::

:::note Une fiche à essayer avant la classe

Le programme démarre sur une vraie carte, mais l'expérience n'a pas encore été faite en vrai, avec le module. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : un guetteur qui note la lumière toutes les 2 minutes

Le capteur reste au même endroit, sans bouger. Toutes les 2 minutes, la carte lit la lumière qu'il reçoit et l'écrit dans un fichier. Le lendemain, ces centaines de points dessinent la journée.

Pourquoi la lumière change-t-elle, même sans nuage ? Surtout parce que le Soleil monte puis redescend. C'est comme une lampe de poche dirigée vers une table : tenue droite, elle fait une petite tache vive ; penchée, elle fait une grande tache pâle.

[![Deux dessins. À gauche, le Soleil est à 20 degrés au-dessus de l'horizon et son faisceau s'étale sur une grande longueur de sol. À droite, il est à 60 degrés et un faisceau de même largeur éclaire une longueur 2,5 fois plus courte](/img/diagrams/exao-ensoleillement-hauteur.svg)](pathname:///img/diagrams/exao-ensoleillement-hauteur.svg)

L'écran affiche un **pourcentage**, de 0 dans le noir à 100 pour la plus grande valeur que le module sait donner. Ce n'est pas une mesure en lux, l'unité d'éclairement des physiciens. Ce nombre sert à comparer des moments, pas à comparer deux salles équipées de capteurs différents.

## Le montage

[![Vue de côté d'une fenêtre : le Soleil éclaire, à travers la vitre, le Light Sensor collé à plat sur le rebord, sous une feuille blanche. Un câble descend jusqu'à la carte, à l'ombre sous le rebord, branchée à un chargeur USB](/img/diagrams/exao-ensoleillement-montage.svg)](pathname:///img/diagrams/exao-ensoleillement-montage.svg)

<!-- EN ATTENTE : photo du montage -->

:::danger Ne jamais regarder le Soleil

Même un instant, même avec des lunettes de soleil, et surtout pas à travers un instrument : l'œil peut être brûlé sans que l'on sente rien. Pour savoir d'où vient le Soleil, regarder les **ombres**.

:::

1. **Choisir une fenêtre dégagée**, orientée vers le sud si possible. En été, le Soleil se lève et se couche hors de sa vue : la courbe montrera alors le milieu de la journée, pas ses deux bouts.
2. **Brancher le Light Sensor** sur le connecteur Jacdac de la carte, avec son câble. [Jacdac](../../micropython/parcours/jacdac/index.md#brancher) est un système de modules qui se branchent par un simple câble, sans soudure.
3. **Faire d'abord le [premier essai](#premier-essai)** sur une table, près de l'ordinateur.
4. **Coller le module à plat** sur le rebord, capteur vers le haut. S'il penche, il favorise un côté du ciel ; s'il glisse, le soir ne se compare plus au matin.
5. **Poser la carte à l'ombre**, sous le rebord : seul le module a besoin de soleil.
6. **Brancher le chargeur USB**, une fois le programme [enregistré sur la carte](#la-veille--préparer-la-carte), et faire passer les câbles là où personne ne marche. Un petit mot, « expérience en cours, ne pas débrancher », évite bien des déceptions.

<!-- EN ATTENTE : autonomie sur batterie pour un relevé d'une journée -->

Dehors, dans la cour ou sur un balcon, le ciel est plus ouvert et la courbe plus belle. Choisir un jour sans pluie, et garder le chargeur et la prise **à l'intérieur, au sec** : seul le câble USB sort.

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/ensoleillement) et le lancer [dans le simulateur](./index.md#simulateur).

Deux minutes suffisent pour voir le capteur réagir, avant de lui confier une journée entière.

```python file=.external/micropython-steami-sample/examples/exao/ensoleillement/main.py replie confirm="Nomme le fichier du disque USB SOLEIL.CSV et y ajoute une ligne toutes les 2 minutes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

1. Brancher la carte à l'ordinateur et cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même** : la page prévient que le programme écrit dans le fichier de mesures. La première fois, ce bouton installe aussi la bibliothèque `jacdac`, qui permet à la carte de parler au module.
2. Regarder l'écran : la lumière s'affiche tout de suite et change chaque seconde.
3. Passer la main au-dessus du module, puis l'approcher de la fenêtre. Le nombre descend, puis monte.
4. Appuyer sur le **bouton A** de la carte. « 1 mesure » apparaît sous la valeur ; « 2 mesures » arrive deux minutes plus tard.

<video src="/img/software/exao/ensoleillement-video.webm" poster="/img/software/exao/ensoleillement-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : une journée accélérée. Un appui sur A démarre le relevé à 8 h. Le Soleil traverse le ciel, trois nuages le cachent tour à tour, l'écran affiche la lumière en pourcentage et le nombre de mesures. Sous le ciel, la courbe se dessine : une cloche creusée par les nuages, qui revient à zéro le soir"></video>

_Le vrai programme, avec un ciel simulé. Une seconde de vidéo dure une demi-heure de la journée, et l'écran n'est montré que toutes les 6 minutes._

Dans la vidéo, regarder l'écran quand un nuage passe : la valeur s'effondre, puis revient. C'est exactement ce que la classe cherchera sur sa propre courbe.

## L'expérience

### La veille : préparer la carte

Lancé par **Essayer sur la carte**, le programme disparaît quand on débranche l'ordinateur. Pour une journée loin de lui, il faut l'enregistrer sur la carte :

1. Cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du programme, puis sur **Ouvrir dans un nouveau projet**. L'[éditeur en ligne](../../micropython/outils/steami-python/index.md) s'ouvre.
2. Connecter la carte, puis cliquer sur **Envoyer** (voir [Envoyer sur la carte](../../micropython/outils/steami-python/carte.md#envoyer-sur-la-carte)).
3. Effacer les mesures du premier essai : tenir le **bouton B**, appuyer brièvement sur le bouton **Reset** au dos de la carte, et ne lâcher B qu'au message « Effacement ».
4. Débrancher la carte de l'ordinateur et la brancher au chargeur. Le programme démarre tout seul.

### Un jour de soleil : vérifier que le module n'est pas ébloui

Une lumière trop forte peut dépasser ce que le module sait mesurer : on dit qu'il est **saturé**. En plein soleil, passer un instant une feuille blanche au-dessus de lui. Si l'écran ne bouge pas, ou reste collé à sa valeur la plus haute, le module est ébloui. Fixer alors la feuille devant lui, et **la garder tout le relevé**.

<!-- EN ATTENTE : pourcentages en plein soleil, module nu puis derrière une feuille blanche -->

### Le jour du relevé

1. Le matin, appuyer sur **A** et **noter l'heure à la minute près**. C'est le geste le plus important : la carte ne connaît pas l'heure, elle compte les secondes depuis cet appui.
2. Vérifier que l'écran affiche « 1 mesure ».
3. Laisser la carte tranquille. À la récréation, à midi, entre deux cours, un élève note l'heure et l'état du ciel. Ces quelques mots donneront leur sens aux creux de la courbe.
4. Récupérer la carte le lendemain matin : appuyer sur **A** pour mettre en pause, puis débrancher. Le fichier a de la place pour au moins 40 heures : la nuit ne pose pas de problème.

Un tableau à recopier pour les observations :

| Heure  | Ciel (dégagé, voilé, couvert) | Remarque                                  |
| :----: | ----------------------------- | ----------------------------------------- |
| 8 h 00 | dégagé                        | appui sur **A**, avant le lever du Soleil |
|        |                               |                                           |
|        |                               |                                           |

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés** : un ciel calculé, celui de Paris début février, a remplacé le vrai, sans tenir compte de la vitre. Ils montrent la démarche ; une vraie journée sera moins sage.

[Télécharger cette journée simulée (CSV)](/docs/exao/ensoleillement-simulee.csv) : 718 lignes, une toutes les 2 minutes environ, à partir de 8 h 00.

<!-- EN ATTENTE : remplacer par la courbe et le CSV relevés -->

Imaginons une classe qui a appuyé sur **A** à 8 h 00, avant le lever du Soleil. Le lendemain, elle [récupère le fichier](./index.md#recuperer-les-mesures) `SOLEIL.CSV`. En voici le début, puis un passage du milieu de la matinée :

```text
temps_s;lumiere_pct
0;0.1
120;0.2
…
9000;37.4
9120;37.3
9240;29.5
9360;17.7
9480;16.0
…
```

`temps_s` compte les secondes depuis l'appui sur **A**, et `lumiere_pct` donne la lumière en pourcentage.

**Des secondes à l'heure.** Que s'est-il passé à la ligne `9240` ? Une heure compte 3 600 secondes : 9 240 ÷ 3 600 ≈ 2,57 h, soit 2 h 34 min après l'appui. Il était donc 10 h 34. En quatre minutes, la lumière est tombée de 37 % à 18 %. Le Soleil ne descend pas si vite : c'est un nuage. Les observations notées ce matin-là le confirment.

[![Courbe simulée de 8 h à 18 h 10. La lumière décolle au lever du Soleil vers 8 h 15, monte en cloche jusqu'à 64 % vers 13 h et retombe à zéro au coucher vers 17 h 55. Un gros nuage la creuse vers 10 h 45, un petit vers 11 h 35, puis 40 minutes de nuages vers 14 h 45. Sous l'axe, les secondes et l'heure](/img/diagrams/exao-ensoleillement-journee.svg)](pathname:///img/diagrams/exao-ensoleillement-journee.svg)

**Lire la journée, de gauche à droite :**

- **Le lever.** La courbe décolle doucement. La lumière n'attend pas le Soleil : le ciel s'éclaire déjà avant qu'il paraisse.
- **Les creux.** Le petit nuage de 11 h 35 n'a duré que 5 minutes ; il ne se voit que sur trois points. À 14 h 45, les nuages ont caché le Soleil 40 minutes : la courbe forme un vrai fond de vallée, vers 19 %. Même là, il fait jour.
- **Le maximum.** Le sommet est presque plat : entre 12 h 30 et 13 h 30, la lumière reste entre 62 % et 64 %.
- **Le coucher.** Vers 17 h 55, il reste moins de 1 %. La courbe atteint zéro un quart d'heure plus tard, et y reste toute la nuit.

**À quelle heure est le sommet ?** La plus grande valeur du fichier, 64,3 %, tombe à 12 h 54. Mais sur un sommet si plat, la moindre variation déplace le gagnant de plusieurs minutes. Il existe une ruse : par ciel dégagé, dehors ou devant une fenêtre plein sud, la cloche est presque symétrique. Il suffit de repérer deux moments où la lumière est la même, l'un le matin, l'autre le soir, et de prendre le milieu.

- Le matin, la courbe passe 5 % à `3000` secondes.
- Le soir, elle repasse sous 5 % juste après `33600` secondes.
- Le milieu : (3 000 + 33 600) ÷ 2 = 18 300 secondes, soit 5 h 05 min après l'appui.

**Le résultat de la classe** : ce jour-là, le Soleil était au plus haut vers **13 h 05**. Midi pile a perdu !

## Exploiter les mesures

### Tracer la courbe

Ouvrir le fichier dans un tableur (voir [Ouvrir le fichier](./index.md#ouvrir-le-fichier-dans-un-tableur)), puis :

1. En `E1`, écrire l'heure de l'appui sur **A**, par exemple `08:00`.
2. En `C2`, calculer l'heure de la mesure : `=$E$1+A2/86400`. Recopier vers le bas et choisir le format heure. Le tableur compte le temps en jours, et un jour dure 86 400 secondes.
3. Tracer la lumière (colonne B) en fonction de l'heure (colonne C), avec un graphique en nuage de points. Attention : le tableur prend souvent la première colonne pour l'axe horizontal. Si l'heure se retrouve à la verticale, échanger les deux plages dans les séries de données, ou recopier d'abord les heures à gauche de la lumière.
4. Écrire sur la courbe les observations du ciel, comme des légendes.

### Reconnaître les formes

Aucune journée ne ressemble à la voisine, mais quelques formes reviennent :

[![Quatre courbes calculées, comparées à la cloche d'une journée dégagée. Des nuages qui passent : des creux brusques. Ciel couvert : une courbe basse mais pas nulle. Une ombre sur le module : un creux net. Un module ébloui : le haut est coupé net](/img/diagrams/exao-ensoleillement-allures.svg)](pathname:///img/diagrams/exao-ensoleillement-allures.svg)

### Au collège : choisir la bonne heure

Combien de temps la lumière a-t-elle dépassé 30 % ? Chaque ligne du fichier vaut 2 minutes : il suffit de compter les lignes. Dans l'exemple, qui va jusqu'à la ligne 719 :

```text
=NB.SI(B2:B719;">30")*2/60
```

Le résultat est 4,83 h, soit 4 h 50 min. Pour la plante ou la machine à laver, c'est plus utile que l'heure du sommet : cela dit combien de temps il y a vraiment eu de la lumière.

### Au lycée : la hauteur du Soleil

Par ciel dégagé, l'éclairement direct d'une surface horizontale est proportionnel au sinus de la hauteur h du Soleil au-dessus de l'horizon :

```text
E = E₀ × sin(h)
```

E₀ est l'éclairement d'une surface placée bien en face du Soleil. Comparer avec l'exemple :

|  Heure  | Hauteur h | sin(h) | Lumière du fichier |
| :-----: | :-------: | :----: | :----------------: |
| 10 h 00 |   13,3°   | 0,231  |       27,4 %       |
| 13 h 06 |   25,1°   | 0,425  |       64,0 %       |

D'après le sinus seul, la lumière de 10 h devrait valoir 0,231 ÷ 0,425 ≈ 0,54 fois celle de 13 h. Le fichier donne 27,4 ÷ 64,0 ≈ 0,43. La différence vient surtout de l'air : quand le Soleil est bas, ses rayons en traversent une plus grande épaisseur, et E₀ lui-même diminue.

Pour connaître h sans la chercher dans une table, planter un bâton vertical dans la cour et mesurer son ombre : tan(h) = hauteur du bâton ÷ longueur de l'ombre.

### S'entraîner sur une vraie journée {#vraie-journee}

En attendant la courbe de la classe, en voici une vraie. Elle vient d'une station météo de l'Institut royal météorologique de Belgique (IRM), à Uccle, une commune de Bruxelles. Le 12 novembre 2022, la station y a noté du soleil sans interruption de 9 h à 15 h 20. **Ce n'est pas un relevé de la carte STeaMi.**

[![Courbe de l'éclairement solaire à Uccle, de 8 h à 17 h, un point toutes les 10 minutes. Elle quitte zéro vers 8 h 20, monte jusqu'à un sommet presque plat, proche de 340 W/m² entre 12 h et 13 h, redescend doucement, puis chute de 178 à 31 W/m² entre 15 h 10 et 15 h 40. Deux lignes orange repèrent 100 et 200 W/m²](/img/diagrams/exao-ensoleillement-uccle.svg)](pathname:///img/diagrams/exao-ensoleillement-uccle.svg)

[Télécharger la journée d'Uccle (CSV)](/docs/exao/ensoleillement-uccle-2022-11-12.csv) : 55 mesures, avec l'heure (l'heure d'hiver, la même qu'en France) et l'éclairement.

Deux précautions avant de commencer :

- **L'unité n'est pas celle du module.** Ici, l'éclairement n'est ni en pourcentage ni en lux, mais en watts par mètre carré (W/m²) : c'est l'énergie solaire reçue chaque seconde par 1 m² de sol plat, dehors. Le Light Sensor donne un pourcentage. On peut comparer la forme des courbes et les heures, pas les nombres.
- **L'IRM n'a pas marqué ces valeurs comme validées.** C'est le cas de tous les éclairements de 8 h 10 à 16 h 40, et de la durée de soleil citée plus haut. Ces valeurs conviennent pour s'exercer, pas pour établir un résultat scientifique.

1. Quelle est la plus grande valeur du fichier ? À quelle heure tombe-t-elle ?
2. Le **midi solaire** est le moment où le Soleil est au plus haut. Le chercher avec la ruse du milieu, entre la première et la dernière valeur au-dessus de 100 W/m², puis au-dessus de 200 W/m². Pourquoi deux réponses ?
3. Combien de temps s'écoule entre la première et la dernière valeur non nulles ? Ce jour-là, le calcul astronomique donne un lever vers 7 h 53 et un coucher vers 17 h 00. Le capteur voit-il toute la durée du jour ?

<details>
<summary>Réponses attendues</summary>

1. 340 W/m², mais deux fois : à 12 h 20 et à 12 h 40. Le sommet est si plat que le maximum seul ne donne pas une heure précise.
2. Au-dessus de 100 W/m², de 9 h 20 à 15 h 20 : le milieu est **12 h 20**. Au-dessus de 200 W/m², de 10 h 20 à 14 h 50 : le milieu est **12 h 35**. Le calcul astronomique donne 12 h 27, entre les deux. La ruse suppose une cloche symétrique, et celle-ci ne l'est pas, pour deux raisons.
   - Le matin est un peu moins lumineux que l'après-midi : 169 W/m² à 10 h, contre 198 à 15 h, presque aussi loin du midi solaire. Le niveau 200 est donc atteint tard, et le milieu se décale vers l'après-midi.
   - Après 15 h 10, la lumière tombe de 178 à 31 W/m² en une demi-heure ; le matin, la même montée a pris plus d'une heure. Le niveau 100 est donc perdu tôt, et le milieu se décale vers le matin. Un nuage ou un obstacle a pu cacher le Soleil : les données ne disent pas lequel.
3. De 8 h 20 à 16 h 40, soit **8 h 20 min**. Du lever au coucher, il y a environ 9 h 07 min : il manque trois quarts d'heure. Tout près de l'horizon, le Soleil éclaire très peu un sol plat, et le moindre obstacle le cache. La durée lue sur une courbe est donc souvent plus courte que la vraie durée du jour.

</details>

_Données : Institut royal météorologique de Belgique, [observations automatiques toutes les 10 minutes](https://opendata.meteo.be/geonetwork/srv/api/records/RMI_DATASET_AWS_10MIN), station d'Uccle (6447), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr). Modifications : extrait de la journée, heures UTC converties en heure d'hiver, valeurs arrondies au W/m². Chaque valeur est la moyenne des 10 minutes précédentes._

### Questions pour la classe

1. Qui a gagné le vote ? Pourquoi pas midi ?
2. Comment distinguer, sur la courbe, un nuage de l'ombre d'un arbre ?
3. Par temps couvert, une plante reçoit-elle encore de la lumière ?
4. À quelle heure lancer la machine à laver ?
5. La courbe d'une fenêtre orientée à l'est aurait-elle la même forme ?

<details>
<summary>Réponses attendues</summary>

1. Le Soleil est au plus haut au **midi solaire**, qui n'est pas midi à la montre. La France vit à l'heure de l'Europe centrale, en avance sur le Soleil. En métropole, le midi solaire tombe entre 12 h 05 et 13 h 35 environ en heure d'hiver, et une heure plus tard en heure d'été. Il dépend de la date et de la longitude : plus tôt à Strasbourg, plus tard à Brest.
2. Un nuage passe à n'importe quelle heure. L'ombre d'un arbre ou d'un mur revient presque à la même heure le lendemain, s'il fait soleil. Un second jour de relevé tranche.
3. Oui. Les nuages cachent le Soleil, mais ils diffusent sa lumière dans toutes les directions. Pendant les nuages de 14 h 45, dans l'exemple, il en reste un peu plus d'un tiers.
4. Dans l'exemple, entre 12 h et 14 h : la courbe y est presque plate, inutile de viser la minute. À condition que les panneaux regardent du même côté que le capteur.
5. Non. Elle monterait vite le matin, atteindrait son maximum avant le midi solaire, puis baisserait quand le Soleil passe de l'autre côté du bâtiment.

</details>

## Si ça ne marche pas

| Ce que montre l'écran                                | Ce qui se passe                                  | Que faire                                                                                            |
| ---------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `--`                                                 | Le module est débranché                          | Le rebrancher sans le déplacer : la mesure reprend seule                                             |
| « A : démarrer », alors que le relevé avait commencé | Le courant a été coupé, et la carte a redémarré  | Appuyer sur **A** et noter la nouvelle heure : le temps repart de 0, après une ligne vide du fichier |
| « en pause »                                         | Un second appui sur **A** a suspendu le relevé   | Appuyer sur **A** : le relevé reprend dans les 2 minutes, et l'heure de départ reste bonne           |
| « Autre fichier »                                    | La carte garde les mesures d'une autre activité  | Les [copier](./index.md#recuperer-les-mesures), relancer, puis appuyer sur **B** pour les effacer    |
| « sans fichier »                                     | La lumière s'affiche, mais n'est pas enregistrée | Relancer le programme avant de laisser la carte seule                                                |
| « fichier plein »                                    | Il n'y a plus de place                           | Copier le fichier, puis l'effacer avec **B** au démarrage                                            |
| Une valeur qui ne change plus au soleil              | Le module est saturé                             | Ajouter la feuille blanche et recommencer le relevé                                                  |

## Jusqu'où croire la mesure

- **40 % n'est pas forcément le double de 20 %.** Le lien exact entre le pourcentage et la lumière reçue n'a pas été vérifié pour ce module. Comparer des formes et des heures est sûr ; comparer des rapports, comme au lycée, demande de la prudence.
- **Quelques degrés comptent.** Avec un Soleil à 25° de hauteur, un module penché de 10° vers lui reçoit 36 % de lumière directe en plus. Le poser bien à plat, et ne plus y toucher.
- **Une mesure toutes les 2 minutes laisse des trous.** Un nuage plus bref peut passer inaperçu, ou ne laisser qu'un seul point. Un point isolé n'est donc pas forcément une erreur.
- **L'heure vaut ce que vaut la montre.** Une erreur de 5 minutes en notant l'appui sur **A** décale toute la courbe de 5 minutes.
- **La vitre prend sa part.** Un double vitrage courant laisse passer 75 à 80 % de la lumière qui arrive de face, et moins quand elle arrive de biais. Ne pas mélanger des mesures prises dedans et dehors.

## Pour aller plus loin

- **Trouver la meilleure place pour la plante.** Relever une journée sur le rebord, puis une autre au fond de la salle, par un temps semblable. Faire parier la classe sur l'écart avant de regarder le fichier.
- **Suivre les saisons.** Installer le module dehors, au même endroit, un jour dégagé de décembre, de mars et de juin. La cloche s'élargit et monte ; de combien ?
- **Pencher le capteur comme un panneau.** Avec deux cartes et deux modules, laisser l'un à plat et incliner l'autre vers le sud. Placer d'abord les deux modules côte à côte, pour connaître l'écart entre eux.
- **Passer à l'électricité.** Mesurer aussi, au multimètre, la tension aux bornes d'une résistance alimentée par une petite cellule solaire. Les deux courbes se ressemblent-elles ?

[Le capteur de lumière Jacdac](../../micropython/parcours/jacdac/lumiere.md) présente un programme bien plus court, pour débuter.

**Dossier du programme** : <LienSample id="exao/ensoleillement" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il démarre sur une vraie carte, mais l'expérience n'a pas encore été faite avec lui.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/ensoleillement/ensoleillement.ino

```

<EssayerExemple id="exao/ensoleillement" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB SOLEIL.CSV et y ajoute une ligne toutes les 2 minutes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/ensoleillement" langage="arduino" />.

_Adapté des fiches [Étudier un panneau solaire sur une journée](https://wiki.labaixbidouille.com/ressources/thedexterlab/panneau-solaire-journee) et [Étudier l'énergie de la lumière](https://wiki.labaixbidouille.com/ressources/thedexterlab/lumiere-energie) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
