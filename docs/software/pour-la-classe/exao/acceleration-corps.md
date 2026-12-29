---
title: 'Que ressent le corps pendant un saut ?'
sidebar_label: Accélération du corps
sidebar_position: 2
description: "Léger en l'air, lourd à la réception : suivre un saut avec l'accéléromètre de la carte STeaMi, puis en calculer la hauteur à partir de la durée du vol."
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Dexter LiPo NB.SI ACCEL norme_g temps_ms exao -->

# Que ressent le corps pendant un saut ?

![Une même puce dessinée quatre fois pendant un saut : elle plie les jambes, pousse, vole, puis se reçoit](/img/software/exao/acceleration-corps-banniere.webp)

Dans un ascenseur qui démarre vers le haut, on se sent un instant plus lourd. Sur un trampoline, une fois en l'air, c'est l'inverse : on a l'impression de ne plus rien peser. Pourtant, le corps n'a ni gagné ni perdu un gramme.

Alors, que ressent-on vraiment ? Avant de commencer, demander à la classe de parier : à quel moment d'un saut le corps est-il **le plus secoué** ? Quand il s'élance, tout en haut, ou quand il retombe ? Et de combien : deux fois son poids, quatre fois, dix fois ? Une carte tenue contre le ventre va donner la réponse, et même la hauteur du saut.

:::info En bref

- **Pour qui** : fin de collège, pour lire la courbe et reconnaître les étapes du saut ; lycée, pour calculer la hauteur et parler de forces.
- **Disciplines** : physique-chimie, EPS, mathématiques.
- **Durée** : environ 1 heure, dont 10 minutes pour préparer les cartes.
- **Matériel, par groupe** : une carte STeaMi avec son câble USB, une [batterie](../../../hardware/components/battery.md) (non fournie avec la carte) pour sauter sans fil, un ordinateur avec un tableur. Une ceinture élastique est utile, mais pas indispensable.

:::

:::note Une fiche à essayer avant la classe

Le programme démarre sur une vraie carte, mais l'expérience n'a pas encore été faite en vrai. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : la carte ressent la poussée du sol

La carte contient un **accéléromètre**, le capteur qui fait tourner l'image d'un téléphone quand on le penche. Son nom est un peu trompeur : il ne mesure pas la vitesse, ni même le mouvement seul. Il mesure **la poussée qui le soutient** : celle de la table sur laquelle il est posé, ou celle des mains qui le tiennent.

Une balance dans un ascenseur se comporte de la même façon. Elle affiche plus que d'habitude quand la cabine démarre vers le haut, parce que le plancher pousse plus fort. Si le câble lâchait, elle afficherait zéro : balance et passager tomberaient ensemble, sans plus appuyer l'un sur l'autre.

L'unité est le **g**. Une valeur de 1 g correspond à la situation ordinaire, debout et immobile. À 2 g, tout se passe comme si l'on pesait deux fois plus lourd.

