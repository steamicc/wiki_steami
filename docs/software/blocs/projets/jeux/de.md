---
title: Un dé à secouer
sidebar_position: 1
description: 'Secouer la carte lance le dé.'
---

# Un dé à secouer

Secouer la carte lance le dé : des faces défilent, de plus en plus lentement, puis la dernière reste.

Dans le simulateur de Vittascience, monter le curseur **Accéléromètre · X** au maximum, puis le ramener à 0 : c'est une secousse.

![Écran rond de la carte : le titre Dé et les six points d'un dé](/img/software/blocs/projets/de.webp)

<Blocs sample="projets/de" alt="Programme en blocs : au démarrage, dessiner la face 1 et écrire Secouer la carte ; définir dessiner avec face : effacer l'écran, afficher le titre Dé, si face est impair dessiner un cercle plein au centre, si face > 1 deux cercles dans deux coins opposés, si face > 3 deux cercles dans les deux autres coins, si face = 6 deux cercles sur les côtés, actualiser l'écran ; répéter indéfiniment : si la carte est secouée, compter avec i de 0 à 8, affecter à face un entier aléatoire entre 1 et 6, dessiner la face, attendre 30 fois i millisecondes, puis écrire la face dans la console ; attendre 20 millisecondes" />

Quatre conditions suffisent pour dessiner les six faces. Le point du centre n'apparaît que pour un nombre **impair**. Deux coins s'ajoutent à partir de 2, les deux autres à partir de 4, et les deux côtés seulement pour 6.

L'attente vaut 30 × i millisecondes : elle grandit à chaque tour, et le dé semble ralentir.

**Défi** : truquer le dé pour que le 6 sorte plus souvent que les autres.

<details>
<summary>Une solution</summary>

Remplacer **entier aléatoire entre 1 et 6** par **élément aléatoire de la liste**, avec une liste où le 6 est écrit trois fois : 1, 2, 3, 4, 5, 6, 6, 6.

</details>

**Différence avec MicroPython** : le programme en texte lance aussi deux dés et compte les totaux. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/de).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/blocs/explorer/mouvement/acceleration).
