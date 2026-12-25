---
title: Comment lire la vitesse d'un mobile sur un graphique ?
sidebar_label: Position et temps
sidebar_position: 7
description: "Tracer le graphique position-temps d'un chariot ou d'une balle avec le capteur de distance de la carte STeaMi : protocole, calcul de la vitesse, plan incliné et limites."
---

import TOCInline from '@theme/TOCInline';

# Comment lire la vitesse d'un mobile sur un graphique ?

Un chariot avance, s'arrête, repart. Sur un graphique, ces trois moments ont chacun leur forme. La carte relève la position du chariot pendant qu'il roule, puis donne deux points de la courbe pour calculer sa vitesse.

:::info En bref

- **Disciplines** : physique-chimie (mouvement et vitesse), mathématiques (lecture de graphique, pente d'une droite).
- **Niveau indicatif** : collège pour le mouvement à vitesse constante, lycée pour le mouvement accéléré.
- **Durée** : une séance d'une heure ; prévoir une seconde séance pour le plan incliné.
- **Matériel** : une carte STeaMi par groupe ; un mobile (chariot, petite voiture ou balle assez grosse) ; un carton clair ; de quoi caler la carte et arrêter le mobile ; un mètre ruban ; un tableur. Pour le plan incliné, une planche et des cales.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce que mesure la carte

Le [capteur de distance](../../../hardware/main-components/sensors/vl53l1x.md) envoie une lumière infrarouge, invisible, et mesure le temps qu'elle met à revenir. Il en déduit la distance entre la carte et l'objet qui lui fait face.

Si le mobile se déplace en ligne droite devant la carte, cette distance est sa **position** sur une règle imaginaire, dont le zéro est sur la carte. La position augmente quand il s'éloigne et diminue quand il s'approche.

## Le montage

![Gros plan de la face avant de la STeaMi V1c : le capteur de distance est entouré. À côté, la face avant entière, avec le cadre du gros plan.](/img/hardware/sur-la-carte/vl53l1x-v1c.webp)

<!-- EN ATTENTE : photo du montage -->

1. Fixer le carton clair sur le mobile, face à la carte : le capteur voit mal un objet petit ou sombre. Pour une balle, sans carton, en choisir une claire.
2. Caler la carte **debout**, au bout du trajet, pour qu'un appui sur A ne la fasse pas bouger. Le capteur est sur la face avant, du côté de l'écran : c'est cette face qui regarde le mobile. L'écran se lit donc du côté du mobile.
3. Tracer ou matérialiser une ligne droite devant le capteur. Le mobile doit rester sur cette ligne, à **moins de 1,3 m** de la carte pendant tout le trajet.
4. Dégager les côtés. Le capteur voit une zone qui s'élargit avec la distance, comme un cône : une main, un livre ou le bord d'une table peut y entrer.
5. Prévoir un arrêt souple au bout du trajet, un chiffon par exemple. Un mobile qui rebondit de 5 cm fait un aller-retour, et la carte ne donne alors pas de vitesse.

<!-- EN ATTENTE : à l'essai, vérifier si la table elle-même gêne le capteur quand la carte est debout, et s'il faut surélever la carte ; essayer aussi les façons de lancer le mobile (geste bref par les côtés, fil) et l'arrêt bas devant la carte -->

## Le programme

Un appui sur A lance une série de 5 secondes. La carte prend environ 26 mesures par seconde et les garde en mémoire, puis les écrit dans le fichier. L'écran donne enfin la vitesse moyenne au milieu du trajet.

```python file=.external/micropython-steami-sample/examples/exao/position-temps/main.py confirm="Nomme le fichier du disque USB POSITION.CSV et y ajoute les mesures de chaque série après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

**Dossier** : <LienSample id="exao/position-temps" />.

:::warning Un seul fichier de mesures sur la carte

Les mesures vont dans `POSITION.CSV`. Si l'écran affiche « Autre fichier », la carte contient encore les mesures d'une autre activité : **B** les efface pour de bon, **A** continue sans rien enregistrer. Les [récupérer](./index.md#recuperer-les-mesures) avant de les effacer.

:::

## Le protocole

1. Démarrer le programme en tenant **B** jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)), pour partir d'un fichier vide.
2. Placer le mobile sur la ligne, à une dizaine de centimètres de la carte. Mesurer au mètre ruban le trajet prévu : au moins 30 cm.
3. Appuyer sur **A**, puis retirer la main **derrière la carte**. L'écran affiche « Mesure ».
4. Laisser le mobile immobile un instant : c'est le premier palier de la courbe. Puis le lancer **sans passer la main entre lui et la carte** : le tenir par les côtés ou par le dessus, derrière le carton, et le pousser d'un geste bref ; ou tirer un chariot par un fil, depuis l'autre bout. Le trajet doit durer au moins une seconde et finir avant la fin des 5 secondes. Pour arrêter la série plus tôt, appuyer de nouveau sur **A** : les mesures déjà faites sont gardées.
5. Attendre la fin de l'enregistrement, qui prend plusieurs secondes. Le bouton **A** ne répond pas pendant ce temps.
6. Numéroter les séries dans l'ordre, car l'écran ne donne pas de numéro. Noter la vitesse, le sens et les deux points affichés : ils ne sont pas dans le fichier.
7. Refaire une série plus lente, une plus rapide, puis une où le mobile vient **vers** la carte. Pour celle-ci, partir à moins de 1,3 m, pousser le mobile par l'arrière, du côté opposé à la carte, et placer un arrêt bas à une dizaine de centimètres devant elle, sous la zone vue par le capteur.
8. Copier le fichier (voir [Récupérer les mesures](./index.md#recuperer-les-mesures)).

Le fichier contient environ 13 séries complètes. Ensuite, l'écran affiche « fichier plein ».

### Ce que dit l'écran

Après une série réussie, l'écran donne la vitesse, le sens du mouvement et deux points de la courbe. Par exemple :

```text
20.0
cm/s s'éloigne
420 à 780 mm
1900 à 3700 ms
```

Le mobile est passé à 420 mm de la carte à l'instant 1 900 ms, puis à 780 mm à l'instant 3 700 ms.

Les autres messages :

| Message                         | Signification                                                                                                                      |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| « Immobile »                    | la distance a changé de moins de 5 cm entre le début et la fin                                                                     |
| « Aller-retour »                | le mobile a fait 5 cm ou plus dans chaque sens ; un rebond suffit                                                                  |
| « Trop rapide »                 | le geste est trop vif, ou la distance a sauté d'un coup : une main retirée de devant le capteur, ou un mur vu à la place du mobile |
| « Trop agité »                  | les mesures varient trop pour y reconnaître un trajet : agrandir le carton ou allonger le trajet                                   |
| « Trop loin »                   | le capteur n'a pas vu le mobile pendant plus de 0,3 seconde : rapprocher le trajet, ou mieux viser                                 |
| « Série courte »                | moins de 10 mesures en tout ; rien n'est écrit                                                                                     |
| « Pas de capteur »              | le capteur ne répond pas. Si le message revient à la série suivante, redémarrer la carte                                           |
| « 12 perdues »                  | exemple : 12 mesures manquent, et ne sont pas dans le fichier. Mieux viser, puis refaire la série                                  |
| « fichier plein »               | la dernière série est coupée ou absente du fichier : le copier, puis l'effacer avec **B** au démarrage                             |
| « incomplet », « sans fichier » | la série n'est enregistrée qu'en partie, ou pas du tout. La refaire ; si le message revient, relancer le programme                 |

Une série sans vitesse est tout de même écrite dans le fichier si elle compte au moins 10 mesures. Rien n'est écrit après « Série courte », ni parfois après « Trop loin » ou « Pas de capteur » : si l'écran n'a pas montré « Enregistrement », la série n'est pas dans le fichier. Numéroter toutes les séries enregistrées, même ratées. Quand l'écran a deux problèmes à signaler, il ne montre plus les deux points ; ils restent dans la console, la zone de texte où le programme écrit sur l'ordinateur.

## Les résultats

<!-- EN ATTENTE : courbe et CSV relevés -->

Le fichier `POSITION.CSV` a deux colonnes :

| Colonne       | Contenu                                                       |
| ------------- | ------------------------------------------------------------- |
| `temps_ms`    | temps depuis la première mesure de la série, en millisecondes |
| `distance_mm` | distance entre la carte et le mobile, en millimètres          |

Le temps repart de 0 à chaque série : c'est ce qui sépare deux séries dans le fichier.

## Exploiter les mesures

Tracer `distance_mm` en fonction de `temps_ms`, pour une seule série, avec un graphique en nuage de points.

### Lire le graphique

La courbe **n'est pas le dessin du trajet** : le mobile roule en ligne droite sur la table, même quand la courbe monte ou descend. Elle montre où il se trouve à chaque instant.

| Forme de la courbe             | Mouvement du mobile                             |
| ------------------------------ | ----------------------------------------------- |
| palier (ligne horizontale)     | il est arrêté : le temps passe, pas la position |
| droite qui monte               | il s'éloigne à vitesse constante                |
| droite qui descend             | il s'approche à vitesse constante               |
| droite plus raide              | il va plus vite                                 |
| courbe de plus en plus raide   | il accélère                                     |
| courbe de moins en moins raide | il ralentit                                     |

La **pente** de la courbe est la vitesse : c'est la variation de position divisée par la durée.

### Refaire le calcul de l'écran

Avec les deux points de l'exemple :

1. Variation de position : 780 − 420 = 360 mm, soit 36 cm.
2. Durée : 3 700 − 1 900 = 1 800 ms, soit 1,8 s.
3. Vitesse moyenne : 36 / 1,8 = 20 cm/s, soit 0,20 m/s.

Placer ensuite les deux points de sa propre série sur le graphique, tracer la droite qui les joint et refaire ce calcul : le résultat doit être celui de l'écran. Les points peuvent tomber entre deux mesures du fichier, et un peu à côté d'elles : le programme lisse la courbe avant de les chercher.

Le tableur donne aussi la pente à partir de toutes les mesures du milieu du trajet. Si elles sont dans les lignes 50 à 90 :

```text
=PENTE(B50:B90;A50:A90)
```

Le résultat est en millimètres par milliseconde, c'est-à-dire en mètres par seconde. Il est proche de celui de l'écran si la vitesse est constante, et négatif si le mobile s'approche. L'écran, lui, donne toujours une valeur positive et écrit le sens.

### Pourquoi seulement le milieu du trajet ?

Au départ et à l'arrivée, le mobile va lentement : les mesures se confondent avec celles du repos, et l'instant exact du départ est difficile à voir. Une erreur sur cet instant fausserait la durée, donc la vitesse.

Le programme laisse donc de côté les premiers et les derniers 20 % **de la distance parcourue**. Dans l'exemple, le mobile est allé de 300 à 900 mm, soit 600 mm : le calcul commence 120 mm après le départ, à 420 mm, et finit 120 mm avant l'arrivée, à 780 mm.

La vitesse affichée est donc une moyenne sur le milieu du trajet, pas sur le trajet entier. Un arrêt au milieu compte dans la durée et fait baisser cette moyenne.

### Questions pour la classe

1. À quels instants le mobile part-il et s'arrête-t-il ?
2. De deux séries, comment reconnaître la plus rapide sans calcul ?
3. Que devient la courbe quand le mobile vient vers la carte ?
4. La vitesse est-elle constante pendant le trajet ?
5. Pourquoi la distance totale divisée par la durée totale ne donne-t-elle pas la vitesse de l'écran ?
6. Une courbe position-temps peut-elle être verticale ?

<details>
<summary>Réponses attendues</summary>

1. Le départ est la fin du premier palier, et l'arrêt le début du dernier. Ces instants se lisent à peu près, car la courbe s'arrondit entre un palier et une droite.
2. Sur un même graphique, avec les mêmes échelles, la plus rapide a la courbe la plus raide. Avec des échelles différentes, l'œil se trompe : comparer les pentes calculées.
3. Elle descend, car la distance à la carte diminue. La pente est négative.
4. Elle l'est si les points du milieu s'alignent. Un mobile lancé à la main puis laissé libre ralentit souvent, à cause des frottements : la courbe devient alors de moins en moins raide.
5. Le trajet entier contient le départ et l'arrêt, plus lents que le milieu. Sa vitesse moyenne est en général plus petite. Si la durée comprend aussi les paliers, elle est encore plus petite.
6. Non : le mobile serait à plusieurs endroits au même instant. Un saut presque vertical vient d'un changement de cible, par exemple une main retirée de devant le capteur.

</details>

## Un mobile qui accélère : le plan incliné

1. Poser une extrémité de la planche sur une cale de quelques centimètres. Placer un arrêt souple en bas.
2. Caler la carte **en haut**, le capteur dirigé vers le bas de la planche, le long de la pente.
3. Tenir le mobile immobile, une dizaine de centimètres plus bas que la carte, en le retenant par l'avant avec une règle : ni la règle ni la main ne doivent se trouver entre lui et le capteur.
4. Appuyer sur **A**, attendre un instant, puis retirer la règle vers le bas, d'un geste franc, **sans pousser** le mobile.
5. Si l'écran répond « Trop rapide », ou si le trajet dure moins d'une seconde, baisser la cale.

La courbe attendue n'est plus une droite : elle est de plus en plus raide. Si l'accélération _a_ est constante et que le mobile part du repos à l'instant _t_₀ et à la position _x_₀, sa position est :

_x_ = _x_₀ + ½ × _a_ × (_t_ − _t_₀)²

C'est un arc de **parabole**. Pour le comparer aux mesures :

- garder seulement les points entre le départ et l'arrêt, avec le temps en secondes et la position en mètres ;
- demander une courbe de tendance **polynomiale de degré 2**. Le nombre devant _t_² vaut la moitié de l'accélération, en m/s².

La vitesse affichée par l'écran reste une moyenne au milieu du trajet : le mobile va moins vite avant, et plus vite après.

### Questions sur le plan incliné

1. Entre des instants régulièrement espacés, les distances parcourues sont-elles égales ?
2. À 80 % du trajet, le mobile a parcouru quatre fois plus de distance qu'à 20 %. A-t-il mis quatre fois plus de temps depuis le départ ?
3. Que change une pente plus forte ?
4. Peut-on en déduire _g_, l'accélération de la pesanteur ?

<details>
<summary>Réponses attendues</summary>

1. Non, elles augmentent : le mobile va de plus en plus vite. À vitesse constante, elles seraient égales.
2. Non, seulement deux fois plus, car la distance varie comme le carré de la durée. À vitesse constante, ce serait bien quatre fois plus. Lire l'instant du départ sur le graphique, puis comparer avec les deux instants de l'écran. L'accord ne peut être qu'approché, car l'instant du départ se lit mal.
3. L'accélération est plus grande : la courbe se redresse plus tôt et le trajet dure moins longtemps.
4. Pas directement. Sans frottement et sans roue à faire tourner, l'accélération serait _g_ × _h_ / _L_, avec _h_ la hauteur de la cale et _L_ la longueur de la planche entre le point d'appui et la cale. Un vrai mobile accélère moins : il y a des frottements, et ses roues, ou la balle elle-même, doivent aussi se mettre à tourner. Cette expérience montre la forme du mouvement ; elle ne donne pas une bonne valeur de _g_.

</details>

## Limites et incertitudes

- **La portée** est d'environ 1,3 m avec le réglage rapide de ce programme. Elle est plus courte si le mobile est petit, sombre ou de côté. Le plein soleil, qui contient de l'infrarouge, gêne aussi le capteur.
- **Un mur derrière le mobile** peut être mesuré à sa place quand celui-ci sort de la zone vue. La distance saute alors, et l'écran répond souvent « Trop rapide ». Si le mobile n'est jamais vu et que le mur est à portée, la carte mesure le mur et répond « Immobile ».
- **Une main devant le capteur** est mesurée comme un mobile. Retirée d'un coup, elle fait sauter la distance ; si elle s'attarde, elle peut donner une vitesse fausse, sans message. Vérifier la courbe avant de garder un résultat.
- **Un geste trop vif** laisse trop peu de mesures au milieu du trajet : il s'écoule environ 40 ms entre deux mesures. À 50 cm/s, le mobile avance de 2 cm pendant ce temps.
- **Un trajet court** donne une vitesse moins sûre. Exemple de calcul, en supposant une erreur de 5 mm sur chacune des deux positions, dans le pire sens : sur 60 cm de trajet, le milieu fait 36 cm et l'erreur atteint environ 3 % ; sur 15 cm, le milieu fait 9 cm et elle atteint environ 11 %.
- **La dispersion des mesures sur un mobile n'a pas été évaluée.** La décimale affichée ne garantit donc pas une exactitude au millimètre par seconde. L'estimer en classe : laisser le mobile immobile pendant une série, et regarder dans le fichier de combien la distance varie. Recommencer à plusieurs distances.
- **Deux lancers à la main ne sont pas identiques.** Un écart entre deux séries vient aussi du geste.

<!-- EN ATTENTE : bruit relevé à 30, 80 et 120 cm, sur une cible fixe puis sur un mobile ; comparaison avec une vidéo ou un chronomètre -->

## Pour aller plus loin

- **Jouer une courbe.** Dessiner un graphique au tableau, par exemple un palier, une montée, un palier, puis une descente. Une personne tient un carton devant elle et se déplace pour le reproduire, à moins de 1,3 m de la carte. Comparer les deux courbes au tableur. L'écran répond « Aller-retour », mais les mesures sont bien dans le fichier.
- **Vérifier autrement.** Filmer le mobile devant un mètre ruban, lire deux positions et deux instants sur la vidéo, puis comparer les vitesses.
- **Mesurer une vitesse sans graphique.** Le projet [Mesurer une vitesse sans contact](../../micropython/projets/instruments/vitesse.md) chronomètre une main entre deux distances.
