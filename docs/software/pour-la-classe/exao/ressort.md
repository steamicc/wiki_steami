---
title: Comment trouver la raideur d'un ressort en le laissant osciller ?
sidebar_label: Oscillations d'un ressort
sidebar_position: 8
description: "Mesurer la période d'une masse suspendue à un ressort avec le capteur de distance de la carte STeaMi, puis en déduire la raideur du ressort : montage, protocole, calcul et limites."
---

import TOCInline from '@theme/TOCInline';

# Comment trouver la raideur d'un ressort en le laissant osciller ?

Une masse accrochée à un ressort monte et descend toujours au même rythme. Ce rythme suffit pour savoir si le ressort est souple ou raide. La carte suit la masse à distance, sans la toucher, et donne la durée d'un aller-retour.

:::info En bref

- **Disciplines** : physique-chimie (oscillations, forces), mathématiques (fonction sinusoïdale, proportionnalité).
- **Niveau indicatif** : lycée ; au collège, comparer seulement les périodes de plusieurs masses.
- **Durée** : environ 1 h 30, montage compris.
- **Matériel** : une carte STeaMi, un ressort souple (environ 10 N/m), un support stable et sa pince, trois masses à crochet de 100 à 300 g, une balance, un carton clair et léger, du fil solide, une règle, de l'adhésif, un tableur.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce que mesure la carte

Le [capteur de distance](../../../hardware/main-components/sensors/vl53l1x.md) envoie une lumière infrarouge, invisible, et mesure le temps qu'elle met à revenir. Il en déduit la distance entre la carte et la masse, environ 26 fois par seconde.

La **période**, notée T, est la durée d'une oscillation complète : la masse repasse au même endroit, dans le même sens. La **raideur**, notée k, est la force qu'il faut pour allonger le ressort d'un mètre. Elle s'exprime en newtons par mètre (N/m) : plus elle est grande, plus le ressort est dur à étirer.

L'écran donne la période. La raideur reste à calculer.

## Le montage

![Gros plan de la face avant de la STeaMi V1c : le capteur de distance est entouré. À côté, la face avant entière, avec le cadre du gros plan.](/img/hardware/sur-la-carte/vl53l1x-v1c.webp)

<!-- EN ATTENTE : photo du montage -->

1. Fixer le support pour qu'il ne puisse ni basculer ni vibrer : une pince serrée sur la table, ou un pied lourd.
2. Coller le carton clair, bien à plat, sous la masse. Il aide le capteur à la voir.
3. Peser ensemble **tout ce qui sera accroché au ressort** : masse, crochet et carton. Noter le résultat.
4. Accrocher le ressort au support et la masse au ressort. Bloquer les deux crochets avec de l'adhésif, pour que rien ne se décroche pendant les oscillations.
5. Vérifier que le ressort est **assez étiré au repos**. Le mesurer à vide, puis avec la plus petite masse arrêtée : il doit s'être allongé d'au moins 6 cm. Sinon, il se détendrait en haut de chaque oscillation, et la période serait fausse. Prendre alors une masse plus lourde ou un ressort plus souple.
6. Relier la masse au support par un **fil de sécurité**. Il doit rester détendu pendant toute l'oscillation, mais arrêter la masse avant la carte si elle se décroche.
7. Poser la carte **à plat sous la masse**, l'écran et le capteur vers le haut. Prévoir au moins 10 cm entre la carte et le point le plus bas de la masse, et moins d'un mètre jusqu'à son point le plus haut.
8. Dégager les côtés. Le capteur voit une zone qui s'élargit avec la distance, comme un cône : une main ou un pied de support peut y entrer.

:::warning Une masse qui tombe

Une masse qui se décroche peut casser l'écran ou blesser. Vérifier les crochets et le fil de sécurité avant de poser la carte, puis avant chaque série. Employer de petites masses, garder les pieds et le visage à l'écart, et ne pas trop étirer le ressort : il pourrait lâcher ou rester déformé.

:::

**Autre possibilité : la carte au-dessus.** Une masse qui tombe ne l'atteint pas, mais le montage est moins commode. Fixer solidement la carte au support, le capteur vers le bas, **à côté** du ressort. Le carton doit dépasser sous le capteur, sans que le ressort passe entre les deux. L'écran et les boutons regardent alors le sol : lire la période par-dessous, ou dans la console, la zone de texte où le programme écrit sur l'ordinateur.

<!-- EN ATTENTE : essayer les deux montages, le fil de sécurité et la taille du carton -->

## Le programme