[![Cinq moments d'un saut, et dessous la courbe de ce que ressent la carte. Immobile : 1 g. Flexion : moins de 1 g. Poussée : plus de 2 g. Vol : presque 0 g. Réception : un pic de plusieurs g, puis retour à 1 g](/img/diagrams/exao-acceleration-corps-idee.svg)](pathname:///img/diagrams/exao-acceleration-corps-idee.svg)

Le vol est la partie la plus étonnante. La courbe tombe près de zéro **dès que les pieds quittent le sol**, et elle y reste pendant toute la montée, au sommet et pendant toute la descente. La pesanteur n'a pas disparu : c'est elle qui ramène le corps au sol. Simplement, plus rien ne le soutient.

La carte mesure en fait trois valeurs, une par direction : _x_, _y_ et _z_. Le programme les réunit en une seule, la **norme**, qui dit l'intensité de la poussée quel que soit son sens. Pencher la carte pendant le saut ne fausse donc pas la mesure.

## Le montage

[![Une personne debout, de profil, tient la carte à deux mains contre son ventre, avec une batterie derrière. Sur la carte agrandie, le bouton A est à droite, sous l'écran. Le sol est plat, avec un mètre libre tout autour](/img/diagrams/exao-acceleration-corps-montage.svg)](pathname:///img/diagrams/exao-acceleration-corps-montage.svg)

<!-- EN ATTENTE : photo du montage -->

1. **Serrer la carte à deux mains contre le ventre**, écran vers l'avant. Le ventre est proche du centre du corps : il suit bien le mouvement d'ensemble. Une carte qui ballotte mesure ses propres secousses.
2. **Garder un pouce près du bouton A.** Il est à droite sous l'écran quand on regarde la carte ; une fois l'écran tourné vers l'avant, il se trouve donc sous la main **gauche**. C'est lui qui lance la mesure.
3. **Fixer la batterie au dos de la carte**, avec un élastique ou de l'adhésif, sans l'écraser ni couvrir le petit bouton **Reset** : appuyé pendant le saut, il ferait redémarrer la carte. La batterie ne doit pas non plus se débrancher au moment du choc.
4. **Dégager 1 m tout autour**, sur un sol plat et non glissant.

:::warning Jamais de saut avec le câble USB

Relié à l'ordinateur, le câble peut faire tomber la personne et la machine. Sans batterie, rester debout sur place et choisir des gestes doux : s'accroupir, se balancer, lever le bras.

:::

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/acceleration-corps) et le lancer [dans le simulateur](./index.md#simulateur).

Avant de sauter, faire connaissance avec le capteur, carte posée sur la table.

```python file=.external/micropython-steami-sample/examples/exao/acceleration-corps/main.py replie confirm="Nomme le fichier du disque USB ACCEL.CSV et y ajoute 100 lignes par série après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

1. Brancher la carte à l'ordinateur et cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même** : la page prévient que le programme écrit dans le fichier de mesures.
2. Poser la carte à plat, appuyer sur le **bouton A**, puis ne plus y toucher. La mesure dure 2 secondes.
3. Attendre la fin de l'enregistrement : une quinzaine de secondes (durée estimée). L'écran affiche alors la plus grande valeur de la série : elle doit être proche de **1 g**.
4. Recommencer en prenant la carte en main et en la secouant un peu, câble branché. Le maximum grimpe aussitôt.

Avec un saut, voici ce qu'on doit voir : l'écran attend pendant le mouvement, montre l'avancement de l'enregistrement, puis donne le maximum.

<video src="/img/software/exao/acceleration-corps-video.webm" poster="/img/software/exao/acceleration-corps-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : une personne tient la carte contre son ventre, appuie sur A, plie les jambes, saute et se reçoit. Une courbe se trace sous elle : 1 g, une bosse pendant la poussée, presque 0 g pendant le vol, un pic à la réception. L'écran montre ensuite l'enregistrement, puis un maximum de 3,68 g"></video>

_Le vrai programme, avec un saut simulé. Le saut est ralenti, l'enregistrement est accéléré cinq fois. La courbe sous le personnage est ajoutée pour l'explication : la carte n'affiche que le maximum._

Si l'écran annonce autre chose, la réponse est sans doute dans [Si ça ne marche pas](#si-ça-ne-marche-pas).

## L'expérience

### Se libérer du câble

**Essayer sur la carte** lance le programme pour un essai : il disparaît quand on débranche. Pour sauter, il faut l'enregistrer sur la carte. À faire une fois par carte, de préférence avant la séance :

1. Au-dessus du programme, cliquer sur **STeaMi Python**. Cet [éditeur en ligne](../../micropython/outils/steami-python/index.md) s'ouvre avec un aperçu du programme.
2. Cliquer sur **Ouvrir dans un nouveau projet**.
3. Fermer les autres pages qui utilisent la carte, la connecter dans l'éditeur, puis cliquer sur **[Envoyer](../../micropython/outils/steami-python/carte.md#envoyer-sur-la-carte)**. Le programme remplace celui que la carte contenait, et démarrera désormais avec elle.
4. Brancher la batterie, puis débrancher le câble USB.

### Mesurer un saut

1. **Partir d'un fichier vide** : tenir le **bouton B**, appuyer brièvement sur **Reset**, au dos de la carte, et ne lâcher B qu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)).
2. **Répéter le saut une fois à blanc**, sans mesurer. Sauter droit, sur place. Toucher le sol par l'avant des pieds, **jambes allongées mais jamais raides**, puis plier aussitôt les chevilles, les genoux et les hanches pour amortir.
3. **Appuyer sur A et sauter tout de suite**, une seule fois. La mesure commence dès l'appui et s'arrête au bout de 2 secondes : pas le temps d'hésiter.
4. **Se redresser, puis attendre le résultat.** Dès que l'écran affiche « Enregistrement », la mesure est finie : on peut bouger et regarder la carte. Serrer la carte ne risque rien : pendant la mesure et l'enregistrement, le bouton A est sans effet.
5. **Noter le maximum** affiché, puis recommencer deux fois. Un seul saut ne prouve rien ; trois sauts montrent ce qui se répète.

Le fichier garde au moins cinq séries. Après trois sauts, le [copier sur l'ordinateur](./index.md#recuperer-les-mesures), avant de passer à la suite.

### Comparer les mouvements

Le maximum affiché suffit ici : inutile d'ouvrir le fichier, et sans importance si l'écran annonce « fichier plein ». Changer **une seule chose à la fois**, soit le mouvement, soit la place de la carte, et faire trois essais pour chaque case. Pour la jambe ou le bras, attacher la carte avec la ceinture élastique.

| Maximum (g)       | Contre le ventre | Au bras | À la jambe |
| ----------------- | :--------------: | :-----: | :--------: |
| Marcher           |                  |         |            |
| Danser            |                  |         |            |
| Sauter            |                  |         |            |
| Sauter plus haut  |                  |         |            |
| Sauter en silence |                  |         |            |

La dernière ligne est un défi : se recevoir en faisant le moins de bruit possible. Que devient le maximum ?

Avant de remplir la colonne « À la jambe », faire un nouveau pari. À la réception, le choc part des pieds et remonte ; les articulations l'amortissent en chemin. On s'attend donc à un maximum plus fort à la jambe qu'au ventre. Le tableau le confirme-t-il ? Si l'écran ajoute « limite 8 g ! », noter « au moins » devant la valeur.

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés** : un saut calculé a remplacé le vrai. Ils montrent la démarche ; ceux de la classe seront moins réguliers.

[Télécharger ces quatre séries (CSV)](/docs/exao/acceleration-corps-simulee.csv) : la vérification sur la table, puis les trois sauts, de 100 lignes chacun.

<!-- EN ATTENTE : remplacer par la courbe et le CSV relevés -->

Imaginons un groupe qui a vérifié sa carte sur la table, puis mesuré trois sauts. Son fichier `ACCEL.CSV` contient quatre séries de 100 lignes, à la suite. Chaque ligne donne l'instant en millisecondes, les trois axes, puis la norme. Voici le début du premier vol :

```text
temps_ms;ax_g;ay_g;az_g;norme_g
...
980;-1.30;0.14;0.07;1.31
1000;-0.99;-0.02;0.03;0.99
1020;-0.09;0.04;0.05;0.11
1040;-0.10;-0.00;0.03;0.10
```

En 20 millisecondes, la norme passe de 0,99 g à 0,11 g : les pieds viennent de quitter le sol. Un peu plus bas, le retour est tout aussi net :

```text
1440;0.12;-0.02;0.06;0.13
1460;-1.76;0.12;-0.05;1.76
1480;-3.19;0.11;0.16;3.20
1500;-3.59;0.13;0.46;3.62
```

Le groupe trace `norme_g` en fonction de `temps_ms`, pour les 100 lignes de ce saut :

[![Courbe du premier saut, mesures simulées : 1 g au départ, un creux pendant la flexion, une bosse à 2,3 g pendant la poussée, presque 0 g de 1020 à 1460 millisecondes, un pic à 3,62 g à la réception, puis retour à 1 g environ](/img/diagrams/exao-acceleration-corps-courbe.svg)](pathname:///img/diagrams/exao-acceleration-corps-courbe.svg)

**Première observation** : la réception secoue plus que l'élan. La poussée monte à 2,31 g, le choc à 3,62 g. Le pari « quand il retombe » est gagné.

**Deuxième observation** : le vol se voit sans hésiter. Il va de 1020 ms à 1460 ms, soit 440 ms, ou 0,44 s.

**De la durée à la hauteur** : plus on saute haut, plus on reste en l'air. Le corps passe la moitié du vol à monter et l'autre moitié à redescendre. Il tombe donc du sommet pendant 0,22 s.

[![Trois silhouettes dans l'ordre du temps : décollage, sommet, réception. La montée dure la moitié du vol, la descente l'autre moitié. La hauteur h va du niveau du décollage au sommet](/img/diagrams/exao-acceleration-corps-hauteur.svg)](pathname:///img/diagrams/exao-acceleration-corps-hauteur.svg)

La loi de la chute libre donne la hauteur parcourue pendant cette demi-durée :

```text
h = ½ × 9,81 × (t / 2)² = 9,81 × t² / 8
h = 9,81 × 0,44² / 8 ≈ 0,24 m
```

Même calcul pour les trois sauts :

| Saut | Maximum (g) | Durée du vol t (s) | Hauteur h (m) |
| :--: | :---------: | :----------------: | :-----------: |
|  1   |    3,62     |        0,44        |     0,24      |
|  2   |    3,68     |        0,44        |     0,24      |
|  3   |    3,65     |        0,46        |     0,26      |

**Le résultat du groupe** : environ 25 cm de hauteur, à 2 ou 3 cm près. Sans mètre ruban, sans caméra, juste avec le temps passé en l'air !

## Exploiter les mesures

Le temps repart de 0 à chaque série : c'est ce qui sépare un saut du suivant dans le fichier. Sélectionner les 100 lignes d'un seul saut, puis tracer `norme_g` en fonction de `temps_ms` avec un graphique en nuage de points (voir [Ouvrir le fichier dans un tableur](./index.md#ouvrir-le-fichier-dans-un-tableur)).

### Au collège

Imprimer la courbe et la faire légender : immobile, flexion, poussée, vol, réception. Faire mimer le saut au ralenti par un élève pendant qu'un autre suit la courbe du doigt.

### Au lycée

En unités du Système international, 1 g vaut 9,81 m/s². La norme est la longueur d'un vecteur à trois composantes : √(ax² + ay² + az²). La recalculer sur une ligne du fichier est un bon échauffement.

Dans l'exemple, le premier saut occupe les lignes 102 à 201, et la norme est en colonne E. Trois formules font le travail :

1. En `G2`, le maximum : `=MAX(E102:E201)`.
2. En `G3`, la durée du vol : `=NB.SI(E102:E201;"<0,5")*0,02`. La formule compte les mesures inférieures à 0,5 g, espacées de 0,02 s.
3. En `G4`, la hauteur : `=9,81*G3^2/8`.

Toujours comparer la durée trouvée avec la courbe. Une flexion rapide peut, elle aussi, faire passer quelques points sous 0,5 g, et la formule les compte dans le vol. C'est le cas du troisième saut de l'exemple : elle donne 0,48 s au lieu de 0,46 s, donc 28 cm au lieu de 26. Dans ce cas, ne sélectionner que les lignes du vol.

### Questions pour la classe

1. Pourquoi la carte immobile affiche-t-elle 1 g, et non 0 ?
2. Tout en haut du saut, la vitesse verticale est nulle. Pourquoi la carte n'affiche-t-elle pas 1 g, comme au repos ?
3. Pour rester en l'air deux fois plus longtemps, faut-il sauter deux fois plus haut ?
4. Pourquoi plie-t-on les jambes à la réception ?
5. Quelle force le sol exerce-t-il sur une personne de 50 kg quand la carte affiche 2 g ?

<details>
<summary>Réponses attendues</summary>

1. La table, ou la main, soutient la carte avec une force égale à son poids. C'est l'effet de cette force que mesure le capteur. Une valeur de 1 g ne veut donc pas dire que la carte accélère.
2. Être arrêté un instant n'est pas être soutenu. Au sommet, le corps ne touche rien : il est déjà en train de retomber. La carte affiche presque 0 g, comme pendant tout le vol.
3. Non : quatre fois plus haut, car la hauteur dépend du **carré** de la durée. Un vol de 0,44 s correspond à 24 cm ; un vol de 0,88 s demanderait 95 cm.
4. Pour s'arrêter moins brusquement. La vitesse à perdre est la même, mais plus l'arrêt dure, plus la force est faible. C'est aussi le rôle d'un tapis de gymnastique, ou de l'airbag d'une voiture.
5. Si le corps bougeait d'un seul bloc, la deuxième loi de Newton donnerait 50 × 2 × 9,81 ≈ 980 N, soit deux fois son poids. Ce n'est qu'un ordre de grandeur : les jambes amortissent, et chaque partie du corps a sa propre accélération.

</details>

## Si ça ne marche pas

| Ce que montre l'écran, ou la courbe           | Ce qui se passe                                                                     | Que faire                                                                                                        |
| --------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| L'écran s'éteint sans le câble                | La batterie est vide ou mal branchée                                                | Vérifier le connecteur, ou recharger la batterie par le câble USB                                                |
| Le programme a disparu après le débranchement | Il était en essai, pas enregistré                                                   | Suivre [Se libérer du câble](#se-libérer-du-câble)                                                               |
| La courbe s'arrête avant la réception         | Le saut est venu trop tard : les 2 secondes étaient passées                         | Sauter dès l'appui sur **A**                                                                                     |
| Pas de vraie zone proche de 0 g               | La carte a ballotté, ou le saut est très petit                                      | Mieux serrer la carte, sauter plus franchement                                                                   |
| « limite 8 g ! »                              | Le choc dépasse peut-être ce que le capteur sait mesurer                            | Refaire un mouvement moins brusque                                                                               |
| « manque 25/100 », par exemple                | 25 mesures sur 100 ont échoué et ne sont pas dans le fichier                        | Refaire la série                                                                                                 |
| « pas de mesure »                             | Le capteur n'a pas répondu, rien n'est enregistré                                   | Refaire la série                                                                                                 |
| « fichier plein »                             | La dernière série est coupée ou absente du fichier ; le maximum affiché reste juste | Copier le fichier, puis l'effacer avec **B** au démarrage                                                        |
| « incomplet », ou « sans fichier »            | La série n'est enregistrée qu'en partie, ou pas du tout                             | La refaire ; si le message revient, relancer le programme                                                        |
| « Autre fichier »                             | La carte garde les mesures d'une autre activité                                     | Les [copier](./index.md#recuperer-les-mesures), relancer, puis appuyer sur **B** pour les effacer définitivement |

## Jusqu'où croire la mesure

- **La hauteur est connue à 2 cm près, au mieux.** La carte mesure toutes les 20 ms. Se tromper d'une seule mesure sur un vol de 0,44 s change la hauteur d'environ 2 cm. Faire la moyenne de plusieurs sauts.
- **Atterrir accroupi, c'est tricher.** Les jambes pliées touchent le sol plus tard : le vol s'allonge et la hauteur calculée est trop grande. Toucher le sol dans la même position qu'au décollage, jambes allongées, et ne plier qu'ensuite.
- **Le vrai choc peut être plus fort que le maximum affiché.** S'il dure moins de 20 ms, il peut tomber entre deux mesures. De plus, chaque axe s'arrête à 8 g.
- **Le zéro n'est pas parfait.** Une carte immobile affiche 1 g à quelques centièmes près. Le vol, lui, ne descend pas tout à fait à 0 g, car le corps et les mains bougent. [Calibrer l'accéléromètre](../../micropython/parcours/calibrer/accelerometre.md) montre comment réduire l'écart au repos.

## Pour aller plus loin

- **Vérifier la hauteur au mur.** Debout sur la pointe des pieds, bras levé, faire une marque à la craie. Sauter, la carte serrée contre le ventre d'une main, et faire une seconde marque au plus haut. L'écart entre les deux est-il proche de la hauteur calculée ?
- **Prendre l'ascenseur.** Deux secondes ne suffisent pas pour voir à la fois le démarrage et l'arrêt. Dans le projet STeaMi Python, donner la valeur 10 à `DUREE_S` et à `CADENCE_HZ`, puis **Envoyer** : la série dure 10 secondes, toujours avec 100 mesures. Sur un trajet d'un ou deux étages, la courbe s'écarte peu de 1 g, mais elle montre le départ et l'arrivée.
- **Compter ses pas.** Le [podomètre](../../micropython/projets/instruments/podometre.md) utilise la même norme : chaque pas y laisse une bosse.
- **Apprivoiser les trois axes.** [Mouvement](../../micropython/explorer/mouvement/index.md) montre ce que lit chaque axe selon la position de la carte.

**Dossier du programme** : <LienSample id="exao/acceleration-corps" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il démarre sur une vraie carte, mais l'expérience n'a pas encore été faite avec lui.
- Une série dure 2 secondes. Pour l'ascenseur, qui en demande 10, [changer les réglages](./index.md#arduino-reglages) du croquis.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/acceleration-corps/acceleration-corps.ino

```

<EssayerExemple id="exao/acceleration-corps" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB ACCEL.CSV et y ajoute 100 lignes par série après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/acceleration-corps" langage="arduino" />.

_Adapté de la fiche [Mesurer l'accélération du corps](https://wiki.labaixbidouille.com/ressources/thedexterlab/corps-acceleration) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
