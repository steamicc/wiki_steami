---
title: "La température et l'humidité varient-elles moins dans une pièce aérée ?"
sidebar_label: Confort des pièces
sidebar_position: 13
description: 'Une carte STeaMi par salle, une journée et une nuit de mesures : comparer la température et l’humidité d’une salle aérée et d’une salle peu aérée.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';
import micropython from '@site/micropython.json';

<!-- cspell:ignore exao humidite releve MEDIANE -->

# La température et l'humidité varient-elles moins dans une pièce aérée ?

![Deux salles de classe : fenêtre ouverte, une puce garde son écharpe ; fenêtre fermée, une autre s'évente dans l'air lourd](/img/software/exao/confort-pieces-banniere.webp)

Quatorze heures, retour en cours. Dans une salle, les fenêtres viennent d'être ouvertes : trois élèves gardent leur manteau. Dans celle d'à côté, restée fermée, l'air semble lourd et quelqu'un demande à ouvrir. Une heure plus tard, plus personne n'y pense. Laquelle des deux salles est restée la plus stable ?

La peau répond mal à cette question. Elle remarque un changement, puis s'y habitue, et deux voisins ne sont pas toujours d'accord. Surtout, personne n'est là pour comparer les deux salles au même instant, ni pour les surveiller la nuit. D'où l'intérêt de mesurer.

:::info En bref

- **Pour qui** : au collège, lire deux courbes et comparer des amplitudes ; au lycée, discuter l'humidité relative et la confiance à accorder aux mesures.
- **Disciplines** : physique-chimie, SVT, technologie, mathématiques.
- **Durée** : une séance pour observer et essayer, environ 1 h 30 pour régler les cartes, au moins une journée et une nuit où elles travaillent seules, puis une séance pour exploiter.
- **Matériel** : une carte STeaMi et un chargeur USB par salle, un thermomètre, une montre, un ordinateur avec un tableur. Tous les capteurs sont dans la carte.

:::

:::warning Des cartes réservées jusqu'à la fin

La carte ne garde qu'un seul fichier de mesures, commun à toutes les activités. [Copier celles à garder](./index.md#recuperer-les-mesures) avant de commencer, puis ne prêter les cartes à personne pendant le relevé.

:::

<video src="/img/software/exao/confort-pieces-video.webm" poster="/img/software/exao/confort-pieces-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : une carte posée à 1,5 m du sol relève la température et l'humidité d'une salle. Des élèves entrent et les deux courbes montent. La fenêtre s'ouvre et elles chutent en dix minutes. La fenêtre se ferme, la salle se vide et les valeurs remontent lentement"></video>

_Le vrai programme, avec une salle simulée. Près de quatre heures de relevé, très accélérées._

:::note Une fiche à essayer avant la classe

Le programme a été essayé sur une vraie carte, mais pas encore dans deux salles de classe. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : une carte de garde dans chaque salle

