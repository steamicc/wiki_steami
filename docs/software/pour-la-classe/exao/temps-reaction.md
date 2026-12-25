---
title: Réagit-on plus vite à un son ou à une lumière ?
sidebar_label: Temps de réaction
sidebar_position: 1
description: "Mesurer le temps de réaction à un son ou à une lumière avec la carte STeaMi seule, puis l'effet d'une distraction : protocole, exploitation au tableur et limites."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore lumiere ECARTYPE -->

# Réagit-on plus vite à un son ou à une lumière ?

Un enfant surgit devant un vélo. Entre le moment où le cycliste le voit et celui où il freine, le vélo continue d'avancer. Combien de temps dure cette réaction, et que devient-elle quand un téléphone sonne ?

:::info En bref

- **Disciplines** : SVT (système nerveux), physique-chimie (vitesse et distance), mathématiques (moyenne et dispersion).
- **Niveau indicatif** : collège et lycée.
- **Durée** : une séance d'une heure. Une série de cinq essais dure une trentaine de secondes, un peu plus si des essais sont à refaire.
- **Matériel** : une carte STeaMi par groupe, sans rien d'autre ; de quoi distraire (téléphone, conversation) ; un tableur.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## Le montage

La carte suffit : elle donne le signal et mesure le temps. Le son vient de son buzzer, un petit haut-parleur qui fait des bips. La lumière vient de sa LED, qui s'allume en vert.

![La carte STeaMi vue de face : la croix directionnelle est en bas à gauche, la LED RGB en bas au milieu, et les boutons A et B en bas à droite](/img/software/fiches/bouton.webp)

Poser la carte sur la table, le doigt déjà sur le **bouton A**. Garder la même position pour tous les essais.

<!-- EN ATTENTE : photo du montage -->

## Le programme

La carte attend un moment tiré au hasard, entre 2 et 5 secondes, puis donne le signal. Elle mesure le temps qui passe jusqu'à l'appui sur A. Elle recommence cinq fois et affiche la moyenne.

