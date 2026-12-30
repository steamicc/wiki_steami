---
title: Le hasard
sidebar_position: 3
description: 'Tirer une activité au sort.'
---

# Le hasard

La carte peut tirer au sort. Un appui sur A choisit une activité dans une liste.

![Écran rond de la carte : Que faire ?, l'activité tirée au sort et Bouton A](/img/software/micropython/bases/hasard.webp)

<Blocs sample="bases/hasard" alt="Programme en blocs : au démarrage, affecter à activites la liste Dessiner, Lire, Danser, Ranger, Coder, Dormir, puis afficher Que faire ? et Bouton A ; répéter indéfiniment : si le bouton A a été appuyé, affecter à activite un élément aléatoire de la liste activites, l'écrire dans la console et l'afficher au centre de l'écran ; attendre 50 millisecondes" altMakecode="Programme en blocs : au démarrage, définir activites au tableau Dessiner, Lire, Danser, Ranger, Coder, Dormir, puis afficher Que faire ? et Bouton A ; quand le bouton A est appuyé, définir activite à une valeur au hasard de activites, l'écrire dans la console et l'afficher au centre de l'écran" />

<Selon vittascience="élément aléatoire de la liste" makecode="valeur au hasard de" /> prend un élément au hasard dans la liste. Pour un nombre, il existe aussi <Selon vittascience="entier aléatoire entre 1 et 6" makecode="nombre au hasard de 1 à 6" />, les deux compris.

Chaque tirage oublie le précédent : la même activité peut sortir deux fois de suite, comme un dé peut donner deux 6.

**Défi** : afficher aussi une durée au hasard, entre 5 et 30 minutes.

<details>
<summary>Une solution</summary>

Dans le bloc qui affiche le sous-titre après le tirage, et non au démarrage, remplacer « Bouton A » par un bloc <Selon vittascience="créer le texte" makecode="concaténation" /> qui réunit <Selon vittascience="entier aléatoire entre 5 et 30" makecode="nombre au hasard de 5 à 30" /> et le texte « minutes », avec un espace devant.

</details>

**La suite** : [Si, sinon si, sinon](/docs/software/blocs/apprendre/bases/conditions)
