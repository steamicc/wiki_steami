---
title: 'En combien de temps la terre d’un pot sèche-t-elle ?'
sidebar_label: Assèchement d'un sol
sidebar_position: 15
description: "Un pot de terre mouillée, une sonde, une balance et la carte STeaMi : suivre le séchage pendant plusieurs jours, puis chercher ce qui l'accélère."
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';
import micropython from '@site/micropython.json';

<!-- cspell:ignore Jacdac jacdac Dexter exao humidite_sol_pct humidite_air_pct assechement assèchement releve suivi -->

# En combien de temps la terre d'un pot sèche-t-elle ?

![Deux pots de terre : l'un est encore humide ; l'autre, devant un ventilateur, est sec et craquelé](/img/software/exao/assechement-sol-banniere.webp)

Le lundi, la terre du pot est noire et bien mouillée. Le vendredi, elle est claire et poussiéreuse. Où est passée l'eau, et à quel moment est-elle partie ? Personne ne peut surveiller un pot jour et nuit. Une sonde, elle, le peut.

Le linge sèche plus vite quand il y a du vent. Et la terre ? Faire parier la classe : si un ventilateur souffle sur le pot toute la journée, la terre perdra-t-elle la moitié de son eau **à peine plus vite**, **une fois et demie plus vite**, ou **trois fois plus vite** ? Noter les votes : il faudra quelques jours pour connaître la réponse.

:::info En bref