```python file=.external/micropython-steami-sample/examples/exao/temps-reaction/main.py confirm="Nomme le fichier du disque USB REACTION.CSV et y ajoute une ligne par essai ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

**Dossier** : <LienSample id="exao/temps-reaction" />.

:::warning Un seul fichier de mesures sur la carte

Les mesures vont dans `REACTION.CSV`. Si l'écran affiche « Autre fichier », la carte contient encore les mesures d'une autre activité : **B** les efface pour de bon, **A** continue sans rien enregistrer. Les [récupérer](./index.md#recuperer-les-mesures) avant de les effacer.

:::

## Le protocole

1. Démarrer le programme en tenant **B** jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)), pour partir d'un fichier vide.
2. Choisir l'expérience avec la **croix directionnelle**. Droite ou gauche change le signal : l'écran affiche « Son » ou « Lumière » en titre. Haut ou bas indique s'il y a une distraction : « distrait : oui » ou « distrait : non ».
3. Appuyer sur **A** pour lancer la série. L'écran affiche « Attendre... ».
4. Au signal, appuyer sur **A** le plus vite possible. L'écran donne le temps en millisecondes (ms), puis l'essai suivant commence seul. Une seconde fait 1 000 ms.
5. Après cinq essais, noter aussitôt la moyenne de la série : elle ne reste que 4 secondes à l'écran et n'est pas dans le fichier. Le tableur permet de la recalculer.
6. Refaire une série pour chaque cas à comparer, avec la même personne : son et lumière sans distraction, puis son et lumière avec distraction.

Pendant une série, ne pas toucher la croix : la mesure en cours serait allongée.

**Pour comparer honnêtement** :

- choisir une seule distraction, la même pour tous, et la faire durer toute la série ;
- ne pas commencer tous par le même cas : avec l'entraînement, puis la fatigue, l'ordre des séries joue aussi ;
- éloigner les groupes qui travaillent avec le son, ou les faire passer à tour de rôle, car le bip d'une carte voisine peut tromper.

### Ce que dit l'écran

| Message            | Signification                                                                                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| « Attendre... »    | le signal va venir ; ne pas appuyer avant lui                                                                                              |
| `3/5`              | le troisième essai sur cinq est valable ; son temps est affiché au-dessus                                                                  |
| « Trop tôt »       | l'appui est venu avant le signal, ou moins de 100 ms après : c'est une anticipation, pas une réaction. L'essai ne compte pas et recommence |
| « Pas de réponse » | aucun appui dans les 3 secondes. L'essai ne compte pas et recommence                                                                       |
| « sans fich. »     | l'essai compte dans la moyenne, mais n'est pas enregistré, par exemple parce que le fichier est plein : noter le temps à la main           |
| « moyenne »        | la moyenne des cinq essais, affichée 4 secondes                                                                                            |

## Les résultats

Les essais sont dans le fichier `REACTION.CSV` (voir [Récupérer les mesures](./index.md#recuperer-les-mesures)). Chaque ligne est un essai valable, avec quatre colonnes :

| Colonne       | Contenu                                   |
| ------------- | ----------------------------------------- |
| `essai`       | numéro de l'essai dans sa série, de 1 à 5 |
| `signal`      | `son` ou `lumiere`                        |
| `distraction` | `oui` ou `non`                            |
| `temps_ms`    | temps de réaction, en millisecondes       |

Le fichier ne contient pas le nom de la personne : noter sur papier l'ordre de passage, avec un numéro ou un surnom plutôt qu'un nom. Il peut contenir environ 400 essais, soit 80 séries.

<!-- EN ATTENTE : courbe et CSV relevés -->

## Exploiter les mesures

Dans le tableur, `temps_ms` est la colonne D. Ces formules donnent la moyenne des essais au son sans distraction, puis l'écart-type d'une série placée dans les lignes 2 à 6 :

```text
=MOYENNE.SI.ENS(D:D;B:B;"son";C:C;"non")
=ECARTYPE(D2:D6)
```

L'**écart-type** dit de combien les essais s'écartent, en général, de leur moyenne. Un diagramme en barres, avec une barre par cas, montre les quatre moyennes. Mettre ensuite les résultats de la classe en commun : cinq essais d'une seule personne ne suffisent pas pour conclure.

### Questions pour la classe

1. Quel est l'ordre de grandeur du temps de réaction ?
2. Réagit-on plus vite au son ou à la lumière ?
3. La distraction change-t-elle le résultat ?
4. Quelle distance un vélo parcourt-il pendant la réaction ?
5. Pourquoi l'attente avant le signal change-t-elle à chaque essai ?

<details>
<summary>Réponses attendues</summary>

1. La fiche d'origine donne 200 à 250 ms en moyenne, soit environ un quart de seconde. Pendant ce temps, l'œil ou l'oreille capte le signal, un message nerveux va jusqu'au cerveau, puis un autre part vers les muscles du doigt.
2. En général, un peu plus vite au son, de quelques dizaines de millisecondes : l'œil met plus de temps que l'oreille à transformer le signal en message nerveux. L'écart est petit. Il peut disparaître dans la dispersion d'une seule série, d'où l'intérêt de réunir les mesures de la classe.
3. On s'attend à une moyenne plus grande, et souvent à des essais plus dispersés : l'attention est partagée. Pour conclure, comparer l'écart entre les deux moyennes à la dispersion des essais. Si l'écart est plus petit, les mesures ne permettent pas de trancher.
4. La distance est la vitesse multipliée par le temps : _d_ = _v_ × _t_. À 20 km/h, soit 5,6 m/s, un temps de 0,25 s donne 5,6 × 0,25 = 1,4 m. À 50 km/h, soit 13,9 m/s, une voiture parcourt 3,5 m.

   Sur la route, la réaction est plus longue : il faut reconnaître le danger, décider, puis déplacer la main ou le pied. La distance parcourue augmente d'autant.

5. Pour empêcher de deviner. Avec une attente fixe, on finirait par appuyer en rythme, et la mesure ne serait plus celle d'une réaction.

</details>

## Limites et incertitudes

- **L'exactitude du chronométrage n'a pas été mesurée.** Le temps affiché comprend aussi le court délai du signal et de la lecture du bouton. Ce délai peut être différent pour le son et pour la lumière : ne pas interpréter un écart de quelques millisecondes.
- **Le temps varie d'un essai à l'autre**, même chez une personne attentive. Se fier à une moyenne, jamais à un essai seul.
- **Les réponses trop lentes manquent dans la moyenne.** Un « Pas de réponse » n'est pas enregistré. S'il arrive surtout avec la distraction, la moyenne sous-estime son effet : noter combien de fois il apparaît.
- **Appuyer sur un bouton attendu n'est pas freiner.** L'expérience mesure une réaction simple, dans de bonnes conditions.

## Pour aller plus loin

- Comparer plusieurs moments de la journée, ou la main droite et la main gauche.
- Comparer plusieurs distractions. Le fichier ne note que `oui` ou `non` : le copier et l'effacer entre deux distractions.
- Passer à dix essais par série : cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du code, puis, dans cet [éditeur en ligne](../../micropython/outils/steami-python/index.md), sur **Ouvrir dans un nouveau projet**. Donner à `ESSAIS_PAR_SERIE` la valeur 10 et [essayer sur la carte](../../micropython/outils/steami-python/carte.md#essayer). La moyenne devient-elle plus stable ?
- Lire un programme plus court sur la même idée : [Le chronomètre de réaction](../../micropython/projets/jeux/reaction-timer.md).

_Adapté des fiches [Mesurer le temps de réaction](https://wiki.labaixbidouille.com/ressources/thedexterlab/temps-reaction-demi-seconde) et [Mesurer l'effet des distractions sur le temps de réaction](https://wiki.labaixbidouille.com/ressources/thedexterlab/distraction-temps-reaction) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
