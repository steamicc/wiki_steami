---
title: 'Quel isolant garde le mieux la chaleur ?'
sidebar_label: Isolation d'une maison
sidebar_position: 9
description: "Une boîte à chaussures, une bouteille d'eau tiède et la carte STeaMi : comparer des isolants, puis leur épaisseur, en suivant la température dans une maison miniature."
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter dedans_c dehors_c MOYENNE exao -->

# Quel isolant garde le mieux la chaleur ?

![Deux maisons en carton dans le froid : la première, nue, laisse partir beaucoup de chaleur ; la seconde, en pull et en bonnet, presque pas](/img/software/exao/isolation-maquette-banniere.webp)

En hiver, on enfile un pull pour avoir chaud. Pourtant, un pull ne chauffe pas : posé sur une chaise, il est à la température de la pièce. Il empêche seulement la chaleur du corps de partir trop vite. Les murs d'une maison bien isolée font la même chose avec la chaleur du radiateur.

Une boîte à chaussures servira de maison, et une bouteille d'eau tiède de radiateur. Avant de commencer, faire parier la classe : si l'isolant est **deux fois plus épais**, la maison gagne-t-elle **deux fois plus** de degrés, par rapport à une maison sans isolant ? Noter les votes au tableau.

:::info En bref

- **Pour qui** : au collège, comparer des isolants à conditions égales ; au lycée, calculer aussi l'énergie cédée par l'eau.
- **Disciplines** : physique-chimie, technologie, mathématiques.
- **Durée** : environ 2 h pour deux séries de mesures, dont une heure où la carte travaille seule, puis 1 h d'exploitation.
- **Matériel, par groupe** : une carte STeaMi, le module Env Sensor (capteur de température et d'humidité) du kit Jacdac B de KittenBot et son câble, une boîte à chaussures, une bouteille d'un litre qui ferme bien, de l'eau tiède, un thermomètre, des isolants, des ciseaux, de l'adhésif. Un second Env Sensor est pratique, mais facultatif.

:::

:::note Une fiche à essayer avant la classe

Le programme a tourné sur une vraie carte, mais avec des modules imités par une seconde carte, et pas encore avec les vrais. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : comparer l'écart entre dedans et dehors

La chaleur va toujours du plus chaud vers le plus froid. Elle passe de l'eau à l'air de la boîte, puis de la boîte à la pièce. Un **isolant** est un matériau qui freine ce passage. Avec lui, la chaleur s'échappe moins vite et l'air de la boîte reste plus chaud.

[![Deux boîtes identiques avec une bouteille d'eau tiède. Sans isolant, de grosses flèches sortent : l'air est à 26,9 °C. Avec 2 cm d'isolant, des flèches plus fines sortent : l'air est à 31,0 °C. Valeurs simulées, 30 minutes après le départ](/img/diagrams/exao-isolation-maquette-idee.svg)](pathname:///img/diagrams/exao-isolation-maquette-idee.svg)

Le module mesure la température de **l'air**, pas celle de l'eau. Au début, cet air est à la température de la pièce. La courbe commence donc par **monter**, pendant 10 à 20 minutes, puis elle plafonne et ne redescend que très lentement.

Pour départager deux isolants, on compare **l'écart de température entre dedans et dehors, au même moment** : 30 minutes après le départ. La maison la mieux isolée garde le plus grand écart. La vitesse de refroidissement, elle, ne dit rien de fiable : en une demi-heure, la baisse est trop faible.

<!-- EN ATTENTE : durée de la montée et taille des écarts, calculées et non mesurées, à confirmer par une vraie expérience -->

## Le montage

[![Une boîte à chaussures vue en coupe, entourée d'isolant. Dedans, une bouteille d'eau à 40 °C est couchée, et un module Env Sensor est fixé en hauteur, sans la toucher. Son câble sort jusqu'à la carte, posée à côté. Un second module, facultatif, mesure la température de la pièce](/img/diagrams/exao-isolation-maquette-montage.svg)](pathname:///img/diagrams/exao-isolation-maquette-montage.svg)

<!-- EN ATTENTE : photo du montage -->

:::warning De l'eau tiède, jamais bouillante

L'eau chaude du robinet, mélangée à de l'eau froide jusqu'à 40 °C, suffit : c'est la température d'un bain bien chaud. Seule, elle peut dépasser 50 °C et brûler : un adulte prépare le mélange. L'eau bouillante brûle aussitôt, et elle ramollit les bouteilles en plastique. Fermer la bouteille à fond, l'essuyer, et la retourner au-dessus d'un évier pour vérifier qu'elle ne fuit pas. Garder l'eau loin de la carte et des modules.

:::

1. **Faire une petite entaille** dans une paroi de la boîte, pour le câble. Une fois le câble passé, la refermer avec de l'adhésif : un courant d'air ferait sortir plus de chaleur que les murs.
2. **Fixer l'Env Sensor en hauteur** dans la boîte, loin de l'endroit de la bouteille. S'il la touchait, il mesurerait sa température au lieu de celle de l'air.
3. **Brancher son câble** sur un connecteur Jacdac de la carte. [Jacdac](../../micropython/parcours/jacdac/index.md#brancher) est un système de modules qui se branchent par un simple câble, sans soudure.
4. **Poser la carte à côté de la boîte**, jamais dedans : elle chauffe un peu et fausserait la mesure.
5. **Avec un second Env Sensor**, le brancher sur l'autre connecteur et le laisser dans la pièce, à l'ombre, loin de la boîte et de la carte.
6. **Préparer les isolants** : des plaques ou des morceaux de tissu assez grands pour couvrir l'**extérieur** de la boîte, dessous et couvercle compris. Habiller le couvercle à part, pour pouvoir ouvrir la boîte. La première série se fait sans isolant : ne rien fixer pour l'instant.

Placer la boîte loin du soleil, d'un radiateur et d'une porte, et ne plus la déplacer.

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/isolation-maquette) et le lancer [dans le simulateur](./index.md#simulateur).

Cinq minutes, sans eau, pour voir le module réagir et reconnaître les deux places.

```python file=.external/micropython-steami-sample/examples/exao/isolation-maquette/main.py replie confirm="Nomme le fichier du disque USB ISOLE.CSV et y ajoute une ligne toutes les 10 secondes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

1. Brancher la carte à l'ordinateur et cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même** : la page prévient que le programme écrit dans le fichier de mesures. La première fois, ce bouton installe aussi la bibliothèque `jacdac`, qui permet à la carte de parler au module.
2. Regarder l'écran : le grand nombre est la température « Dedans ». En dessous, « Dehors » donne celle du second module, ou `--` s'il n'y en a pas.
3. Boîte ouverte, poser les doigts sur le module de dedans : le grand nombre doit monter. Si c'est « Dehors » qui monte, appuyer brièvement sur le **bouton B** pour échanger les deux places. Refaire cette vérification à chaque démarrage de la carte.
4. Appuyer sur le **bouton A**. Le titre devient « Série 1 » et la durée défile. Avec deux modules, l'écran affiche aussi l'écart. Un nouvel appui sur **A** arrête la série.

<video src="/img/software/exao/isolation-maquette-video.webm" poster="/img/software/exao/isolation-maquette-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : une bouteille d'eau tiède est posée dans une boîte entourée d'isolant. Un appui sur A démarre la série 4. L'écran affiche la température de dedans, l'écart avec dehors et la durée. Sous la boîte, la courbe monte de 20 à 31 °C, puis plafonne. À 30 minutes, l'écart est de 10,5 °C"></video>

_Le vrai programme, avec une boîte simulée entourée de 2 cm de polystyrène. Les 30 minutes sont accélérées 160 fois._

## L'expérience

Tenir le **bouton B** pendant le démarrage du programme, jusqu'au message « Effacement », pour partir d'un fichier vide (voir [Les gestes communs](./index.md#les-gestes-communs)). Une fois le programme lancé, B ne fait plus qu'échanger les modules. Avec deux modules, vérifier de nouveau lequel est dedans, puis le laisser revenir à la température de la pièce.

Avant la première série, boîte ouverte et sans eau, poser cinq minutes le second module, ou le thermomètre, à côté du module de dedans. S'ils ne sont pas d'accord, noter la différence : elle servira à [corriger les écarts](#jusquoù-croire-la-mesure).

### Une série de 30 minutes

La première série se fait **sans isolant** : elle servira de référence.

1. Préparer un litre d'eau à 40 °C dans un récipient, au degré près. Remplir la bouteille et la fermer.
2. La poser dans la boîte, fermer le couvercle, et appuyer **aussitôt** sur **A**.
3. Avec un seul module, noter la température de la pièce, au thermomètre.
4. Attendre 30 minutes sans ouvrir la boîte. La carte écrit une mesure toutes les 10 secondes.
5. Dès que l'écran affiche 30 minutes, noter « Dedans », puis appuyer sur **A** pour arrêter. « Dehors » s'affiche alors : le noter aussi. Avec un seul module, relever de nouveau la température de la pièce.
6. Calculer l'écart : dedans moins dehors.

### Entre deux séries, tout remettre à zéro

[![Une série de 30 minutes sans isolant : l'air de la boîte chauffe, puis plafonne. Une pause de 20 minutes, bouteille sortie et boîte ouverte : l'air revient à la température de la pièce. Une série de 30 minutes avec l'isolant : l'air monte plus haut](/img/diagrams/exao-isolation-maquette-deroule.svg)](pathname:///img/diagrams/exao-isolation-maquette-deroule.svg)

Sortir la bouteille et laisser la boîte ouverte. Attendre que « Dedans » revienne à la température de la pièce, à un demi-degré près. Prévoir une vingtaine de minutes. En profiter pour fixer l'isolant autour de la boîte et sur le couvercle, sans laisser de trou.

Remettre ensuite dans la bouteille un litre d'eau à **40 °C**, et recommencer.

### Première question : quel matériau ?

Comparer des isolants de **même épaisseur**, par exemple 1 cm de laine (un vieux pull plié) et 1 cm de polystyrène. La carte ne sait pas ce qui entoure la boîte : le noter en face du numéro de série.

| Série | Isolant | Épaisseur (cm) | Eau au départ (°C) | Dedans à 30 min (°C) | Dehors à 30 min (°C) | Écart (°C) |
| :---: | ------- | :------------: | :----------------: | :------------------: | :------------------: | :--------: |
|   1   | aucun   |       0        |                    |                      |                      |            |
|   2   |         |                |                    |                      |                      |            |
|   …   |         |                |                    |                      |                      |            |

### Seconde question : quelle épaisseur ?

Garder **un seul matériau** et faire une série avec 1 cm, puis 2 cm, puis 3 cm. Celle à 1 cm est peut-être déjà faite. Superposer des plaques identiques, bien serrées. C'est cette série qui départagera les paris.

### S'organiser avec la classe

Une série ne demande presque personne : elle peut tourner pendant un autre travail. Les cinq séries de l'exemple ci-dessous prennent près de quatre heures, pauses comprises : les répartir sur plusieurs séances, sans tenir **B** au démarrage, sinon les mesures précédentes sont effacées. Avec plusieurs groupes, chacun teste son isolant, mais fait aussi **sa propre série sans isolant** : deux boîtes ne se valent jamais tout à fait.

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés** : le vrai programme a tourné avec une boîte calculée. Ceux de la classe seront différents, et moins réguliers.

[Télécharger les cinq séries (CSV)](/docs/exao/isolation-maquette-simulee.csv) : 905 lignes, une toutes les 10 secondes.

<!-- EN ATTENTE : remplacer par la courbe et le CSV relevés -->

Imaginons un groupe qui a fait cinq séries avec deux modules. Il [récupère le fichier](./index.md#recuperer-les-mesures) `ISOLE.CSV`. Voici quelques lignes des séries 1 et 4 :

```text
serie;temps_s;dedans_c;dehors_c
1;0;20.1;20.2
1;10;20.2;20.2
…
1;600;27.2;20.2
1;1200;27.3;20.3
1;1800;26.9;20.2
…
4;600;30.0;20.4
4;1200;31.2;20.5
4;1800;31.0;20.4
```

`temps_s` compte les secondes depuis l'appui sur **A** ; 1800 secondes font 30 minutes. `dedans_c` et `dehors_c` sont les deux températures, en °C.

[![Courbes simulées pendant 30 minutes. Sans isolant, l'air de la boîte monte puis plafonne vers 27 °C. Avec 2 cm de polystyrène, il plafonne vers 31 °C. La pièce reste vers 20 °C. À 30 minutes, les écarts valent 6,7 °C et 10,6 °C](/img/diagrams/exao-isolation-maquette-courbes.svg)](pathname:///img/diagrams/exao-isolation-maquette-courbes.svg)

**Lire les courbes.** Les deux montent ensemble, puis se séparent. À 5 minutes, il serait bien trop tôt pour conclure. Ensuite, elles deviennent presque plates : l'air reçoit de l'eau à peu près autant de chaleur qu'il en perd vers la pièce.

**Calculer les écarts** à 30 minutes. Sans isolant : 26,9 − 20,2 = 6,7 °C. Avec 2 cm de polystyrène : 31,0 − 20,4 = 10,6 °C. L'écran peut afficher un dixième de moins, 10,5 °C dans cet exemple : il calcule l'écart avant d'arrondir les températures. Même calcul pour les autres séries :

| Série | Isolant           | Dedans (°C) | Dehors (°C) | Écart (°C) |
| :---: | ----------------- | :---------: | :---------: | :--------: |
|   1   | aucun             |    26,9     |    20,2     |    6,7     |
|   2   | laine, 1 cm       |    29,1     |    20,4     |    8,7     |
|   3   | polystyrène, 1 cm |    29,7     |    20,3     |    9,4     |
|   4   | polystyrène, 2 cm |    31,0     |    20,4     |    10,6    |
|   5   | polystyrène, 3 cm |    31,7     |    20,2     |    11,5    |

**Quel matériau ?** Les deux isolants font nettement mieux que la boîte nue. Entre eux, il n'y a que 0,7 °C de différence. Dans cette simulation, une eau plus chaude de 1 °C au départ en donnerait déjà 0,5. Avec une seule série de chaque, le groupe ne peut donc pas désigner un vainqueur : il faudrait recommencer.

**Quelle épaisseur ?** Le premier centimètre rapporte 2,7 °C, le deuxième 1,2 °C, le troisième 0,9 °C.

[![Mesures simulées. À gauche, l'écart à 30 minutes selon l'épaisseur de polystyrène : 6,7, 9,4, 10,6 et 11,5 °C pour 0, 1, 2 et 3 cm ; la courbe s'aplatit. À droite, le gain de chaque centimètre : 2,7, puis 1,2, puis 0,9 °C](/img/diagrams/exao-isolation-maquette-epaisseur.svg)](pathname:///img/diagrams/exao-isolation-maquette-epaisseur.svg)

**Le résultat du groupe** : isoler se voit nettement, et le premier centimètre compte le plus. Doubler l'épaisseur, de 1 à 2 cm, fait passer le gain de 2,7 à 3,9 °C : 1,4 fois plus, et non deux fois. Le pari du début est tranché !

## Exploiter les mesures

### Au collège

Ouvrir le fichier [dans un tableur](./index.md#ouvrir-le-fichier-dans-un-tableur), puis :

1. En `E2`, calculer l'écart : `=C2-D2`, puis recopier vers le bas. Avec un seul module, la colonne D est vide : écrire à la place la température notée, par exemple `=C2-20,2`.
2. Tracer la température du dedans selon le temps, en nuage de points, avec une série de données par isolant.
3. Comparer les écarts à la ligne 1800 de chaque série.

La moyenne des cinq dernières minutes est plus sûre qu'une mesure isolée. Pour la série 4 :

```text
=MOYENNE.SI.ENS(E:E;A:A;4;B:B;">=1500";B:B;"<=1800")
```

Dans l'exemple, elle vaut 10,6 °C, comme la mesure à 1800 secondes.

### Au lycée : l'énergie cédée par l'eau

Le module suit l'air, mais la chaleur vient de l'eau. Mesurer aussi la température de l'eau **à la fin** de la série, après avoir retourné doucement la bouteille fermée pour la mélanger. Il faut un thermomètre précis au dixième de degré : la différence entre deux séries est petite. L'énergie qu'elle a cédée est :

```text
Q = m × c × (T départ − T fin)
```

Q est en joules, la masse m en kilogrammes, et c = 4 180 J/(kg·°C) pour l'eau. Un litre d'eau pèse environ 1 kg. Dans la simulation, l'eau partie de 40 °C finit à 36,7 °C sans isolant et à 37,5 °C avec 2 cm de polystyrène :

- sans isolant : 1 × 4 180 × 3,3 ≈ 13 800 J, soit 7,7 W en moyenne sur 1 800 s ;
- avec isolant : 1 × 4 180 × 2,5 ≈ 10 500 J, soit 5,8 W.

Cette chaleur a réchauffé la boîte, puis elle est sortie vers la pièce. La maison isolée est **plus chaude**, et son radiateur a pourtant donné **moins d'énergie**. C'est tout l'intérêt d'isoler un logement.

### Questions pour la classe

1. Pourquoi comparer des écarts, et pas seulement les températures du dedans ?
2. Un pull autour d'une bouteille d'eau glacée va-t-il la réchauffer plus vite ?
3. Pourquoi ne pas mettre un mètre d'isolant dans tous les murs ?

<details>
<summary>Réponses attendues</summary>

1. La pièce peut changer de température d'une série à l'autre. Une boîte à 29 °C dans une pièce à 18 °C retient mieux la chaleur que la même à 29 °C dans une pièce à 22 °C.
2. Non, moins vite. L'isolant freine la chaleur dans les deux sens : ici, celle de la pièce qui voudrait entrer. C'est le principe de la glacière.
3. Chaque centimètre ajouté rapporte moins que le précédent, alors qu'il coûte à peu près autant et prend autant de place.

</details>

## Si ça ne marche pas

| Ce que montre l'écran                          | Ce qui se passe                                               | Que faire                                                                                         |
| ---------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| « Dedans » reste à `--`                        | Le module de la boîte ne répond pas                           | Vérifier son câble ; les mesures reprennent seules                                                |
| « Dehors -- »                                  | Il n'y a qu'un module, ou le second est débranché             | Normal avec un seul module ; sinon, vérifier le câble                                             |
| Le grand nombre ne bouge pas, « Dehors » monte | Les deux modules sont échangés                                | Arrêter avec **A**, puis appuyer sur **B**                                                        |
| L'écart devient de plus en plus négatif        | Les modules sont échangés, série en cours                     | Finir la série, puis échanger les deux colonnes dans le tableur                                   |
| **B** ne fait rien                             | Une série est en cours, ou un seul module a répondu           | Arrêter avec **A** ; vérifier le second module                                                    |
| « Autre fichier »                              | La carte garde les mesures d'une autre activité               | Les [copier](./index.md#recuperer-les-mesures), relancer, puis appuyer sur **B** pour les effacer |
| « Fichier plein »                              | Il n'y a plus de place pour de nouvelles mesures              | [Copier](./index.md#recuperer-les-mesures) le fichier, puis l'effacer avec **B** au démarrage     |
| « Sans fichier »                               | Les mesures s'affichent, mais ne sont pas toutes enregistrées | Noter l'écart à la main toutes les 5 minutes                                                      |

Le fichier contient cinq séries de 30 minutes avec deux modules, sept avec un seul. Arrêter chaque série à 30 minutes, sinon la dernière risque de ne pas tenir. Après un redémarrage, les séries continuent avec le numéro suivant.

## Jusqu'où croire la mesure

- **L'eau de départ compte beaucoup.** D'après la simulation, 1 °C de plus au départ ajoute 0,3 à 0,5 °C à l'écart final. Mesurer l'eau juste avant de fermer la bouteille.
- **Deux capteurs ne sont jamais tout à fait d'accord.** Si, côte à côte, le module de dedans affiche 0,3 °C de plus que l'autre, ou que le thermomètre, retirer 0,3 °C à tous les écarts.
- **Un petit écart ne désigne pas un vainqueur.** Refaire une série identique. Si les deux résultats diffèrent de 0,5 °C, une différence de 0,5 °C entre deux isolants ne prouve rien.
- **Le résultat est celui de cette boîte.** Des joints mal fermés ou un module plus haut dans la boîte changent les degrés. L'expérience classe des isolants entre eux ; elle ne donne pas la valeur inscrite sur leur emballage.

<!-- EN ATTENTE : programme pas encore essayé sur une carte ni avec un vrai Env Sensor ; à vérifier : réponse du module, accord entre deux modules, 30 minutes sans coupure -->

## Pour aller plus loin

- **Ouvrir la fenêtre.** Découper une petite fenêtre dans la boîte isolée et faire une série fenêtre ouverte. Combien de degrés l'isolant fait-il gagner, et combien la fenêtre en fait-elle perdre ?
- **Garder le froid.** Remplacer l'eau tiède par de l'eau glacée. L'écart devient négatif : le meilleur isolant est-il toujours le même ?
- **Lancer un concours.** Même boîte, même eau, 2 cm d'épaisseur au plus et des matériaux de récupération : quel groupe garde le plus grand écart ?

**Dossier du programme** : <LienSample id="exao/isolation-maquette" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il n'a tourné que sur un ordinateur, pas encore sur une carte.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/isolation-maquette/isolation-maquette.ino

```

<EssayerExemple id="exao/isolation-maquette" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB ISOLE.CSV et y ajoute une ligne toutes les 10 secondes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/isolation-maquette" langage="arduino" />.

_Adapté des fiches [Réduire sa consommation d'énergie](https://wiki.labaixbidouille.com/ressources/thedexterlab/reduire-energie) du projet The Dexter Lab (Erasmus+) et [Étudier l'isolation des murs et les îlots de fraîcheur](https://wiki.labaixbidouille.com/ressources/steamcity/insulation) du projet SteamCity, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
