---
title: 'Où et quand y a-t-il du bruit ?'
sidebar_label: Niveau sonore
sidebar_position: 12
description: 'Écouter, parier, puis laisser la carte STeaMi relever le niveau sonore de la classe pendant une journée, ou de plusieurs lieux, et comparer la courbe au ressenti des élèves.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';
import micropython from '@site/micropython.json';

<!-- cspell:ignore releve suivi SOMMEPROD exao -->

# Où et quand y a-t-il du bruit ?

![D'un côté, une puce lit au calme ; de l'autre, deux puces tapent sur des casseroles. Entre les deux, des barres de plus en plus hautes](/img/software/exao/niveau-sonore-banniere.webp)

Fin de matinée, travail de groupe. Un élève se plaint du bruit, un autre répond que c'était pire hier, un troisième n'a rien remarqué. Qui a raison ? Impossible de trancher : chacun a entendu la même salle, mais personne n'a gardé de trace, et l'oreille s'habitue.

Une carte posée sur une étagère, elle, ne s'habitue pas. Elle note le niveau sonore du matin au soir. La classe peut alors comparer ce qu'elle a **ressenti** à ce qui a été **mesuré**, et découvrir que les deux ne racontent pas toujours la même histoire.

:::info En bref

- **Pour qui** : au collège, lire une courbe et la comparer au ressenti ; au lycée, calculer une moyenne de décibels.
- **Disciplines** : physique-chimie (signaux sonores), SVT (santé et environnement), mathématiques.
- **Durée** : 30 minutes de préparation ; une séance d'une heure pour écouter, parier, faire l'essai et ouvrir le fichier, ou une demi-heure sans le fichier ; puis, au choix, une journée de relevé dans la salle ou une séance pour comparer cinq lieux ; enfin 1 h d'exploitation.
- **Matériel** : une carte STeaMi, sans module à brancher ; un chargeur USB et son câble ; du papier ; un tableur. Une seule carte suffit pour toute la classe.

:::

:::info Aucun son n'est enregistré

La carte calcule un niveau, puis oublie le son. Son fichier ne contient que des nombres : impossible de réécouter une conversation ou de reconnaître une voix. Le dire aux élèves et aux collègues **avant** de poser la carte.

:::

:::note Une fiche à essayer avant la classe

Le programme a été essayé sur une vraie carte, mais l'activité n'a pas encore été menée avec une classe. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## D'abord, écouter

Avant de sortir la carte, demander une minute de silence, les yeux fermés. Chacun écrit ensuite tout ce qu'il a entendu : la ventilation, un pas dans le couloir, une chaise, un oiseau. Les listes sont longues, et jamais identiques.

Donner alors une note au bruit de cette minute, de **1** (très calme) à **5** (très bruyant). Les notes diffèrent aussi : c'est tout l'intérêt de mesurer.

Puis faire parier la classe, et garder les réponses au tableau :

- À quel **moment** de la journée la salle est-elle la plus bruyante ?
- Quel **lieu** de l'établissement est le plus bruyant : la cantine, la cour, le couloir ? Et le plus calme ?

Ces paris décident de la suite. « Quand ? » demande une journée au même endroit. « Où ? » demande une visite de plusieurs lieux.

## L'idée : résumer le bruit par deux nombres

Le microphone de la carte donne un niveau par seconde, en **décibels** (dB). Plus le son est fort, plus le nombre est grand. Pour situer les valeurs de la carte : une pièce calme donne environ 30 à 50 dB, une voix toute proche 70 dB ou plus. Un appareil allumé suffit à changer le calme : à côté d'un ordinateur en marche, une carte posée dans une pièce calme affichait 50 à 53 dB. Une classe silencieuse ne descend donc pas forcément à 30 dB.

Une journée de classe compte près de 30 000 secondes : c'est trop pour une courbe lisible. La carte les regroupe donc par **périodes**, et n'écrit que deux nombres pour chacune :

- le **niveau moyen**, qui décrit l'ambiance ;
- le niveau de la **seconde la plus forte**, qui trahit un événement : une chaise qui tombe, une sonnerie, un éclat de voix.

