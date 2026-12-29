---
title: 'Un panneau qui suit la lumière en reçoit-il plus ?'
sidebar_label: Panneau orienté
sidebar_position: 11
description: 'Un carton, deux capteurs et un petit moteur : comparer un panneau qui se tourne vers la lampe et un panneau qui reste immobile.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter servo servomoteur temps_s gauche_pct droite_pct exao -->

# Un panneau qui suit la lumière en reçoit-il plus ?

![Une puce tourne un panneau solaire vers une lampe ; plus loin, un panneau identique est resté à plat, hors du faisceau](/img/software/exao/panneau-oriente-banniere.webp)

Un tournesol encore jeune se tourne vers le Soleil au fil de la journée. Les panneaux solaires d'un toit, eux, ne bougent pas : le matin et le soir, la lumière leur arrive de biais. Certaines centrales solaires imitent le tournesol, avec des panneaux montés sur des moteurs.

Le jeu en vaut-il la chandelle ? La classe peut comparer les deux sur une table, avec une lampe à la place du Soleil. Avant de commencer, faire parier chaque groupe : un panneau qui suit la lampe reçoit-il **à peine plus** de lumière, **un quart de plus** ou **deux fois plus** qu'un panneau immobile ?

:::info En bref

- **Pour qui** : au collège, comparer deux moyennes ; au lycée, relier la lumière reçue à l'angle.
- **Disciplines** : physique-chimie, technologie, sciences de l'ingénieur, mathématiques.
- **Durée** : 2 h, dont 45 minutes de montage. Le montage peut être préparé à l'avance.
- **Modules Jacdac de KittenBot** : deux Light Sensor (capteurs de lumière), le module Servo, le module **Power avec son chargeur**, et leurs câbles. Le kit A contient un seul Light Sensor : il faut donc réunir **deux kits A**, plus un kit B pour les modules Servo et Power.
- **Le reste** : une carte STeaMi, un petit servomoteur, du carton, une lampe de bureau à LED facile à déplacer, un mètre ruban, un chronomètre, de l'adhésif.

:::

Vu le nombre de modules, un seul montage pour toute la classe convient très bien : un élève déplace la lampe, un autre donne le temps, un troisième lit l'écran.

:::note Une fiche à essayer avant la classe

Le programme a tourné sur une vraie carte, mais avec des modules imités par une seconde carte, et pas encore avec les vrais. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : comparer la gauche et la droite

Un **servomoteur**, ou servo, est un petit moteur qui tourne jusqu'à l'angle demandé et s'y tient. Il porte un « panneau » en carton ; la partie qui tourne s'appelle ici le **bras**. Pas besoin de vraies cellules solaires : deux capteurs collés dessus, un à gauche et un à droite, disent combien de lumière arrive.

