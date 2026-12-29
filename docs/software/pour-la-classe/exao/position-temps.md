---
title: 'Comment lire une vitesse sur un graphique ?'
sidebar_label: Position et temps
sidebar_position: 3
description: "Un chariot avance, s'arrête, repart : la carte STeaMi relève sa position, et la courbe raconte son trajet. Montage, exemple de calcul et plan incliné."
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore exao -->

# Comment lire une vitesse sur un graphique ?

![Une puce regarde un chariot s'éloigner le long d'un mètre ruban ; ses positions passées, en pâle, sont régulièrement espacées](/img/software/exao/position-temps-banniere.webp)

Un bus démarre, roule, s'arrête au feu, repart. Un simple trait sur un graphique suffit à raconter ce trajet, à condition de savoir le lire. Dans cette séance, un chariot remplace le bus, et la carte note sa position plus de vingt fois par seconde.

Avant de commencer, montrer le chariot sur la table, bien à plat. Chaque élève dessine la courbe de sa distance à la carte : il attend, il s'éloigne, il s'arrête. Puis poser la question piège : **si la courbe monte, le chariot grimpe-t-il ?** Garder les dessins, ils serviront à la fin.

:::info En bref

- **Pour qui** : au collège, lire la courbe et calculer une vitesse ; au lycée, étudier aussi un mouvement accéléré.
- **Disciplines** : physique-chimie (mouvement et vitesse), mathématiques (lecture de graphique, pente d'une droite).
- **Durée** : environ 1 h ; prévoir une seconde séance pour le plan incliné.
- **Matériel, par groupe** : une carte STeaMi, un chariot ou une petite voiture qui roule bien, un carton clair d'une quinzaine de centimètres de côté, un mètre ruban, un chiffon, des livres pour caler la carte, de l'adhésif, un mètre de fil, un tableur. Pour le plan incliné : une planche d'environ 80 cm et une cale de 3 cm.

:::

:::note Une fiche à essayer avant la classe

Le programme démarre sur une vraie carte, mais l'expérience n'a pas encore été faite en vrai. Les mesures données en exemple sont simulées. Faire l'expérience soi-même avant la séance.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : noter la distance, encore et encore

La carte porte un [capteur de distance](../../../hardware/main-components/sensors/vl53l1x.md). Il envoie une lumière invisible, sans danger pour les yeux, qui rebondit sur le chariot et revient. Plus elle met de temps à revenir, plus le chariot est loin.

Le programme répète cette mesure environ 26 fois par seconde et note à chaque fois l'instant et la distance. Placées sur un graphique, ces mesures forment une courbe.

[![Trois mouvements d'un chariot devant la carte. Il ne bouge pas : la courbe reste plate. Il s'éloigne : la courbe monte. Il s'approche : la courbe descend](/img/diagrams/exao-position-temps-mouvements.svg)](pathname:///img/diagrams/exao-position-temps-mouvements.svg)

La courbe **n'est pas un dessin du chemin**. Le chariot roule à plat dans les trois cas : quand la courbe monte, il s'éloigne, tout simplement. Et plus il va vite, plus elle est raide, car il parcourt plus de distance dans le même temps.

## Le montage

[![Le montage vu de côté : la carte debout, calée par derrière, l'écran et le capteur tournés vers le chariot. Le chariot porte un carton clair face à la carte, et un chiffon roulé l'arrête au bout. En encart, la face avant : le capteur est à droite de l'écran, le bouton A plus bas](/img/diagrams/exao-position-temps-montage.svg)](pathname:///img/diagrams/exao-position-temps-montage.svg)

<!-- EN ATTENTE : photo du montage ; à l'essai, vérifier si la table gêne le capteur quand la carte est debout et s'il faut la surélever ; essayer les façons de lancer le chariot (geste bref par les côtés, fil) et l'arrêt bas devant la carte -->

Les numéros sont ceux du schéma.

1. **Caler la carte debout**, au bout de la table, avec des livres derrière et l'écran tourné vers le chariot : le capteur est sur cette face. La carte ne doit pas bouger quand on appuie sur ses boutons, car toutes les distances se comptent à partir d'elle.
2. **Dégager la zone devant le capteur.** Elle s'élargit avec la distance, comme le faisceau d'une lampe de poche : une trousse trop proche peut être mesurée à la place du chariot. Marquer ensuite le trajet avec de l'adhésif : une ligne droite, qui finit à **moins de 1,3 m** de la carte.
3. **Fixer le carton clair sur le chariot**, bien droit face à la carte et assez haut pour arriver devant le capteur. Celui-ci voit mal un objet petit ou sombre.
4. **Poser le chiffon roulé** au bout du trajet. Il évite un rebond, que la carte prendrait pour un retour en arrière.

Pour repérer le capteur sur la vraie carte :

![Gros plan de la face avant de la STeaMi V1c : le capteur de distance est entouré, à droite de l'écran. À côté, la face avant entière, avec le cadre du gros plan.](/img/hardware/sur-la-carte/vl53l1x-v1c.webp)

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/position-temps) et le lancer [dans le simulateur](./index.md#simulateur).

Une série pour prendre le coup de main, sans rien noter.

```python file=.external/micropython-steami-sample/examples/exao/position-temps/main.py replie confirm="Nomme le fichier du disque USB POSITION.CSV et y ajoute les mesures de chaque série après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

1. Brancher la carte à l'ordinateur et cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même** : la page prévient ainsi que le programme va écrire dans le fichier de mesures. Si l'écran annonce « Autre fichier », lire d'abord [Si ça ne marche pas](#si-ça-ne-marche-pas).
2. Placer le chariot sur la ligne, le carton à 20 cm de la carte.
3. Appuyer sur le **bouton A** de la carte, puis retirer la main **par derrière la carte**. La mesure commence aussitôt et dure 5 secondes.
4. Compter « un », puis pousser le chariot d'un geste bref, en le tenant par les côtés. La main ne passe jamais entre le carton et la carte.
5. Ne plus toucher à rien. La carte finit ses 5 secondes de mesure, puis les enregistre. Compter encore 6 secondes environ.

<video src="/img/software/exao/position-temps-video.webm" poster="/img/software/exao/position-temps-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : après un appui sur A, le chariot attend, s'éloigne de la carte de 20 à 80 centimètres, puis s'arrête contre un chiffon. La courbe reste plate, monte, puis redevient plate. L'écran affiche 36.5 cm/s, s'éloigne"></video>

_Le vrai programme, avec un chariot simulé. La courbe est ajoutée pour comprendre : la carte ne l'affiche pas. L'enregistrement est accéléré quatre fois._

L'essai est réussi si l'écran donne une vitesse en cm/s, le sens (« s'éloigne » ou « s'approche ») et deux lignes de nombres. Ces deux lignes sont deux points de la courbe : elles vont servir à refaire le calcul.

## L'expérience

Pour partir d'un fichier vide, redémarrer le programme en tenant le **bouton B** jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)).

### Changer la vitesse, puis le sens

1. **Une série tranquille.** Le chariot s'éloigne sur 60 cm environ. Le trajet doit durer au moins une seconde.
2. **Une série plus rapide**, depuis le même départ. Seule la poussée change.
3. **Une série vers la carte.** Partir à 90 cm et pousser le chariot par l'arrière. Placer le chiffon à une vingtaine de centimètres de la carte, bien à plat, pour qu'il ne cache pas le carton.

Noter l'écran **avant** la série suivante : ces nombres ne sont pas dans le fichier. L'écran ne numérote pas les séries, c'est au groupe de le faire :

| Série | Consigne      | Vitesse (cm/s) | Sens | Deux distances (mm) | Deux instants (ms) |
| :---: | ------------- | :------------: | ---- | :-----------------: | :----------------: |
|   1   | tranquille    |                |      |          à          |         à          |
|   2   | plus rapide   |                |      |          à          |         à          |
|   3   | vers la carte |                |      |          à          |         à          |

Numéroter aussi les séries ratées, dès que l'écran a montré « Enregistrement » : elles sont dans le fichier. Il a de la place pour 13 séries environ. À la fin, [récupérer le fichier](./index.md#recuperer-les-mesures) `POSITION.CSV`.

### S'arrêter au feu rouge

Revenons au bus. Retirer le chiffon, attacher le fil à l'avant du chariot et tirer depuis l'autre bout de la table : avancer, s'arrêter une seconde, repartir, le tout pendant les 5 secondes de mesure. Avant l'essai, demander à la classe quelle courbe elle attend.

<video src="/img/software/exao/position-temps-arret-video.webm" poster="/img/software/exao/position-temps-arret-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : tiré par un fil, le chariot avance de 30 centimètres, s'arrête une seconde, puis repart. La courbe monte, reste plate au milieu, puis remonte. L'écran affiche 15.3 cm/s, s'éloigne"></video>

_Le vrai programme, avec un chariot simulé. L'enregistrement est accéléré quatre fois._

Surprise : ce chariot roule à 30 cm/s avant comme après l'arrêt, et pourtant l'écran affiche 15,3 cm/s, la moitié. La carte donne une vitesse **moyenne**, et le temps passé à l'arrêt compte aussi. C'est pareil pour un bus : il roule à 50 km/h, mais met bien plus d'une heure à faire 50 km en ville.

## Un exemple, du début à la fin

Les nombres de cette partie sont **simulés** : un chariot calculé a remplacé le vrai, avec une petite dispersion des mesures. Ceux de la classe seront moins réguliers.

[Télécharger ces séries (CSV)](/docs/exao/position-temps-simulee.csv) : 393 lignes. Le temps repart de 0 à chaque série.

<!-- EN ATTENTE : remplacer par la courbe et le CSV relevés -->

Imaginons un groupe après sa première série. L'écran affiche :

```text
36.5
cm/s s'éloigne
320 à 680 mm
1392 à 2379 ms
```

Le chariot est passé à 320 mm de la carte à l'instant 1 392 ms, puis à 680 mm à l'instant 2 379 ms. Le groupe refait le calcul à la main :

1. **Distance parcourue** : 680 − 320 = 360 mm, soit 36 cm.
2. **Durée** : 2 379 − 1 392 = 987 ms, soit 0,987 s.
3. **Vitesse** : 36 ÷ 0,987 ≈ 36,5 cm/s.

C'est bien la valeur de l'écran. Pour se la représenter : environ 1,3 km/h, près de quatre fois moins vite qu'une personne qui marche.

Le groupe ouvre ensuite le fichier. Il contient deux colonnes, le temps en millisecondes et la distance en millimètres. En voici quelques lignes, prises pendant le trajet :

```text
temps_ms;distance_mm
…
1406;326
1444;343
…
2318;660
2356;672
…
```

Toutes les mesures, placées sur un graphique, donnent ceci :

[![Mesures simulées. À gauche, la distance reste à 200 mm, monte, puis reste à 800 mm. Entre les deux points de l'écran, il y a 360 mm et 0,987 s. À droite, trois séries : la deuxième monte plus raide que la première, la troisième descend](/img/diagrams/exao-position-temps-courbes.svg)](pathname:///img/diagrams/exao-position-temps-courbes.svg)

Un premier palier : le chariot attend. Une montée : il roule. Un second palier : le chiffon l'a arrêté. Le calcul du groupe est celui de la **pente** de cette montée : la distance gagnée, divisée par le temps écoulé.

Voici ses trois séries :

| Série | Vitesse (cm/s) | Sens       |
| :---: | :------------: | ---------- |
|   1   |      36,5      | s'éloigne  |
|   2   |      58,1      | s'éloigne  |
|   3   |      30,7      | s'approche |

**Ce que le groupe en conclut** : la courbe la plus raide est celle de la série la plus rapide, et la courbe descend quand le chariot revient vers la carte.

### Pourquoi l'écran ne garde que le milieu du trajet

Le chariot est allé de 200 à 800 mm, mais l'écran ne parle que de 320 à 680 mm. Au départ et à l'arrivée, il va lentement, et l'instant exact où il commence à bouger se devine mal. Le programme laisse donc de côté les premiers et les derniers 20 % de la distance, ici 120 mm de chaque côté.

## Exploiter les mesures

Une fois le fichier [ouvert dans le tableur](./index.md#ouvrir-le-fichier-dans-un-tableur), sélectionner les lignes d'**une seule série** et demander un graphique en nuage de points. Le temps repart de 0 au début de chaque série : c'est ainsi qu'on les sépare.

### Au collège

Placer sur la courbe les deux points notés, les joindre, puis refaire le calcul de l'exemple. Ils peuvent tomber un peu à côté des mesures : le programme efface les petits sauts de la courbe avant de les choisir.

Faire ensuite raconter la courbe à voix haute, comme une histoire : « il attend une seconde, il s'éloigne, il s'arrête ».

### Au lycée

Le tableur calcule la pente avec toutes les mesures du milieu du trajet, et pas seulement deux. Ce sont les lignes dont le temps est compris entre les deux instants notés ; dans l'exemple, les lignes 39 à 64 :

```text
=100*PENTE(B39:B64;A39:A64)
```

Des millimètres par milliseconde sont aussi des mètres par seconde ; le 100 les convertit en cm/s. Le résultat est 36,5 cm/s, comme à l'écran. Il est négatif quand le chariot s'approche, alors que l'écran donne toujours un nombre positif et écrit le sens.

La vitesse est-elle vraiment constante ? Couper le trajet en deux : la même formule donne 37,7 cm/s sur les lignes 39 à 51, puis 35,0 cm/s sur les lignes 52 à 64. Le chariot, lancé puis laissé libre, ralentit un peu à cause des frottements.

### Questions pour la classe

1. La courbe monte : le chariot grimpe-t-il ?
2. Comment reconnaître la série la plus rapide sans faire de calcul ?
3. À quel instant le chariot part-il ? Est-ce facile à dire ?
4. Pourquoi ne pas diviser la distance totale par les 5 secondes de mesure ?
5. La courbe peut-elle monter tout droit, à la verticale ?

<details>
<summary>Réponses attendues</summary>

1. Non, il roule à plat. La courbe monte parce que sa distance à la carte augmente. Ressortir les dessins du début : qui avait tracé le bon ?
2. C'est la courbe la plus raide, à condition de comparer sur le même graphique. Avec deux échelles différentes, l'œil se trompe.
3. À la fin du premier palier. Mais la courbe s'arrondit à cet endroit, car le chariot prend de la vitesse peu à peu : l'instant exact est difficile à lire.
4. Le chariot ne roule pas pendant 5 secondes : il attend avant le départ et après l'arrêt. Avec les 600 mm de l'exemple, on trouverait 12 cm/s au lieu de 36,5.
5. Non : il faudrait que le chariot soit à plusieurs endroits au même instant. Un saut presque vertical trahit un changement de cible, par exemple une main retirée de devant le capteur.

</details>

## Un chariot qui accélère : le plan incliné

[![Une planche inclinée avec la carte en haut. Le chariot descend, et ses positions à intervalles de temps égaux sont de plus en plus écartées. À droite, mesures simulées : la distance reste constante, puis augmente de plus en plus vite](/img/diagrams/exao-position-temps-pente.svg)](pathname:///img/diagrams/exao-position-temps-pente.svg)

[Télécharger les mesures simulées du dessin (CSV)](/docs/exao/position-temps-pente-simulee.csv) : 131 lignes, une seule descente.

1. Glisser la cale de 3 cm sous un bout de la planche. Fixer avec de l'adhésif la carte et les livres qui la tiennent **en haut**, l'écran vers le bas de la pente, et le chiffon en bas.
2. Retenir le chariot par l'avant avec une règle, à une quinzaine de centimètres de la carte.
3. Appuyer sur **A**, compter « un », puis retirer la règle vers le bas, d'un geste franc, **sans pousser**.
4. Si l'écran répond « Trop rapide », choisir une cale plus fine.

Cette fois, la montée n'est plus droite : elle se redresse. Le chariot parcourt de plus en plus de chemin dans le même temps, il **accélère**. La vitesse de l'écran n'est qu'une moyenne.

**Au lycée**, si l'accélération _a_ est constante, la courbe est un arc de parabole : _x_ = _x_₀ + ½ × _a_ × (_t_ − _t_₀)², où _x_₀ et _t_₀ sont la position et l'instant du départ. Dans le tableur, garder les points entre le départ et l'arrêt, convertis en mètres et en secondes, puis demander une courbe de tendance polynomiale de degré 2. Le nombre devant _t_² est la moitié de l'accélération. Avec les mesures simulées du dessin, on trouve 0,149, donc _a_ ≈ 0,30 m/s².

<details>
<summary>Peut-on en tirer g, l'intensité de la pesanteur ?</summary>

Pas avec une bonne précision. Sans frottement et sans roues à faire tourner, l'accélération serait _g_ × _h_ / _L_, avec _h_ la hauteur de la cale et _L_ la longueur de la planche. Pour 3 cm sur 80 cm, cela ferait 0,37 m/s². Un vrai chariot accélère moins, car il frotte et doit aussi faire tourner ses roues. L'expérience montre la forme du mouvement, pas la valeur de _g_.

</details>

## Si ça ne marche pas

| Ce que montre l'écran           | Ce qui se passe                                                                       | Que faire                                                                                                                          |
| ------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| « Immobile »                    | La distance a changé de moins de 5 cm                                                 | Lancer le chariot pendant les 5 secondes. S'il a bien roulé, le capteur voit autre chose : dégager la zone, mieux viser            |
| « Aller-retour »                | Le chariot a rebondi, ou est revenu de 5 cm ou plus                                   | Mieux amortir l'arrivée                                                                                                            |
| « Trop rapide »                 | Poussée trop vive, main retirée de devant le capteur, ou mur vu à la place du chariot | Pousser moins fort, garder les mains hors de la zone vue                                                                           |
| « Trop agité »                  | Les mesures tremblent trop pour y voir un trajet                                      | Agrandir le carton, allonger le trajet                                                                                             |
| « Trop loin »                   | Le capteur a perdu le chariot pendant plus de 0,3 seconde                             | Rapprocher le trajet, redresser le carton                                                                                          |
| « Série courte »                | Moins de 10 mesures ; rien n'est enregistré                                           | Ne pas appuyer de nouveau sur **A** : ce deuxième appui arrête la série                                                            |
| « 12 perdues », par exemple     | Plus d'une mesure sur dix a échoué ; ici, 12                                          | Mieux viser, puis refaire la série                                                                                                 |
| « Pas de capteur »              | Le capteur de distance ne répond pas                                                  | Réessayer ; si le message revient, redémarrer la carte                                                                             |
| « Autre fichier »               | La carte garde les mesures d'une autre activité                                       | Les [copier](./index.md#recuperer-les-mesures), relancer, puis appuyer sur **B** pour les effacer. **A** continue sans enregistrer |
| « fichier plein »               | La dernière série est coupée, ou absente du fichier                                   | Copier le fichier, puis l'effacer avec **B** au démarrage                                                                          |
| « incomplet », « sans fichier » | La série n'est enregistrée qu'en partie, ou pas du tout                               | La refaire ; si le message revient, relancer le programme                                                                          |

## Jusqu'où croire la mesure

- **Le premier chiffre après la virgule ne veut pas dire grand-chose.** Sur une cible fixe à 11 cm, les mesures d'une carte se dispersaient de 103 à 112 mm. Sur un chariot en mouvement, ou plus loin, cette dispersion n'a pas encore été évaluée.
- **Un long trajet vaut mieux qu'un court.** Si chaque position est fausse de 5 mm, la vitesse peut l'être de 3 % sur un trajet de 60 cm, mais de 11 % sur 15 cm. Prévoir au moins 30 cm.
- **Le capteur ne sait pas ce qu'il regarde.** Une main qui s'attarde ou un mur derrière le chariot peut donner une vitesse fausse, sans aucun message. Jeter un œil à la courbe avant de garder un résultat.
- **Deux poussées à la main ne sont jamais identiques.** Un écart entre deux séries vient souvent du geste, pas de la carte.
- **Au-delà de 1,3 m, plus rien n'est sûr.** Cette portée diminue si le carton est petit, sombre ou de travers, et le plein soleil gêne aussi le capteur.

<!-- EN ATTENTE : bruit relevé à 30, 80 et 120 cm, sur une cible fixe puis sur un mobile ; comparaison avec une vidéo ou un chronomètre -->

## Pour aller plus loin

- **Jouer une courbe.** Dessiner un graphique au tableau : un palier, une montée, un palier, une descente. Un élève tient un carton devant lui et marche pour le reproduire, à moins de 1,3 m de la carte, en 5 secondes. L'écran répond « Aller-retour », mais le fichier garde bien la courbe. Qui s'approche le plus du modèle ?
- **Vérifier la carte.** Filmer le chariot devant le mètre ruban, lire deux positions et deux instants sur la vidéo, puis comparer les vitesses.
- **Mesurer une vitesse sans graphique.** Le projet [Mesurer une vitesse sans contact](../../micropython/projets/instruments/vitesse.md) chronomètre une main entre deux distances.

**Dossier du programme** : <LienSample id="exao/position-temps" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

- Il démarre sur une vraie carte, mais l'expérience n'a pas encore été faite avec lui.

<details>
<summary>Voir le croquis et l'essayer</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/position-temps/position-temps.ino

```

<EssayerExemple id="exao/position-temps" source="sample" confirmation="Remplace MicroPython et les programmes enregistrés sur la carte. Nomme le fichier du disque USB POSITION.CSV et y ajoute les mesures de chaque série après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu" />

</details>

**Dossier du croquis** : <LienSample id="exao/position-temps" langage="arduino" />.
