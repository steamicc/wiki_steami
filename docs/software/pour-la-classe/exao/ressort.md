---
title: "Comment trouver la raideur d'un ressort en le laissant osciller ?"
sidebar_label: Oscillations d'un ressort
sidebar_position: 4
description: 'Accrocher une masse à un ressort, la lâcher, et retrouver la raideur du ressort grâce au rythme des oscillations, suivi sans contact par la carte STeaMi.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Skylab exao -->

# Comment trouver la raideur d'un ressort en le laissant osciller ?

![Trois ressorts identiques suspendus à une barre : plus la masse accrochée est grosse, plus le ressort s'allonge](/img/software/exao/ressort-banniere.webp)

Comment peser un astronaute, là où tout flotte ? Dans la station Skylab, dans les années 1970, l'équipage s'installait sur un siège monté sur des ressorts et le laissait osciller. Plus la personne est massive, plus le va-et-vient est lent. Le rythme du ressort remplace la balance.

Sur une table de classe, l'expérience se fait dans l'autre sens : la masse est connue, et c'est le ressort qui livre son secret, sa **raideur**. Avant de commencer, faire parier la classe. Si la masse double, la durée d'un aller-retour double-t-elle aussi ? Et si on tire deux fois plus fort sur le ressort avant de lâcher ?

:::info En bref

- **Pour qui** : au collège, comparer le rythme de plusieurs masses ; au lycée, calculer la raideur et vérifier la loi.
- **Disciplines** : physique-chimie, mathématiques.
- **Durée** : environ 1 h 30, montage compris.
- **Matériel, par groupe** : une carte STeaMi, un ressort souple (environ 10 N/m), un support stable et haut, trois masses à crochet entre 100 et 300 g, une balance, un carton clair et léger, du fil solide, une règle, de l'adhésif.

:::

:::note Une fiche à essayer avant la classe

Le programme démarre sur une vraie carte, mais l'expérience n'a pas encore été faite en vrai. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : suivre la masse sans la toucher

La **période**, notée T, est la durée d'une oscillation complète : la masse part d'en bas, monte, redescend, et revient à son point de départ.

[![Cinq positions de la masse : tout en bas, au milieu en montant, tout en haut, au milieu en descendant, puis de nouveau tout en bas. Une période est passée, et la ligne qui relie les positions dessine une vague](/img/diagrams/exao-ressort-periode.svg)](pathname:///img/diagrams/exao-ressort-periode.svg)

La carte, posée sous la masse, regarde vers le haut. Son [capteur de distance](../../../hardware/main-components/sensors/vl53l1x.md) envoie une lumière infrarouge, invisible, et mesure le temps qu'elle met à revenir. Il en tire la distance de la masse, environ 26 fois par seconde. La carte enregistre ainsi toute la vague, puis calcule la période.

La **raideur**, notée k, dit combien le ressort résiste quand on l'étire. Un ressort de 10 newtons par mètre (N/m) demande une force de 1 newton, soit le poids d'une masse de 100 g environ, pour s'allonger de 10 cm. Un ressort plus raide s'allonge moins.

## Le montage

[![Le montage vu de côté : un support lourd, un ressort, une masse avec un carton clair dessous, un fil de sécurité détendu, et la carte à plat sous la masse, à 10 cm au moins de son point le plus bas. La carte vue de dessus montre le capteur, à droite de l'écran](/img/diagrams/exao-ressort-montage.svg)](pathname:///img/diagrams/exao-ressort-montage.svg)

_Les numéros du schéma désignent les pièces. Les étapes, elles, se suivent dans l'ordre ci-dessous._

<!-- EN ATTENTE : photo du montage -->

1. **Fixer le support** pour qu'il ne puisse ni basculer ni vibrer. Il doit être haut : avec 300 g, un ressort de 10 N/m s'allonge déjà de 30 cm. Compter environ 65 cm entre la table et le crochet pour un ressort de 10 cm à vide.
2. **Coller le carton clair** sous la masse, bien à plat. Il renvoie la lumière du capteur. Le choisir léger et à peine plus large que la masse : un grand carton freine dans l'air.
3. **Peser ensemble tout ce qui sera accroché** : masse, crochet et carton. C'est cette masse totale, notée m, qui oscille.
4. **Mesurer le ressort à vide**, avec la règle. **Accrocher ensuite la plus petite masse et bloquer les crochets** avec de l'adhésif : rien ne doit sauter pendant les oscillations.
5. **Vérifier l'étirement.** Une fois cette masse arrêtée, le ressort doit être plus long d'au moins 6 cm qu'à vide. Sinon, il se détend en haut de chaque oscillation et le rythme est faussé : prendre une masse plus lourde.
6. **Ajouter le fil de sécurité** entre le support et la masse. Il reste détendu pendant l'oscillation, mais retient la masse avant la carte si elle se décroche.
7. **Poser la carte à plat**, l'écran vers le haut, le capteur juste sous la masse. Laisser au moins 10 cm libres quand la masse est au plus bas.
8. **Dégager les côtés.** Le capteur voit une zone en forme de cône, de plus en plus large : une main ou un pied de support peut y entrer.

Le capteur est à droite de l'écran, sur la face avant :

![Gros plan de la face avant de la STeaMi V1c : le capteur de distance est entouré. À côté, la face avant entière, avec le cadre du gros plan.](/img/hardware/sur-la-carte/vl53l1x-v1c.webp)

:::warning Une masse peut tomber

Elle peut casser l'écran ou blesser. Contrôler les crochets et le fil de sécurité avant chaque série, et garder le visage à l'écart. Ne pas trop étirer le ressort : il pourrait lâcher, ou rester déformé.

:::

<!-- EN ATTENTE : essayer le montage, le fil de sécurité et la taille du carton -->

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/ressort) et le lancer [dans le simulateur](./index.md#simulateur).

Se mettre **à deux** : une personne tient la masse, l'autre s'occupe de la carte.

```python file=.external/micropython-steami-sample/examples/exao/ressort/main.py replie confirm="Nomme le fichier du disque USB RESSORT.CSV et y ajoute les mesures de chaque série après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

1. Brancher la carte à l'ordinateur et cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même**. L'écran affiche « A : démarrer ».
2. Attendre que la masse soit arrêtée. La tirer de 3 à 5 cm vers le bas, bien droit, et la **tenir** par les côtés, sans mettre la main sous le carton.
3. Appuyer sur le **bouton A** de la carte. L'écran affiche « Mesure ».
4. **Lâcher aussitôt**, sans pousser, et retirer la main par le côté.
5. Ne plus rien toucher pendant 10 secondes. L'écran reste figé, c'est normal.
6. Attendre la fin de l'enregistrement, dont l'écran montre l'avancement en pourcentage. Il dure environ 12 secondes. La période s'affiche ensuite.

<video src="/img/software/exao/ressort-video.webm" poster="/img/software/exao/ressort-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : la masse, tenue 5 cm sous sa position de repos, est lâchée juste après l'appui sur A. Elle monte et descend au-dessus de la carte, et sa hauteur dessine une vague. Après la mesure et l'enregistrement, l'écran affiche une période de 0,897 seconde, calculée sur 9 périodes"></video>

_Le vrai programme, avec un ressort simulé de 10 N/m et une masse de 204 g. L'enregistrement est accéléré cinq fois._

La masse doit monter et descendre bien droit, et l'écran donner une durée en secondes, écrite avec un point (0.897 pour 0,897 s), suivie du nombre de périodes utilisées. Pour un autre message, voir [Si ça ne marche pas](#si-ça-ne-marche-pas).

:::warning Un lâcher raté ne se voit pas à l'écran

Si la masse bougeait déjà à l'appui, ou si elle a été rattrapée puis relâchée, la période peut être fausse sans aucun message. Arrêter avec **A**, attendre la fin de l'enregistrement, oublier la valeur affichée, et recommencer.

:::

## L'expérience

Un seul réglage change à la fois. Pour partir d'un fichier vide, tenir le **bouton B** pendant le démarrage du programme, jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)).

### Changer la masse

1. Faire deux séries avec la première masse. Si les deux périodes sont éloignées, en faire une troisième.
2. Recommencer avec les deux autres masses. Chaque fois, peser tout ce qui est accroché et contrôler les crochets.
3. Vérifier aussi les 10 cm au-dessus de la carte : une masse plus lourde descend plus bas. Régler de nouveau la longueur du fil de sécurité.

La carte ne connaît pas la masse, et la période n'est pas dans le fichier. Tout noter au fur et à mesure, y compris les séries ratées : elles sont souvent dans le fichier elles aussi.

| Série | Masse totale m (kg) | Écart au départ (cm) | Période T (s) |
| :---: | :-----------------: | :------------------: | :-----------: |
|   1   |                     |          4           |               |
|   2   |                     |          4           |               |
|   …   |                     |                      |               |

Le fichier contient environ **six séries**. Quand il est plein, l'écran donne encore la période : l'étude peut continuer sur la feuille. Entre deux groupes, [copier le fichier](./index.md#recuperer-les-mesures), puis l'effacer avec **B** : le groupe suivant retrouve toute la place.

### Changer l'écart au départ

Garder la même masse. Comparer un départ à 3 cm et un départ à 5 cm, avec deux séries pour chacun. Rester à 5 cm au plus, pour que le ressort soit toujours tendu quand la masse est en haut.

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés**, avec un ressort calculé de 10 N/m, supposé sans masse. Ils montrent la démarche ; ceux de la classe seront moins réguliers.

[Télécharger ces séries (CSV)](/docs/exao/ressort-simulee.csv) : 1 578 lignes. Le temps repart de 0 à chaque série.

<!-- EN ATTENTE : remplacer par la courbe et le CSV relevés -->

Imaginons un groupe qui a fait deux séries pour chacune de ses trois masses, toujours avec 4 cm d'écart au départ. Il a [récupéré le fichier](./index.md#recuperer-les-mesures) `RESSORT.CSV`. Voici le début de la troisième série, avec 204 g accrochés :

```text
temps_ms;distance_mm
0;217
38;216
76;216
…
646;218
684;222
722;229
760;241
```

Le temps est en millisecondes, la distance en millimètres. Au début, la masse est tenue à 217 mm environ de la carte. Vers 0,7 s, la distance augmente : la masse, lâchée, monte. Le temps repart de 0 à chaque série, ce qui permet de les séparer.

**De la liste à la courbe.** Le groupe trace la distance en fonction du temps, pour cette seule série :

[![Mesures simulées : un court palier tant que la masse est tenue, puis une vague régulière entre 220 et 300 mm environ. Neuf périodes séparent le premier sommet, à 1,06 seconde, du dernier, à 9,12 secondes](/img/diagrams/exao-ressort-courbe.svg)](pathname:///img/diagrams/exao-ressort-courbe.svg)

**De la courbe à la période.** Le premier sommet est à 1,06 s, le dernier à 9,12 s, et neuf périodes les séparent :

T = (9,12 − 1,06) / 9 ≈ 0,90 s.

L'écran, lui, annonçait 0,897 s. Le programme fait un calcul voisin, mais repère les passages au milieu de la vague : l'instant y est plus net qu'à un sommet arrondi.

**De la période à la raideur.** La loi du ressort donne k = 4π² × m / T². Pour cette série :

1. T² = 0,897² = 0,805 s² ;
2. 4π² × m = 39,48 × 0,204 = 8,05 ;
3. k = 8,05 / 0,805 = **10,0 N/m**.

C'est bien la raideur choisie pour la simulation : la méthode retrouve le ressort.

**Et les autres masses ?** Voici la moyenne des deux séries pour chacune (T² et k sont calculés avant d'arrondir T) :

| Masse m (kg) | Période T (s) | T² (s²) | Raideur k (N/m) |
| :----------: | :-----------: | :-----: | :-------------: |
|    0,104     |     0,64      |  0,41   |      10,0       |
|    0,204     |     0,90      |  0,81   |      10,0       |
|    0,304     |     1,10      |  1,20   |      10,0       |

De 104 à 204 g, la masse a presque doublé, mais la période est seulement 1,4 fois plus longue. T², en revanche, double presque lui aussi. Les graphiques le montrent :

[![Mesures simulées. À gauche, la période en fonction de la masse : une courbe qui s'aplatit. À droite, la période au carré : une droite qui passe par zéro, de pente 3,95 secondes carrées par kilogramme environ](/img/diagrams/exao-ressort-raideur.svg)](pathname:///img/diagrams/exao-ressort-raideur.svg)

## Exploiter les mesures

### Au collège

Classer les masses de la plus rapide à la plus lente, puis comparer les départs à 3 cm et à 5 cm. L'écart entre ces deux départs est-il plus grand qu'entre deux séries identiques ? Sinon, rien ne permet de dire que l'écart au départ compte.

Faire aussi raconter la courbe. Aux sommets, la masse est au plus haut et s'arrête un instant. Sur les pentes, elle va vite. Les vagues sont de moins en moins hautes, car les frottements lui prennent peu à peu son énergie, mais le rythme ne change pas de façon visible.

### Au lycée

Pour une masse accrochée à un ressort beaucoup plus léger qu'elle :

```text
T = 2π × √(m / k)
donc k = 4π² × m / T²
```

T est en secondes, m en **kilogrammes** et k en newtons par mètre. Dans une nouvelle feuille du tableur, recopier à partir de la ligne 2 le numéro de série en colonne A, la masse en B et la période en C :

1. En `D2`, calculer la raideur : `=4*PI()^2*B2/C2^2`, puis recopier vers le bas.
2. En `E2`, calculer T² : `=C2*C2`, puis recopier.
3. Tracer E en fonction de B, avec un graphique en nuage de points et une droite de tendance. Des points alignés confirment la loi, ce qu'une seule masse ne peut pas faire.
4. Calculer la raideur à partir de la pente, qui vaut 4π² / k : `=4*PI()^2/3,95`, avec la pente trouvée.

**Vérifier avec une simple règle.** Masse arrêtée, mesurer la longueur du ressort avec une première masse, puis avec une masse plus lourde. Si 100 g de plus l'allongent de 9,8 cm :

k = g × différence des masses / différence des longueurs = 9,81 × 0,100 / 0,098 ≈ 10,0 N/m.

Comparer deux masses est plus sûr que partir du ressort à vide : si ses spires se touchent, il faut déjà une force pour commencer à les écarter.

### Questions pour la classe

1. Les paris du début étaient-ils les bons ?
2. Quelle masse faudrait-il pour doubler la période obtenue avec 100 g ?
3. Avec la même masse, un ressort plus raide oscille-t-il plus vite ou moins vite ?
4. La même expérience donnerait-elle la même période sur la Lune ?
5. La raideur trouvée avec la règle est un peu plus grande que celle des oscillations. Pourquoi ?

<details>
<summary>Réponses attendues</summary>

1. Une masse double multiplie la période par √2, soit environ 1,4, et non par 2. L'écart au départ ne la change pas : la masse parcourt plus de chemin, mais le ressort plus étiré la tire plus fort et elle va plus vite. Les deux effets se compensent.
2. 400 g : la période suit la racine carrée de la masse, et √4 = 2.
3. Plus vite : il ramène la masse avec plus de force. Dans la loi, k est au dénominateur.
4. Oui : l'intensité de la pesanteur n'apparaît pas dans la loi. Le ressort serait moins allongé au repos, mais le rythme resterait le même. C'est pour cela que la méthode marche aussi pour un astronaute.
5. Une partie du ressort bouge avec la masse, et la loi simple l'oublie. La vraie masse en mouvement est plus grande que m, donc la raideur calculée est un peu trop petite.

</details>

## Si ça ne marche pas

| Ce que montre l'écran           | Ce qui se passe                                                         | Que faire                                                                                                                       |
| ------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| « Pas assez d'oscillations »    | Moins de trois périodes régulières, ou un mouvement trop petit          | Tirer la masse de 3 cm au moins et la lâcher juste après l'appui                                                                |
| « Masse perdue »                | Le capteur n'a plus vu la masse un moment                               | La remettre au-dessus du capteur ; la lâcher sans la pousser de côté                                                            |
| « 12 perdues », par exemple     | Plus d'une mesure sur dix a manqué son but                              | Mieux centrer le carton, puis refaire la série                                                                                  |
| « Série courte »                | La mesure a été arrêtée presque aussitôt                                | Recommencer ; rien n'a été enregistré                                                                                           |
| « Pas de capteur »              | Le capteur de distance ne répond pas                                    | Appuyer sur **A** ; si le message revient, redémarrer la carte                                                                  |
| « Autre fichier »               | La carte garde les mesures d'une autre activité                         | Les [copier](./index.md#recuperer-les-mesures), relancer, puis appuyer sur **B** pour les effacer ; **A** continue sans fichier |
| « fichier plein »               | La dernière série est coupée, ou absente du fichier                     | Noter la période, copier le fichier, puis l'effacer avec **B** au démarrage                                                     |
| « incomplet », « sans fichier » | La période est bonne, mais la série est mal enregistrée, ou pas du tout | Noter la période ; pour avoir la courbe, refaire la série                                                                       |
| Rien ne répond à **A**          | La carte enregistre, pendant environ 12 secondes                        | Attendre l'affichage du résultat                                                                                                |

Avec certaines masses, un balancement de côté apparaît même après un bon lâcher. Changer alors un peu la masse.

## Jusqu'où croire la mesure

- **Le lâcher compte plus que tout.** Dans des simulations du programme, un geste raté donnait une période fausse de 3 à 10 %. Refaire toute série qui s'écarte des autres.
- **Une erreur sur la période compte double.** 1 % d'erreur sur T donne environ 2 % d'erreur sur k. L'écran montre trois décimales : ne garder que les chiffres qui se répètent d'une série à l'autre.
- **Le ressort a aussi une masse.** Par le calcul, un ressort de 20 g avec 200 g accrochés donne une raideur trop petite d'environ 3 %. Pour corriger, ajouter à m le tiers de la masse du ressort.
- **Le rythme doit convenir à la carte.** Le programme est prévu pour des périodes de 0,3 à 2 secondes. Plus vite, il a trop peu de mesures par oscillation ; plus lentement, trop peu d'oscillations en 10 secondes.
- **Le capteur voit jusqu'à 1,3 m environ**, et moins loin si le carton est petit, sombre ou en plein soleil. Garder la masse à moins d'un mètre.

<!-- EN ATTENTE : période relevée sur un vrai ressort, comparée à un chronomètre et à la mesure à la règle ; écart entre plusieurs séries identiques -->

## Pour aller plus loin

- **Peser comme un astronaute.** La raideur connue, accrocher un objet mystère, mesurer la période et calculer m = k × T² / (4π²). La balance dira ensuite qui a visé juste. La NASA raconte, en français, [les pesées à bord de Skylab](https://pwg.gsfc.nasa.gov/stargaze/Fskylab.htm) : les astronautes devaient même retenir leur souffle.
- **Marier deux ressorts.** En accrocher deux identiques l'un sous l'autre, puis côte à côte, avec la même masse. D'après la théorie, la raideur est divisée par deux dans un cas et doublée dans l'autre. Lequel ?
- **Freiner la vague.** Relever la hauteur des sommets au-dessus de la ligne du milieu, puis recommencer avec un carton plus grand. Les amortisseurs d'une voiture font le même travail : calmer les ressorts après une bosse.
- **Comparer avec un pendule.** Il a lui aussi son rythme, mais [la masse n'y joue pas le même rôle](./pendule.md).

**Dossier du programme** : <LienSample id="exao/ressort" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il démarre sur une vraie carte, mais l'expérience n'a pas encore été faite avec lui.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/ressort/ressort.ino

```

<EssayerExemple id="exao/ressort" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB RESSORT.CSV et y ajoute les mesures de chaque série après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/ressort" langage="arduino" />.