[![Trois dessins vus de dessus, la lampe à gauche. Panneau droit devant : le capteur G reçoit 69 %, le D 31 %, le bras tourne vers la gauche. Mode suit : face à la lampe, 60 % et 61 %, le bras s'arrête. Mode fixe : le bras reste au milieu, la moyenne vaut 50 % au lieu de 60,5 %](/img/diagrams/exao-panneau-oriente-idee.svg)](pathname:///img/diagrams/exao-panneau-oriente-idee.svg)

Cinq fois par seconde, la carte compare les deux côtés. Si la gauche reçoit plus de lumière, le bras tourne d'un degré vers la gauche. Quand les deux côtés sont presque à égalité, il s'arrête : le panneau fait face à la lampe.

Le programme a deux **modes** :

- **« suit »** : le panneau se tourne vers la lampe ;
- **« fixe »** : le panneau reste au milieu, comme sur un toit.

En grand sur l'écran, la carte affiche la **moyenne des deux capteurs**. C'est elle que l'on compare d'un mode à l'autre.

## Le montage

### Le panneau

[![À gauche, vu de dessus : un carton plié en toit, penché de 20 degrés de chaque côté, une cloison de 1 cm sur le pli et un capteur à 3 cm du pli sur chaque pan. À droite, vu de face : le carton tient debout sur l'axe du servo, fixé à la table](/img/diagrams/exao-panneau-oriente-support.svg)](pathname:///img/diagrams/exao-panneau-oriente-support.svg)

<!-- EN ATTENTE : photo du montage ; repère de la masse et interrupteur sur les vrais modules Servo et Power -->

1. **Plier en deux un carton de 12 cm sur 6 cm**, comme un toit, le pli vers la lampe. Chaque côté penche de 20° : son bord recule de 2 cm par rapport au pli. Un peu d'adhésif au dos garde cette forme. Les deux capteurs regardent alors dans des directions un peu différentes : c'est ce qui permet de sentir de quel côté vient la lumière.
2. **Coller une cloison de 1 cm sur le pli.** Elle marque le milieu et aide à séparer les deux côtés. Plus haute, elle ferait de l'ombre au panneau immobile, et la comparaison ne serait plus juste.
3. **Coller un Light Sensor de chaque côté**, à 3 cm du pli. À des distances différentes, la comparaison serait faussée.
4. **Fixer le servo sur la table**, l'axe vers le haut. Coller sous le panneau, au niveau du pli, la petite pièce en plastique qui s'emboîte sur l'axe. Ne pas encore l'emboîter : il faut d'abord trouver le milieu du servo.

### Les branchements

[![La carte est reliée au module Power, puis au module Servo, puis aux deux Light Sensor posés sur le panneau mobile. Le chargeur alimente le Power. Le servo est sur la sortie 1 du module Servo. Le câble vers le panneau est long et souple](/img/diagrams/exao-panneau-oriente-branchement.svg)](pathname:///img/diagrams/exao-panneau-oriente-branchement.svg)

Relier les quatre modules à la carte. Elle a deux connecteurs Jacdac : pour en brancher davantage, passer par un concentrateur Jacdac, ou par la seconde prise d'un module s'il en a une.

<!-- EN ATTENTE : vérifier sur les vrais modules s'ils ont une ou deux prises, puis aligner le schéma et le matériel -->

Brancher le servo sur la **sortie 1** du module Servo. Son connecteur a un sens : le fil brun ou noir est la masse, notée GND ou « − ». Garder la carte et les câbles derrière le panneau, et lui laisser assez de câble pour qu'il tourne librement.

:::warning Le module Power et son chargeur sont indispensables

Un servo demande plus de courant que le connecteur de la carte ne peut en donner. C'est le module Power qui le fournit, à condition que **son chargeur soit branché**, et son interrupteur, s'il en a un, sur « ON ». Sans ce module, le programme refuse de faire tourner le bras.

Au premier appui sur le **bouton A** après un branchement, le servo peut aller d'un coup au milieu. **Écarter les doigts.** Si le panneau est déjà en place, l'amener doucement vers le milieu avant de brancher le chargeur. Ensuite, ne jamais forcer le bras à la main.

:::

### Le trajet de la lampe

[![Vu de dessus, sept repères sur un arc à 40 cm du servo, espacés de 14 cm. La lampe reste 20 secondes sur chacun, du repère 1 à gauche au repère 7 à droite, en visant toujours le pli du panneau](/img/diagrams/exao-panneau-oriente-trajet.svg)](pathname:///img/diagrams/exao-panneau-oriente-trajet.svg)

Tracer sur la table un arc de cercle de 40 cm de rayon autour du servo. Marquer le **repère 4** droit devant, puis trois repères de chaque côté, tous les 14 cm. Vu du servo, cela fait 20° d'un repère au suivant. Régler la tête de la lampe à la hauteur du panneau, pour l'éclairer à l'horizontale. Personne ne doit se placer juste derrière le panneau, les yeux dans la lampe.

Pourquoi tant de soin ? Pour comparer les deux modes, notre « Soleil », déplacé à la main, doit faire chaque fois **le même voyage, dans le même temps**.

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/panneau-oriente) et le lancer [dans le simulateur](./index.md#simulateur).

```python file=.external/micropython-steami-sample/examples/exao/panneau-oriente/main.py replie confirm="Nomme le fichier du disque USB PANNEAU.CSV et y ajoute une ligne toutes les 2 secondes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

1. Brancher le chargeur du Power, puis la carte à l'ordinateur. Cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même** : la page prévient que le programme écrit dans le fichier de mesures. La première fois, ce bouton installe aussi la bibliothèque `jacdac`, qui permet à la carte de parler aux modules.
2. **Trouver le milieu du servo.** Appuyer à droite sur la croix de la carte : l'écran passe de « Panneau suit » à « Panneau fixe ». Appuyer sur le **bouton A**. Le servo va au milieu et y reste. Appuyer de nouveau sur **A**, puis emboîter le panneau sur l'axe, le pli face au repère 4.
3. **Voir le panneau bouger.** Revenir à « Panneau suit » avec la croix, placer la lampe sur le repère 3 et appuyer sur **A**. L'écran dit « vers le milieu », puis le bras part vers la lampe.
4. Déplacer lentement la lampe entre les repères 1 et 7. Le panneau la suit, à 5° par seconde au plus.
5. Appuyer sur **A** pour arrêter.

<video src="/img/software/exao/panneau-oriente-video.webm" poster="/img/software/exao/panneau-oriente-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : la lampe se déplace de gauche à droite autour du panneau. En mode suit, le panneau se tourne vers elle à chaque étape et l'écran revient près de 60 % ; en mode fixe, il reste immobile et l'écran descend jusqu'à 32 % environ quand la lampe est de côté"></video>

_Le vrai programme, avec une lampe et un servo simulés. Les déplacements sont accélérés 8 fois._

**Ce qu'on doit voir** : sous le pourcentage, une ligne comme « 67° G60 D61 ». C'est l'angle du bras, puis la lumière à gauche (G) et à droite (D). Une fois le bras arrêté, G et D sont presque égaux.

**Le panneau fuit la lampe ?** Les deux capteurs sont inversés pour le programme. Arrêter avec **A**, appuyer sur le **bouton B**, puis relancer avec **A**. L'échange est à refaire chaque fois que le programme redémarre, et les numéros de série repartent alors de 1. Pour ne plus y penser, échanger la place des deux capteurs sur le carton.

<!-- EN ATTENTE : essai sur carte avec les vrais modules et un vrai servo : sens de rotation, saut au premier démarrage, zone morte, angles 30° et 150° -->

## L'expérience

Baisser les stores et éteindre les lampes voisines : seule la lampe de l'expérience doit compter.

1. **Noter la lumière de la salle.** Lampe éteinte, lire le pourcentage. Il servira de point zéro.
2. **Vérifier l'égalité de départ.** Allumer la lampe sur le repère 4. Choisir « Panneau fixe » avec la croix et appuyer sur **A** : le panneau revient au milieu. G et D doivent être proches ; sinon, recentrer la lampe ou le panneau. Appuyer sur **A** pour arrêter.
3. **Partir d'un fichier vide.** Relancer le programme en tenant le **bouton B** jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)). L'écran revient à « Panneau suit ».
4. **Faire une série « suit ».** Placer la lampe sur le repère 1, tournée vers le pli, et appuyer sur **A**. Quand l'angle remplace « vers le milieu », lancer le chronomètre. Toutes les 20 secondes, passer au repère suivant. Au bout de 2 min 20 s, appuyer sur **A**.
5. **Faire une série « fixe ».** Changer de mode avec la croix, remettre la lampe sur le repère 1, et refaire exactement le même trajet. Le bras met cette fois une dizaine de secondes à revenir au milieu : attendre l'angle avant de lancer le chronomètre.
6. **Recommencer les deux séries**, pour savoir si l'écart vient du panneau ou de la main qui tient la lampe.

La croix et le bouton B ne répondent qu'à l'arrêt : aucun risque de changer de mode en pleine série. Un tableau à recopier :

| Série | Mode | Ce qui s'est passé (geste raté, lampe déplacée trop tard…) | Moyenne (%) |
| :---: | :--: | ---------------------------------------------------------- | :---------: |
|   1   | suit |                                                            |             |
|   2   | fixe |                                                            |             |
|   3   | suit |                                                            |             |
|   4   | fixe |                                                            |             |

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés** : le vrai programme a tourné avec une lampe, des capteurs et un servo calculés. Ils montrent la démarche ; ceux de la classe seront moins réguliers.

[Télécharger les quatre séries (CSV)](/docs/exao/panneau-oriente-simulee.csv) : 281 lignes, une toutes les 2 secondes.

<!-- EN ATTENTE : remplacer par la courbe et le CSV relevés -->

Imaginons un groupe qui a fait les quatre séries. Lampe éteinte, il a lu 6 %. Il a [récupéré le fichier](./index.md#recuperer-les-mesures) `PANNEAU.CSV`. En voici trois passages :

```text
serie;mode;temps_s;angle;gauche_pct;droite_pct
1;suit;0;90;61.5;6.0
1;suit;2;80;66.4;18.5
1;suit;4;71;69.5;29.1
…
1;suit;20;30;61.5;58.6
1;suit;22;38;54.0;66.1
…
2;fixe;20;90;61.4;5.8
```

**Lire les premières lignes.** La lampe est au repère 1, tout à gauche. Le capteur de gauche reçoit 61,5 %, celui de droite presque rien. Le bras part donc vers la gauche : 90°, 80°, 71°… Il atteint 30° entre 12 et 14 secondes. À 22 secondes, la lampe vient de changer de repère : la droite prend l'avantage, et le bras repart.

**Comparer au même instant.** À 20 secondes, la lampe est au repère 1 dans les deux séries.

- Mode « suit » : (61,5 + 58,6) ÷ 2 ≈ 60 %.
- Mode « fixe » : (61,4 + 5,8) ÷ 2 ≈ 34 %.

[![Mesures simulées sur 140 secondes et sept repères. En haut, la lumière moyenne : en mode suit, elle rejoint 60 % en une douzaine de secondes puis reste presque plate ; en mode fixe, elle monte par marches de 33 à 59 % jusqu'au repère 4 puis redescend à 32 %. En bas, l'angle du bras rejoint la lampe à chaque repère en mode suit, et reste à 90 degrés en mode fixe](/img/diagrams/exao-panneau-oriente-courbes.svg)](pathname:///img/diagrams/exao-panneau-oriente-courbes.svg)

**Regarder la courbe.** Au repère 4, les deux modes font jeu égal : la lampe est droit devant, suivre ne sert à rien. Plus elle s'éloigne du milieu, plus l'écart se creuse.

**Faire les moyennes.** Le groupe calcule la moyenne de chaque série :

| Mode | Premier passage | Second passage | Moyenne des deux |
| :--: | :-------------: | :------------: | :--------------: |
| suit |     58,5 %      |     57,4 %     |      57,9 %      |
| fixe |     47,5 %      |     47,6 %     |      47,6 %      |

**Le résultat du groupe** : 57,9 ÷ 47,6 ≈ 1,22. Sur ce trajet, le panneau qui suit a reçu **22 % de lumière en plus**. Deux séries du même mode diffèrent au plus d'un point environ, les deux modes de dix points : la main qui tient la lampe n'explique pas l'écart.

## Exploiter les mesures

### Au collège

Une fois le fichier [ouvert dans le tableur](./index.md#ouvrir-le-fichier-dans-un-tableur) :

1. En `G2`, calculer la moyenne des deux capteurs : `=(E2+F2)/2`, puis recopier vers le bas.
2. Calculer la moyenne de chaque mode, ici pour un fichier qui s'arrête à la ligne 282 : `=MOYENNE.SI(B2:B282;"suit";G2:G282)`, puis la même formule avec `"fixe"`.
3. Diviser la première par la seconde. Un résultat de 1,22 veut dire 22 % de plus.
4. Tracer la colonne G en fonction du temps (colonne C), avec un graphique en nuage de points, pour la série 1 puis pour la série 2.

### Au lycée : le cosinus de l'angle

Une surface plane éclairée de biais reçoit moins de lumière. Si la lampe est à l'angle δ de la direction où regarde le panneau, la lumière reçue est multipliée par cos(δ). Avec un carton plié, la moyenne des deux côtés suit la même loi, tant qu'aucun n'est à l'ombre.

Le mode « fixe » permet de le vérifier. Retirer d'abord la lumière de la salle, 6 % dans l'exemple, puis comparer chaque repère au repère 4, où il reste 59,0 − 6 = 53,0 % :

| Repères | Angle δ | Lumière moyenne | Sans la salle, divisée par 53,0 | cos(δ) |
| :-----: | :-----: | :-------------: | :-----------------------------: | :----: |
|    4    |   0°    |     59,0 %      |              1,00               |  1,00  |
| 3 et 5  |   20°   |     55,4 %      |              0,93               |  0,94  |
| 2 et 6  |   40°   |     49,5 %      |              0,82               |  0,77  |
| 1 et 7  |   60°   |     32,4 %      |              0,50               |  0,50  |

L'accord est bon, sans être parfait. La lampe est proche : à 40°, l'un des deux capteurs s'en trouve plus près que l'autre et reçoit un peu plus que prévu. À 60°, la cloison cache le capteur opposé, ce qui compense par hasard cet excès. Attention, la simulation applique elle-même la loi du cosinus : seules les mesures de la classe la mettront vraiment à l'épreuve.

La lumière de la salle cache aussi une part de l'avantage. Sans elle, il passe de 22 % à 25 % : (57,9 − 6) ÷ (47,6 − 6) ≈ 1,25.

### Questions pour la classe

1. Qui a gagné le pari ?
2. Pourquoi les deux modes sont-ils à égalité au repère 4 ?
3. Le panneau qui suit produirait-il 22 % d'électricité en plus ?
4. Le servo consomme aussi. Un petit panneau immobile fournit 1 W. En suivant la lumière, il fournirait 22 % de plus, mais supposons que le servo et ses modules consomment 0,5 W. Est-ce une bonne affaire ?
5. Pourquoi ne pas faire tourner le bras au moindre écart entre G et D ?

<details>
<summary>Réponses attendues</summary>

1. Dans l'exemple, « un quart de plus » est le plus proche. Le résultat dépend du trajet : plus la lampe reste sur les côtés, plus suivre est utile.
2. La lampe est face au panneau immobile. Il est déjà bien orienté, comme un panneau de toit au meilleur moment de la journée.
3. On ne peut pas le dire. Le nombre affiché est un pourcentage de lumière, pas une énergie. Il faudrait mesurer la tension et l'intensité d'une vraie cellule solaire.
4. Non. Le panneau fournirait 1,22 W, dont 0,5 W pour le moteur : il resterait 0,72 W, moins que le panneau immobile. Pour un panneau de 300 W, le même gain vaudrait 66 W : un moteur qui ne bouge que de temps en temps n'en consommerait qu'une petite partie.
5. Deux capteurs ne donnent jamais exactement la même valeur. Sans une petite tolérance, appelée **zone morte**, le bras tremblerait sans arrêt, et chaque mouvement coûte de l'énergie. Le programme tolère un écart de 3 points.

</details>

## Si ça ne marche pas

| Ce que montre l'écran                     | Ce qui se passe                                      | Que faire                                                                                         |
| ----------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| « Power absent »                          | Le module Power ne répond pas                        | Vérifier son câble et son chargeur                                                                |
| « Power inactif »                         | Le module Power est là, mais ne donne pas de courant | Vérifier le chargeur et l'interrupteur du module                                                  |
| « Servo absent »                          | Le module Servo est débranché                        | Le rebrancher                                                                                     |
| « Capteur absent », et `--`               | Un des deux Light Sensor manque                      | Vérifier le câble du panneau : il a pu être tiré                                                  |
| « Surcharge »                             | Le servo demande trop de courant                     | Débrancher le chargeur, puis chercher ce qui bloque le bras, souvent un câble                     |
| Le bras hésite sans s'arrêter             | L'écart toléré entre G et D est trop petit           | Augmenter `ZONE_MORTE` en haut du programme, avec **Ouvrir dans STeaMi Python**                   |
| Le bras ne suit pas, G et D diffèrent peu | La lumière est trop faible                           | Rapprocher la lampe ou diminuer `ZONE_MORTE`                                                      |
| G et D restent à leur maximum             | La lampe éblouit les capteurs                        | L'éloigner, puis refaire **toutes** les séries                                                    |
| « Autre fichier »                         | La carte garde les mesures d'une autre activité      | Les [copier](./index.md#recuperer-les-mesures), relancer, puis appuyer sur **B** pour les effacer |
| « fichier plein »                         | Il n'y a plus de place, après au moins sept séries   | Copier le fichier, puis l'effacer avec **B** au démarrage                                         |
| « sans fichier »                          | La mesure est bonne, mais n'est pas enregistrée      | Au démarrage : relancer le programme. Pendant une série : il réessaie seul à la série suivante    |

Quand un module manque, le bras s'arrête et rien n'est écrit. La série reprend seule dès qu'il revient, mais le temps a continué : mieux vaut la recommencer.

## Jusqu'où croire la mesure

- **Un pourcentage n'est pas une énergie.** Le nombre va de 0 à 100, la plus grande valeur du module. Ce ne sont ni des lux, l'unité d'éclairement, ni des watts. Et rien ne garantit que 60 % représente exactement deux fois plus de lumière que 30 %.
- **La lumière gagnée n'est pas gratuite.** Le servo, ses modules et la carte consomment, et le programme ne le mesure pas. Annoncer « 22 % de lumière en plus », jamais « 22 % d'énergie en plus ».
- **La cloison peut tricher.** D'après le calcul, une cloison de 3 cm au lieu de 1 cm ferait passer l'avantage du mode « suit » de 22 % à 32 %, seulement parce qu'elle fait de l'ombre au panneau immobile.
- **Le bras ne vise pas au degré près, et ce n'est pas grave.** Il s'arrête dès que l'écart est de 3 points ou moins, à quelques degrés de la lampe. Une erreur de 5° ne fait perdre que 0,4 % de la lumière directe.
- **La main compte plus que le capteur.** Une lampe à 38 cm au lieu de 40 cm éclaire 11 % plus fort. Suivre l'arc avec soin, et toujours viser le pli.

<!-- EN ATTENTE : écart entre deux vrais Light Sensor sous la même lampe, et courant consommé par le servo au repos puis en mouvement -->

## Pour aller plus loin

- **Changer de saison.** En hiver, le Soleil parcourt un arc plus court. Refaire l'expérience des repères 3 à 5 seulement. L'avantage devrait fondre ; de combien ?
- **Bouger moins souvent.** En une heure, la Terre ne tourne que de 15°. Un vrai panneau peut donc attendre longtemps entre deux mouvements. Augmenter `ZONE_MORTE`, l'écart toléré entre G et D, à 10, puis à 20. Le panneau s'arrête alors plus loin de la lampe : combien de lumière perd-on ?
- **Passer à l'électricité.** Coller une petite cellule solaire sur le panneau et mesurer, au multimètre, la tension aux bornes d'une résistance. Suit-elle la même courbe ?
- **Suivre le vrai Soleil.** Il monte et descend aussi : la fiche [Ensoleillement](./ensoleillement.md) montre l'effet sur une journée. Imaginer, sur le papier, où placer un second servo.

**Dossier du programme** : <LienSample id="exao/panneau-oriente" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il n'a tourné que sur un ordinateur, pas encore sur une carte.
- Garder les doigts loin du bras au démarrage : son premier mouvement va droit au milieu.
- Pour changer `ZONE_MORTE`, [modifier les réglages](./index.md#arduino-reglages) du croquis.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/panneau-oriente/panneau-oriente.ino

```

<EssayerExemple id="exao/panneau-oriente" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB PANNEAU.CSV et y ajoute une ligne toutes les 2 secondes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/panneau-oriente" langage="arduino" />.

_Adapté de la fiche [Construire un panneau solaire auto-orientable](https://wiki.labaixbidouille.com/ressources/thedexterlab/panneau-solaire-auto-orientable) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