Un appui sur A lance une mesure de 10 secondes. La carte garde les distances en mémoire, les écrit dans le fichier, puis affiche la période.

```python file=.external/micropython-steami-sample/examples/exao/ressort/main.py confirm="Nomme le fichier du disque USB RESSORT.CSV et y ajoute les mesures de chaque série après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

**Dossier** : <LienSample id="exao/ressort" />.

:::warning Un seul fichier de mesures sur la carte

Les mesures vont dans `RESSORT.CSV`. Si l'écran affiche « Autre fichier », la carte contient encore les mesures d'une autre activité : **B** les efface pour de bon, **A** continue sans rien enregistrer. Les [récupérer](./index.md#recuperer-les-mesures) avant de les effacer.

:::

## Le protocole

### Réussir une série

Travailler **à deux** : une personne tient la masse, l'autre appuie sur A.

1. Démarrer le programme en tenant **B** jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)), pour partir d'un fichier vide.
2. Attendre que la masse soit **arrêtée**.
3. L'écarter vers le bas de 3 à 5 cm, bien à la verticale, et la **tenir** immobile. La prendre par les côtés, sans mettre la main sous le carton.
4. Appuyer sur **A**, puis retirer aussitôt la main de la carte. L'écran affiche « Mesure ».
5. **Lâcher** la masse tout de suite après, sans la pousser, et retirer la main par le côté. La masse doit monter et descendre sans se balancer.
6. Ne plus rien toucher pendant les 10 secondes. L'écran ne change pas : le redessiner ferait perdre des mesures.
7. Attendre la fin de l'enregistrement, plus long que la mesure. Le bouton **A** ne répond pas pendant ce temps.
8. Noter la masse et la période : la période n'est pas dans le fichier. Numéroter les séries dans l'ordre, car l'écran ne donne pas de numéro.

:::warning Lâcher raté : refaire la série

Une masse encore en mouvement à l'appui sur A, ou rattrapée puis relâchée pendant la mesure, peut donner une période fausse **sans aucun message**. Appuyer sur **A** pour arrêter, attendre la fin de l'enregistrement, ne pas retenir la période affichée, puis recommencer avec une masse arrêtée et tenue. Les mesures ratées restent en général dans le fichier : les compter dans la numérotation.

:::

### Effet de la masse

1. Faire deux ou trois séries avec la première masse. Les chiffres qui changent d'une série à l'autre ne sont pas sûrs.
2. Recommencer avec au moins deux autres masses, en pesant chaque fois tout ce qui est accroché.
3. À chaque changement, vérifier les crochets, le fil de sécurité et la distance à la carte : une masse plus lourde descend plus bas.

Le fichier contient environ 6 séries complètes. Ensuite, l'écran affiche « fichier plein », mais donne toujours la période : l'étude peut continuer en la notant à la main. Pour garder d'autres courbes, copier le fichier, puis l'effacer avec **B** au démarrage.

### Effet de l'amplitude

L'**amplitude** est l'écart entre la position moyenne de la masse et son point le plus haut ou le plus bas. Garder la même masse et comparer un départ à 3 cm avec un départ à 5 cm. Ne pas dépasser 5 cm, sauf si le ressort est nettement plus étiré au repos : il doit rester tendu, sans que ses spires se touchent, même quand la masse est au plus haut.

### Ce que dit l'écran

Après une série réussie, l'écran donne la période et le nombre de périodes utilisées pour la calculer. Par exemple :

```text
0.889
s
10 périodes
A : démarrer
```

Les autres messages :

| Message                         | Signification                                                                                                                                                                                            |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| « Pas assez d'oscillations »    | moins de 3 périodes régulières de suite, ou un mouvement de moins de 1,5 cm de part et d'autre de la moyenne : écarter davantage la masse, sans détendre le ressort, et la lâcher aussitôt après l'appui |
| « Masse perdue »                | pas de période, et la masse n'a pas été vue pendant plus de 0,2 seconde : elle se balance de côté, ou elle est trop loin                                                                                 |
| « Série courte »                | moins de 10 mesures en tout ; rien n'est écrit                                                                                                                                                           |
| « Pas de capteur »              | le capteur ne répond pas, ou s'est arrêté pendant la mesure. Appuyer sur **A** pour réessayer ; si le message revient, redémarrer la carte                                                               |
| « 12 perdues »                  | exemple : 12 mesures manquent, soit plus d'une sur dix, et ne sont pas dans le fichier. Mieux viser, puis refaire la série, surtout si la période est courte                                             |
| « fichier plein »               | la dernière série est coupée ou absente du fichier                                                                                                                                                       |
| « incomplet », « sans fichier » | la série n'est enregistrée qu'en partie, ou pas du tout. La refaire ; si le message revient, relancer le programme                                                                                       |

Une série sans période est tout de même écrite dans le fichier si elle compte au moins 10 mesures.

## Les résultats

<!-- EN ATTENTE : courbe et CSV relevés -->

Le fichier `RESSORT.CSV` a deux colonnes :

| Colonne       | Contenu                                                       |
| ------------- | ------------------------------------------------------------- |
| `temps_ms`    | temps depuis la première mesure de la série, en millisecondes |
| `distance_mm` | distance entre la carte et la masse, en millimètres           |

Le temps repart de 0 à chaque série : c'est ce qui sépare deux séries dans le fichier. Pour l'ouvrir sur l'ordinateur, voir [Récupérer les mesures](./index.md#recuperer-les-mesures).

## Exploiter les mesures

### Lire la courbe

Tracer `distance_mm` en fonction de `temps_ms`, pour une seule série, avec un graphique en nuage de points. Après le lâcher, la courbe attendue est une **sinusoïde** : une vague régulière.

| Sur la courbe                                                | Pour la masse                                                          |
| ------------------------------------------------------------ | ---------------------------------------------------------------------- |
| petit palier au début                                        | elle est encore tenue à la main                                        |
| sommet                                                       | elle est au plus haut, si la carte est dessous                         |
| creux                                                        | elle est au plus bas, si la carte est dessous                          |
| ligne du milieu, entre sommets et creux                      | sa position d'équilibre, où elle s'arrêterait                          |
| durée entre deux sommets voisins                             | la période                                                             |
| moitié de la hauteur entre un creux et un sommet             | l'amplitude                                                            |
| endroit où la courbe est la plus raide, à la ligne du milieu | elle va le plus vite                                                   |
| vagues de moins en moins hautes                              | les frottements l'amortissent, sans changer le rythme de façon visible |

Avec la carte au-dessus, sommets et creux sont échangés : la distance est la plus grande quand la masse est au plus bas.

Pour retrouver la période à la main, mesurer la durée entre deux sommets éloignés, puis la diviser par le nombre de périodes qui les séparent. Le programme fait un calcul voisin : il repère les passages par la ligne du milieu, toujours dans le même sens, car la courbe y est raide et l'instant plus facile à situer. Il retire aussi la première ou la dernière période quand elle diffère nettement des autres : c'est le plus souvent l'effet de la main.

### Calculer la raideur

**La loi.** Pour une masse accrochée à un ressort beaucoup plus léger qu'elle :

```text
T = 2π × √(m / k)     donc     k = 4π² × m / T²
```

T est en secondes, m en **kilogrammes** et k en newtons par mètre. La masse m est celle de tout ce qui est accroché au ressort.

**Exemple de calcul**, avec des valeurs choisies et non mesurées : m = 200 g, soit 0,200 kg, et T = 0,889 s.

1. T² = 0,889² = 0,790 s².
2. 4π² × m = 39,48 × 0,200 = 7,90.
3. k = 7,90 / 0,790 = 10,0 N/m.

Dans le tableur, avec la masse en kilogrammes en `A2` et la période en `B2` : `=4*PI()^2*A2/B2^2`.

Ces périodes sont **calculées** avec la loi pour un ressort de 10 N/m ; elles servent d'ordre de grandeur :

| Masse (kg) | Période calculée (s) | T² (s²) |
| :--------: | :------------------: | :-----: |
|   0,100    |         0,63         |  0,39   |
|   0,200    |         0,89         |  0,79   |
|   0,300    |         1,09         |  1,18   |

### Vérifier la loi avec plusieurs masses

Un seul couple de valeurs donne une raideur, mais ne prouve pas la loi. Avec plusieurs masses, ajouter une colonne T², puis tracer **T² en fonction de m**. D'après la loi, T² = (4π² / k) × m : les points doivent s'aligner, et la pente de la droite vaut 4π² / k. La raideur est donc 4π² divisé par la pente. Pour l'exemple, la pente est de 3,95 s²/kg.

### Comparer avec la mesure sans mouvement

La raideur se mesure aussi avec une règle, masse arrêtée. Mesurer la longueur du ressort avec une première masse, puis avec une masse plus lourde :

```text
k = g × (différence des masses) / (différence des longueurs)
```

Les masses sont en kilogrammes, les longueurs en mètres, et g = 9,81 N/kg. Exemple de calcul : 100 g de plus allongent le ressort de 9,8 cm. La raideur est 9,81 × 0,100 / 0,098 = 10,0 N/m.

Comparer deux masses, plutôt qu'une masse et le ressort à vide, évite une erreur : les spires de certains ressorts sont serrées au repos, et il faut déjà une force pour commencer à les écarter.

### Questions pour la classe

1. La période double-t-elle quand la masse double ?
2. Lâcher la masse de plus bas change-t-il la période ?
3. Avec la même masse, un ressort plus raide oscille-t-il plus vite ou moins vite ?
4. La droite de T² en fonction de m passe-t-elle par l'origine ?
5. Les deux mesures de la raideur, avec et sans mouvement, donnent-elles le même résultat ?
6. Le même montage aurait-il la même période sur la Lune ?

<details>
<summary>Réponses attendues</summary>

1. Non. Elle est multipliée par √2, soit environ 1,41. Il faut une masse quatre fois plus grande pour doubler la période.
2. Non, d'après la loi : l'amplitude n'y figure pas. La masse parcourt plus de chemin, mais elle va plus vite. Les écarts doivent être du même ordre que ceux entre deux séries identiques, tant que le ressort reste tendu et n'est pas trop étiré.
3. Plus vite : k est au dénominateur, donc la période diminue quand la raideur augmente.
4. Pas tout à fait. Une partie du ressort bouge avec la masse, et la loi simple l'oublie : la droite coupe l'axe vertical un peu au-dessus de zéro. L'écart peut être trop petit pour se voir.
5. Elles doivent être proches. Pour juger l'écart, le comparer à celui entre plusieurs séries et à l'erreur de lecture sur la règle. La mesure avec mouvement donne une valeur un peu trop petite si la masse du ressort est négligée.
6. Oui, d'après la loi : _g_ n'y figure pas. Le ressort serait moins allongé au repos, mais la masse oscillerait au même rythme. Un pendule, lui, serait plus lent.

</details>

## Limites et incertitudes

- **Le lâcher** est le point le plus délicat. Dans des simulations du programme, un geste raté donnait une période fausse de 3 à 10 %, sans avertissement. Une série qui s'écarte des autres est à refaire.
- **La période compte double** : 1 % d'erreur sur T donne environ 2 % d'erreur sur k. Une erreur de 1 % sur la masse ne donne que 1 %.
- **La masse du ressort** est négligée par la loi. En théorie, un ressort régulier compte comme si un tiers de sa masse était accroché au bout. Exemple de calcul : un ressort de 20 g avec une masse de 200 g donne une raideur trop petite d'environ 3 %. Employer des masses bien plus lourdes que le ressort, ou ajouter ce tiers à m.
- **Le programme est prévu pour des périodes de 0,3 à 2 secondes.** Plus courtes, elles ont trop peu de mesures par oscillation. Vers 2 secondes, une série ne contient que 4 ou 5 oscillations : un lâcher tardif suffit pour ne pas avoir de période.
- **La portée** est d'environ 1,3 m avec le réglage rapide de ce programme. Elle est plus courte si le carton est petit, sombre ou de côté. Le plein soleil, qui contient de l'infrarouge, gêne aussi le capteur.
- **Un balancement de côté** ajoute un second mouvement et peut faire sortir la masse de la zone vue. Pour certaines masses, il apparaît même après un bon lâcher : changer un peu la masse.
- **Un carton trop grand** freine la masse dans l'air, et les oscillations faiblissent plus vite. Le garder léger, juste assez large pour être vu.
- **Les décimales** : l'écran en montre trois, ce qui ne garantit pas une exactitude au millième de seconde. Ne garder que les chiffres qui se répètent d'une série à l'autre.

<!-- EN ATTENTE : période relevée sur un vrai ressort, comparée à un chronomètre et à la mesure statique ; dispersion entre plusieurs séries identiques -->

## Pour aller plus loin

- **Une balance sans pesanteur.** Une fois la raideur connue, accrocher un objet de masse inconnue, mesurer la période et calculer m = k × T² / (4π²). Vérifier ensuite avec la balance.
- **Deux ressorts identiques.** Les accrocher l'un sous l'autre, puis côte à côte, avec la même masse. D'après la théorie, la raideur est divisée par deux dans le premier cas et doublée dans le second.
- **L'amortissement.** Relever la hauteur des sommets successifs au-dessus de la ligne du milieu : comment diminue-t-elle ? Recommencer avec un carton plus grand.
- **Un autre oscillateur.** Comparer avec la [période d'un pendule](./pendule.md), où la masse ne compte pas.