- **Pour qui** : au collège, comparer deux courbes et ne changer qu'une chose à la fois ; au lycée, relier l'affichage de la sonde à une masse d'eau, puis calculer une vitesse de séchage.
- **Disciplines** : SVT, physique-chimie, technologie, mathématiques.
- **Durée** : quelques jours à l'avance, mettre la terre à sécher ; puis 1 h pour installer et 1 h d'attente après l'arrosage. Chaque essai dure ensuite trois à cinq jours, avec deux pesées de cinq minutes par jour. Prévoir deux essais, donc deux semaines, et 1 h pour exploiter.
- **Matériel** : une carte STeaMi, un chargeur USB, le module Moisture Sensor (capteur d'humidité du sol) du Climate Action Kit de Forward Education et son câble Jacdac, qui le relie à la carte sans soudure, un pot percé et sa soucoupe, de la terre, une balance de cuisine précise à 1 g, une caisse ou une pile de livres, un petit ventilateur. Et un ordinateur, avec Chrome ou Edge, pour envoyer le programme et ouvrir le fichier.

:::

:::note Une fiche à essayer avant la classe

Le programme n'a tourné que dans une simulation : il n'a pas encore été essayé sur une carte avec les vrais modules. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : une balance et une sonde

L'eau de la terre s'évapore : elle quitte le pot, invisible, et part dans l'air. Le pot devient donc plus léger. Un gramme perdu, c'est un millilitre d'eau parti.

[![Trois pesées simulées du même pot avec sa sonde. Avant d'arroser : 652 g. Au départ : 770 g, dont 118 g d'eau. À la fin choisie : 711 g, il reste 59 g d'eau, la moitié](/img/diagrams/exao-assechement-sol-idee.svg)](pathname:///img/diagrams/exao-assechement-sol-idee.svg)

La **balance** dit combien d'eau il reste, mais seulement quand quelqu'un vient peser. La **sonde**, plantée dans la terre, suit le séchage sans s'arrêter, même la nuit. La carte note sa mesure dans un fichier, avec la température et l'humidité de l'air.

Attention au nombre affiché : ce « % » n'est **pas** une quantité d'eau. C'est l'échelle de la sonde, de 0 (sec) à 100 (mouillé). Un affichage de 45 % ne veut pas dire que la terre contient 45 % d'eau. Pour savoir ce qu'il signifie, il faut la balance : les deux se complètent.

## Le montage

[![Vue de côté. La lame de la sonde est plantée dans un pot percé, posé dans sa soucoupe. Son câble rejoint la carte, posée sur une caisse, plus haut que le pot, et branchée à un chargeur USB. De l'autre côté du pot, un ventilateur souffle sur la terre, et non sur la carte](/img/diagrams/exao-assechement-sol-montage.svg)](pathname:///img/diagrams/exao-assechement-sol-montage.svg)

{/*
EN ATTENTE : photo du montage, et longueur du câble du kit
*/}

Avant l'étape 3, [envoyer le programme et essayer la sonde](#premier-essai), comme indiqué plus bas : elle doit encore être hors du pot.

1. **Faire sécher la terre** quelques jours à l'avance, étalée en couche mince. Choisir un pot un peu plus profond que la lame de la sonde : un petit pot sèche plus vite qu'un grand. N'y mettre aucune plante, car elle boirait une partie de l'eau.
2. **Peser le pot rempli de terre sèche**, sans la soucoupe, avec la sonde posée dessus, câble débranché. C'est la **première masse**. Tout ce qui s'y ajoutera ensuite sera de l'eau.
3. **Retirer la sonde, puis arroser lentement**, en plusieurs fois, jusqu'à ce qu'un peu d'eau coule sous le pot. Noter la quantité versée. La terre très sèche repousse d'abord l'eau. Attendre que rien ne coule plus, puis vider la soucoupe.
4. **Planter la lame** jusqu'au trait marqué « max », jamais plus bas. Bien tasser la terre autour. **Ne plus la bouger ensuite** : si la profondeur change, ou si la terre touche moins bien la lame, le nombre change aussi, sans que l'eau ait bougé.
5. **Poser la carte plus haut que le pot**, sur une caisse. Une éclaboussure ou une goutte qui suit le câble ne doit pas l'atteindre. La placer aussi à l'abri du soleil et du courant d'air du ventilateur, qui fausseraient la température de l'air.
6. **Relier la sonde à un connecteur Jacdac de la carte**, puis brancher le chargeur.

La page [Le capteur d'humidité du sol Jacdac](../../micropython/parcours/jacdac/humidite-sol.md) montre la sonde en photo.

:::warning De l'eau et de l'électricité

Seule la lame de la sonde supporte l'eau. Le haut du module, la carte, le chargeur et le ventilateur restent au sec : avant d'arroser, débrancher la sonde, puis débrancher et éloigner le ventilateur. Ne jamais laisser un ventilateur tourner sans surveillance : ni la nuit, ni dans une salle vide.

Le chargeur, lui, reste branché jour et nuit. Le choisir en bon état, le brancher directement dans une prise murale, loin de l'eau, sans rien poser dessus, et prévenir l'établissement.

**Ne pas brancher sur la STeaMi le Breakout Board** du kit : il a sa propre batterie, et la réunion des deux alimentations n'a pas été étudiée. La sonde se branche directement.

:::

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/assechement-sol) et le lancer [dans le simulateur](./index.md#simulateur).

### Envoyer le programme

Le programme tient en trois fichiers. C'est trop pour le bouton **Essayer sur la carte** des autres pages. Il s'enregistre donc sur la carte, et démarre ensuite tout seul dès qu'elle est alimentée.

1. [Préparer la carte](../../preparer/preparer-cartes/index.md) avec MicroPython, le logiciel qui permet à la carte de lire les programmes, en version {micropython.version} ou une version plus récente.
2. Ouvrir [le programme dans STeaMi Python](https://python.steami.cc/?exemple=exao/assechement-sol), l'[éditeur en ligne](../../micropython/outils/steami-python/index.md), puis cliquer sur **Ouvrir dans un nouveau projet**. Les trois fichiers, `main.py`, `releve.py` et `suivi.py`, arrivent ensemble.
3. Dans `main.py`, remplacer `PERIODE_S = 600` par `PERIODE_S = 1800`. La carte écrira une ligne toutes les 30 minutes au lieu de 10, et le fichier aura de la place pour une dizaine de jours.
4. Connecter la carte et cliquer sur **Envoyer** (voir [Envoyer sur la carte](../../micropython/outils/steami-python/carte.md#envoyer-sur-la-carte)). L'éditeur installe aussi `jacdac`, la bibliothèque qui permet à la carte de parler à la sonde. Le programme remplace celui que la carte contenait.

{/*
EN ATTENTE : essayer l'envoi des trois fichiers sur une carte
*/}

### Voir la sonde réagir

Faire cet essai sur une table, avant de planter la sonde :

1. Brancher la sonde à la carte. L'écran affiche « Humidité sol », un nombre, puis la température de l'air.
2. Tremper la lame dans un verre d'eau, **sans dépasser le trait « max »** : le nombre monte. La sortir et l'essuyer : il redescend.
3. Débrancher le câble. Après quelques secondes, l'écran affiche « Capteur absent » et `--`. Le rebrancher : le nombre revient tout seul.

<video src="/img/software/exao/assechement-sol-video.webm" poster="/img/software/exao/assechement-sol-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : la sonde est plantée dans un pot de terre mouillée. Le bouton A démarre le relevé et un ventilateur souffle sur la terre. En accéléré, l'humidité affichée descend de 81 à 45 % en 47 heures, vite le jour, plus lentement la nuit quand le ventilateur est arrêté. Pendant une pesée, le câble est débranché et l'écran affiche deux tirets"></video>

_Le vrai programme, avec un pot de terre simulé. Le relevé est très accéléré._

Ce qu'on doit voir : un nombre bas à l'air libre, un nombre nettement plus haut dans l'eau, et « A : démarrer » en bas de l'écran. Rien ne s'enregistre avant l'appui sur le **bouton A**.

{/*
EN ATTENTE : rien n'est encore essayé sur une carte avec le vrai Moisture Sensor : valeurs dans l'air, dans l'eau, dans la terre sèche et dans la terre mouillée, régularité de la mesure, retour après un débranchement, place en mémoire, tenue de la sonde et relevé de plusieurs jours
*/}

## L'expérience

### Choisir la fin avant de commencer

La terre ne devient pas sèche d'un coup. Elle sèche de moins en moins vite, et chacun peut voir la fin à un moment différent. Il faut donc décider **avant le premier essai** ce qui marquera la fin, et garder ce choix pour tous les essais.

La règle proposée ici : **l'essai est fini quand la moitié de l'eau est partie**. Elle se traduit en une masse, que la balance montrera :

```text
eau au départ = masse au départ − première masse
masse de fin  = première masse + eau au départ / 2
```

### Premier essai : sans ventilateur

Commencer un lundi matin, pour suivre le début du séchage en semaine.

1. **Vider le fichier.** Tenir le **bouton B** en appuyant brièvement sur **Reset**, au dos de la carte. Lâcher B au message « Effacement ».
2. **Attendre** environ une heure après l'arrosage, pour que l'eau se répartisse. La carte chauffe un peu en marche : attendre aussi que la température « Air » ne change plus.
3. **Peser** le pot avec sa sonde, câble débranché et sans la soucoupe, puis rebrancher. C'est la masse au départ. Calculer la masse de fin et l'écrire au tableau.
4. **Appuyer sur A et noter l'heure exacte.** La carte ne connaît pas l'heure : elle compte les secondes depuis cet appui.
5. **Peser deux fois par jour**, le matin et le soir, comme sur le dessin. Une pesée manquée, un mercredi après-midi par exemple, ne gâche rien :

[![Une pesée en quatre étapes. Un : lire l'écran et noter l'heure. Deux : débrancher le câble du côté de la sonde. Trois : peser le pot avec sa sonde, sans la soucoupe. Quatre : rebrancher, la mesure revient seule](/img/diagrams/exao-assechement-sol-pesee.svg)](pathname:///img/diagrams/exao-assechement-sol-pesee.svg)

| Jour et heure | Humidité affichée (%) | Masse (g) | Eau restante (g) |
| ------------- | :-------------------: | :-------: | :--------------: |
|               |                       |           |                  |

L'eau restante est la masse du jour moins la première masse. Soulever le pot sans toucher à la sonde. Le relevé continue pendant la pesée : si une ligne tombe à ce moment-là, sa case d'humidité du sol reste vide, sans gravité.

**Continuer au moins jusqu'à la première pesée sous la masse de fin.** Si elle n'est pas atteinte le vendredi, le relevé peut continuer jusqu'au lundi. Ensuite, appuyer sur **A** pour mettre en pause, puis [récupérer le fichier](./index.md#recuperer-les-mesures) `SOL.CSV`. Une fois la carte rebranchée à l'ordinateur, appuyer sur **A** pendant le compte à rebours de 30 secondes, pour que le relevé ne reparte pas.

### Second essai : avec le ventilateur

Une seule chose doit changer. Garder le même pot, la même terre, la même sonde au même endroit, la même place dans la salle.

1. Vérifier que le premier fichier est copié, puis l'effacer avec **B** et **Reset**.
2. Débrancher la sonde, puis remettre de l'eau, au bord du pot et loin de la sonde, **jusqu'à retrouver la même masse au départ**. Attendre une heure, peser de nouveau, et compléter s'il manque quelques grammes. Rebrancher la sonde.
3. Appuyer sur **A** et allumer le ventilateur, à une cinquantaine de centimètres du pot. Il souffle sur la terre, pas vers la carte.
4. L'arrêter à la pesée du soir, le rallumer à celle du matin. L'arrêter aussi chaque fois que la salle se vide, même à midi. Noter les heures de marche et d'arrêt.

### Avec plusieurs cartes

Un groupe peut faire l'essai sans ventilateur et un autre l'essai avec, la même semaine. Chacun a son pot, de même taille, avec la même terre et la même masse d'eau. Mais deux sondes, ou deux terres, n'affichent pas le même « % » pour la même eau. Entre deux pots, **comparer donc la masse d'eau perdue, jamais le « % »**.

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés** : le vrai programme a tourné avec un pot de terre calculé. La réponse de la sonde est supposée, et une vraie courbe sera moins régulière.

Les deux fichiers sont à télécharger : [sans ventilateur (CSV)](/docs/exao/assechement-sol-simulee.csv) et [avec ventilateur (CSV)](/docs/exao/assechement-sol-ventilateur-simulee.csv). Chacun contient 193 lignes, une toutes les 30 minutes.

{/*
EN ATTENTE : remplacer par la courbe et le CSV relevés
*/}

Imaginons un groupe qui a un pot de 12 cm de diamètre. Le pot, la terre sèche et la sonde pèsent 652 g. Après l'arrosage, la balance indique 770 g. Il y a donc 770 − 652 = **118 g d'eau**. La moitié fait 59 g : l'essai sera fini à 652 + 59 = **711 g**.

Le groupe appuie sur **A** lundi à 9 h, sans ventilateur. Le fichier commence ainsi :

```text
temps_s;reprise;humidite_sol_pct;temperature_c;humidite_air_pct
0;0;80.9;20.6;41.7
1800;0;80.9;20.8;41.6
3600;0;80.8;20.8;41.2
```

`reprise` augmente de 1 à chaque redémarrage de la carte. Les deux dernières colonnes concernent l'air. La semaine suivante, le groupe remet de l'eau jusqu'à 770 g et recommence avec le ventilateur, allumé de la pesée du matin à celle du soir. Chaque fois, il laisse le relevé tourner jusqu'au vendredi. Voici ses deux carnets :

| Pesée            | Sans : affichage (%) | Sans : masse (g) | Avec : affichage (%) | Avec : masse (g) |
| ---------------- | :------------------: | :--------------: | :------------------: | :--------------: |
| lundi 9 h        |         81,2         |       770        |         80,8         |       770        |
| lundi 17 h 10    |         78,5         |       762        |         75,0         |       751        |
| mardi 8 h 10     |         74,9         |       748        |         68,5         |       738        |
| mardi 17 h 10    |         70,0         |       740        |         56,5         |       723        |
| mercredi 8 h 10  |         61,6         |       729        |         45,7         |       712        |
| mercredi 17 h 10 |         54,9         |       721        |         33,8         |       701        |
| jeudi 8 h 10     |         43,7         |       710        |         24,5         |       691        |
| jeudi 17 h 10    |         36,1         |       703        |         18,2         |       682        |
| vendredi 8 h 10  |         26,8         |       694        |         13,3         |       673        |

Le carnet et le fichier ne donnent pas tout à fait le même nombre au départ, 81,2 et 80,9 % : l'affichage varie de quelques dixièmes d'une lecture à l'autre.

**À quoi correspond la fin ?** Le lien entre l'affichage et l'eau vient ici d'une courbe supposée, pas d'une vraie sonde : avec un vrai pot, le nombre sera un autre. La méthode, elle, reste la même. Sans ventilateur, le pot est passé sous 711 g pendant la nuit de mercredi à jeudi. Personne n'était là, mais la carte veillait. Jeudi matin, à 710 g, l'écran affichait 43,7 %. À 711 g, il devait donc afficher un peu plus, environ **45 %**. L'autre carnet confirme : 45,7 % à 712 g.

[![Mesures simulées, avec une réponse supposée de la sonde : l'eau restante selon l'humidité affichée. Les pesées des deux essais dessinent la même courbe. À 59 g d'eau, l'affichage vaut environ 45 %. Dans cet exemple, terre bien mouillée, l'eau part et le nombre bouge peu ; terre plus sèche, il descend beaucoup plus vite](/img/diagrams/exao-assechement-sol-eau.svg)](pathname:///img/diagrams/exao-assechement-sol-eau.svg)

**La durée.** Le groupe cherche dans chaque fichier la première ligne à 45 % ou moins :

```text
248400;0;44.8;19.8;40.3     sans ventilateur
169200;0;45.0;20.2;42.2     avec ventilateur
```

Sans ventilateur : 248 400 / 3 600 = **69 h**. Avec : 169 200 / 3 600 = **47 h**.

[![Deux courbes simulées, de lundi 9 h à vendredi 9 h. Sans ventilateur, l'humidité affichée passe de 81 à 45 % en 69 heures. Avec un ventilateur le jour, elle y arrive en 47 heures : elle descend vite le jour, plus lentement la nuit](/img/diagrams/exao-assechement-sol-releve.svg)](pathname:///img/diagrams/exao-assechement-sol-releve.svg)

**L'air était-il le même ?** Le fichier permet de le vérifier. L'air avait en moyenne 20,4 °C et 41 % d'humidité la première semaine, 20,7 °C et 41 % la seconde. L'écart est faible : la comparaison tient.

**Le résultat du groupe** : 69 / 47 ≈ 1,5. Dans cette simulation, avec le ventilateur, le pot a perdu la moitié de son eau **une fois et demie plus vite**, alors que l'appareil ne tournait que neuf heures par jour. Pour savoir qui a gagné le pari, il faut un vrai pot : à la classe de jouer.

## Exploiter les mesures

Ouvrir le fichier [dans le tableur](./index.md#ouvrir-le-fichier-dans-un-tableur), puis :

1. En `F2`, calculer le temps en heures : `=A2/3600`, puis recopier vers le bas.
2. Copier la colonne C, l'humidité du sol, dans la colonne G. Sélectionner F et G, puis [tracer un nuage de points](./index.md#tracer-la-courbe) : la colonne de gauche donne l'axe horizontal, ici les heures.
3. Trouver l'heure de la fin sans parcourir tout le fichier, avec le nombre trouvé grâce au carnet à la place de 45, écrit avec une virgule s'il le faut :

```text
=MIN.SI.ENS(A:A;C:C;"<=45")/3600
```

Si le courant a été coupé, `reprise` augmente et la durée de la coupure n'est pas comptée. L'ajouter à la main pour les lignes suivantes. C'est pour cela qu'il faut noter l'heure de chaque pesée, et l'heure de la reprise.

### Au collège

Sur la courbe avec ventilateur, colorier les heures où il tournait. Que fait la pente au moment où il s'arrête ? Le vérifier ensuite avec la balance. Pendant la nuit de lundi à mardi, ventilateur éteint dans les deux essais, le pot a perdu presque autant : 14 g et 13 g. Pendant la journée de lundi, il a perdu 8 g sans ventilateur et 19 g avec.

### Au lycée : de la masse à la vitesse

**La sonde n'est pas une balance.** Tracer l'eau restante selon l'humidité affichée, avec les nombres du carnet. Dans l'exemple sans ventilateur, les 22 premiers grammes perdus font baisser l'affichage de 6,3 points seulement. Plus tard, de mercredi à jeudi matin, 19 g le font baisser de 17,9 points. Une pente plus forte à l'écran ne prouve donc pas que l'eau part plus vite.

Attention : cette courbe est **supposée**, et la vraie sonde peut répondre autrement. Avant de conclure, tracer celle de la classe avec ses propres pesées. Est-ce une droite ? Où l'affichage bouge-t-il le plus pour un même gramme perdu ?

**La vitesse de séchage** se calcule avec les masses : l'eau perdue, divisée par la durée. Lundi, de 9 h à 17 h 10, il s'écoule 8,2 h :

- sans ventilateur : 8 / 8,2 ≈ 1,0 g/h ;
- avec ventilateur : 19 / 8,2 ≈ 2,3 g/h, soit plus de deux fois plus.

**En millimètres, comme les météorologues.** La pluie et l'évaporation se mesurent en hauteur d'eau. Le pot de 12 cm a une ouverture de 113 cm². Sans ventilateur, il perd 22 g le premier jour, donc 22 cm³ : la hauteur d'eau est 22 / 113 ≈ 0,19 cm, soit **1,9 mm** en 23 heures. Un champ peut perdre plus de 5 mm par jour en plein été, avec l'eau que boivent les plantes.

### Questions pour la classe

1. Pourquoi avoir choisi la fin avant le premier essai ?
2. Un groupe a mis du sable dans un pot et du terreau dans un autre. Les deux écrans affichent 45 %. Les deux pots contiennent-ils la même quantité d'eau ?
3. Dans l'exemple, le ventilateur fait plus que doubler la vitesse le premier jour. Ensuite, il aide moins. Pourquoi ?
4. À quel moment de la journée vaut-il mieux arroser un jardin en été ?

<details>
<summary>Réponses attendues</summary>

1. Sinon, on risque de choisir, même sans le vouloir, la fin qui donne raison au pari. Un critère fixé d'avance est le même pour tous.
2. Rien ne permet de le dire. L'affichage dépend de la terre et de son contact avec la lame. Seule la balance donne la quantité d'eau.
3. Au début, la surface est mouillée : le vent emporte l'air humide qui la recouvre, et l'eau part vite. Ensuite, le dessus est sec. L'eau doit d'abord remonter du fond du pot, et le vent n'accélère pas ce trajet. Dans l'exemple, à partir d'environ 60 g d'eau restante, une journée fait perdre 11 g avec ventilateur (mercredi) et 7 g sans (jeudi, de 710 à 703 g).
4. Le soir ou tôt le matin. L'air est plus frais et le soleil ne chauffe pas la terre : l'eau a le temps de descendre vers les racines au lieu de s'évaporer.

</details>

## Si ça ne marche pas

| Ce que montre l'écran                      | Ce qui se passe                                         | Que faire                                                                                                                     |
| ------------------------------------------ | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| « Capteur absent » et `--`                 | La sonde ne répond pas                                  | Vérifier son câble. La mesure reprend seule ; en attendant, l'air s'enregistre                                                |
| Le nombre saute d'un coup                  | La sonde a bougé, ou la terre s'est décollée de la lame | Regarder la terre autour de la lame. Si la sonde a bougé, recommencer l'essai                                                 |
| Le nombre ne baisse pas pendant des heures | La terre est peut-être encore très mouillée             | Attendre, et peser : la balance dira si l'eau part                                                                            |
| « Air : -- »                               | Le capteur de l'air, sur la carte, ne répond pas        | Redémarrer la carte. Sur une ancienne carte (V1a ou V1b), envoyer le programme avec STeaMi Python, qui installe ce qu'il faut |
| « Autre fichier »                          | La carte garde les mesures d'une autre activité         | Les [copier](./index.md#recuperer-les-mesures), redémarrer, puis appuyer sur **B** pour les effacer                           |
| « Reprise : 30 s »                         | La carte a redémarré                                    | Noter l'heure et laisser faire : le relevé repart seul. **A** l'en empêche                                                    |
| « 2 en attente »                           | Deux lignes ne sont pas encore écrites                  | Attendre : la carte réessaie seule                                                                                            |
| « 1 perdue »                               | Une ligne ne sera jamais écrite                         | Continuer : il manquera un point                                                                                              |
| « Sans fichier »                           | Rien ne s'enregistre                                    | Redémarrer la carte avant de la laisser seule                                                                                 |
| « Fichier plein »                          | Le relevé est terminé, que la terre soit sèche ou non   | Copier le fichier **avant** de l'effacer avec **B**                                                                           |

Avec une ligne toutes les 10 minutes, le réglage d'origine, le fichier a de la place pour trois jours et demi au moins. Avec une ligne toutes les 30 minutes, il tient une dizaine de jours.

## Jusqu'où croire la mesure

- **Le « % » ne vaut que pour ce pot, cette terre et cette place de la sonde.** Si l'on replante la sonde, même dans le même pot, la correspondance entre l'affichage et la masse est à refaire.
- **Un gramme compte.** Avec une balance précise à 1 g et un pot qui perd 0,7 g par heure, l'heure de la fin est connue à une ou deux heures près. Dans l'exemple, le fichier place la fin de l'essai avec ventilateur mercredi à 8 h, alors que la balance indique encore 712 g à 8 h 10. L'écart de l'exemple, 22 heures, est bien plus grand.
- **Un seul essai de chaque ne fait pas une loi.** Si la salle est plus chaude ou plus sèche la seconde semaine, la terre sèche plus vite sans que le ventilateur y soit pour quelque chose. Comparer les deux colonnes de l'air, puis refaire si possible un essai sans ventilateur.
- **La température de l'air est une estimation.** La carte chauffe : le programme retire 4,7 °C à ce que lit son capteur, un ordre de grandeur qui change d'une carte à l'autre. Poser un thermomètre à côté. Si l'affichage est trop haut de 1 °C, remplacer `ECART_C = 4.7` par `ECART_C = 5.7` dans `main.py`, puis envoyer de nouveau le programme.

{/*
EN ATTENTE : dispersion du vrai Moisture Sensor dans une terre qui ne change pas, et effet réel du ventilateur sur la température lue par la carte
*/}

## Pour aller plus loin

- **Couvrir la terre.** Les jardiniers posent de la paille ou des feuilles mortes sur le sol : c'est le paillage. Combien d'heures fait-il gagner ? Peser la paille avec le pot dès la première masse, et ne pas la changer.
- **Soleil ou ombre.** Refaire l'essai derrière une fenêtre ensoleillée, la carte restant à l'ombre.
- **Sable contre terreau.** Lequel garde l'eau le plus longtemps ? Ici, seule la masse d'eau perdue permet de comparer.
- **Arroser au bon moment.** L'activité [Arrosage automatique](./arrosage.md) se sert de la même sonde pour commander une petite pompe.

<details>
<summary>Voir le programme</summary>

```python file=.external/micropython-steami-sample/examples/exao/assechement-sol/main.py norun confirm="Nomme le fichier du disque USB SOL.CSV et y ajoute une ligne toutes les 10 minutes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

</details>

**Dossier du programme** : <LienSample id="exao/assechement-sol" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Le relevé a été essayé sur une vraie carte, mais sans la sonde.
- Refaire le réglage de la température avec Arduino, car la carte peut chauffer autrement. `ECART_C` et `PERIODE_S` se [changent dans le croquis](./index.md#arduino-reglages).
- Sur l'écran plus petit des V1a et V1b, « Capteur absent » devient « Sonde absente ».

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/assechement-sol/assechement-sol.ino

```

<EssayerExemple id="exao/assechement-sol" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB SOL.CSV et y ajoute une ligne toutes les 10 minutes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/assechement-sol" langage="arduino" />.

_Adapté de la fiche [Automatiser l'arrosage d'une plante](https://wiki.labaixbidouille.com/ressources/thedexterlab/beau-jardin-21-siecle) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
