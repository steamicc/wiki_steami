---
title: 'La patate chaude'
sidebar_position: 1
description: 'La passer avant la fin du temps, par radio.'
---

<!-- cspell:ignore projets ecouter -->

# La patate chaude

Un jeu à partir de deux cartes. A lance la partie. La carte qui a la patate bipe de plus en plus vite : appuyer sur A pour la passer à une autre, prise au hasard. Celle qui la tient quand le temps est écoulé a perdu.

**Matériel** : deux cartes ou plus, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune. Sans carte, l'ouvrir dans la [page à deux éditeurs](/docs/software/blocs/explorer/radio/annonces-radio#essayer-sans-deuxieme-carte). Les deux cartes simulées portent le même nom : remplacer, au démarrage, **nom par défaut de la carte** par `STeaMi-AAAA` dans un éditeur et par `STeaMi-BBBB` dans l'autre.

![Écran rond de la carte : BC46, un grand disque jaune, la patate, et A : passer !](/img/software/blocs/ecrans/patate.webp)

<Blocs sample="projets/patate-chaude" alt="Programme en blocs : au démarrage, affecter à moi les 4 derniers caractères du nom de la carte, à passe et reste la valeur 0, démarrer l'écoute et annoncer ; répéter indéfiniment : écouter ; si A est appuyé, donner la patate avec 15 à 30 secondes si la partie n'est pas en cours, ou avec le temps qui reste si je la tiens ; si je la tiens, biper, retirer 1 à reste chaque seconde et annoncer la perte à 0 ; afficher ; définir annoncer, donner avec secondes, ecouter et afficher" />

Chaque carte annonce sans arrêt ce qu'elle sait, par exemple `7:BC46:12` : la septième passe, la patate chez BC46, encore 12 secondes.

Une carte qui entend un numéro de passe plus grand que le sien prend cette nouvelle, et la répète. Une annonce perdue n'arrête donc pas le jeu : la suivante dit la même chose.

**Défi** : faire des parties plus courtes.

<details>
<summary>Une solution</summary>

Dans la boucle, remplacer 15 et 30 par 8 et 15 dans **entier aléatoire entre … et …**.

</details>

**Différence avec MicroPython** : en texte, seule la carte qui a perdu relance la partie. Voir la page [en MicroPython](/docs/software/micropython/projets/plusieurs/patate-chaude).

**Pour comprendre** : [Annonces et proximité](/docs/software/blocs/explorer/radio/annonces-radio).