[![Dessin d'exemple. Dix barres donnent le niveau de dix secondes, autour de 50 décibels, sauf une à 64, quand une chaise tombe. La carte écrit deux nombres : 64.0, la seconde la plus forte, et 55.2, le niveau moyen. Elle oublie le son](/img/diagrams/exao-niveau-sonore-idee.svg)](pathname:///img/diagrams/exao-niveau-sonore-idee.svg)

Sur ce dessin, le niveau moyen dépasse neuf barres sur dix. Ce n'est pas une erreur : dans une moyenne de décibels, les sons forts pèsent très lourd. L'explication arrive au moment du [calcul](#calculer-une-moyenne-de-décibels).

Ces décibels sont **estimés, sans étalonnage**. Ils servent à comparer des moments ou des lieux, avec la même carte. Ils ne disent pas si un lieu respecte une norme : il faudrait un sonomètre, un appareil étalonné.

## Avant la séance : préparer la carte {#installer}

Le programme est trop gros pour le bouton **Essayer sur la carte** des autres pages. Il s'enregistre sur la carte, et démarre ensuite tout seul dès qu'elle est alimentée.

1. **Installer MicroPython {micropython.version}** ou une version plus récente (voir [Installation du firmware MicroPython](../../micropython/demarrer/installation.md)). Avec une version trop ancienne, effacer les mesures peut empêcher les capteurs de répondre.
2. **Ouvrir [le programme dans STeaMi Python](https://python.steami.cc/?exemple=exao/niveau-sonore)**, l'[éditeur en ligne](../../micropython/outils/steami-python/index.md), puis cliquer sur **Ouvrir dans un nouveau projet**. Trois fichiers arrivent dans le projet : `main.py`, `releve.py` et `suivi.py`.
3. **Choisir la période.** Elle se règle en haut de `main.py`, à la ligne `PERIODE_S`. Pour l'essai en classe, écrire `PERIODE_S = 10` : une ligne toutes les 10 secondes.
4. **Connecter la carte et cliquer sur Envoyer** (voir [Envoyer sur la carte](../../micropython/outils/steami-python/carte.md#envoyer-sur-la-carte)). Le programme remplace celui que la carte contenait.
5. **Partir d'un fichier vide.** Tenir le **bouton B**, appuyer brièvement sur **Reset**, au dos de la carte, et ne lâcher B qu'au message « Effacement ». Si le fichier contient des mesures utiles, les [récupérer](./index.md#recuperer-les-mesures) d'abord : elles sont effacées pour de bon.

La carte est prête quand l'écran affiche « Lieu 1 », un nombre qui change et « A : démarrer ».

## Premier essai : trois minutes pour faire connaissance

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/niveau-sonore) et le lancer [dans le simulateur](./index.md#simulateur).

La carte est posée au milieu de la classe. Pour l'instant, elle écoute mais n'enregistre rien. Laisser les élèves jouer un peu : parler, se taire, taper dans les mains. Le nombre suit, avec environ une seconde de retard.

Passer ensuite à un vrai petit relevé. La carte range les mesures par numéro de lieu ; ici, ces numéros servent à distinguer trois ambiances :

[![Dessin d'exemple. Le bouton A lance le relevé. Lieu 1 : la classe se tait une minute. Le bouton B passe au Lieu 2 : elle chuchote une minute. Le bouton B passe au Lieu 3 : elle discute, et le nombre affiché monte. Le bouton A met en pause](/img/diagrams/exao-niveau-sonore-essai.svg)](pathname:///img/diagrams/exao-niveau-sonore-essai.svg)

Avant de commencer, faire deviner l'écart : de combien de décibels monte-t-on entre le silence et la discussion ? Puis placer un élève près de la carte, avec un papier : il notera, sans parler, quelques-uns des nombres affichés pendant chaque minute.

1. Demander le silence, puis appuyer sur **A**. L'écran compte les secondes.
2. À « 1 min », appuyer sur **B** : « Lieu 2 » s'affiche. Tout le monde **chuchote**.
3. À « 2 min », appuyer sur **B** : « Lieu 3 ». Tout le monde **discute** normalement.
4. À « 3 min », appuyer sur **A** : « Pause ». Attendre que l'écran n'affiche plus « en attente ».

L'écran compte le temps depuis le premier appui sur **A** : il ne repart pas à zéro quand le lieu change.

Les nombres notés sur le papier donnent déjà une première réponse. Si le temps manque, s'arrêter là : l'enseignant ouvrira le fichier plus tard. Sinon, aller voir ce que la carte a gardé.

## Récupérer les mesures {#recuperer}

Ces gestes servent ici pour la première fois, et resserviront après chaque relevé.

1. **Mettre en pause.** Si l'écran affiche une durée sans « Pause », appuyer **une seule fois** sur **A** : un second appui relancerait le relevé. Attendre que l'écran n'affiche plus « en attente ».
2. **Éteindre la carte** : débrancher le câble USB, et la batterie s'il y en a une. Le bouton **Reset** ne suffit pas.
3. **La brancher à l'ordinateur.** Le programme redémarre et annonce une reprise : appuyer sur **A** pendant le décompte, pour que rien ne s'ajoute.
4. **Copier `BRUIT.CSV`** depuis le lecteur **STEAMI**, et lui donner un nom clair, avec la date et le lieu.

### Voir ce que la carte a écrit

[Ouvrir la copie dans un tableur](./index.md#ouvrir-le-fichier-dans-un-tableur). Le fichier a cette forme, avec des nombres **inventés** pour l'exemple :

```text
temps_s;reprise;lieu;niveau_db;max_db
0;0;1;;
10;0;1;45.8;49.1
20;0;1;46.3;52.0
…
61;0;2;;
71;0;2;53.9;57.2
```

| Colonne     | Ce qu'elle contient                                                              |
| ----------- | -------------------------------------------------------------------------------- |
| `temps_s`   | les secondes depuis l'appui sur **A**, pauses comprises                          |
| `reprise`   | 0, puis 1 de plus chaque fois que la carte redémarre et continue le même fichier |
| `lieu`      | le numéro affiché à l'écran                                                      |
| `niveau_db` | le niveau moyen de la période, en dB estimés                                     |
| `max_db`    | le niveau de la seconde la plus forte, en dB estimés                             |

Les lignes sans niveau, comme `0;0;1;;`, sont normales : la carte en écrit une à chaque départ et à chaque changement de lieu, pour marquer l'instant. Une ligne peut aussi rester sans niveau si le microphone a été muet pendant plus de la moitié de la période. La période coupée par un appui sur **A** ou sur **B** n'est pas gardée : ainsi, une ligne ne mélange jamais deux lieux.

### Répondre à la question

Chaque ambiance a laissé cinq ou six lignes avec un niveau. Pas besoin de calcul pour l'instant :

1. Repérer les lignes du lieu 1, et lire dans `niveau_db` la valeur autour de laquelle elles tournent.
2. Faire de même pour les lieux 2 et 3, et écrire les trois nombres au tableau.
3. Soustraire, et comparer aux paris.

Avec les nombres inventés du dessin, la classe lirait « autour de 46 dB en silence, 54 en chuchotant, 66 en discutant ». L'écart cherché serait de 66 − 46 = **20 dB**. La moyenne exacte viendra [plus loin](#calculer-une-moyenne-de-décibels).

La classe sait maintenant lire l'écran, changer de numéro et tirer une réponse du fichier. Place au vrai relevé, selon la question choisie.

## Quand ? Une journée dans la même salle {#une-journee}

Remettre `PERIODE_S = 300`, soit une ligne toutes les 5 minutes, et envoyer de nouveau le programme. Vider ensuite le fichier avec **B**, comme pendant la préparation.

### Choisir la place de la carte

[![Une salle de classe vue de côté. La carte est à plat sur une étagère, écran vers le haut, reliée à un chargeur USB, loin du vidéoprojecteur qui souffle et à distance des élèves](/img/diagrams/exao-niveau-sonore-montage.svg)](pathname:///img/diagrams/exao-niveau-sonore-montage.svg)

{/*
À COMPLÉTER : photo de la carte en place dans la classe, reliée à son chargeur USB.
*/}

Les numéros sont ceux du schéma.

1. **Poser la carte à plat**, écran vers le haut, sur une étagère ou un meuble. Ne rien poser dessus.
2. **L'éloigner de ce qui souffle ou ronronne** : vidéoprojecteur, ordinateur, ventilateur. Leur bruit couvrirait celui de la classe.
3. **Ne pas la mettre à côté d'un élève.** Une seule voix toute proche compterait plus que toute la classe au loin.
4. **La brancher à un chargeur USB**, avec le câble hors du passage. Un petit mot, « mesure en cours, ne pas débrancher », évite bien des déceptions.

Prendre la place en photo : pour comparer deux jours, il faudra remettre la carte exactement au même endroit.

### Le jour du relevé

1. Le matin, vérifier que l'écran affiche « Lieu 1 » et un nombre qui monte quand on parle.
2. Appuyer sur **A** et **noter l'heure**. La carte ne la connaît pas : elle compte les secondes depuis cet appui.
3. Tenir un **journal** sur papier, à tour de rôle. Quelques mots suffisent, mais sans eux la courbe restera muette.
4. À la fin de chaque cours, faire noter le bruit ressenti, de 1 à 5, **sans regarder l'écran**.
5. Le soir, [récupérer les mesures](#recuperer).

Un journal à recopier :

| Heure  | Ce qui se passe                 | Fenêtres | Ressenti (1 à 5) |
| :----: | ------------------------------- | -------- | :--------------: |
| 8 h 15 | appui sur **A**, début du cours | fermées  |                  |
|        |                                 |          |                  |
|        |                                 |          |                  |

Pour suivre une **semaine**, copier puis effacer le fichier chaque soir, et recommencer le lendemain à la même place.

## Où ? Cinq lieux, l'un après l'autre {#plusieurs-lieux}

Garder `PERIODE_S = 10`, vider le fichier avec **B**, puis choisir cinq lieux, par exemple la classe, le couloir, la cour, la cantine et le centre de documentation (CDI). Écrire la liste sur papier, avec un numéro pour chacun, dans l'ordre de la visite : la carte ne retient que les numéros.

Pour une comparaison juste, changer **seulement le lieu** : la même carte, la même hauteur, la même durée, et des mesures rapprochées dans le temps.

Une batterie branchée à la carte, ou une batterie externe USB, évite de l'éteindre entre deux lieux. Certaines batteries externes s'arrêtent quand l'appareil branché consomme peu : faire un essai avant la séance.

Passer d'un lieu à l'autre demande quatre gestes, toujours les mêmes :

[![Quatre étapes. Un : un appui sur A met en pause. Deux : déplacer la carte et la poser. Trois : un seul appui sur B, l'écran affiche Lieu 2. Quatre : un appui sur A reprend le relevé, puis s'éloigner](/img/diagrams/exao-niveau-sonore-lieux.svg)](pathname:///img/diagrams/exao-niveau-sonore-lieux.svg)

1. Dans le premier lieu, poser la carte, vérifier que l'écran affiche « Lieu 1 », et appuyer sur **A**. Noter l'heure et s'éloigner sans parler.
2. Après 5 minutes, passer au lieu suivant avec les quatre gestes du schéma. Se fier à une montre : l'écran, lui, compte depuis le tout premier appui sur **A**, trajets compris.
3. Dans chaque lieu, donner aussi une note de 1 à 5, avant de regarder l'écran.
4. Si possible, finir par une seconde mesure du **premier lieu**, avec un nouveau numéro. L'écart entre les deux montre ce qui change avec le moment, et non avec le lieu.
5. [Récupérer les mesures](#recuperer).

<video src="/img/software/exao/niveau-sonore-video.webm" poster="/img/software/exao/niveau-sonore-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : la carte est posée dans une classe calme. Un appui sur le bouton A démarre le relevé, autour de 40 dB, avec un pic à 62 dB quand une chaise racle. Un second appui sur A met en pause. La carte est déplacée dans la cantine, le bouton B passe au lieu 2, puis A relance le relevé, autour de 70 dB"></video>

_Le vrai programme, avec des bruits simulés et une ligne toutes les 10 secondes. Les passages marqués x8 sont accélérés._

Dans la vidéo, l'écran affiche encore « Lieu 1 » une fois la carte posée dans la cantine : le numéro ne change qu'à l'appui sur **B**. Oublier cet appui, c'est mélanger deux lieux.

Le bouton **B** ne fait qu'avancer d'un numéro. Après un appui de trop, inutile de recommencer : noter simplement le numéro affiché.

<details>
<summary>Sans batterie : débrancher la carte entre deux lieux</summary>

1. Appuyer sur **A** pour mettre en pause, et attendre que l'écran n'affiche plus « en attente ».
2. Débrancher, déplacer, rebrancher. L'écran affiche « Reprise » et un décompte de 30 secondes.
3. Pendant ce décompte, appuyer **seulement sur B** : le relevé part tout seul, dans le nouveau lieu. Un appui sur **A** l'en empêcherait.

</details>

## Lire la courbe

[Ouvrir le fichier dans un tableur](./index.md#ouvrir-le-fichier-dans-un-tableur), puis l'enregistrer **au format du tableur** (`.ods` ou `.xlsx`) : le format CSV ne garde ni les formules, ni les graphiques.

La carte a compté des secondes, mais le journal parle en heures. Il faut donc ajouter une colonne pour l'heure, et la placer à gauche des décibels : dans un nuage de points, c'est la colonne de gauche qui donne l'axe horizontal.

[![Dessin d'exemple. À gauche, la feuille de calcul : une colonne D, ajoutée pour l'heure, est calculée avec =$H$1+A2/86400 ; niveau_db passe en E et max_db en F. Les colonnes D, E et F sont à sélectionner ensemble. À droite, le graphique obtenu : l'heure en bas, et deux courbes](/img/diagrams/exao-niveau-sonore-colonnes.svg)](pathname:///img/diagrams/exao-niveau-sonore-colonnes.svg)

1. **Insérer une colonne vide avant `niveau_db`** : clic droit sur la lettre `D`, en haut de la feuille, puis insérer une colonne avant. `niveau_db` passe en E et `max_db` en F. Écrire « heure » en `D1`. Insérer aussi cette colonne pour une visite de plusieurs lieux : les formules de la suite comptent sur cette place.
2. **Écrire en `H1` l'heure de l'appui sur A**, par exemple `08:15`.
3. **Calculer l'heure de chaque ligne** : en `D2`, écrire `=$H$1+A2/86400`, recopier vers le bas et choisir le format heure. Le tableur compte le temps en jours, et un jour dure 86 400 secondes.
4. **Tracer** : sélectionner les colonnes D, E et F, puis **Insertion**, **Diagramme**, **XY (dispersion)**, et choisir **Points et lignes**.
5. **Écrire le journal sur la courbe** : cours, récréation, repas, événements.

C'est la dernière étape qui fait parler la mesure. Voici à quoi peut ressembler le résultat :

[![Données simulées. Deux courbes de 8 h 15 à 16 h. Le niveau moyen est plus haut pendant les travaux de groupe, repère 1, et bas quand la salle est vide ou pendant l'évaluation, repère 3. Au milieu du repas, repère 2, la courbe de la seconde la plus forte fait une pointe et le niveau moyen monte un peu](/img/diagrams/exao-niveau-sonore-journee.svg)](pathname:///img/diagrams/exao-niveau-sonore-journee.svg)

_Données simulées : aucune classe n'a été enregistrée._

- **Repère 1, un plateau.** Les deux courbes montent ensemble et restent hautes : tout le monde parle, longtemps. Ici, un travail de groupe.
- **Repère 2, une pointe.** Une seule période dépasse, surtout sur la courbe de la seconde la plus forte. C'est un événement bref, comme une porte qui claque dans la salle vide.
- **Repère 3, un creux.** La salle est pleine, mais calme : une évaluation. Un creux ne veut donc pas dire « personne ».

Sans le journal, rien ne distinguerait une évaluation d'une salle vide. La carte dit **combien**, le journal dit **pourquoi**.

### S'entraîner sans attendre le relevé {#donnees-simulees}

Deux fichiers permettent de préparer la séance, ou de travailler les calculs avant d'avoir ses propres mesures. Ils ont exactement la forme de `BRUIT.CSV`, mais leurs nombres sont **simulés** par un programme.

- [La journée du dessin (CSV)](/docs/exao/niveau-sonore-journee-simulee.csv) : une ligne toutes les 5 minutes, avec un départ à 8 h 15.
- [La visite de cinq lieux (CSV)](/docs/exao/niveau-sonore-lieux-simules.csv) : 5 minutes par lieu, une ligne toutes les 10 secondes. Dans l'ordre : 1, la classe ; 2, le couloir ; 3, la cour ; 4, la cantine ; 5, le CDI.

Donner le premier sans le dessin : à quelles heures la classe travaille-t-elle en groupes ? Quand une porte a-t-elle claqué ? Les élèves tracent, proposent, puis comparent avec les repères ci-dessus.

{/*
À COMPLÉTER, quand un relevé aura été fait : la courbe et le fichier CSV d'une vraie journée, avec la durée, le lieu et la date
*/}

Pour des **lieux**, une courbe n'aide pas : une barre par lieu, du plus calme au plus bruyant, se lit bien mieux. Il faut alors un seul nombre par lieu, donc une moyenne. Pour comparer un cours à un autre, c'est la même chose. Or une moyenne de décibels réserve une surprise.

## Calculer une moyenne de décibels

La classe a passé une minute à 60 dB, puis une minute à 80 dB. Quel est le niveau moyen ? Laisser répondre : presque tout le monde dira 70. La bonne réponse est **77 dB**.

### Un décibel n'est pas un centimètre

Un son transporte de l'énergie, et l'échelle des décibels a une règle surprenante : **ajouter 10 dB, c'est multiplier l'énergie par 10**.

[![Trois grilles de petits carrés, un carré pour l'énergie d'une seconde à 60 décibels. À 60 dB, 1 carré ; à 70 dB, 10 carrés ; à 80 dB, 100 carrés. Chaque passage ajoute 10 dB et multiplie l'énergie par 10](/img/diagrams/exao-niveau-sonore-decibels.svg)](pathname:///img/diagrams/exao-niveau-sonore-decibels.svg)

De 60 à 80 dB, il n'y a que 20 dB d'écart, mais **100 fois** plus d'énergie. L'oreille ne le ressent pas ainsi, et c'est l'intérêt des décibels : ils ramènent des énergies très différentes à des nombres faciles à lire.

### Partager l'énergie

Pour la moyenne, il faut donc partager l'énergie, et non les décibels. Les deux minutes ont la même durée : il suffit de comparer une seconde de chacune, **1 carré** et **100 carrés**. Cela fait 101 carrés à partager entre deux secondes, soit 50,5 carrés chacune :

[![Une grille de 1 carré à 60 décibels et une grille de 100 carrés à 80 décibels. Ces 101 carrés, partagés entre deux secondes, donnent 50,5 carrés par seconde, soit 77 décibels. 70 décibels ne feraient que 10 carrés](/img/diagrams/exao-niveau-sonore-moyenne.svg)](pathname:///img/diagrams/exao-niveau-sonore-moyenne.svg)

Le bruit d'une minute écrase presque le calme de l'autre. Voilà pourquoi, au début de la page, une seule chaise faisait monter la moyenne de dix secondes.

À retenir : entre deux périodes de même durée, la moyenne est toujours plus près de la plus bruyante.

### Laisser le tableur calculer {#formules}

Le programme de la carte fait déjà ce partage pour chaque ligne. Pour réunir **plusieurs lignes**, un cours ou un lieu, le tableur doit le refaire. Au collège, copier la formule sans l'expliquer ; au lycée, la [retrouver](#retrouver-la-formule).

**Pour un moment de la journée.** Repérer dans la colonne D la première et la dernière ligne du moment. Une ligne décrit les 5 minutes qui la **précèdent** : avec un départ à 8 h 15, le travail de groupe de 9 h 15 à 10 h occupe les lignes 15 (9 h 20) à 23 (10 h 00). La moyenne, puis la seconde la plus forte :

```text
=10*LOG10(SOMMEPROD(10^(E15:E23/10))/NB(E15:E23))
=MAX(F15:F23)
```

Avec [la journée simulée](#donnees-simulees), elles donnent 65,0 dB et 78,8 dB. Une ligne sans niveau au milieu ne gêne pas.

**Pour des lieux.** Inutile de chercher les lignes : le tableur les choisit d'après le numéro. Taper un petit tableau à droite des mesures, avec le nom des lieux en G et leur numéro en H, à partir de la ligne 5. Écrire ces deux formules en `I5` et en `J5`, puis les recopier vers le bas :

```text
=10*LOG10(SOMMEPROD((C$2:C$900=H5)*(E$2:E$900>0)*10^(E$2:E$900/10))/NB.SI.ENS(C$2:C$900;H5;E$2:E$900;">0"))
=MAX.SI.ENS(F$2:F$900;C$2:C$900;H5)
```

Trier les lieux du plus calme au plus bruyant, puis tracer les noms et les moyennes en barres :

[![Données simulées. À gauche, un petit tableau : nom, numéro du lieu, moyenne et maximum. À droite, une barre par lieu, du plus calme au plus bruyant : CDI 47,2 ; classe 57,9 ; couloir 61,6 ; cour 68,8 ; cantine 72,4](/img/diagrams/exao-niveau-sonore-barres.svg)](pathname:///img/diagrams/exao-niveau-sonore-barres.svg)

_Données simulées. [Le fichier de la visite](#donnees-simulees) redonne ces cinq moyennes et ces cinq maximums : de quoi vérifier ses formules._

### Au lycée : retrouver la formule {#retrouver-la-formule}

Les 77 dB s'obtiennent en trois étapes, et la formule du tableur suit le même chemin :

1. Passer des décibels à l'énergie, avec 10^(niveau ÷ 10) : 60 dB donne 1 000 000, et 80 dB donne 100 000 000.
2. Faire la moyenne : 50 500 000. C'est le rôle de `SOMMEPROD`, qui additionne, et de `NB`, qui compte les lignes.
3. Revenir aux décibels, avec 10 × log(énergie) : 10 × log(50 500 000) ≈ 77.

## Comparer au ressenti

Voici enfin les deux récits face à face : les notes de la classe et les nombres de la carte. Les réunir dans un tableau, une ligne par lieu ou par moment. La première ligne est un exemple **inventé** :

| Lieu ou moment | Ce qui se passait | Ressenti moyen (1 à 5) | Niveau moyen (dB estimés) | Seconde la plus forte (dB estimés) |
| -------------- | ----------------- | :--------------------: | :-----------------------: | :--------------------------------: |
| 9 h 15 à 10 h  | travail de groupe |          4,1           |           65,0            |                78,8                |
|                |                   |                        |                           |                                    |
|                |                   |                        |                           |                                    |

D'où viennent ces nombres ? Le ressenti est la moyenne ordinaire des notes données par les élèves à la fin du cours. Les deux niveaux sortent des [formules du tableur](#formules), et l'activité vient du journal.

Chaque ligne devient ensuite un point sur un graphique : le niveau moyen se lit en bas, le ressenti sur le côté. Pour l'exemple, avancer jusqu'à 65, puis monter jusqu'à 4,1 : c'est le point vert. Placer les autres. Montent-ils ensemble ?

[![Dessin, et non une mesure. Le point vert de l'exemple, 65,0 dB et 4,1 de ressenti, suit la tendance : la plupart des points montent ensemble. Deux s'écartent. Repère 1 : gênant avec peu de décibels, comme un robinet qui goutte pendant une évaluation. Repère 2 : fort mais bien vécu, comme une chorale](/img/diagrams/exao-niveau-sonore-ressenti.svg)](pathname:///img/diagrams/exao-niveau-sonore-ressenti.svg)

_Allure attendue, dessin._

Les points les plus intéressants sont ceux qui **s'écartent** des autres. Ni l'élève ni la carte ne se trompent : le niveau sonore n'est qu'une partie de ce qui rend un bruit gênant.

Revenir alors aux trois élèves du début. « C'était pire hier » : la carte peut trancher, à condition d'avoir relevé les deux jours, à la même place et pour la même activité. Elle ne dira pas, en revanche, que le premier a tort de se plaindre, ni que le troisième aurait dû remarquer quelque chose. Mesurer ne met pas fin à la discussion : la classe sait maintenant de quoi elle parle.

### Un exemple à critiquer : La Rochelle {#la-rochelle}

La plateforme du projet SteamCity montre à quoi peut ressembler une telle comparaison dans une ville. Voici quatre lieux de son expérience de La Rochelle, « Whisper walls » :

| Heure  | Lieu                               | Niveau (dB) | Tranquillité (0 à 10) |
| ------ | ---------------------------------- | :---------: | :-------------------: |
| 8 h 00 | quartier résidentiel calme         |    42,5     |           –           |
| 8 h 30 | avenue principale, heure de pointe |    65,8     |           –           |
| 9 h 00 | parc urbain                        |    38,2     |          8,5          |
| 9 h 30 | zone commerciale                   |    58,7     |          4,2          |

_Données d'exemple de la [plateforme SteamCity](https://github.com/steamcity/steamcity_io/tree/main/data), licence MIT. Rien n'y précise comment elles ont été obtenues : s'en servir pour raisonner, pas pour décrire la ville._

Attention au sens de la note : ici, 10 veut dire très tranquille. C'est l'inverse de l'échelle de la classe, où 5 veut dire très bruyant.

1. Le parc est noté plus tranquille que la zone commerciale. Les décibels sont-ils d'accord ?
2. Peut-on dire que l'avenue est **toujours** plus bruyante que le parc ?
3. Que faudrait-il ajouter à ce tableau pour en être plus sûr ?

<details>
<summary>Réponses attendues</summary>

1. Oui : 38,2 dB contre 58,7 dB. Mais deux lieux notés ne font pas une tendance.
2. Non. Chaque lieu n'a qu'une seule valeur, prise à une heure différente. L'avenue est mesurée à l'heure de pointe, le parc une demi-heure plus tard : le lieu et le moment changent ensemble.
3. Une note pour chaque lieu, plusieurs passages, et des lieux mesurés à la même heure, ou dans un autre ordre le lendemain. La durée de chaque mesure et l'appareil utilisé manquent aussi.

</details>

### Questions pour la classe

1. Qui a gagné les paris ?
2. Un lieu peut-il avoir une seconde très forte et un niveau moyen faible ?
3. Deux lieux ont le même niveau moyen, mais l'un paraît plus gênant. Comment l'expliquer ?
4. Une seule journée suffit-elle pour dire que la salle est plus bruyante l'après-midi ?
5. Que changer pour réduire le bruit, et comment vérifier que cela marche ?

<details>
<summary>Réponses attendues</summary>

1. La réponse dépend du relevé. Citer les valeurs, et s'aider du journal pour expliquer les maximums.
2. Oui, avec un bruit bref dans une salle vide. Il fait tout de même monter la moyenne : par le calcul, une seule seconde à 80 dB dans 5 minutes à 40 dB donne environ 55 dB. C'est loin des 80 dB de la seconde, mais loin aussi du calme réel.
3. Un bruit imprévisible, aigu, ou qui empêche de suivre une conversation gêne davantage. L'activité en cours et la fatigue comptent aussi.
4. Non. Une évaluation, une sortie ou des travaux suffisent à la rendre particulière. Répéter le relevé plusieurs jours, à la même place, et voir si l'écart se retrouve.
5. Par exemple des patins sous les chaises, une porte fermée, une règle de parole pendant les travaux de groupe. Refaire le relevé avant et après, à la même place, à la même heure et pour la même activité.

</details>

## Si ça ne marche pas

| Ce que montre l'écran                  | Ce qui se passe                                         | Que faire                                                                                                                                                                                          |
| -------------------------------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| « A : démarrer »                       | La carte écoute, mais n'enregistre pas                  | Appuyer sur **A**                                                                                                                                                                                  |
| « Pause 25 min »                       | Un appui sur **A** a suspendu le relevé, le temps court | Appuyer sur **A** : l'heure de départ reste bonne                                                                                                                                                  |
| « Reprise : 30 s » et « A : attendre » | Le courant a été coupé, la carte a redémarré            | Ne rien toucher : le relevé repart seul à la fin du décompte. Noter l'heure. Un appui sur **A** annule ce départ ; l'écran affiche alors « A : démarrer », et il faut appuyer de nouveau sur **A** |
| « 2 en attente »                       | Deux lignes ne sont pas encore écrites                  | Attendre : la carte essaie de nouveau toute seule                                                                                                                                                  |
| « 3 perdues »                          | Trois lignes manquent dans le fichier                   | Continuer, et le noter dans le journal                                                                                                                                                             |
| « micro muet »                         | Le microphone ne répond pas                             | Attendre : un nouvel essai a lieu toutes les 5 secondes. Sinon, éteindre puis rallumer la carte                                                                                                    |
| « Non enregistré »                     | Le niveau s'affiche, mais rien ne va dans le fichier    | Redémarrer la carte avant de la laisser seule                                                                                                                                                      |
| « Autre fichier »                      | La carte garde les mesures d'une autre activité         | Les [copier](./index.md#recuperer-les-mesures), redémarrer, puis appuyer sur **B** pour les effacer                                                                                                |
| « Fichier plein »                      | Il n'y a plus de place                                  | Copier le fichier, puis l'effacer en tenant **B** au démarrage                                                                                                                                     |

{/*
À COMPLÉTER : photo de l'écran pendant le relevé (« Lieu 1 », un niveau, la durée).
*/}

**La place.** D'après la taille d'une ligne, le fichier peut contenir environ 60 heures de relevé à une ligne toutes les 5 minutes, et environ 2 heures à une ligne toutes les 10 secondes, tous lieux compris. C'est un calcul : prévoir une marge, et copier les mesures chaque soir. Pendant un long relevé, la carte ne peut pas servir à une autre activité, car elle ne garde qu'un seul fichier.

{/*
À COMPLÉTER : durée du plus long relevé réellement fait avec ce programme.
*/}

<details>
<summary>Le courant a été coupé pendant la journée : remettre les heures justes</summary>

La carte ne sait pas combien de temps elle est restée éteinte. Dans le tableur, les heures qui suivent la coupure sont donc trop petites. Pour les corriger :

1. Écrire en `H2` l'heure de la reprise.
2. Trouver la première ligne où `reprise` a augmenté, par exemple la ligne 50. Une ligne vide la précède souvent : c'est normal.
3. Dans cette ligne, en `D50`, écrire `=$H$2+(A50-$A$50)/86400`, puis recopier vers le bas.

</details>

## Jusqu'où croire la mesure

- **Un écart est plus sûr qu'une valeur.** L'écart entre cette carte et un sonomètre n'est pas connu : écrire « 8 dB de plus que dans le couloir » plutôt que « 64 dB ». Ne pas comparer à un seuil réglementaire.
- **Deux cartes ne sont pas forcément d'accord.** Pour en utiliser plusieurs, les poser d'abord côte à côte et noter leur écart.
- **La carte n'entend pas comme l'oreille.** L'oreille est moins sensible aux sons graves ; la carte ne corrige pas cette différence. Une ventilation peut donc donner un niveau élevé sans paraître forte.
- **L'étendue est limitée**, d'environ 30 à 100 dB. En dessous, le microphone mesure surtout son propre bruit. Au-dessus, la valeur n'augmente plus.
- **Un claquement très bref paraît moins fort qu'il ne l'est.** La carte fait la moyenne sur une seconde entière.
- **La carte écoute moins bien pendant qu'elle écrit.** Le son qui arrive à ce moment n'est compté qu'en partie. Cela pèse davantage avec une ligne toutes les 10 secondes.
- **Des lieux visités l'un après l'autre** ne sont pas mesurés au même moment. Refaire la visite un autre jour, dans un autre ordre.

## Pour aller plus loin

- **Agir, puis vérifier.** Choisir une idée de la classe pour réduire le bruit, l'appliquer une semaine, et refaire le relevé. [Quel matériau arrête le mieux le bruit ?](../../micropython/projets/instruments/isolant-phonique.md) aide à comparer des isolants avec la même carte.
- **Dessiner une carte du bruit.** Colorier un plan de l'établissement d'après le ressenti, puis un second d'après les mesures, et les poser côte à côte. La fiche [Cartographier le son du quartier](https://wiki.labaixbidouille.com/ressources/steamcity/sound-squad) étend l'idée à la ville.
- **Relier bruit et bien-être.** Dans la fiche [Mesurer le bruit dans la classe](https://wiki.labaixbidouille.com/ressources/steamcity/decibel-detective), chaque élève tient pendant une semaine un journal de bord : concentration, fatigue, stress.
- **Voir le niveau en direct.** Le [sonomètre](../../micropython/projets/instruments/sound-meter.md) l'affiche sur une jauge, sans rien enregistrer. [Le niveau sonore](../../micropython/explorer/son/microphone/niveau.md) explique comment la carte estime les décibels.

## Le programme

Inutile de le lire pour faire l'activité. Pour les curieux, la moyenne d'énergie se trouve dans `ecouter()` et `ecrire_niveau()`.

<details>
<summary>Voir le programme</summary>

```python file=.external/micropython-steami-sample/examples/exao/niveau-sonore/main.py norun

```

</details>

**Dossier du programme** : <LienSample id="exao/niveau-sonore" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il a été essayé sur une vraie carte, avec des appuis simulés.
- Le bouton convient au relevé d'une journée, avec une ligne toutes les 5 minutes. Le premier essai et la visite de plusieurs lieux demandent `PERIODE_S = 10` : [modifier ce réglage](./index.md#arduino-reglages) dans le croquis.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/niveau-sonore/niveau-sonore.ino

```

<EssayerExemple id="exao/niveau-sonore" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB BRUIT.CSV et y ajoute une ligne toutes les 5 minutes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/niveau-sonore" langage="arduino" />.

_Adapté des fiches [Mesurer le bruit dans la classe](https://wiki.labaixbidouille.com/ressources/steamcity/decibel-detective) et [Cartographier le son du quartier](https://wiki.labaixbidouille.com/ressources/steamcity/sound-squad) du projet SteamCity (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Ces fiches prévoient une semaine de relevé, dans la classe ou dans chaque lieu ; le protocole est ici plus court._
