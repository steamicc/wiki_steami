---
title: Réagit-on plus vite à un son ou à une lumière ?
sidebar_label: Temps de réaction
sidebar_position: 1
description: 'Un bip ou une lumière, un doigt sur le bouton : mesurer son temps de réaction avec la carte STeaMi seule, puis voir ce que change une distraction.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore lumiere ECARTYPE MEDIANE RACINE fich Dexter exao -->

# Réagit-on plus vite à un son ou à une lumière ?

![Une lampe s'allume : une puce, très concentrée, appuie aussitôt sur un gros bouton rouge. Une autre puce regarde son téléphone qui sonne](/img/software/exao/temps-reaction-banniere.webp)

Un vélo descend une rue. Un ballon surgit entre deux voitures, un enfant juste derrière. Le cycliste freine « tout de suite »… mais pas tout à fait. Entre le moment où il voit le ballon et celui où ses doigts serrent les freins, le vélo continue d'avancer.

Combien de temps dure ce petit retard ? Est-il plus court quand on entend le danger que quand on le voit ? Et si un téléphone sonne au même moment ? Avant de mesurer, faire voter la classe : **le son ou la lumière** ? Chacun garde son pari par écrit.

:::info En bref

- **Pour qui** : au collège, comparer des moyennes et des graphiques ; au lycée, discuter la dispersion et l'incertitude.
- **Disciplines** : SVT (système nerveux), physique-chimie (vitesse et distance), mathématiques (statistiques).
- **Durée** : une séance d'une heure. Quatre séries prennent environ trois minutes par élève.
- **Matériel, par groupe** : une carte STeaMi, rien à brancher dessus à part son câble USB ; de quoi distraire, comme un téléphone ; un tableur.

:::

:::note Une fiche à essayer avant la classe

Le programme démarre sur une vraie carte, mais l'expérience n'a pas encore été faite en vrai. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : chronométrer entre le signal et l'appui

La carte donne un signal, l'élève appuie sur un bouton, et la carte affiche le temps qui a passé entre les deux. C'est le **temps de réaction**.

[![La carte attend 2 à 5 secondes, tirées au hasard, puis donne le signal. Le temps de réaction va du signal à l'appui sur A, environ un quart de seconde : l'œil ou l'oreille capte le signal, le cerveau le reconnaît et décide, un nerf commande un muscle, et le doigt appuie](/img/diagrams/exao-temps-reaction-principe.svg)](pathname:///img/diagrams/exao-temps-reaction-principe.svg)

Tout se joue en un quart de seconde environ. La carte compte donc en **millisecondes** (ms) : il y en a 1 000 dans une seconde, et 250 dans un quart de seconde.

L'attente avant le signal change à chaque essai. Impossible de deviner le bon moment : il faut vraiment attendre le signal.

## Le montage

Rien à construire : la carte donne le signal et chronomètre. Seule la position de la main demande un peu de soin.

[![La carte posée à plat sur une table, vue de dessus. Un doigt est posé sur le bouton A, en bas à droite. La LED, en bas au milieu, est allumée en vert. La croix directionnelle est en bas à gauche, et un téléphone sert de distraction](/img/diagrams/exao-temps-reaction-montage.svg)](pathname:///img/diagrams/exao-temps-reaction-montage.svg)

<!-- EN ATTENTE : photo du montage -->

1. **Poser la carte à plat**, l'écran vers le haut. Si elle bouge pendant l'appui, la tenir de l'autre main.
2. **Poser le doigt sur le bouton A**, sans appuyer. Un doigt qui part de loin perd du temps en route, et ce trajet s'ajouterait à la mesure.
3. **Regarder la LED**, la petite lampe sous l'écran. Pour l'expérience de la lumière, c'est elle qui s'allume en vert.
4. **Garder la même main, le même doigt et la même position** pour tous les essais. Sinon, impossible de savoir ce qui a changé le résultat.

Pour l'expérience du son, le bip vient du **buzzer**, un minuscule haut-parleur au dos de la carte. Éloigner les groupes les uns des autres : le bip du voisin ferait appuyer trop tôt.

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/temps-reaction) et le lancer [dans le simulateur](./index.md#simulateur).

Commencer par une série pour rien, juste pour prendre le geste. On s'améliore souvent pendant les premiers essais, et ce progrès fausserait la comparaison.

```python file=.external/micropython-steami-sample/examples/exao/temps-reaction/main.py replie confirm="Nomme le fichier du disque USB REACTION.CSV et y ajoute une ligne par essai ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

1. Brancher la carte à l'ordinateur et cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même** : la page prévient que le programme va écrire dans le fichier de mesures.
2. L'écran affiche « Son ». Appuyer à droite sur la **croix directionnelle** : il affiche « Lumière ».
3. Appuyer sur le **bouton A**, puis le relâcher en gardant le doigt dessus. L'écran affiche « Attendre... ».
4. Dès que la LED s'allume, appuyer sur **A** le plus vite possible.
5. Lire le temps, et se préparer : l'essai suivant commence tout seul. Il y en a cinq.

<video src="/img/software/exao/temps-reaction-video.webm" poster="/img/software/exao/temps-reaction-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : la croix choisit la lumière, un doigt lance la série avec le bouton A. La LED s'allume en vert, le doigt appuie, et l'écran affiche 263 millisecondes. Quatre autres essais suivent, entre 233 et 307 millisecondes, puis la moyenne : 265 millisecondes"></video>

_Le vrai programme, avec des temps de réaction simulés. Le premier essai est ralenti cinq fois, les attentes sont accélérées._

Le temps en millisecondes doit s'afficher après chaque appui, avec le numéro de l'essai : `1/5`, `2/5`… Après le cinquième, la moyenne reste quatre secondes à l'écran. Si un autre message apparaît, voir [Si ça ne marche pas](#si-ça-ne-marche-pas).

## L'expérience

Chaque élève passe quatre séries de cinq essais. Pour partir d'un fichier vide, tenir le **bouton B** pendant le démarrage du programme, jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)).

### Le son contre la lumière

1. Avec la croix, choisir « Son ». Vérifier que l'écran indique « distrait : non ».
2. Appuyer sur **A** et faire les cinq essais, dans le calme.
3. Noter la moyenne avant qu'elle disparaisse.
4. Recommencer avec « Lumière ».

### Avec une distraction

1. Se mettre d'accord sur **une seule distraction**, la même pour tous. Par exemple : un camarade fait réciter la table de 7 pendant toute la série, ou un téléphone sonne sans arrêt, assez doucement pour laisser entendre le bip.
2. Appuyer en haut ou en bas sur la croix : l'écran indique « distrait : oui ». La carte note ce choix dans le fichier, elle ne distrait personne elle-même.
3. Refaire une série au son et une série à la lumière.

La carte ne connaît pas le nom des élèves. Tenir une feuille de passage, avec un numéro ou un surnom. Y noter toutes les séries, même celles d'entraînement : le fichier les garde aussi.

| Passage | Élève | Signal  | Distraction | Moyenne (ms) |
| :-----: | :---: | :-----: | :---------: | :----------: |
|    1    |       |   son   |     non     |              |
|    2    |       | lumière |     non     |              |
|    3    |       | lumière |     oui     |              |
|    4    |       |   son   |     oui     |              |

**Changer l'ordre d'un élève à l'autre.** On progresse avec l'entraînement, puis on se fatigue. Si toute la classe commence par le son, la comparaison est faussée d'avance.

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés** : ils ont été tirés au hasard autour de valeurs plausibles. Le tirage a été choisi parce qu'il contient un piège fréquent. Il montre comment lire des mesures ; il ne dit pas qui, du son ou de la lumière, gagne dans la réalité.

[Télécharger ces vingt essais (CSV)](/docs/exao/temps-reaction-simulee.csv), pour s'exercer au tableur.

<!-- EN ATTENTE : remplacer par la courbe et le CSV relevés -->

Une élève a passé ses quatre séries. Son groupe a [récupéré le fichier](./index.md#recuperer-les-mesures) `REACTION.CSV`, avec une ligne par essai. En voici le début, au son puis à la lumière :

```text
essai;signal;distraction;temps_ms
1;son;non;240
2;son;non;249
3;son;non;240
4;son;non;236
5;son;non;190
1;lumiere;non;236
2;lumiere;non;245
3;lumiere;non;333
4;lumiere;non;221
5;lumiere;non;212
```

Les dix lignes suivantes contiennent les essais avec distraction. Le groupe calcule la moyenne de chaque série :

| Signal  | Distraction | Les cinq temps (ms)     | Moyenne (ms) |
| ------- | :---------: | ----------------------- | :----------: |
| son     |     non     | 240, 249, 240, 236, 190 |     231      |
| lumière |     non     | 236, 245, 333, 221, 212 |     249      |
| son     |     oui     | 285, 266, 226, 351, 229 |     271      |
| lumière |     oui     | 266, 551, 255, 261, 227 |     312      |

**La conclusion trop rapide** : « Le son gagne de 18 ms, et la distraction fait perdre 63 ms à la lumière. » Les barres de gauche semblent le dire. Les points de droite racontent autre chose :

[![Mesures simulées. À gauche, les moyennes : son 231 ms, lumière 249 ms, son avec distraction 271 ms, lumière avec distraction 312 ms. À droite, les cinq essais de chaque série : les points se mélangent d'une série à l'autre, et un seul essai, à 551 ms, tire la dernière moyenne vers le haut](/img/diagrams/exao-temps-reaction-moyennes.svg)](pathname:///img/diagrams/exao-temps-reaction-moyennes.svg)

**Son ou lumière ?** Les temps de la première série vont de 190 à 249 ms, ceux de la deuxième de 212 à 333 ms : ils se mélangent. Il y a mieux. Ranger les cinq temps du plus petit au plus grand et prendre celui du milieu, la **médiane** : 240 ms pour le son, 236 ms pour la lumière. Le vainqueur change selon le calcul ! Cette élève ne peut pas trancher avec cinq essais.

**L'effet de la distraction ?** Dans la dernière série, quatre temps sur cinq tiennent entre 227 et 266 ms, comme sans distraction. Un seul essai, à 551 ms, fait presque tout l'écart. Sans lui, la moyenne tomberait de 312 à 252 ms.

Faut-il effacer cet essai gênant ? Non. L'élève a peut-être vraiment décroché une fois, et c'est justement ce qu'on cherche. Mais une fois sur cinq, est-ce un hasard ou une habitude ? Pour le savoir, il faut plus d'essais.

**Le résultat du groupe** tient en une phrase honnête : « Nos temps sont proches de 250 ms, et nos cinq essais ne suffisent pas à départager les situations. » C'est une vraie conclusion. Elle donne une bonne raison de réunir les mesures de toute la classe.

## Exploiter les mesures

### Au collège

Placer chaque essai sur un axe gradué, un point par essai, une ligne par situation. Marquer ensuite la moyenne d'un trait. Les points des deux lignes sont-ils séparés ou mélangés ? Cette question vaut mieux qu'une simple comparaison des moyennes.

Réunir ensuite la classe : chaque élève calcule l'écart entre **sa** moyenne à la lumière et **sa** moyenne au son. Compter combien d'élèves sont plus rapides au son, puis regarder si l'écart va presque toujours dans le même sens.

### Au lycée

Dans le tableur, les temps sont en colonne D. Avec le fichier de l'exemple, la série au son sans distraction occupe les lignes 2 à 6 :

| Ce qu'on cherche                                    | Formule                                    | Résultat |
| --------------------------------------------------- | ------------------------------------------ | :------: |
| Moyenne d'une série                                 | `=MOYENNE(D2:D6)`                          |  231 ms  |
| Médiane                                             | `=MEDIANE(D2:D6)`                          |  240 ms  |
| Écart-type                                          | `=ECARTYPE(D2:D6)`                         |  23 ms   |
| Incertitude-type de la moyenne                      | `=ECARTYPE(D2:D6)/RACINE(5)`               |  10 ms   |
| Moyenne de tous les essais au son, sans distraction | `=MOYENNE.SI.ENS(D:D;B:B;"son";C:C;"non")` |  231 ms  |

L'**écart-type** dit de combien les essais s'éloignent, en général, de leur moyenne. L'**incertitude-type** dit à quel point la moyenne elle-même est fiable : elle diminue quand le nombre d'essais augmente.

Pour la lumière sans distraction, l'incertitude-type vaut 22 ms. Les 18 ms d'écart entre le son et la lumière sont donc plus petits que l'incertitude : rien ne permet de conclure. Pour diviser l'incertitude par deux, il faut quatre fois plus d'essais.

### Et sur un vélo ?

Un temps de réaction devient plus parlant quand on le traduit en mètres. La distance parcourue est la vitesse multipliée par le temps : _d_ = _v_ × _t_. À 20 km/h, un vélo avance de 5,6 m par seconde.

[![À 20 km/h, le vélo avance de 1,1 mètre pendant une réaction de 0,2 seconde, de 1,7 mètre pendant 0,3 seconde et de 2,8 mètres pendant 0,5 seconde, avant même de commencer à freiner](/img/diagrams/exao-temps-reaction-velo.svg)](pathname:///img/diagrams/exao-temps-reaction-velo.svg)

Faire tracer ces distances à la craie dans la cour : chacun mesure celle qui correspond à sa propre moyenne. Le freinage, lui, ne commence qu'au bout du trait.

### Questions pour la classe

1. Que se passe-t-il dans le corps pendant ce quart de seconde ?
2. Qui a gagné le pari, le son ou la lumière ?
3. La distraction change-t-elle le résultat ?
4. Quelle distance parcourt une voiture à 50 km/h pendant 0,25 s ? Est-ce la réaction d'un vrai conducteur ?
5. Pourquoi l'attente avant le signal change-t-elle à chaque essai ?

<details>
<summary>Réponses attendues</summary>

1. L'œil ou l'oreille capte le signal et le transforme en message nerveux. Ce message va jusqu'au cerveau, qui le reconnaît et décide. Un autre message part alors vers les muscles du doigt. Chaque étape prend un peu de temps.
2. En général, le son, de quelques dizaines de millisecondes : l'œil met plus de temps que l'oreille à transformer le signal en message nerveux. L'écart est petit et peut disparaître dans les mesures d'une seule personne. Avec les mesures de toute la classe, on a une chance de le voir.
3. On s'attend à des temps plus longs et plus dispersés, car l'attention est partagée. Regarder les points avant de conclure : tous les essais sont-ils plus lents, ou seulement un ou deux ? Si les nuages se mélangent, la réponse honnête est « on ne peut pas trancher ».
4. 50 km/h font 13,9 m/s : 13,9 × 0,25 = 3,5 m. Sur la route, la réaction est plus longue. Le conducteur n'attend pas le danger : il doit le reconnaître, choisir quoi faire, puis déplacer le pied. On compte souvent 1 s, soit 14 m.
5. Pour empêcher de deviner. Avec une attente toujours égale, on finirait par appuyer en rythme, comme on frappe dans ses mains. La carte ne mesurerait plus une réaction.

</details>

## Si ça ne marche pas

| Ce que montre l'écran         | Ce qui se passe                                            | Que faire                                                                                                                    |
| ----------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| « Trop tôt »                  | L'appui est venu avant le signal, ou moins de 100 ms après | Attendre vraiment le signal ; l'essai recommence tout seul                                                                   |
| « Pas de réponse »            | Aucun appui dans les 3 secondes                            | Vérifier le signal choisi, son ou lumière ; l'essai recommence tout seul                                                     |
| « Attendre... » reste affiché | La carte attend 2 à 5 secondes avant le signal             | Patienter, le doigt posé sur **A**                                                                                           |
| « sans fich. »                | Le temps est bon, mais n'est pas enregistré                | Noter les temps à la main, ou relancer le programme                                                                          |
| « Autre fichier »             | La carte garde les mesures d'une autre activité            | Si elles servent encore, les [copier](./index.md#recuperer-les-mesures) et relancer. Puis appuyer sur **B** pour les effacer |

Un « Trop tôt » n'est pas une panne. En moins de 100 ms, on n'a pas le temps de percevoir le signal puis d'appuyer : le doigt était déjà parti. Aux championnats d'athlétisme, un sprinteur qui réagit en moins de 100 ms fait d'ailleurs un faux départ.

Les essais refusés ne sont ni enregistrés ni comptés dans la moyenne. Le fichier peut garder près de 1 000 essais, soit les quatre séries de plus de 40 élèves.

## Jusqu'où croire la mesure

- **Cinq essais, c'est peu.** Un seul essai lent peut déplacer la moyenne de 60 ms, comme dans l'exemple. Regarder tous les points, et réunir les mesures de la classe.
- **Quelques millisecondes d'écart ne veulent rien dire.** Le temps affiché contient aussi le petit délai de la carte pour donner le signal et lire le bouton. Ce délai n'a pas été mesuré, et il peut différer entre le son et la lumière.
- **Les réponses trop lentes disparaissent.** Au-delà de 3 secondes, l'essai n'est pas compté. Si « Pas de réponse » apparaît surtout avec la distraction, la moyenne cache une partie de son effet : noter combien de fois il s'affiche.
- **Ne pas toucher la croix pendant une série.** La carte lirait le bouton **A** avec du retard, et le temps serait allongé de quelques dizaines de millisecondes.
- **Appuyer sur un bouton n'est pas freiner.** Ici, on attend le signal, le doigt déjà en place. Dans la rue, personne ne prévient.

## Pour aller plus loin

- **Attraper un mètre au vol.** L'élève est assis, la main au bord de la table. Un camarade debout tient un mètre rigide par le haut, le zéro entre les doigts ouverts de l'élève, puis le lâche sans prévenir. Attrapé à 20 cm, il est tombé pendant 0,20 s environ ; à 50 cm, pendant 0,32 s. S'il tombe par terre, noter « manqué ». Une règle de 30 cm est trop courte : elle passe en un quart de seconde. Pour une chute de _d_ mètres, _t_ = √(2 × _d_ / 9,81). Le mètre et la carte sont-ils d'accord ?
- **Chercher la pire distraction.** Musique, conversation, calcul mental : laquelle ralentit le plus ? Le fichier ne note que `oui` ou `non` : le copier et l'effacer avant de changer de distraction.
- **Comparer le matin et la fin de journée**, ou la main droite et la main gauche.
- **Passer à dix essais par série.** Au-dessus du code, cliquer sur **Ouvrir dans STeaMi Python**, puis, dans cet [éditeur en ligne](../../micropython/outils/steami-python/index.md), sur **Ouvrir dans un nouveau projet**. Donner à `ESSAIS_PAR_SERIE` la valeur 10 et [essayer sur la carte](../../micropython/outils/steami-python/carte.md#essayer). La moyenne devient-elle plus stable ?
- **Lire un programme plus court** sur la même idée : [Le chronomètre de réaction](../../micropython/projets/jeux/reaction-timer.md).

**Dossier du programme** : <LienSample id="exao/temps-reaction" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il démarre sur une vraie carte, mais l'expérience n'a pas encore été faite avec lui.
- Le bouton l'envoie avec ses réglages d'origine. Une série compte cinq essais ; [changer `ESSAIS_PAR_SERIE`](./index.md#arduino-reglages) demande de recompiler le croquis.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/temps-reaction/temps-reaction.ino

```

<EssayerExemple id="exao/temps-reaction" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB REACTION.CSV et y ajoute une ligne par essai ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/temps-reaction" langage="arduino" />.

_Adapté des fiches [Mesurer le temps de réaction](https://wiki.labaixbidouille.com/ressources/thedexterlab/temps-reaction-demi-seconde) et [Mesurer l'effet des distractions sur le temps de réaction](https://wiki.labaixbidouille.com/ressources/thedexterlab/distraction-temps-reaction) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
