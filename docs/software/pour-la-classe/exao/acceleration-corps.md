---
title: Quelle accélération le corps subit-il pendant un saut ?
sidebar_label: Accélération du corps
sidebar_position: 2
description: "Mesurer l'accélération pendant un saut, une marche ou une danse avec l'accéléromètre de la carte STeaMi : protocole, courbe au tableur, chute libre et hauteur du saut."
---

import TOCInline from '@theme/TOCInline';

# Quelle accélération le corps subit-il pendant un saut ?

En l'air, on se sent léger ; à la réception, on se sent lourd. La carte, tenue contre soi, transforme ces sensations en une courbe.

:::info En bref

- **Disciplines** : physique-chimie (mouvement et forces), EPS, mathématiques (norme, lecture de courbe).
- **Niveau indicatif** : fin de collège et lycée.
- **Durée** : une séance d'une heure.
- **Matériel** : une carte STeaMi par groupe ; de préférence une batterie, pour bouger sans câble ; un brassard ou une ceinture élastique pour l'attacher ; un tableur.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce que mesure la carte

La carte contient un **accéléromètre**, un capteur qui mesure l'accélération selon trois axes perpendiculaires, _x_, _y_ et _z_. L'unité est le **g** : 1 g vaut 9,81 m/s², l'accélération de la pesanteur.

Attention à un point qui surprend : ce capteur est sensible à la force qui le soutient, pas au mouvement seul.

- **Immobile**, il est soutenu et affiche environ 1 g, alors que sa vitesse ne change pas.
- **En chute libre**, plus rien ne le soutient : il affiche environ 0 g.
- **À la réception d'un saut**, il est freiné vers le haut : il affiche plus de 1 g.

Pour ne pas dépendre de la façon de tenir la carte, le programme calcule la **norme**, c'est-à-dire la longueur du vecteur accélération : √(ax² + ay² + az²).

## Le montage

Aucun branchement : l'accéléromètre est sur la carte. Il reste à la tenir fermement contre soi, à la main ou attachée à la taille, au bras ou à la jambe. Laisser le bouton A accessible. Une carte qui ballotte mesure ses propres secousses.

<!-- EN ATTENTE : photo du montage -->

**Bouger sans câble** demande une batterie, et un programme enregistré sur la carte :

1. Cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du programme : cet [éditeur en ligne](../../micropython/outils/steami-python/index.md) en montre un aperçu.
2. Cliquer sur **Ouvrir dans un nouveau projet**.
3. Connecter la carte, puis cliquer sur **[Envoyer](../../micropython/outils/steami-python/carte.md#envoyer-sur-la-carte)**. Le programme démarrera désormais avec la carte, à la place de celui qu'elle contenait.
4. Brancher la batterie, puis débrancher le câble USB.

Sans batterie, garder le câble USB et choisir des gestes sur place, sans saut : lever le bras, se balancer, s'accroupir.

:::warning Sécurité

Dégager l'espace et sauter sur un sol plat et non glissant. Ne pas sauter avec la carte reliée à l'ordinateur : le câble peut faire tomber la personne et la machine.

:::

## Le programme

Un appui sur A lance une série : la carte mesure pendant 2 secondes, 50 fois par seconde. Elle garde ces 100 mesures en mémoire, puis les écrit dans le fichier. L'écran donne enfin la plus grande norme de la série.

```python file=.external/micropython-steami-sample/examples/exao/acceleration-corps/main.py confirm="Nomme le fichier du disque USB ACCEL.CSV et y ajoute 100 lignes par série après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

**Dossier** : <LienSample id="exao/acceleration-corps" />.

:::warning Un seul fichier de mesures sur la carte

Les mesures vont dans `ACCEL.CSV`. Si l'écran affiche « Autre fichier », la carte contient encore les mesures d'une autre activité : **B** les efface pour de bon, **A** continue sans rien enregistrer. Les [récupérer](./index.md#recuperer-les-mesures) avant de les effacer.

:::

## Le protocole

1. Démarrer le programme en tenant **B** jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)), pour partir d'un fichier vide.
2. **Vérifier la carte** : la poser sur la table, appuyer sur **A** et ne plus y toucher. Le maximum affiché doit être proche de 1 g.
3. **Sauter** : tenir la carte contre soi, appuyer sur **A**, puis sauter tout de suite, une seule fois. La mesure commence dès l'appui et ne dure que 2 secondes.
4. Attendre : l'écran montre l'avancement de l'enregistrement, qui dure plus longtemps que la mesure. Serrer la carte ne risque rien, car A est sans effet pendant la mesure et l'enregistrement.
5. Lire le maximum à l'écran et le noter avec le mouvement et la place de la carte.
6. Copier le fichier (voir [Récupérer les mesures](./index.md#recuperer-les-mesures)), puis l'effacer avant de changer de mouvement.

Le fichier contient deux séries dans tous les cas, trois le plus souvent. Ensuite, l'écran affiche « fichier plein ».

### Ce que dit l'écran

| Message                         | Signification                                                                                                                                    |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| « A sans effet »                | la mesure est en cours                                                                                                                           |
| « Enregistrement »              | les mesures s'écrivent dans le fichier ; attendre la fin                                                                                         |
| « maximum »                     | la plus grande norme de la série, en g                                                                                                           |
| « limite 8 g ! »                | un axe a atteint la plus grande valeur que le capteur sait donner. Le vrai maximum est peut-être plus grand : refaire un mouvement moins brusque |
| « manque 25/100 »               | exemple : 25 mesures sur 100 ont échoué et ne sont pas dans le fichier. Refaire la série                                                         |
| « pas de mesure »               | le capteur n'a pas répondu, rien n'est enregistré. Refaire la série                                                                              |
| « fichier plein »               | la dernière série est coupée ou absente du fichier : le copier, puis l'effacer avec **B** au démarrage                                           |
| « incomplet », « sans fichier » | la série n'est enregistrée qu'en partie, ou pas du tout. La refaire ; si le message revient, relancer le programme                               |

## Les résultats

Le fichier `ACCEL.CSV` a cinq colonnes :

| Colonne                  | Contenu                                             |
| ------------------------ | --------------------------------------------------- |
| `temps_ms`               | temps depuis le début de la série, en millisecondes |
| `ax_g`, `ay_g` et `az_g` | accélération mesurée sur chaque axe, en g           |
| `norme_g`                | norme, en g                                         |

Le temps repart de 0 à chaque série : c'est ce qui sépare deux séries dans le fichier.

<!-- EN ATTENTE : courbe et CSV relevés -->

## Exploiter les mesures

Tracer `norme_g` en fonction de `temps_ms`, pour une seule série, avec un graphique en nuage de points.

### Questions pour la classe

1. Quelles étapes du saut voit-on sur la courbe ?
2. Pourquoi la carte immobile affiche-t-elle 1 g, et non 0 ?
3. Quelle hauteur a-t-on sautée ?
4. Quelle force le sol exerce-t-il à la réception ?
5. Quel mouvement donne la plus grande valeur ?

<details>
<summary>Réponses attendues</summary>

1. Dans l'ordre : environ 1 g avant le saut, avec les variations dues à la flexion des jambes ; plus de 1 g pendant la poussée ; une valeur basse, proche de 0 g, pendant le vol ; un pic à la réception ; puis le retour vers 1 g.

   Pendant le vol, la norme n'est pas toujours exactement nulle : le bras bouge et la carte tourne.

2. La table, ou la main, la soutient avec une force égale à son poids. C'est l'effet de cette force que le capteur mesure. Pour cette raison, une valeur de 1 g ne veut pas dire que la carte accélère.
3. Mesurer sur la courbe la durée du vol _t_, en secondes, entre la chute de la norme et le début du pic de réception. La montée dure la moitié de ce temps, et la descente l'autre moitié. La hauteur est donc :

   _h_ = ½ × _g_ × (_t_ / 2)² = _g_ × _t_² / 8, avec _g_ = 9,81 m/s²

   Exemple de calcul : pour un vol de 0,40 s, _h_ = 9,81 × 0,40² / 8 ≈ 0,20 m.

   La formule suppose un air sans effet et la même position du corps au départ et à l'arrivée. Atterrir jambes pliées allonge le vol, et donne une hauteur trop grande.

4. Si le corps bougeait d'un seul bloc, la deuxième loi de Newton donnerait _F_ = _m_ × norme × 9,81, avec la norme en g et la masse _m_ en kilogrammes. Pour une personne de 50 kg, une norme de 2 g correspondrait à 50 × 2 × 9,81 ≈ 980 N, soit deux fois son poids.

   Ce n'est qu'un ordre de grandeur : les jambes amortissent, et chaque partie du corps a sa propre accélération. Une carte attachée à la taille s'en approche mieux qu'une carte tenue à la main.

5. Faire un tableau : une ligne par mouvement (marche, saut, danse), une colonne par place de la carte (taille, bras, jambe). Mesurer chaque case plusieurs fois et prendre la moyenne. Les parties du corps qui s'arrêtent brusquement, comme la jambe qui touche le sol, donnent en général les valeurs les plus fortes.

</details>

## Limites et incertitudes

- **Une mesure toutes les 20 ms.** Un choc plus bref peut tomber entre deux mesures : le maximum affiché peut être plus petit que le vrai. Pour un vol de 0,40 s, se tromper de 20 ms change la hauteur calculée d'environ 10 %, soit 2 cm.
- **Une étendue de −8 g à +8 g sur chaque axe.** Au-delà, la valeur reste bloquée.
- **Un petit écart au repos.** La carte posée n'affiche pas toujours exactement 1 g. L'activité [Calibrer l'accéléromètre](../../micropython/parcours/calibrer/accelerometre.md) montre comment le corriger.
- **L'appui sur A est dans la mesure.** Les premières valeurs contiennent ce geste.
- **Un saut n'en vaut pas un autre.** Répéter la série, et comparer des moyennes.

## Pour aller plus loin

- **Prendre l'ascenseur.** La norme passe un peu au-dessus de 1 g quand la cabine démarre vers le haut, et revient à 1 g quand sa vitesse est constante. Deux secondes ne suffisent pas pour le voir : ouvrir le programme dans un nouveau projet de STeaMi Python (voir [Le montage](#le-montage)), donner la valeur 10 à `DUREE_S` et à `CADENCE_HZ`, puis l'envoyer sur la carte. La série dure alors 10 secondes, toujours avec 100 mesures.
- **Compter ses pas** : le [podomètre](../../micropython/projets/instruments/podometre.md) utilise la même norme.
- **Comprendre les trois axes** : [Mouvement](../../micropython/explorer/mouvement/index.md) montre ce que lit chaque axe selon la position de la carte.

_Adapté de la fiche [Mesurer l'accélération du corps](https://wiki.labaixbidouille.com/ressources/thedexterlab/corps-acceleration) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