[![Deux salles de classe côte à côte, avec des élèves et une carte sur une étagère, branchée à une prise. Dans la première, la fenêtre s'ouvre plusieurs fois par jour. Dans la seconde, la fenêtre fermée s'ouvre moins souvent](/img/diagrams/exao-confort-pieces-idee.svg)](pathname:///img/diagrams/exao-confort-pieces-idee.svg)

Toutes les 10 minutes, chaque carte note la température et l'humidité de l'air. Le lendemain, les deux relevés se posent sur le même graphique : même heure, même météo, deux salles.

Pour que la comparaison parle de l'aération, tout le reste doit se ressembler. Chercher deux salles du même étage, tournées du même côté, chauffées de la même façon et occupées à peu près autant. L'une sera **aérée** plusieurs fois par jour, à des heures décidées d'avance ; l'autre le sera peu.

:::caution Ne pas priver une classe d'air

Ne jamais boucher une grille d'aération pour l'expérience. Dans une salle occupée, garder les ouvertures habituelles et noter leurs heures : la salle « peu aérée » est simplement celle que l'on ouvre moins souvent.

:::

## Observer d'abord, sans la carte

Avant tout appareil, faire passer la classe dans les deux salles, l'une juste après l'autre. Chacun écrit, sans parler, un mot pour chaque salle : agréable, trop froid, trop chaud, trop sec, trop humide. Garder ces cinq mots, qui resserviront pendant le relevé.

Comparer ensuite les réponses. Elles diffèrent souvent, et c'est intéressant : le confort dépend de l'air, mais aussi des vêtements, de l'activité et de la place dans la salle. La carte ne mesurera pas le confort. Elle mesurera deux choses qui y participent.

Reste à parier. Faire voter la classe sur cette phrase, d'abord pour la température, puis pour l'humidité :

> Dans la salle aérée, elle varie **moins** que dans l'autre.

Demander une raison à chaque camp, et noter les votes au tableau.

## Premier essai : ouvrir la fenêtre cinq minutes

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/confort-pieces) et le lancer [dans le simulateur](./index.md#simulateur).

Avant de confier une nuit entière à la carte, la voir réagir en direct.

### Avant la séance : préparer les cartes {#preparer}

Le programme est déjà écrit, mais trop gros pour le bouton **Essayer sur la carte** des autres pages. Il s'enregistre sur la carte, et démarre ensuite tout seul dès qu'elle est alimentée :

1. [Préparer la carte](/docs/software/preparer/preparer-cartes) avec MicroPython {micropython.version} ou une version plus récente. Avec une version trop ancienne, effacer les mesures peut empêcher les capteurs de répondre.
2. Ouvrir [le programme dans STeaMi Python](https://python.steami.cc/?exemple=exao/confort-pieces), l'[éditeur en ligne](../../micropython/outils/steami-python/index.md), puis cliquer sur **Ouvrir dans un nouveau projet**.
3. Connecter la carte, puis cliquer sur **Envoyer** (voir [Envoyer sur la carte](../../micropython/outils/steami-python/carte.md#envoyer-sur-la-carte)). Le programme remplace celui que la carte contenait, puis démarre.
4. Recommencer avec l'autre carte, et coller un numéro sur chacune.

Si l'écran affiche « Autre fichier », la carte garde les mesures d'une autre activité : voir [Si ça ne marche pas](#si-ça-ne-marche-pas).

### En classe : dix minutes devant l'écran

[![La carte vue de face, deux fois. Avant le relevé, l'écran affiche Confort, 20.5 degrés, Humidité 48 % et A : démarrer. Pendant le relevé, la dernière ligne devient la durée écoulée, ici 1 h 20 min](/img/diagrams/exao-confort-pieces-ecran.svg)](pathname:///img/diagrams/exao-confort-pieces-ecran.svg)

_Un dessin : les nombres sont donnés en exemple._

{/*
À COMPLÉTER : photo de l'écran pendant le relevé, à la place du dessin ou à côté
*/}

1. Brancher la carte dès le début de la séance, pendant l'observation et le vote : il lui faut une dizaine de minutes pour chauffer.
2. Ne pas appuyer sur **A**. L'écran se met à jour sans cela, et rien ne s'écrit dans le fichier.
3. Souffler doucement vers la carte, sans la toucher. L'humidité monte : l'air expiré est chaud et chargé de vapeur d'eau. Attendre qu'elle redescende.
4. Ouvrir la fenêtre en grand pendant cinq minutes, puis la refermer. Chaque minute, pendant dix minutes, un élève lit l'écran et un autre note :

| Minute | Fenêtre  | Température (°C) | Humidité (%) |
| :----: | -------- | :--------------: | :----------: |
|   0    | fermée   |                  |              |
|   1    | ouverte  |                  |              |
|   …    |          |                  |              |
|   6    | refermée |                  |              |
|   …    |          |                  |              |

La carte est tiède et réagit avec un peu de retard. Regarder dans quel sens les nombres vont, et lequel revient le premier à sa valeur de départ. L'humidité a-t-elle suivi la température, ou l'inverse ? La partie suivante aide à répondre.

## Comprendre l'humidité : un verre qui change de taille

« Humidité 50 % » ne veut pas dire que l'air contient 50 % d'eau. L'air ne peut garder qu'une certaine quantité de vapeur d'eau ; au-delà, elle se dépose en buée. L'**humidité relative** dit où l'on en est : à 50 %, l'air contient la moitié de ce maximum. Passer de 50 % à 48 %, c'est perdre 2 **points**.

Or ce maximum dépend de la température. Imaginer un verre qui grandit quand l'air se réchauffe : la même eau le remplit moins.

[![Deux verres contiennent la même eau, 8,6 grammes. Celui de l'air à 20 degrés peut en contenir 17 : il est rempli à 50 %. Celui de l'air chauffé à 24,7 degrés par la carte peut en contenir 23 : il est rempli à 38 %](/img/diagrams/exao-confort-pieces-verre.svg)](pathname:///img/diagrams/exao-confort-pieces-verre.svg)

Deux conséquences pour l'expérience.

**L'humidité peut changer sans que l'eau change.** Une salle vide qui refroidit la nuit peut voir son humidité relative monter, alors que personne n'y a respiré. Il faut donc toujours lire les deux courbes ensemble.

**La carte se trompe d'air, et le programme corrige.** Son processeur et son écran chauffent : le capteur mesure un air plus chaud que celui de la salle, d'environ 4,7 °C sur une V1c. Une salle à 20 °C et 50 % paraîtrait à 24,7 °C et 38 %. Le programme retire donc un écart, appelé `ECART_C`, puis recalcule l'humidité pour la température de la salle. L'écran et le fichier donnent les valeurs corrigées.

Cet écart n'est pas le même pour toutes les cartes. D'où l'étape suivante, à ne pas sauter : avec un `ECART_C` faux de 0,5 °C, l'humidité affichée est fausse aussi, d'environ 1,5 point autour de 50 %.

## Régler les cartes, puis les comparer

### Régler chaque carte avec un thermomètre

[![Une carte et un thermomètre côte à côte, sans contact. La carte affiche 20,5 degrés, le thermomètre 20,0. La carte affiche 0,5 degré de trop ; 4,7 plus 0,5 font 5,2 ; écrire ECART_C = 5.2 dans le programme de cette carte](/img/diagrams/exao-confort-pieces-reglage.svg)](pathname:///img/diagrams/exao-confort-pieces-reglage.svg)

1. Poser les cartes et le thermomètre côte à côte, sans qu'ils se touchent, loin du soleil et des courants d'air. Brancher chaque carte sur **son** chargeur, celui qui servira au relevé.
2. Attendre que les températures affichées ne changent plus, soit une dizaine de minutes.
3. Pour chaque carte, calculer : température affichée − température du thermomètre.
4. Ajouter cette différence à l'écart utilisé, 4,7 la première fois. Si la carte affiche 0,5 °C de **moins** que le thermomètre, l'écart devient 4,2. Tout noter :

   | Carte | Affichée (°C) | Thermomètre (°C) | Différence (°C) | Ancien écart | Nouvel écart |
   | :---: | :-----------: | :--------------: | :-------------: | :----------: | :----------: |
   |   1   |               |                  |                 |     4,7      |              |
   |   2   |               |                  |                 |     4,7      |              |

5. Dans STeaMi Python, écrire le nouvel écart à la ligne `ECART_C`, **avec un point** : `5.2`. Envoyer le programme à cette carte seulement.
6. Pour la carte suivante, remplacer la valeur par la sienne, lue dans le tableau. Ne rien ajouter à celle de la carte précédente.

### Les laisser une heure ensemble

Deux cartes bien réglées ne donnent pas pour autant exactement les mêmes nombres. Autant le savoir avant de les séparer : sinon, on risque de prendre un défaut des cartes pour une différence entre les salles.

Remettre les cartes côte à côte, sur leur chargeur. Au bout de 20, 40 et 60 minutes, noter les deux écrans et calculer l'écart entre les cartes :

| Minute | Température, carte 1 | Température, carte 2 | Écart (°C) | Humidité, carte 1 | Humidité, carte 2 | Écart (points) |
| :----: | :------------------: | :------------------: | :--------: | :---------------: | :---------------: | :------------: |
|   20   |                      |                      |            |                   |                   |                |
|   40   |                      |                      |            |                   |                   |                |
|   60   |                      |                      |            |                   |                   |                |

L'écran arrondit l'humidité au point entier : un écart qui passe de 1 à 2 points peut venir de ce seul arrondi. Pour l'humidité, ne rien conclure d'une différence de 1 ou 2 points entre les salles.

Deux nombres sont à retenir pour la fin de l'expérience :

- **le plus grand écart**, qui servira à juger les moyennes ;
- **la variation de l'écart**, du plus petit au plus grand, qui servira à juger les amplitudes. L'**amplitude** est la différence entre le maximum et le minimum.

[![Deux dessins de courbes. À gauche, les deux cartes gardent le même écart : leurs courbes sont parallèles et ont la même amplitude. À droite, l'écart grandit : les amplitudes deviennent différentes](/img/diagrams/exao-confort-pieces-ecart.svg)](pathname:///img/diagrams/exao-confort-pieces-ecart.svg)

_Allure attendue, dessin._ Une carte qui annonce toujours 0,3 °C de trop monte et descend autant que l'autre : son amplitude reste juste.

:::tip Au lycée : lire les écarts au dixième

Le fichier, lui, garde l'humidité au dixième de point. Une fois les cartes chaudes, appuyer sur **A** en même temps sur les deux, attendre une heure, puis [récupérer les fichiers](#récupérer-les-mesures) et comparer les lignes de même `temps_s`. Effacer ensuite ces mesures, avant le grand relevé.

:::

{/*
À COMPLÉTER : photo des deux cartes côte à côte avec le thermomètre, et écarts réellement relevés à 20, 40 et 60 minutes
*/}

## Le relevé : une journée et une nuit

### Installer les cartes

[![Une salle vue de côté. La carte est sur une étagère à 1,5 mètre du sol, à 1 mètre au moins de la fenêtre et du radiateur, à l'ombre, l'air libre autour, et branchée à son chargeur](/img/diagrams/exao-confort-pieces-montage.svg)](pathname:///img/diagrams/exao-confort-pieces-montage.svg)

{/*
À COMPLÉTER : photo de chaque carte en place dans sa salle, en WebP (static/img/exao/confort-pieces/), avec un texte alternatif qui décrit la hauteur et l'emplacement
*/}

Un petit mot, « expérience en cours, ne pas débrancher », évite bien des déceptions. Prévenir aussi les personnes qui font le ménage.

### Démarrer

1. Brancher la carte. Si l'écran annonce « Reprise », son fichier contient déjà des mesures : une fois copiées, les effacer en tenant **B** pendant un appui bref sur **Reset**, au dos de la carte, jusqu'au message « Effacement ».
2. Attendre une dizaine de minutes : la carte doit être chaude, sinon la température est trop basse et l'humidité trop haute.
3. Appuyer sur **A** dans les deux salles, à la même heure à quelques minutes près. **Noter l'heure** et le numéro de la carte. La durée du relevé remplace « A : démarrer ».

### Tenir le journal

La carte ne sait ni l'heure, ni ce qui se passe dans la salle. Une feuille accrochée à côté d'elle le dira :

| Date et heure | Durée affichée | Fenêtre, porte, chauffage | Nombre de personnes | Temps dehors | Mot du confort |
| ------------- | -------------- | ------------------------- | :-----------------: | ------------ | -------------- |
|               |                |                           |                     |              |                |

Noter chaque ouverture de fenêtre, dans les deux salles. Une fois par jour au moins, relever aussi la **durée affichée** avec l'heure exacte : ce repère sauvera le relevé si le courant est coupé sans que personne ne le voie.

Laisser tourner au moins une journée et une nuit. Le fichier a une taille limitée : par calcul, il a de la place pour cinq jours au moins. Une fois plein, la carte affiche « Fichier plein » et s'arrête.

{/*
À COMPLÉTER : remplacer « par calcul » par la durée constatée, si un relevé réel va jusqu'au bout
*/}

### Récupérer les mesures

1. Noter l'heure et la durée affichée, puis appuyer sur **A** pour mettre en pause. Si l'écran indique des lignes « en attente », patienter jusqu'à ce que le message disparaisse.
2. Débrancher le câble, et la batterie s'il y en a une.
3. Brancher la carte à l'ordinateur, et appuyer sur **A** pendant le compte à rebours « Reprise », pour que le relevé ne reparte pas. C'est ce que rappelle l'écran avec « A : attendre ».
4. Copier `CONFORT.CSV` depuis le lecteur **STEAMI**, et donner à la copie le nom de la salle.

## Lire les courbes

### Du fichier au graphique

Voici à quoi ressemble le début d'un fichier (nombres inventés) :

```text
temps_s;reprise;temperature_c;humidite_pct
0;0;19.6;42.0
600;0;19.7;41.6
1200;0;19.7;41.4
```

`temps_s` compte les secondes depuis l'appui sur **A**. `reprise` vaut 0 et n'augmente qu'après une coupure de courant. Les deux dernières colonnes donnent la température et l'humidité de la salle, déjà corrigées.

1. Ouvrir la copie dans le tableur. Dans LibreOffice, choisir la langue « **Anglais (USA)** » et le séparateur point-virgule dans la fenêtre d'import : `19.6` devient alors un nombre. L'accueil montre [cette fenêtre, et la méthode pour un autre tableur](./index.md#ouvrir-le-fichier-dans-un-tableur).
2. Ouvrir de la même façon le fichier de l'autre salle. Copier ses quatre colonnes, A à D, et les coller dans la première feuille à partir de `H1`. Les deux salles sont maintenant côte à côte.
3. En `F1`, écrire la date et l'heure de l'appui sur **A** dans la première salle. En `M1`, celles de la seconde : chaque salle garde son propre départ.
4. En `E2`, calculer l'heure de la mesure : `=$F$1+A2/86400`. Le tableur compte le temps en jours, et un jour dure 86 400 secondes. Recopier jusqu'à la dernière mesure, et choisir un format « date et heure ». Si des `###` apparaissent, élargir la colonne.
5. Faire de même pour la seconde salle : en `L2`, écrire `=$M$1+H2/86400`, puis recopier.

[![La feuille de calcul. La salle aérée occupe les colonnes A à F, la salle peu aérée les colonnes H à M : quatre colonnes venues de la carte, puis l'heure calculée, puis l'heure du départ. Dessous, les deux séries du graphique de température : heures en E et températures en C pour la salle aérée, heures en L et températures en J pour l'autre](/img/diagrams/exao-confort-pieces-feuille.svg)](pathname:///img/diagrams/exao-confort-pieces-feuille.svg)

_Un schéma, et non une capture, avec des nombres inventés._

Il reste à tracer. Les deux salles n'ont pas les mêmes heures : il faut deux **séries** dans le même graphique, chacune avec ses heures et ses températures.

1. Cliquer sur une case vide, puis choisir **Insertion**, **Diagramme**, et le type **XY (dispersion)**, avec des points et des lignes.
2. À l'étape **Séries de données**, cliquer sur **Ajouter**. Pour les valeurs X, donner les heures de la première salle, `E2:E146` ; pour les valeurs Y, ses températures, `C2:C146`. Remplacer 146 par le numéro de la dernière ligne.
3. Cliquer encore sur **Ajouter** pour la seconde salle : `L2:L146`, puis `J2:J146`.
4. Si les courbes paraissent plates, l'axe vertical part sans doute de zéro. Double-cliquer dessus et choisir un minimum plus proche des mesures, 15 °C par exemple.
5. Faire un second graphique pour l'humidité, avec les colonnes D et K.
6. Reporter sur les graphiques les événements du journal.

Si le courant a été coupé, lire d'abord [Après une coupure de courant](#après-une-coupure-de-courant).

### Reconnaître les formes

[![Quatre dessins, température en trait plein et humidité relative en tirets. Fenêtre ouverte l'hiver : la température chute puis remonte, l'humidité fait un petit pic puis passe plus bas. La classe s'installe : les deux montent. La nuit, salle vide et fermée, une fois la vapeur de la journée partie : la température descend et l'humidité relative monte. Carte rallumée : température trop basse et humidité trop haute sur les deux premiers points](/img/diagrams/exao-confort-pieces-allures.svg)](pathname:///img/diagrams/exao-confort-pieces-allures.svg)

_Allure attendue, dessin._ Le premier cas surprend toujours. L'air froid de l'hiver a un petit verre : même presque plein, il contient peu d'eau. Une fois réchauffé dans la salle, il se retrouve dans un grand verre, et paraît sec. À 5 °C et 90 % dehors, il ne fait plus que 34 % environ à 20 °C. Aérer l'hiver assèche donc une salle, même sous la pluie. L'été, tout peut s'inverser.

Le troisième cas demande une condition : l'air de la salle se renouvelle peu, et la vapeur laissée par la classe est déjà partie. Sinon, l'humidité peut commencer par baisser, comme dans le dessin suivant.

### Comparer les deux salles

[![Données simulées. Deux graphiques sur 24 heures. Température : dans la salle aérée, trois chutes aux ouvertures de fenêtre, amplitude 3,5 degrés ; dans l'autre, une courbe plus régulière qui baisse la nuit, amplitude 2,7 degrés. Humidité : dans la salle peu aérée, elle monte pendant les cours et redescend le soir ; dans la salle aérée, un pic à chaque ouverture, puis une valeur plus basse, qui remonte lentement la nuit. Amplitudes de 10,9 et 11,1 points](/img/diagrams/exao-confort-pieces-courbe.svg)](pathname:///img/diagrams/exao-confort-pieces-courbe.svg)

_Données simulées : ces courbes sont calculées pour montrer la démarche. Ce ne sont pas des mesures, et un vrai relevé peut dire le contraire._

Les deux fichiers sont à télécharger, pour préparer la séance ou s'exercer au tableur : [la salle aérée (CSV)](/docs/exao/confort-pieces-aeree-simulee.csv) et [la salle peu aérée (CSV)](/docs/exao/confort-pieces-peu-aeree-simulee.csv). Ils ont la forme de `CONFORT.CSV`, avec un départ à 8 h 00 et une ligne toutes les 10 minutes pendant 24 heures.

Lire ce dessin de gauche à droite, le journal à la main. À 10 h, 12 h et 16 h, la fenêtre s'ouvre : la température de la salle aérée plonge, puis remonte en une heure environ. Pendant ce temps, l'humidité de l'autre salle grimpe à chaque cours. La nuit, les deux températures descendent ensemble : sans fenêtre à ouvrir, les salles se ressemblent.

L'humidité, elle, prend deux chemins cette nuit-là. Dans la salle aérée, elle remonte un peu : l'air refroidit, le verre rétrécit. Dans l'autre, elle commence par baisser. La vapeur laissée par la classe s'échappe peu à peu, par les fentes des portes et des fenêtres, et cet effet l'emporte sur le refroidissement. Vers 3 h, les deux effets se compensent et la courbe devient plate. À 6 h, le chauffage repart : le verre grandit, et l'humidité baisse dans les deux salles.

{/*
À COMPLÉTER, quand un relevé aura été fait : la courbe et les deux fichiers CSV, la durée, les salles, la date, l'aération pratiquée, l'écart entre les cartes côte à côte, et une interprétation d'après ce seul relevé
*/}

## Calculer pour trancher

« Ça a l'air plus stable » ne suffit pas à départager les votes. Trois nombres résument chaque courbe, avec les fonctions du tableur :

- l'**amplitude**, `=MAX(C2:C146)-MIN(C2:C146)` : c'est elle qui répond à la question ;
- la **moyenne**, `=MOYENNE(C2:C146)` : la salle est-elle plus chaude, plus humide que l'autre ?
- la **médiane**, `=MEDIANE(C2:C146)` : la moitié des mesures est au-dessous. Quelques valeurs extrêmes la changent peu, contrairement à la moyenne.

Ces formules valent pour la température de la première salle. Son humidité est en colonne D ; pour la seconde salle, prendre les colonnes J et K. Remplacer 146 par le numéro de la dernière ligne, et choisir **la même période** pour les deux salles.

### Un calcul, du début à la fin

Reprendre les courbes précédentes et [leurs deux fichiers simulés](#comparer-les-deux-salles). Imaginons aussi qu'avant le relevé, les deux cartes côte à côte différaient de 0,2, 0,3, puis 0,2 °C, et de 1 à 2 points d'humidité.

|                              | Salle aérée | Salle peu aérée | Différence |
| ---------------------------- | :---------: | :-------------: | :--------: |
| Température, amplitude (°C)  |     3,5     |       2,7       |    0,8     |
| Température, moyenne (°C)    |    18,6     |      19,0       |    0,4     |
| Température, médiane (°C)    |    18,5     |      18,9       |    0,4     |
| Humidité, amplitude (points) |    10,9     |      11,1       |    0,2     |
| Humidité relative, moyenne   |   43,0 %    |     46,8 %      | 3,8 points |
| Humidité relative, médiane   |   42,6 %    |     46,3 %      | 3,7 points |

Chaque différence se compare à ce que les cartes font déjà toutes seules :

- **Température, amplitude** : 0,8 °C de différence, alors que l'écart entre les cartes n'a varié que de 0,1 °C. La différence est huit fois plus grande : elle vient très probablement des salles. Ici, la salle aérée varie **plus**. Une réserve demeure, celle des [courants d'air](#jusquoù-croire-la-mesure).
- **Température, moyenne** : 0,4 °C, contre 0,3 °C entre les cartes. C'est trop proche pour conclure.
- **Humidité, amplitude** : 0,2 point, contre 1 point de variation entre les cartes. Impossible de désigner un gagnant.
- **Humidité, moyenne** : 3,8 points, contre 2 au plus entre les cartes. La salle peu aérée est sans doute plus humide.

Dans cet exemple, les votes « varie moins » perdent pour la température, et personne ne gagne pour l'humidité. « On ne peut pas conclure » est un vrai résultat : il dit qu'il faut mieux régler les cartes, ou mesurer plus longtemps.

## Discuter

1. Qui a gagné le vote, pour la température ? Et pour l'humidité ?
2. Combien de temps faut-il à la température pour revenir après une ouverture ? Pourquoi remonte-t-elle parfois sans chauffage ?
3. La nuit, l'humidité relative monte parfois dans une salle vide. Quelqu'un a-t-il apporté de l'eau ? Et pourquoi baisse-t-elle d'autres fois ?
4. Les moments notés « trop sec » ou « trop froid » se voient-ils sur les courbes ?
5. Une salle qui varie peu est-elle forcément plus confortable ?

<details>
<summary>Éléments de réponse</summary>

1. Cela dépend de la saison, de la météo et de la façon d'aérer. L'air qui entre rapproche la salle du dehors : plus le dehors est différent, plus la salle aérée bouge. Un résultat contraire au vote n'est pas un échec.
2. À lire sur la courbe. L'air se refroidit vite, mais les murs et les meubles restent tièdes et lui rendent de la chaleur. C'est pourquoi une ouverture courte et complète coûte souvent moins de chaleur qu'une fenêtre entrouverte toute la journée.
3. Pas forcément : si la température baisse, le verre rétrécit, et la même eau le remplit davantage. Elle baisse quand la vapeur de la journée s'échappe plus vite que le verre ne rétrécit. Pour savoir si de l'eau a été ajoutée, il faut regarder un moment où la température est revenue à la même valeur.
4. Pas toujours. Le confort dépend aussi des vêtements, de l'activité, des courants d'air et du soleil. Un mot isolé ne prouve rien ; plusieurs élèves d'accord au même moment sont un meilleur indice.
5. Non. Une salle peut rester très régulièrement trop froide. L'amplitude dit si la salle change, la moyenne dit autour de quelle valeur.

</details>

## Si ça ne marche pas

| Ce que montre l'écran | Ce qui se passe                                        | Que faire                                                                                                                                                                                                                                                 |
| --------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| « Autre fichier »     | La carte garde les mesures d'une autre activité        | Les [copier](./index.md#recuperer-les-mesures) si elles servent, puis appuyer sur **B** pour les effacer. **A** continue sans rien enregistrer                                                                                                            |
| « Reprise : 30 s »    | La carte a redémarré et reprendra seule son relevé     | Noter l'heure et laisser faire. L'écran affiche aussi « A : attendre » : un appui sur **A** arrête le compte à rebours, et la carte attend un nouvel appui pour reprendre                                                                                 |
| « Capteur muet »      | Une mesure manque ; sa case reste vide dans le fichier | Si le message reste dès le démarrage, redémarrer la carte. Sur une V1a ou une V1b, [installer le pilote du capteur](../../micropython/outils/mpremote/fichiers/bibliotheque.md#les-pilotes-des-v1a-et-v1b), ou passer par STeaMi Python, qui le fait seul |
| « 2 en attente »      | Deux lignes n'ont pas encore pu être écrites           | Attendre : la carte réessaie seule                                                                                                                                                                                                                        |
| « 1 perdue »          | Une ligne ne sera jamais écrite                        | Continuer : il manquera un point à la courbe                                                                                                                                                                                                              |
| « Sans fichier »      | Les valeurs s'affichent, mais rien ne s'enregistre     | Redémarrer la carte avant de la laisser seule                                                                                                                                                                                                             |
| « Fichier plein »     | Le relevé est terminé                                  | Débrancher, rebrancher à l'ordinateur et copier le fichier **avant** de toucher aux boutons : **B** efface tout                                                                                                                                           |

### Après une coupure de courant

Quand le courant revient, la carte attend 30 secondes, puis reprend seule son relevé dans le même fichier. Mais elle ne sait pas combien de temps elle est restée éteinte : son compteur repart d'où il s'était arrêté.

[![Deux échelles de temps, du lundi 8 h au mardi 8 h. Le courant est coupé de 18 h à 20 h. La carte compte de 0 à 10 h avant la coupure, puis de 10 à 22 h après. Mardi à 8 h, elle affiche 22 h : l'origine de la reprise 1 est lundi 10 h](/img/diagrams/exao-confort-pieces-coupure.svg)](pathname:///img/diagrams/exao-confort-pieces-coupure.svg)

Il faut donc retrouver l'heure de départ que la carte aurait eue sans cette coupure : l'**origine** de la reprise. Garder tous les nombres jusqu'à ce qu'elle soit calculée.

1. **Repérer la reprise.** Dans le fichier, une ligne vide précède chaque redémarrage, puis `reprise` passe à 1. Supposons que la première ligne de la reprise soit la ligne 80. Si celle d'avant la ligne vide est incomplète, coupée en pleine écriture, effacer ses valeurs.
2. **Calculer son origine** dans trois cases de la colonne F :
   - en `F3`, la date et l'heure d'un repère du journal, pris après la coupure et avant la suivante ;
   - en `F4`, la durée affichée à ce moment : 26 h 30 min se tape `26:30` ;
   - en `F2`, la différence, `=F3-F4`. Si elle s'affiche comme un simple nombre, lui donner le format « date et heure ».
3. **Corriger les heures.** En `E80`, écrire `=$F$2+A80/86400`, puis recopier jusqu'à la fin de cette reprise.
4. **Écarter les deux premières mesures**, prises avant que la carte soit chaude : effacer leur température et leur humidité, dans les colonnes C et D. Garder les lignes : les supprimer enlèverait aussi des mesures de l'autre salle.

Sans repère, mais si l'heure de la reprise a été notée, écrire cette heure en `F3` et `=A80/86400` en `F4`. Sans l'un ni l'autre, effacer les températures et les humidités de cette reprise : rien ne dit à quelle heure elles ont été prises.

Une deuxième coupure demande sa propre origine : recommencer plus bas, avec `F5` pour l'origine, `F6` et `F7`. Pour l'autre salle, faire de même en colonne M.

## Jusqu'où croire la mesure

- **La correction est fixe, l'échauffement non.** Il change un peu avec le chargeur et les courants d'air. La salle où l'on ouvre la fenêtre est justement celle où l'air bouge le plus, et l'essai d'une heure côte à côte, à l'abri des courants d'air, ne le montre pas.
- **La mesure vaut pour une étagère, pas pour toute la salle.** L'air est souvent plus chaud près du plafond que près du sol.
- **Une mesure toutes les 10 minutes laisse des trous.** Une ouverture de 3 minutes peut passer entre deux points, ou n'en toucher qu'un.
- **L'aération n'est pas seule en cause.** Soleil, étage, chauffage, nombre d'élèves : aucune salle n'est la copie de l'autre. Le meilleur test est de recommencer en **échangeant les rôles** : la salle aérée devient l'autre. Échanger aussi les cartes montre ce qui vient d'elles.
- **Un jour n'est pas une saison.** La réponse trouvée vaut pour cette météo. La fiche d'origine propose de mesurer deux semaines.

### Un exemple à critiquer : une salle de Toulouse {#toulouse}

La plateforme du projet SteamCity donne deux valeurs pour une même salle de classe de Toulouse : **45 %** d'humidité relative à 8 h, **68 %** à 16 h. Les élèves ont-ils ajouté de l'eau dans l'air ?

_Données d'exemple de la [plateforme SteamCity](https://github.com/steamcity/steamcity_io/tree/main/data), licence MIT. Rien n'y précise comment elles ont été obtenues._

<details>
<summary>Réponse attendue</summary>

C'est tentant, car chacun respire et transpire toute la journée. Mais il manque la température. Si elle est la même le matin et le soir, il y a bien une fois et demie plus de vapeur. Si la salle est passée d'environ 23 °C à 16 °C, la même eau suffit : c'est le verre qui a rétréci. Pour trancher, il faut relever **les deux** grandeurs ensemble, comme le fait la carte. Et deux instants ne disent rien de ce qui s'est passé entre eux.

</details>

## Pour aller plus loin

- **Aérer, mais comment ?** Dans la même salle, ouvrir en grand 10 minutes un jour, entrouvrir une heure le lendemain. Quelle façon fait le moins baisser la température ?
- **Changer de saison.** Refaire le relevé en juin. Les deux courbes d'humidité gardent-elles le même ordre ?
- **Ajouter une troisième carte**, dans un couloir ou une salle tournée vers le nord.
- **Suivre l'eau elle-même.** Le [point de rosée](../../micropython/explorer/environnement/point-de-rosee.md) ne dépend que de la vapeur présente : il ne bouge pas quand la salle se réchauffe.
- **Étudier l'échauffement de la carte** : [Calibrer la température](../../micropython/parcours/calibrer/temperature.md).
- **Passer aux murs.** Les phases 2 à 4 de la [fiche d'origine](https://wiki.labaixbidouille.com/ressources/steamcity/insulation) comparent des matériaux isolants, puis cherchent les pertes de chaleur d'un bâtiment et d'un quartier.

<details>
<summary>Voir le programme</summary>

```python file=.external/micropython-steami-sample/examples/exao/confort-pieces/main.py norun

```

</details>

**Dossier du programme** : <LienSample id="exao/confort-pieces" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il a été essayé sur une vraie carte, avec des appuis simulés.
- Le bouton convient pour essayer. Avant de comparer deux salles, régler la température de chaque carte avec Arduino, même si elle l'était déjà avec MicroPython : la carte peut chauffer autrement. `ECART_C` se [change dans le croquis](./index.md#arduino-reglages).

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/confort-pieces/confort-pieces.ino

```

<EssayerExemple id="exao/confort-pieces" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB CONFORT.CSV et y ajoute une ligne toutes les 10 minutes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/confort-pieces" langage="arduino" />.

_Adapté de la fiche [Étudier l'isolation des murs et les îlots de fraîcheur](https://wiki.labaixbidouille.com/ressources/steamcity/insulation) (phase 1) du projet SteamCity (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
