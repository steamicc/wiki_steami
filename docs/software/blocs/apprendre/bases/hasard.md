---
title: Le hasard
sidebar_position: 3
description: 'Tirer une activité au sort.'
---

# Le hasard

La carte peut tirer au sort. Un appui sur A choisit une activité dans une liste.

![Écran rond de la carte : Que faire ?, l'activité tirée au sort et Bouton A](/img/software/micropython/bases/hasard.webp)

<Blocs sample="bases/hasard" alt="Programme en blocs : au démarrage, affecter à activites la liste Dessiner, Lire, Danser, Ranger, Coder, Dormir, puis afficher Que faire ? et Bouton A ; répéter indéfiniment : si le bouton A a été appuyé, affecter à activite un élément aléatoire de la liste activites, l'écrire dans la console et l'afficher au centre de l'écran ; attendre 50 millisecondes" />

**élément aléatoire de la liste** prend un élément au hasard. Pour un nombre, il existe aussi **entier aléatoire entre 1 et 6**, les deux compris.

Chaque tirage oublie le précédent : la même activité peut sortir deux fois de suite, comme un dé peut donner deux 6.

**Défi** : afficher aussi une durée au hasard, entre 5 et 30 minutes.

<details>
<summary>Une solution</summary>

Dans le dernier bloc **[Écran] afficher le sous-titre**, remplacer « Bouton A » par un bloc **créer le texte** qui réunit **entier aléatoire entre 5 et 30** et le texte « minutes », avec un espace devant.

</details>

**La suite** : [Si, sinon si, sinon](/docs/software/blocs/apprendre/bases/conditions)
