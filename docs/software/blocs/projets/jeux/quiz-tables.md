---
title: Un quiz des tables de multiplication
sidebar_position: 4
description: 'Dix multiplications, deux réponses, A ou B.'
---

# Un quiz des tables de multiplication

Dix multiplications, deux réponses : A choisit celle de gauche, B celle de droite. Le score s'affiche à la fin. **Téléverser** ou **Reset** relance une partie.

![Écran rond de la carte : 9 x 4, puis A : 36 à gauche et B : 27 à droite](/img/software/blocs/projets/quiz-tables.webp)

<Blocs sample="projets/quiz-tables" alt="Programme en blocs : au démarrage, affecter à score la valeur 0 ; répéter 10 fois : tirer a et b entre 2 et 9, calculer produit, calculer erreur en ajoutant ou en retirant a, tirer au sort bonne entre A et B, poser la question avec la bonne réponse à gauche si bonne = A, sinon à droite ; si reponse = bonne ajouter 1 à score et afficher Juste !, sinon Non, puis le produit ; attendre 1500 millisecondes ; à la fin, afficher le score sur 10 ; définir poser avec question, gauche et droite : afficher la question et les deux réponses, puis renvoyer le bouton appuyé" />

La mauvaise réponse est le produit, **plus ou moins** l'un des deux nombres. Pour 6 × 8, elle peut valoir 42, le résultat de 6 × 7 : elle ressemble à une vraie erreur.

La fonction `poser` affiche la question, puis **renvoie** le bouton appuyé. Le côté de la bonne réponse est tiré au sort à chaque question, dans la variable `bonne`.

**Défi** : ne réviser qu'une seule table, celle de 7 par exemple.

<details>
<summary>Une solution</summary>

Remplacer **entier aléatoire entre 2 et 9** par le nombre 7 dans **affecter à a**. `b` reste tiré au sort.

</details>

**Différence avec MicroPython** : le programme en texte limite aussi le temps de réponse et joue un son. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/quiz-tables).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
