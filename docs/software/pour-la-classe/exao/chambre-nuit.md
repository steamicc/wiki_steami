---
title: 'Que se passe-t-il dans une chambre pendant la nuit ?'
sidebar_label: Chambre la nuit
sidebar_position: 14
description: 'Laisser la carte STeaMi veiller une nuit : lumière, niveau sonore, température et humidité, sans enregistrer aucun son, puis raconter la nuit à partir des courbes et d’un journal sur papier.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';
import micropython from '@site/micropython.json';

<!-- cspell:ignore Jacdac jacdac KittenBot exao releve lumiere humidite agitation -->

# Que se passe-t-il dans une chambre pendant la nuit ?

![La nuit, une puce dort ; par la fenêtre, un camion passe, phares allumés. Sur une étagère, une autre puce veille et prend des notes](/img/software/exao/chambre-nuit-banniere.webp)

Lundi, première heure. Les réponses à « bien dormi ? » fusent : « un camion m'a réveillé », « il faisait trop chaud », « moi, rien entendu ». Un camion à quelle heure ? Combien de degrés ? Personne ne sait. C'est normal : dans une chambre, la nuit, il n'y a pas de témoin. La seule personne présente dormait.

[![Une chambre la nuit, avec une personne endormie. Autour d'elle, quatre questions : une lumière dehors, un bruit, l'air plus chaud près du radiateur, une porte qui s'ouvre](/img/diagrams/exao-chambre-nuit-question.svg)](pathname:///img/diagrams/exao-chambre-nuit-question.svg)

La carte peut jouer ce rôle de témoin. Posée sur un meuble, elle suit la lumière, le bruit, la température et l'humidité jusqu'au matin. Reste à faire parler ses courbes, et à découvrir ce qu'elles ne disent pas : la carte observe **la chambre**, pas le sommeil.

:::info En bref

- **Pour qui** : au collège, lire une courbe et la relier à des événements ; au lycée, calculer sur des données réelles et discuter leurs limites.
- **Disciplines** : SVT, physique-chimie (signaux sonores, température), mathématiques (moyenne, médiane, graphiques).
- **Durée** : une séance de 1 h pour prévoir et jouer une fausse nuit ; une vraie nuit de relevé ; une séance de 1 h pour l'exploiter.
- **Matériel** : une carte STeaMi, le module Light Sensor (capteur de lumière) du kit Jacdac A de KittenBot et son câble, un chargeur USB et son câble, un carton rigide, un thermomètre, du papier, une lampe de poche, un tableur. Un seul montage suffit pour la classe.
- **En option** : une seconde carte, pour compter [les mouvements du bras](#agitation).

:::

<video src="/img/software/exao/chambre-nuit-video.webm" poster="/img/software/exao/chambre-nuit-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : une nuit accélérée. Le soir, un appui sur le bouton A démarre le relevé, puis la page devient noire et le relevé continue. La lampe s'éteint, la température baisse. À 3 h, la lumière et le bruit du couloir font une bosse sur les courbes. Le matin, la lumière remonte ; un appui sur le bouton B rallume la page"></video>

_Le vrai programme, avec une nuit simulée et accélérée._

:::note Une fiche à essayer avant la classe

Le programme a fait une nuit entière sur une vraie carte, dans [un bureau vide](#vrai-releve), mais pas encore dans une chambre. La nuit donnée en exemple est simulée. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## Avant tout : mesurer chez quelqu'un {#avant-tout}

Une chambre est un lieu privé. Avant de parler de capteurs, expliquer ce qui sera gardé, et ce qui ne le sera pas.

[![Trois cadres. La carte entend, puis oublie : elle garde un nombre par seconde et jette le son. Le fichier garde une ligne de nombres toutes les 2 minutes, sans voix, sans image, sans nom et sans heure. Le journal de sommeil est sur papier et reste à la maison](/img/diagrams/exao-chambre-nuit-garde.svg)](pathname:///img/diagrams/exao-chambre-nuit-garde.svg)

- **Aucun son n'est enregistré.** La carte calcule un niveau, puis oublie le son. Le fichier ne permet ni de réécouter une conversation, ni de reconnaître une voix.
- **Les parents donnent leur autorisation**, par écrit, avant le relevé. Les autres personnes qui dorment dans la chambre sont prévenues et d'accord.
- **Personne n'est obligé.** Un refus n'a pas à être expliqué, et tout le monde n'a pas une chambre à soi. Le relevé peut se faire chez un adulte volontaire, ou dans la salle de classe vide : la nuit d'un bâtiment réserve aussi des surprises.
- **Le journal de sommeil est personnel.** Il est sur papier et reste à la maison. Il n'est ni ramassé, ni affiché, ni comparé à celui d'un autre.
- **La classe travaille avec une fiche à part.** Le volontaire, de préférence un adulte, y recopie les seuls événements qu'il accepte de partager : au minimum l'heure de l'appui sur **A** et celle de la lampe éteinte. Même sans nom, une courbe laisse deviner une heure de coucher. Un élève qui a mesuré sa propre chambre lit donc sa courbe chez lui, avec son journal, et la classe étudie une autre nuit.
- **Ce n'est pas un examen du sommeil.** Rien, dans ces mesures, ne dit si quelqu'un dort bien ou mal. Si un élève confie une difficulté, l'écouter à part, et l'orienter vers l'infirmerie scolaire ou sa famille.

<details>
<summary>Un texte d'autorisation à adapter</summary>

> Dans le cadre du cours de …, la classe étudie ce qui se passe dans une pièce pendant la nuit. Une petite carte électronique, posée sur un meuble, relèvera pendant une nuit la lumière, le niveau sonore, la température et l'humidité. **Elle n'enregistre aucun son et ne prend aucune image** : seulement des nombres. L'élève pourra noter sur une feuille ses heures de coucher et de lever ; cette feuille reste à la maison.
>
> Le fichier de nombres sera lu par … (l'enseignant, la classe), sans nom, puis effacé le … Il peut laisser deviner une heure de coucher ou de lever. Il peut être retiré à tout moment. Les autres personnes qui dorment dans la chambre sont d'accord.
>
> La participation est libre, et un refus n'a aucune conséquence.
>
> J'autorise / je n'autorise pas le relevé dans la chambre de mon enfant.
>
> Facultatif, à accepter à part. Une seconde carte sera portée au poignet pendant la nuit, et comptera les mouvements du bras. Elle fonctionne sur une petite batterie, sans câble, dans un boîtier fermé. Son bracelet s'ouvre si l'on tire dessus, et peut être retiré à tout moment. Elle ne mesure ni le sommeil ni la santé. Ses nombres seront lus, puis effacés, comme les autres.
>
> J'autorise / je n'autorise pas le port de ce bracelet.
>
> Date et signature :

La partie sur le bracelet est à retirer pour l'instant : [il ne se porte pas encore la nuit](#agitation).

</details>

## Écouter, puis prévoir

Aucun matériel pour commencer, seulement **une minute les yeux fermés**, en silence. Chaque élève écoute, puis écrit tout ce qu'il a remarqué : la ventilation, un pas dans le couloir, la lumière qui passe à travers les paupières.

Comparer les listes. Elles diffèrent, et pourtant tout le monde était au même endroit. Demander alors : quel bruit a duré ? Lequel n'a duré qu'un instant ? À quel moment exact ? Pour répondre, il faudrait quelqu'un qui note tout le temps, de la même façon.

Chaque élève trace ensuite trois axes vides, de 22 h à 8 h, et dessine **sa prévision** pour une chambre ordinaire : la lumière, le bruit, la température. À quelle heure la chambre est-elle la plus calme ? La plus fraîche ? Garder ces dessins pour la fin.

## L'idée : résumer deux minutes en une ligne {#idee}

La carte mesure sans arrêt, mais elle n'écrit qu'une ligne toutes les 2 minutes. Une nuit de dix heures tient ainsi en 300 lignes environ. Chaque ligne est donc un **résumé**.

La température et l'humidité changent lentement : le fichier garde simplement leur dernière valeur. La lumière est lue toutes les 5 secondes, et le fichier garde la moyenne des lectures. Le bruit est plus délicat : une moyenne seule cacherait beaucoup de choses. Voici deux périodes très différentes.

[![Deux graphiques du niveau sonore sur 2 minutes. À gauche, 119 secondes à 35 dB et une seule à 70 dB. À droite, un bruit régulier de 49 dB. La moyenne vaut 49 dB dans les deux cas, mais le maximum vaut 70 dB à gauche et 49 dB à droite](/img/diagrams/exao-chambre-nuit-moyenne-max.svg)](pathname:///img/diagrams/exao-chambre-nuit-moyenne-max.svg)

_Un exemple calculé, pas un relevé._

Une porte qui claque et un ventilateur donnent la même moyenne ! Le programme écrit donc deux nombres :

- `niveau_db`, le niveau moyen des 2 minutes ;
- `max_db`, le niveau de la seconde la plus forte.

Très éloignés l'un de l'autre, ils signalent un bruit **bref**. Presque égaux, ils décrivent un bruit **régulier**. Cette seule comparaison permettra de lire une grande partie de la nuit.

Pourquoi 49 dB à gauche, et pas une valeur proche de 35 ? La carte moyenne l'**énergie** du son. Une seconde à 70 dB apporte environ 3 000 fois plus d'énergie qu'une seconde à 35 dB : à elle seule, elle pèse plus que les 119 autres.

## Préparer la carte {#preparer}

Le programme est trop gros pour le bouton **Essayer sur la carte** des autres pages. Il s'enregistre sur la carte, puis démarre seul dès qu'elle est alimentée.

```python file=.external/micropython-steami-sample/examples/exao/chambre-nuit/main.py norun

```

1. Installer le firmware MicroPython {micropython.version} (voir [Installation du firmware MicroPython](../../micropython/demarrer/installation.md)). Avec une version trop ancienne, effacer les mesures peut empêcher les capteurs de répondre.
2. Brancher le Light Sensor sur le connecteur [Jacdac](../../micropython/parcours/jacdac/index.md#brancher) de la carte, avec son câble.
3. Ouvrir [le programme dans STeaMi Python](https://python.steami.cc/?exemple=exao/chambre-nuit), puis cliquer sur **Ouvrir dans un nouveau projet**.
4. Pour la fausse nuit, écrire `PERIODE_S = 10` à la place de `PERIODE_S = 120`, en haut de `main.py`.
5. Connecter la carte et cliquer sur **Envoyer** (voir [Envoyer sur la carte](../../micropython/outils/steami-python/carte.md#envoyer-sur-la-carte)). L'éditeur installe en même temps `jacdac`, la bibliothèque qui permet à la carte de parler au module.

Le grand nombre de l'écran est la lumière. Couvrir le module avec la main et **attendre 5 secondes** : il descend. La carte ne lit la lumière que toutes les 5 secondes, un geste rapide peut donc passer inaperçu. Parler ensuite : les dB montent en une seconde environ.

Sous 1 %, la lumière s'affiche avec quatre décimales, par exemple `0.0320`. Elles servent à voir une très faible lumière, qui se lirait sinon `0.0`.

:::warning Un seul fichier de mesures sur la carte

Si l'écran affiche « Autre fichier », la carte contient les mesures d'une autre activité. Les [récupérer](./index.md#recuperer-les-mesures) avant d'appuyer sur **B**, qui les efface pour de bon.

:::

## Premier essai : une nuit de 6 minutes {#fausse-nuit}

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/chambre-nuit) et le lancer [dans le simulateur](./index.md#simulateur).

Avant de confier une vraie nuit à la carte, en jouer une fausse. Un petit groupe la prépare en secret et la joue à l'écart, avec un adulte. Le reste de la classe devra la raconter d'après la courbe.

[![Six cases d'une minute. Le coucher : lampe allumée, voix basses. Silence, lampe éteinte. Un choc : un livre tombe deux fois. Des pas, sans parler. Une lampe de poche allumée 10 secondes. Le lever : lampe allumée, bruit de chaises. Un élève note le moment de chaque événement](/img/diagrams/exao-chambre-nuit-essai.svg)](pathname:///img/diagrams/exao-chambre-nuit-essai.svg)

1. Fermer les volets, et poser la carte et le module au milieu de la scène.
2. Partir d'un fichier vide : tenir **B**, appuyer brièvement sur **Reset**, au dos de la carte, et ne lâcher **B** qu'au message « Effacement ».
3. Appuyer sur **A** et déclencher un chronomètre au même instant.
4. Jouer les six scènes, dans l'ordre choisi par le groupe. Laisser tomber le livre **deux fois**, à quelques secondes d'intervalle : un bruit très bref peut échapper à la carte pendant qu'elle écrit une ligne. Un élève note le moment de chaque événement : c'est **le journal**.
5. Au bout de 30 secondes, l'écran devient noir. Ce n'est pas une panne : la carte évite d'éclairer la chambre. Un appui sur **B** rallume l'écran 30 secondes.
6. À la fin, rallumer l'écran avec **B**, puis appuyer sur **A** pour mettre en pause. [Récupérer le fichier](./index.md#recuperer-les-mesures), sans oublier d'appuyer sur **A** quand la carte rebranchée annonce « Reprise » : sinon, le relevé repart. Puis [ouvrir la copie dans le tableur](./index.md#ouvrir-le-fichier-dans-un-tableur).

Tracer `lumiere_pct`, puis `max_db`, en fonction de `temps_s`, et laisser la classe enquêter. Quand la lampe s'est-elle éteinte ? Où est le livre ? Puis seulement ouvrir le journal.

En général, tout ne se devine pas. Un choc se voit, mais livre ou porte ? La courbe dit **quand** et **combien**, le journal dit **quoi**. Voilà pourquoi la vraie nuit aura, elle aussi, son journal.

### Un exemple à raconter {#exemple-fausse-nuit}

Pour s'exercer avant de jouer la scène, voici ce que la carte pourrait écrire. Les nombres sont **simulés**.

[![Courbes simulées sur 360 secondes. La lumière est à 2,4 % la première et la dernière minute, nulle entre les deux, sauf une petite pointe vers 270 secondes. Le son commence autour de 51 dB, tombe à 34 dB, fait deux pointes au-dessus de 70 dB vers 140 et 160 secondes, un petit plateau à 41 dB entre 180 et 240 secondes, puis remonte à 57 dB à la fin](/img/diagrams/exao-chambre-nuit-6-minutes.svg)](pathname:///img/diagrams/exao-chambre-nuit-6-minutes.svg)

[Télécharger cette fausse nuit (CSV)](/docs/exao/chambre-nuit-6-minutes-simulee.csv) : 37 lignes, une toutes les 10 secondes.

<details>
<summary>Le journal de cet exemple</summary>

| Temps       | Événement                           | Ce qu'on voit                                                                                          |
| ----------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 0 à 60 s    | coucher, lampe allumée, voix basses | lumière à 2,4 %, son autour de 51 dB                                                                   |
| 60 à 120 s  | silence                             | tout tombe                                                                                             |
| 120 à 180 s | un livre tombe deux fois            | deux pointes, aux lignes 140 et 160                                                                    |
| 180 à 240 s | des pas                             | un petit plateau, sans pointe                                                                          |
| 240 à 300 s | une lampe de poche, 10 secondes     | une seule ligne à 1,1 %, moitié moins que la lampe : elle n'a pas été allumée pendant toute la période |
| 300 à 360 s | lever, lampe allumée, chaises       | lumière et son remontent ensemble                                                                      |

</details>

{/*
À COMPLÉTER, quand une classe l'aura jouée : la vraie courbe, avec son journal ; vérifier que les pas et la lampe de poche se voient
*/}

## Avant que la carte quitte la classe {#avant-le-depart}

Il n'y aura pas d'ordinateur dans la chambre. Tout ce qui touche au programme se règle donc maintenant.

[![Trois cadres. En classe, avec un ordinateur : une ligne toutes les 2 minutes, fichier vidé, température réglée, écran vérifié. Dans la chambre, sans ordinateur : poser, brancher, cacher ; A le soir ; B, puis A au matin ; débrancher. De retour en classe : copier le fichier, l'effacer, tracer les courbes, les lire avec la fiche](/img/diagrams/exao-chambre-nuit-lieux.svg)](pathname:///img/diagrams/exao-chambre-nuit-lieux.svg)

1. **Remettre `PERIODE_S = 120`** en haut du programme, et cliquer sur **Envoyer**. Avec une ligne toutes les 10 secondes, le fichier serait plein en un peu plus d'une heure.
2. **Vider le fichier** de la fausse nuit, une fois copié, avec **B** et **Reset** comme à l'essai.
3. **Régler la température**, comme expliqué juste après.
4. **Vérifier l'écran.** Il doit afficher « Chambre », une valeur pour chaque mesure et « A : démarrer ». S'il annonce « Reprise » ou compte déjà les minutes, le fichier n'est pas vide : recommencer l'étape 2.
5. **Débrancher sans appuyer sur A.** Un relevé commencé en classe reprendrait tout seul dans la chambre, dès le branchement.

### Régler la température

La carte chauffe, et son capteur indique plus que l'air. Le programme retire donc un écart, `ECART_C`, de 4,7 °C au départ. La bonne valeur dépend de la carte :

1. Poser le carton debout devant la carte, comme il le sera dans la chambre, et un thermomètre à côté. Attendre une dizaine de minutes, le temps que la carte chauffe.
2. Calculer : température affichée − température du thermomètre.
3. Ajouter cette différence à `ECART_C`, en haut du programme, et cliquer de nouveau sur **Envoyer**. Si la carte affiche 0,5 °C de trop, `4.7` devient `5.2`. Si elle affiche 0,5 °C de moins, `4.7` devient `4.2`.

L'humidité est recalculée avec ce réglage : elle en profite aussi.

## Installer la carte dans la chambre {#installer}

[![Une chambre la nuit et, en grand, le dessus du meuble. Le lit est laissé libre. La carte est debout sur un meuble, sans rien dessus ni contre elle. Un carton debout arrête la lueur de son écran avant le lit. Le Light Sensor est posé de l'autre côté, loin de l'écran, face à la pièce. Le chargeur USB est dans une prise loin du lit](/img/diagrams/exao-chambre-nuit-montage.svg)](pathname:///img/diagrams/exao-chambre-nuit-montage.svg)

{/*
À COMPLÉTER : photo du montage dans une vraie chambre, sans personne et sans objet personnel visible
*/}

:::danger Rien d'électrique dans le lit

La carte, son chargeur et, s'il y en a une, sa batterie restent **hors du lit**, sur un support stable. Ne rien poser dessus et ne pas les couvrir : la carte chauffe un peu. Faire passer le câble là où personne ne marche la nuit. L'installation se fait avec un adulte de la maison. Le [bracelet](#agitation), facultatif, a ses propres règles, et ne se porte pas encore la nuit.

:::

Quatre gestes, sans ordinateur :

1. **Poser la carte sur un meuble**, et la brancher à son chargeur. Le programme démarre seul.
2. **Brancher le Light Sensor**, s'il a été retiré pour le transport.
3. **Placer un carton debout** entre la carte et le lit, sans enfermer la carte. Même quand la page est noire, l'écran garde une lueur, et une LED bleue s'allume à chaque écriture.
4. **Éloigner le Light Sensor** de l'écran et de la LED, autant que le câble le permet, et le tourner vers la pièce. Ne plus y toucher : ses mesures ne se comparent que s'il reste immobile.

{/*
À VÉRIFIER : au banc, le début du jour se voit bien, mais le module envoie des éclairs de cause inconnue. Essayer le module seul, puis une veilleuse. Vérifier aussi que le module n'a pas de LED allumée en permanence, et la longueur du câble.
*/}

## La nuit du relevé {#releve}

Allumer la carte **une dizaine de minutes avant de se coucher**. Tant qu'elle n'est pas chaude, la température est trop basse et l'humidité trop haute.

[![Cinq écrans. Au coucher : les mesures et le message A : démarrer. Pendant 30 secondes : les mesures et la durée. Toute la nuit : une page noire. Au lever : un appui sur B rallume la page. Pour arrêter : un appui sur A, et l'écran propose A : reprendre](/img/diagrams/exao-chambre-nuit-ecrans.svg)](pathname:///img/diagrams/exao-chambre-nuit-ecrans.svg)

{/*
À COMPLÉTER : photo de l'écran avant le départ, et de la lueur de la page noire derrière son carton
*/}

### Le soir

1. Appuyer sur **A** et **noter l'heure** sur le journal. La carte ne la connaît pas : elle compte les secondes depuis cet appui.
2. Lire l'écran pendant les 30 secondes où il reste allumé. S'il signale un problème, le régler tout de suite : pendant la nuit, une panne ne rallume pas la page.
3. Éteindre la lampe, noter l'heure, et oublier la carte. Si l'envie de la consulter est trop forte, c'est **B** qui rallume la page, sans rien changer au relevé.

### Au matin, dans la chambre

1. Noter l'heure du lever, puis appuyer sur **B** pour rallumer la page. Lire la durée et les messages éventuels, puis appuyer sur **A** pour mettre en pause : l'écran affiche « A : reprendre ».
2. Attendre qu'il n'y ait plus de ligne « en attente », puis débrancher le câble, et la batterie s'il y en a une.
3. Recopier sur la fiche à part les événements que l'on accepte de partager. Le journal, lui, reste à la maison.

### De retour devant l'ordinateur

1. Brancher la carte. Appuyer sur **A** pendant le décompte de 30 secondes, pour que rien ne s'ajoute.
2. Copier `CHAMBRE.CSV` depuis le lecteur **STEAMI**. Si la nuit est celle d'un élève, c'est lui qui fait la copie et qui l'emporte.
3. Avant de prêter la carte, **effacer le fichier** avec **B** et **Reset**. La nuit de quelqu'un ne doit pas passer à l'élève suivant.

### Le journal, sur papier

Quelques lignes suffisent. Ne pas regarder l'heure à chaque réveil : « au milieu de la nuit » est une réponse acceptable, et une lampe rallumée pour lire l'heure se verrait sur la courbe.

| Moment                            | Heure | Remarque (facultative)   |
| --------------------------------- | ----- | ------------------------ |
| Appui sur **A**                   |       |                          |
| Coucher, puis lampe éteinte       |       |                          |
| Réveils dont on se souvient       |       |                          |
| Bruits ou lumières remarqués      |       |                          |
| Lever                             |       |                          |
| Fenêtre, volets, porte, chauffage |       | ouverts, fermés, allumé… |

## Lire la nuit {#lire}

Voici une nuit **simulée** : un programme en a calculé tous les nombres, personne n'a été mesuré. Elle sert à s'entraîner, à apprendre où regarder. Pour la vraie nuit, tracer d'abord les courbes avec les heures (voir [Des secondes à l'heure](#heures)), puis refaire cette lecture.

[![Nuit simulée, de 22 h à 8 h. Quatre bandes : lumière, son, température, humidité, puis la fiche partagée. Un, vers 22 h 40 : la lampe s'éteint, la lumière tombe à zéro et le son passe de 46 à 33 dB environ. Deux, à 0 h 36 : un pic isolé du maximum sonore à 62 dB, rien sur la fiche. Trois, vers 3 h 15 : un peu de lumière et de son, la fiche dit levé, verre d'eau. Quatre, vers 6 h : le son moyen monte à 38 dB et reste régulier, la température remonte. Cinq, vers 7 h 24 : le lever, le son remonte, et l'humidité baisse quand la fenêtre s'ouvre sur l'air froid du matin](/img/diagrams/exao-chambre-nuit-courbe.svg)](pathname:///img/diagrams/exao-chambre-nuit-courbe.svg)

_Données simulées._ [Télécharger cette nuit (CSV)](/docs/exao/chambre-nuit-simulee.csv) : 301 lignes, une toutes les 2 minutes, avec un départ à 22 h 00.

{/*
À COMPLÉTER : la vraie courbe d'une nuit dans une chambre (accord écrit des personnes, ou chambre de l'auteur ; le relevé du banc est plus bas), en WebP, avec sa durée réelle, la saison, les événements de la fiche partagée, et le lien vers le CSV d'exemple. Adapter ensuite les paragraphes ci-dessous à cette nuit-là.
*/}

Sous les courbes, la bande jaune est la fiche des événements partagés. Commencer par ce qu'ils expliquent, garder les énigmes pour la fin.

**Ce que les événements partagés expliquent :**

- **Repère 1, la lampe s'éteint.** La lumière et le bruit tombent ensemble. Ce point sert aussi de contrôle : l'heure de la courbe doit être celle de la fiche, à une période près.
- **Repère 3, un lever.** Un peu de lumière, un peu de bruit, et la fiche donne la raison. Les trois témoins sont d'accord.
- **Repère 5, le matin.** Le jour était entré avant le lever. L'humidité avait monté lentement pendant la nuit, parce qu'une personne qui respire ajoute de la vapeur d'eau à l'air. Elle baisse souvent quand la fenêtre s'ouvre, surtout en hiver : l'air froid du dehors contient peu de vapeur d'eau. Un matin doux et pluvieux, elle peut au contraire monter.

**Ce qu'ils n'expliquent pas :**

- **Repère 2, un pic isolé.** Le maximum bondit sur un seul point : le bruit était bref. Une moto, une porte, une toux ? Rien ne permet de choisir. La bonne réponse est « un bruit bref, d'origine inconnue ».
- **Repère 4, un bruit qui dure.** Moyenne et maximum montent peu, mais ensemble. La température remonte au même moment : l'idée du chauffage se défend. Pour la vérifier, chercher la même marche une autre nuit.

Sortir alors les prévisions du début. Quel moment de la nuit la classe imaginait-elle le plus calme ?

### S'entraîner sur un vrai relevé {#vrai-releve}

Voici maintenant de vraies mesures, faites avec ce programme du 25 au 26 décembre 2026, de 18 h 56 à 9 h 18. **Ce n'est pas une chambre** : la carte a passé la nuit dans un bureau vide. D'autres cartes, essayées à distance juste à côté, ont parfois sonné. La courbe se lit pourtant de la même façon, et son journal réserve deux surprises.

[![Vrai relevé de 18 h 56 à 9 h 18, avec cinq repères. Lumière : de petits sauts sous 5 % toute la nuit, puis une montée à partir de 8 h environ, jusqu'à 53 %. Son : une moyenne autour de 52 dB et un maximum autour de 58 dB, deux pics isolés du maximum à 71 dB aux repères 3 et 4, et une bosse plus large au repère 5. Température : entre 19 et 20 °C. Humidité : une baisse lente, de 36 à 32 % environ](/img/diagrams/exao-chambre-nuit-releve.svg)](pathname:///img/diagrams/exao-chambre-nuit-releve.svg)

[Télécharger ce relevé (CSV)](/docs/exao/chambre-nuit-banc-2026-12-25.csv) : 432 lignes, telles que la carte les a écrites. Le départ est à `18:56`.

| Repère | Heure             | Journal                                  |
| ------ | ----------------- | ---------------------------------------- |
| 1      | 21 h 35 à 21 h 37 | sons brefs d'une autre carte             |
| 2      | 22 h 17 à 22 h 18 | un son presque continu d'une autre carte |
| 3      | 7 h 36 à 7 h 39   | sons d'une autre carte                   |
| 4      | 8 h 04 à 8 h 08   | sons d'une autre carte                   |
| 5      | 8 h 40 à 8 h 54   | rien noté                                |

Cacher d'abord ce tableau, et chercher sur la courbe les moments remarquables. Puis comparer :

1. Quels événements du journal se voient sur la courbe ? Lesquels passent inaperçus ?
2. Que s'est-il passé vers 8 h 45 ? Quelle différence avec les repères 3 et 4 ?
3. À quelle heure le jour commence-t-il à éclairer le module ?
4. Dans la nuit simulée, l'humidité montait pendant la nuit. Ici, elle baisse. Proposer une explication, et une façon de la vérifier.

<details>
<summary>Réponses attendues</summary>

1. Les repères 3 et 4 se voient bien : le maximum bondit à 71 dB sur une seule ligne, alors que la moyenne monte bien moins. Au repère 2, le maximum atteint 63 dB : d'autres lignes de la soirée font autant, et rien ne le distingue. Au repère 1, il ne dépasse pas 60 dB. **Un événement peut donc avoir lieu sans laisser de trace lisible.** Une courbe plate ne prouve pas qu'il ne s'est rien passé.
2. Un bruit fort et **durable** : quatre lignes de suite, de 8 h 42 à 8 h 48, avec une moyenne de 64 à 70 dB. Aux repères 3 et 4, le bruit était bref. Son origine reste inconnue, et c'est la bonne réponse.
3. Vers 8 h. La lumière dépasse 5 % à 8 h 04, 10 % à 8 h 10, et atteint 53 % à la fin.
4. Le bureau était vide : personne n'y ajoutait de vapeur d'eau en respirant : c'est une hypothèse. L'air d'hiver, plus sec, peut aussi entrer peu à peu. Pour trancher, recommencer dans la même pièce, une nuit avec quelqu'un et une nuit sans.

</details>

:::note Un défaut visible sur la courbe

La nuit, dans le noir, la lumière devrait rester plate. Près d'une ligne sur deux dépasse pourtant 0,78 %, et quelques-unes 4 %. Le Light Sensor envoie de temps en temps une valeur bien trop forte, pendant une fraction de seconde, et la moyenne de la période en garde la trace. La cause est encore recherchée. En attendant, ne rien conclure d'une petite valeur isolée, sous 5 %. Une hausse qui dure plusieurs lignes, comme celle du matin, reste sûre.

:::

## Exploiter les mesures

Dans le fichier, une ligne ressemble à ceci. Celle-ci vient de [la nuit simulée](#lire) :

```text
temps_s;reprise;lumiere_pct;niveau_db;max_db;temperature_c;humidite_pct
18960;0;0.5000;40.8;53.9;17.6;59.9
```

`reprise` vaut 0, puis augmente de 1 après chaque coupure de courant. La première ligne d'un relevé n'a pas de niveau sonore : elle marque seulement le départ. Partout ailleurs, une case vide veut dire « pas de mesure », et non « zéro ».

### Des secondes à l'heure {#heures}

À quelle heure correspond `18960` ? 18 960 ÷ 3 600 ≈ 5,27 h, soit 5 h 16 min après l'appui sur **A**. Pour un départ à 22 h 00, il était 3 h 16 : c'est le lever du repère 3.

Le tableur le fait pour toute la colonne :

1. Supprimer les lignes entièrement vides, puis écrire l'heure du départ en `J1`, par exemple `22:00`.
2. En `H2`, écrire `=$J$1+A2/86400` et recopier vers le bas. Un jour compte 86 400 secondes. Choisir le format heure : après minuit, l'affichage repart de 0 h, mais l'ordre des points reste bon.
3. Tracer en fonction de la colonne H, avec un graphique en nuage de points : un graphique pour la lumière, un pour `niveau_db` et `max_db`, un pour la température, un pour l'humidité.
4. Les placer l'un sous l'autre, et y reporter les événements de la fiche partagée. Reprendre alors la lecture en deux temps de [Lire la nuit](#lire).

### Au collège : trouver les bruits brefs

Il faut d'abord savoir ce qu'est le calme **de cette nuit-là**. La **médiane** de la colonne D convient : la moitié des périodes sont plus calmes, l'autre moitié plus bruyantes. Quelques bruits forts ne la déplacent presque pas.

Ne garder que les lignes entre la lampe éteinte et le lever. Compter ensuite les périodes où une seconde a dépassé ce calme de 15 dB :

```text
=NB.SI(E2:E400;">"&MEDIANE(D2:D400)+15)
```

Le nombre 15 est un choix. Essayer 10, puis 20 : le compte change, et la discussion commence. Sur [le vrai relevé](#vrai-releve), pris en entier, on trouve 37 périodes avec 10, 8 avec 15, et 4 avec 20. À partir de quand un bruit mérite-t-il d'être compté ?

Pour la température, l'**amplitude** suffit : `=MAX(F2:F400)-MIN(F2:F400)`. De combien de degrés la chambre a-t-elle varié ?

### Au lycée : ce que la moyenne efface

Quelqu'un allume une lampe pendant 20 secondes, et le module reçoit alors 3 % de lumière. Que lira-t-on dans le fichier ?

En 2 minutes, la lumière est lue 24 fois. En 20 secondes, 4 lectures voient la lampe : (4 × 3 + 20 × 0) ÷ 24 = **0,5 %**. C'est la ligne `18960` de la nuit simulée. L'événement est là, mais six fois plus faible. À l'inverse, 0,5 % peut aussi venir d'une veilleuse allumée pendant les 2 minutes entières : la ligne ne permet pas de trancher.

Pour le niveau moyen d'une heure entière, soit 30 lignes, ne pas faire la moyenne des dB : moyenner les énergies, comme l'explique la page [Niveau sonore](./niveau-sonore.md).

### S'entraîner sur trois nuits d'exemple {#trois-nuits}

Une seule nuit ne permet pas de comparer. En attendant d'autres relevés, la fiche SteamCity d'origine donne ce tableau de trois nuits. C'est un **modèle de tableau à remplir**, pas un relevé de la carte STeaMi : ses valeurs servent à s'exercer.

| Nuit       | Bruit (dB) | Lumière (lux) | Température (°C) | Humidité (%) | Écrans (min) | Endormissement (min) | Réveils | Qualité du sommeil (sur 10) |
| ---------- | ---------- | ------------- | ---------------- | ------------ | ------------ | -------------------- | ------- | --------------------------- |
| 16/11/2024 | 45         | 10            | 20               | 60           | 120          | 25                   | 2       | 7                           |
| 17/11/2024 | 50         | 5             | 19               | 65           | 90           | 35                   | 3       | 6                           |
| 18/11/2024 | 40         | 8             | 21               | 55           | 60           | 20                   | 1       | 8                           |

La lumière y est en lux. Le Light Sensor, lui, donne un pourcentage : les deux ne se comparent pas.

1. Classer les nuits de la plus calme à la plus bruyante, puis de la mieux à la moins bien notée. Que remarque-t-on ?
2. Refaire le classement avec la température, puis avec l'humidité. Peut-on encore dire que le bruit est **la** cause ?
3. La nuit la plus lumineuse est-elle la moins bien notée ? Et celle qui suit le plus d'écrans ?
4. Au lycée : la fiche d'origine trouve 45 dB de moyenne pour les trois nuits. Refaire le calcul avec les énergies.

<details>
<summary>Réponses attendues</summary>

1. Les deux classements sont les mêmes : 18, 16, puis 17 novembre. Plus la nuit est bruyante, moins elle est bien notée.
2. Non. La nuit la mieux notée est aussi la plus chaude et la moins humide, et tout varie en même temps. Le tableau ne permet pas de choisir entre ces explications. Avec trois nuits, un classement identique peut aussi venir du hasard.
3. Non, dans les deux cas : c'est le 17 qui a la moins bonne note, alors que le 16 a le plus de lumière et d'écrans.
4. Environ 46,7 dB, et non 45 : la nuit la plus bruyante pèse plus que les autres dans la moyenne d'énergie.

</details>

### Questions pour la classe

1. Le journal dit « nuit très calme », la courbe montre huit pics. Qui se trompe ?
2. La courbe est plate de 1 h à 5 h. Peut-on écrire que la personne dormait ?
3. `max_db` monte et `niveau_db` bouge à peine. Quel genre de bruit était-ce ?
4. Un matin difficile suit une nuit bruyante. A-t-on prouvé que le bruit en est la cause ?
5. Que changerait un relevé toutes les 15 minutes au lieu de 2 ?

<details>
<summary>Réponses attendues</summary>

1. Personne. La carte mesure les bruits de la chambre ; le journal raconte ce dont on se souvient. On peut ne pas remarquer un bruit, ou l'oublier.
2. Non. La chambre était calme et sombre, c'est tout. On peut être éveillé sans bouger ni allumer.
3. Un bruit bref : quelques secondes au plus sur les 2 minutes.
4. Non. Les deux faits se suivent, mais une seule nuit ne permet pas de les relier. L'heure du coucher, une contrariété ou un rhume peuvent aussi compter. Il faudrait beaucoup de nuits, et des précautions que cette activité ne prend pas.
5. Le fichier serait plus court, mais chaque ligne résumerait 15 minutes : la lampe de 20 secondes serait divisée par 45 au lieu de 6.

</details>

## Prolongement : et le dormeur, bouge-t-il ? {#agitation}

Qui sait, au matin, combien de fois il s'est retourné ? Une carte portée au poignet peut compter les mouvements du bras. Ici, tout se fait à découvert : on voit ce qui est compté, et ce qui ne l'est pas.

Cette partie est **facultative**. Elle demande une **seconde carte**, sans module, avec une batterie, un boîtier fermé et un bracelet. Elle touche de plus près à l'intimité que la première : refaire le point sur [les règles du début](#avant-tout), et obtenir une autorisation qui parle aussi de ce bracelet. Le programme n'envoie rien par radio : les nombres restent dans la carte jusqu'à ce que quelqu'un copie le fichier.

:::warning Ne pas encore porter la carte la nuit

Le [boîtier à imprimer](https://github.com/steamicc/steami-3d-prints/issues/7) est en préparation, et personne n'a encore dormi avec. Quatre points restent à [vérifier avant tout port](https://github.com/steamicc/steami-3d-prints/issues/27), surtout par un enfant : la chaleur du boîtier fermé pendant une nuit entière, posé et non porté ; la durée de la batterie ; sa protection contre l'écrasement ; l'ouverture du bracelet quand on tire dessus. Le bon seuil n'est pas connu non plus. En attendant, s'en tenir à [l'essai en classe](#bracelet-en-classe), carte tenue dans la main. La suite décrit la nuit prévue, une fois ces points vérifiés.

:::

[![Deux vues du bracelet. De dessus : la carte est couchée dans le sens du bras, dans un boîtier fermé, tenu par deux sangles. En bout : un cache sur l'écran, la carte, la batterie en dessous, et la sangle qui fait le tour du bras, avec son attache dessous. Aucun câble la nuit : la batterie se charge le jour, bracelet retiré](/img/diagrams/exao-chambre-nuit-agitation-montage.svg)](pathname:///img/diagrams/exao-chambre-nuit-agitation-montage.svg)

{/*
À COMPLÉTER : modèle 3D du boîtier-bracelet, photo du bracelet porté, chaleur du boîtier fermé sous une couverture, autonomie mesurée sur batterie. Retirer ensuite l'encadré « Ne pas encore porter la carte la nuit », quand steami-3d-prints#27 est levée.
*/}

:::danger Une batterie au poignet

- **Boîtier rigide et fermé obligatoire** : jamais de carte nue ni de batterie qui dépasse. La batterie y est protégée de l'écrasement. Les boutons **A** et **B** restent accessibles, mais à l'abri d'un appui du dormeur.
- **Un adulte vérifie** le boîtier, le bracelet et la batterie avant chaque nuit. Écarter une batterie gonflée, abîmée, mouillée ou chaude.
- **Aucun câble la nuit.** Charger la batterie dans la journée, bracelet retiré, sous surveillance, puis débrancher.
- Le bracelet doit **s'ouvrir si l'on tire dessus**, et ne pas serrer.
- Le porter d'abord une heure ou deux, éveillé, et toucher le boîtier de temps en temps.
- **Le retirer s'il chauffe, s'il gêne ou s'il marque la peau**, même en pleine nuit. Le poser alors hors du lit, sur un support stable, sans rien dessus.

:::

### D'abord en classe, éveillé {#bracelet-en-classe}

Dix minutes suffisent pour comprendre, sans dormir et sans rien demander à la maison. Sans boîtier, tenir la carte par les bords, sans batterie, reliée à son câble USB, avec assez de mou pour bouger. Envoyer d'abord [le programme](#bracelet-programme). Ne pas appuyer sur **A** : avec un fichier vide, rien ne s'enregistre.

1. Un élève pose le bras sur la table. Un autre lit l'écran : le grand nombre est le plus grand écart de la dernière seconde. Le titre passe de « Repos » à « Mouvement » quand cet écart dépasse le seuil.
2. **Prévoir** : quels gestes la carte verra-t-elle ? Lever le bras, tourner lentement le poignet, taper du pied, éternuer ?
3. Les essayer un par un, et noter le plus grand écart affiché.
4. Comparer aux prévisions. Tourner lentement le poignet se voit mal. Un geste du pied ne compte que s'il secoue aussi ce bras : la carte ne connaît que lui.

### Compter un mouvement

Dans la carte, un accéléromètre mesure l'accélération, en **g**. Ce g n'est pas un gramme : c'est l'accélération due à la pesanteur. Immobile, la carte mesure donc environ 1 g. Quand le bras bouge, la valeur s'écarte de ce repos. Au-delà d'un **seuil**, le programme compte un mouvement.

[![Dessin de l'écart au repos pendant 60 secondes, avec un seuil de 0,05 g. Deux secousses rapprochées comptent pour un mouvement, une troisième, plus tard, pour un deuxième. Une secousse plus petite que le seuil n'est pas comptée](/img/diagrams/exao-chambre-nuit-agitation-seuil.svg)](pathname:///img/diagrams/exao-chambre-nuit-agitation-seuil.svg)

_Dessin de principe._

Se retourner peut donner plusieurs secousses de suite. Séparées de moins de 2 secondes, elles ne comptent que pour un seul mouvement. Une agitation sans arrêt donne donc 1 par minute, et non 30 : un petit nombre ne signifie pas toujours une minute calme. L'autre colonne du fichier, `max_g`, le plus grand écart de la minute, aide à faire la différence. À l'inverse, un mouvement à cheval sur deux minutes est compté dans les deux.

### Envoyer le programme {#bracelet-programme}

```python file=.external/micropython-steami-sample/examples/exao/agitation-nuit/main.py norun

```

L'envoyer comme le premier, depuis [STeaMi Python](https://python.steami.cc/?exemple=exao/agitation-nuit). La bibliothèque `jacdac` n'est pas utile ici, et `PERIODE_S` reste à 60.

### Trouver le bon seuil

Le seuil de départ, `SEUIL_G = 0.05`, est provisoire : il dépend du bracelet et de la façon de le serrer. Avant l'appui sur **A**, l'écran montre en direct le plus grand écart de la dernière seconde. Lire ces écarts ne demande pas d'ordinateur ; changer le seuil, si.

1. Mettre le bracelet, poser le bras et attendre deux minutes sans bouger.
2. Sans bouger, faire noter le plus grand écart affiché par une autre personne.
3. Tourner le poignet, attendre deux minutes sans bouger, et noter encore. Essayer trois ou quatre positions.
4. S'allonger sur un tapis, se retourner plusieurs fois, et noter les écarts.
5. Choisir un seuil entre les deux, au moins deux fois plus grand que l'écart au repos. Si les écarts se mélangent, le boîtier ballotte peut-être : ajuster le bracelet, sans serrer, et recommencer.
6. L'écrire en haut du programme, l'envoyer de nouveau, et **le garder** pour toutes les nuits à comparer.

Pourquoi attendre deux minutes ? Selon sa position, une carte immobile ne mesure pas exactement 1 g. Le programme recalcule sans cesse sa valeur au repos, à partir de ses 1 000 dernières lectures environ. D'après le calcul, au bout de 30 secondes, il reste encore un tiers de l'erreur, à peu près ; au bout de deux minutes, presque rien.

Posée sur une table, une carte d'essai a montré un écart de 0,002 à 0,003 g au repos. Au poignet, rien n'est encore mesuré.

{/*
À COMPLÉTER : écarts relevés au poignet, au repos et en se retournant, et seuil retenu
*/}

### La nuit, avec le bracelet

**Dans la journée**, charger la batterie, puis vider le fichier avec **B** et **Reset**, comme pour la première carte. Débrancher le câble, vérifier que l'écran affiche « A : démarrer », puis fermer le boîtier.

Une nuit entière demande une batterie assez grande. Une V1c seule consomme [75 mA environ](https://github.com/steamicc/micropython-steami-editor/pull/387). Dix heures demandent donc au moins 750 mAh, sans compter les pertes. Ce calcul n'a pas encore été vérifié par un essai.

**Le soir**, mettre le bracelet et appuyer sur **A** sur les deux cartes au même moment : leurs `temps_s` se correspondent alors. Au bout de 30 secondes, la page devient noire. Il reste une lueur, et une LED bleue à chaque écriture : les couvrir d'un cache ou d'une manche fine.

**Au matin** :

1. Appuyer sur **B** : l'écran donne le total des mouvements et la durée.
2. Appuyer sur **A** pour mettre en pause, et attendre qu'il n'y ait plus de ligne « en attente ».
3. Retirer le bracelet, ouvrir le boîtier et débrancher la batterie. Sans cela, l'ordinateur ne verrait pas les nouvelles lignes.
4. Brancher le câble USB, puis suivre les mêmes étapes [que pour la chambre](#releve) : **A** pendant le décompte, copier le fichier, puis l'effacer.

### Rapprocher les deux relevés

Le fichier `AGITE.CSV` compte une ligne par minute : `temps_s;reprise;mouvements;max_g`. Des centaines de points, presque tous à 0, 1 ou 2, se lisent mal. Un total par **quart d'heure** donne une courbe plus claire.

[![Tableau. La ligne 2 est le départ, sans mouvement. En F17, la formule =SOMME(C3:C17) donne le total du premier quart d'heure, sous 14 cases vides. Le bloc F3:F17 est recopié dessous : F32 devient =SOMME(C18:C32), le quart d'heure suivant](/img/diagrams/exao-chambre-nuit-agitation-quart.svg)](pathname:///img/diagrams/exao-chambre-nuit-agitation-quart.svg)

1. **Supprimer les lignes entièrement vides.** La ligne 2 est alors le départ, sans mouvement, et la ligne 3 la première minute.
2. En `F17`, écrire `=SOMME(C3:C17)` : le total des 15 premières minutes.
3. Sélectionner **le bloc `F3:F17`**, soit 14 cases vides et la formule, et le recopier vers le bas jusqu'à la fin du relevé. Un total apparaît toutes les 15 lignes : le suivant est en `F32`.
4. Calculer l'heure en colonne H, [comme pour la chambre](#heures), puis tracer F en fonction de H. L'heure d'un total est celle de la fin du quart d'heure.
5. Placer cette courbe sous celles de la chambre. Écarter le premier total : ces minutes sont celles du coucher. Écarter aussi un quart d'heure où des cases `mouvements` sont vides : la somme les compterait comme des zéros.

Le bras bouge-t-il parfois juste après un bruit ? Un quart d'heure est trop long pour le dire : revenir aux lignes d'une minute. Bouge-t-il aussi sans aucun bruit ? Compter les deux cas avant de conclure. Une coïncidence attire l'œil bien plus que dix pics sans suite.

### S'entraîner sans porter la carte {#agitation-simulee}

Pas besoin de bracelet pour faire ce travail. Voici les mouvements **simulés** du dormeur de [la nuit simulée](#lire), carte et poignet lancés ensemble à 22 h 00 :

[![Mouvements simulés, de 22 h à 8 h, par quart d'heure. Dix au coucher, quatre au plus pendant la nuit, sauf dix au lever de 3 h 15, puis de 27 à 51 à partir du lever du matin](/img/diagrams/exao-chambre-nuit-agitation-courbe.svg)](pathname:///img/diagrams/exao-chambre-nuit-agitation-courbe.svg)

_Données simulées._ [Télécharger les mouvements (CSV)](/docs/exao/chambre-nuit-agitation-simulee.csv) : une ligne par minute.

1. Refaire les totaux par quart d'heure, et retrouver ces barres.
2. Le bruit de 0 h 36 a-t-il réveillé le dormeur ? Chercher la ligne juste après.
3. Entre 23 h et 7 h 15, sans compter le lever, combien de fois le bras bouge-t-il ? Combien de fois juste après un changement de bruit ?

<details>
<summary>Réponses attendues</summary>

1. Dix mouvements au coucher, quatre au plus ensuite, dix de nouveau au lever de 3 h 15, puis beaucoup plus le matin. Un total différent vient presque toujours d'un bloc décalé d'une ligne.
2. Le bras bouge dans la minute qui suit, à 0 h 37. C'est un indice, pas une preuve : bouger n'est pas se réveiller, et le journal ne dit rien.
3. Onze fois. Deux seulement suivent un changement de bruit : à 0 h 37, après le bruit bref, et à 5 h 48, quand le bruit régulier commence. Les neuf autres arrivent sans rien. Deux coïncidences sur onze ne suffisent pas pour accuser le bruit.

</details>

Trois précautions :

- Un poignet immobile **ne prouve pas** que l'on dort, ni que l'on dort bien. On peut rester éveillé sans bouger.
- Seul ce bras est suivi : les jambes et l'autre bras peuvent bouger sans être comptés.
- Un geste lent se voit mal, et rien n'est mesuré pendant l'écriture d'une ligne, jusqu'à 1 seconde par minute.

Certaines montres affichent « sommeil profond ». Que mesurent-elles vraiment, et que devinent-elles ? Chercher la réponse dans la notice de l'une d'elles, et noter ce qu'elle n'explique pas.

## Si ça ne marche pas

| Ce que montre l'écran | Ce qui se passe                                                            | Que faire                                                                             |
| --------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Une page noire        | C'est normal 30 secondes après le départ ou le dernier appui               | Appuyer sur **B** pour la rallumer                                                    |
| « pas de module »     | Le Light Sensor est débranché                                              | Le rebrancher : la lumière revient seule, les autres mesures ont continué             |
| `0` pour la lumière   | Le module répond, mais ne mesure rien : il fait trop sombre pour lui       | L'éclairer 5 secondes pour vérifier qu'il réagit                                      |
| « Micro muet »        | Le microphone ne répond plus                                               | Attendre : la carte le relance seule. Sinon, la débrancher et la rebrancher           |
| « Capteur muet »      | La température ou l'humidité manque                                        | Débrancher la carte et la rebrancher                                                  |
| « Son, T° muets »     | Les deux pannes précédentes à la fois                                      | Débrancher la carte et la rebrancher                                                  |
| « 2 en attente »      | Deux lignes ne sont pas encore écrites                                     | Attendre : la carte réessaie seule                                                    |
| « 1 perdue »          | Une ligne ne sera jamais écrite                                            | Continuer : il manque un point                                                        |
| « Non enregistré »    | Les mesures s'affichent, mais ne vont pas dans le fichier                  | Redémarrer la carte avant de lui confier la nuit                                      |
| « Reprise : 30 s »    | La carte a redémarré, et reprendra seule                                   | Le soir ou la nuit, laisser faire et noter l'heure. Au matin, **A** arrête la reprise |
| « Fichier plein »     | Le relevé est fini : le fichier a de la place pour une nuit, pas pour deux | Copier le fichier, puis l'effacer avec **B** au démarrage                             |

**Après une coupure de courant**, le relevé reprend, mais la durée de la coupure n'est pas comptée : les heures calculées sont en retard à partir de là. Écarter aussi les cinq premières lignes de la reprise, le temps que la carte se réchauffe.

Une coupure peut aussi réveiller quelqu'un : quand le courant revient, l'écran s'éclaire une à deux minutes, puis redevient noir. S'il reste allumé, le relevé n'a pas repris. Débrancher alors la carte et se rendormir : les lignes déjà écrites sont gardées.

**Sur la carte du bracelet**, « Capteur muet » désigne l'accéléromètre. Retirer le bracelet, puis débrancher la batterie et la rebrancher. Si la carte s'est éteinte dans la nuit, les lignes déjà écrites sont gardées. En la rechargeant, appuyer sur **A** pendant « Reprise » : sinon, le relevé continue sur la table.

## Jusqu'où croire la mesure

- **La lumière est une fraction de ce que le module peut mesurer.** Ni des lux, ni une énergie. Elle sert à comparer des moments d'une même nuit, module immobile. Un `0` veut dire « rien de mesuré », pas « noir absolu ». Dans le noir, le module envoie parfois des éclairs qui n'existent pas : une valeur isolée sous 5 % ne prouve rien (voir [le vrai relevé](#vrai-releve)).
- **Les dB sont estimés, sans étalonnage.** Comparer des moments, avec la même carte à la même place. Ne pas les rapprocher d'un seuil réglementaire : cela demande un sonomètre.
- **Le grand calme échappe au microphone.** En dessous d'environ 30 dB, il mesure surtout son propre bruit : la courbe devient plate, même si la chambre est plus calme encore.
- **Un bruit très bref peut manquer.** Pendant que la carte écrit une ligne, elle n'entend qu'en partie.
- **La carte entend depuis sa place.** Un réveil posé à côté d'elle compte plus qu'un camion dans la rue.
- **La température est corrigée, pas mesurée directement.** Une variation au cours de la nuit est plus sûre que la valeur elle-même.
- **Une nuit n'est qu'une nuit.** Le vent, la saison, un voisin de passage : rien ne dit que la suivante lui ressemblera.
- **La place est limitée à une nuit.** D'après la taille d'une ligne, le fichier tient au moins 14 heures. Le copier chaque matin.

## Pour aller plus loin

- **Changer une seule chose.** Deux nuits au même endroit, porte ouverte puis porte fermée. Laquelle des quatre courbes change ?
- **Écouter la classe la nuit.** Laisser la carte dans la salle vide un soir de semaine, puis un soir de week-end. Quand le chauffage ou la ventilation se mettent-ils en route ?
- **Étudier le sommeil lui-même.** La [fiche d'origine](https://wiki.labaixbidouille.com/ressources/steamcity/zzz) propose un travail documentaire sur le sommeil et ses rythmes, et une étude sur plusieurs nuits.

**Dossiers des programmes** : <LienSample id="exao/chambre-nuit" /> et <LienSample id="exao/agitation-nuit" />.

## Avec Arduino {#arduino}

Deux croquis Arduino font les mêmes relevés, avec les mêmes boutons et les mêmes fichiers de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

### La chambre

- Il a été essayé sur une vraie carte, avec des appuis simulés, mais pas pendant une nuit entière.
- Le bouton convient à la vraie nuit. La fausse nuit de 6 minutes demande `PERIODE_S = 10` : [modifier ce réglage](./index.md#arduino-reglages) dans le croquis.
- Refaire le réglage de la température (`ECART_C`) avec Arduino, car la carte peut chauffer autrement.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/chambre-nuit/chambre-nuit.ino

```

<EssayerExemple id="exao/chambre-nuit" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB CHAMBRE.CSV et y ajoute une ligne toutes les 2 minutes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/chambre-nuit" langage="arduino" />.

### Le bracelet

- La règle reste la même : [ne pas encore porter la carte la nuit](#agitation).
- Il a été essayé sur une vraie carte posée, jamais au poignet. Le seuil `SEUIL_G` est provisoire.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/agitation-nuit/agitation-nuit.ino

```

<EssayerExemple id="exao/agitation-nuit" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB AGITE.CSV et y ajoute une ligne par minute après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/agitation-nuit" langage="arduino" />.

_Adapté de la fiche [Étudier la lumière et le sommeil](https://wiki.labaixbidouille.com/ressources/steamcity/zzz) du projet SteamCity (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). La fiche d'origine suit sept nuits avec une mesure toutes les 15 minutes ; le relevé est ici d'une seule nuit, avec une ligne toutes les 2 minutes._

_Main du schéma du bracelet : [Twemoji](https://github.com/jdecked/twemoji), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr), tournée et recolorée._
