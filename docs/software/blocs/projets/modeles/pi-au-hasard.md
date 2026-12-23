---
title: 'Trouver pi au hasard'
sidebar_position: 2
description: 'Lancer des points et compter ceux du disque.'
---

# Trouver pi au hasard

La carte lance des points au hasard dans un carré. Certains tombent dans le disque, en jaune, les autres dans les coins, en bleu. Leur proportion donne une valeur de pi.

![Écran rond de la carte : un carré rempli de points, jaunes dans le disque et bleus dans les coins, et une valeur de pi](/img/software/blocs/ecrans/pi.webp)

<Blocs sample="projets/pi-au-hasard" alt="Programme en blocs : au démarrage, dessiner un carré et son disque, mettre points et dedans à 0 ; tant que points est inférieur à 20000, répéter 40 fois : tirer x et y au hasard entre -1 et 1, ajouter 1 à points ; si x × x + y × y est au plus 1, ajouter 1 à dedans et dessiner un pixel jaune, sinon un pixel bleu ; ensuite affecter à valeur 4 × dedans divisé par points, effacer les deux textes et écrire pi et le nombre de points" />

Pour un carré de côté 2, la surface vaut 4 et celle du disque vaut pi. La part de points dans le disque est donc proche de pi ÷ 4 : la multiplier par 4 donne pi.

Le résultat s'améliore lentement : pour une décimale de plus, il faut environ cent fois plus de points.

**Défi** : arrêter le programme dès que pi arrondi vaut 3,14. Est-ce une bonne façon de savoir si le calcul est précis ?

<details>
<summary>Une solution</summary>

Affecter 0 à `valeur` avant la boucle, et changer sa condition : tant que **valeur arrondie avec 2 décimales ≠ 3.14**. Relancer plusieurs fois : le nombre de points change beaucoup. Le programme peut tomber sur 3,14 par chance. S'arrêter au moment qui arrange n'est pas une preuve de précision.

</details>

**Pour comprendre** : [Dessiner](/docs/software/blocs/explorer/ecran/dessiner).
