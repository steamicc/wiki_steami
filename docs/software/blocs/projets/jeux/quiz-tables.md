---
title: Un quiz des tables de multiplication
sidebar_position: 4
description: 'Dix multiplications, deux réponses, A ou B.'
---

# Un quiz des tables de multiplication

Réviser les tables de multiplication en dix questions. Pour chacune, l'écran propose deux réponses.

**Matériel** : la carte seule.

## Essayer

[![Pour 6 fois 8, la bonne réponse est 48. La mauvaise réponse est choisie au hasard parmi 48 − 6 = 42, 48 + 6 = 54, 48 − 8 = 40 et 48 + 8 = 56, qui sont tous des résultats voisins dans les tables](/img/diagrams/projet-quiz-tables.svg)](pathname:///img/diagrams/projet-quiz-tables.svg)

1. Lire la multiplication en haut de l'écran.
2. Choisir la réponse : **bouton A** pour celle de gauche, **bouton B** pour celle de droite. Le temps n'est pas limité.
3. L'écran dit si la réponse est juste, puis passe à la question suivante.
4. Après dix questions, lire son score. <Selon vittascience="Téléverser" makecode="Télécharger" /> ou **Reset** relance une partie.

## À l'écran

<video src="/img/software/blocs/projets/quiz-tables-video.webm" poster="/img/software/blocs/projets/quiz-tables-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : des multiplications, une réponse choisie avec le bouton A ou le bouton B, la bonne réponse, puis le score sur 10"></video>

La multiplication et les deux réponses. À la fin, le score sur 10.

## Le programme

<Blocs sample="projets/quiz-tables" alt="Programme en blocs : au démarrage, affecter à score la valeur 0 ; répéter 10 fois : tirer a et b entre 2 et 9, calculer produit, calculer erreur en ajoutant ou en retirant a ou b, tirer au sort bonne entre A et B, poser la question avec la bonne réponse à gauche si bonne = A, sinon à droite ; si reponse = bonne ajouter 1 à score et afficher Juste !, sinon Non, puis le produit ; attendre 1500 millisecondes ; à la fin, afficher le score sur 10 ; définir poser avec question, gauche et droite : afficher la question et les deux réponses, puis renvoyer le bouton appuyé" />

## Comprendre le programme

- **Comment la mauvaise réponse est-elle choisie ?** C'est la bonne, plus ou moins l'un des deux nombres. Pour 6 × 8, elle peut valoir 42, c'est-à-dire 6 × 7.
- **Pourquoi ne pas prendre un nombre au hasard ?** Avec 48 et 13, la réponse se devinerait sans calculer. Avec 48 et 42, il faut connaître la table.
- **De quel côté est la bonne réponse ?** Le côté est tiré au sort à chaque question, dans la variable `bonne`.
- **Que fait la fonction `poser` ?** Elle affiche la question, attend, puis **renvoie** le bouton appuyé. Le programme le compare à `bonne`.

**Défi** : ne réviser qu'une seule table, celle de 7 par exemple.

<details>
<summary>Une solution</summary>

Remplacer <Selon vittascience="entier aléatoire entre 2 et 9" makecode="nombre au hasard de 2 à 9" /> par le nombre 7 dans <Selon vittascience="affecter à a" makecode="définir a" />. `b` reste tiré au sort.

</details>

**Différence avec MicroPython** : le programme en texte limite aussi le temps de réponse et joue un son. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/quiz-tables).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
