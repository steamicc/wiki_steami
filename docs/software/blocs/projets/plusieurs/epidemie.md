---
title: 'Simuler une épidémie par radio'
sidebar_position: 4
description: 'La classe entière devient un modèle de contagion.'
---

<!-- cspell:ignore projets ecouter -->

# Simuler une épidémie par radio

Chaque carte est une personne : verte si elle est saine, rouge si elle est malade, bleue si elle est guérie. A rend malade une première carte. Une carte saine proche d'une malade a une chance sur dix par seconde de l'attraper. B vaccine, MENU rend saine.

**Matériel** : deux cartes ou plus, une par personne, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune. Sans carte, l'ouvrir dans la [page à deux éditeurs](/docs/software/blocs/explorer/radio/annonces-radio#essayer-sans-deuxieme-carte).

![Écran rond de la carte : un grand disque rouge, Malade, et Malades : 1 sur 1](/img/software/blocs/ecrans/epidemie.webp)

<Blocs sample="projets/epidemie" alt="Programme en blocs : au démarrage, démarrer l'écoute et devenir saine ; répéter indéfiniment : A rend malade, B guérie, MENU saine ; chaque seconde, compter les cartes dont la valeur diffusée est 1 ; si je suis saine et que le signal d'une carte malade dépasse -80 dBm, une chance sur dix de devenir malade ; si je suis malade depuis 20 secondes, devenir guérie ; tracer le graphe du nombre de malades et l'afficher ; définir devenir avec nouvel_etat : le retenir et l'annoncer ; définir afficher avec malades et voisines" />

La **puissance du signal** sert de distance : sous −80 dBm, la carte malade est jugée trop loin. C'est approximatif, car un corps ou un mur affaiblit aussi le signal.

**tracer le graphe** envoie le nombre de malades chaque seconde : dans la console, le bouton **Graphique** dessine l'épidémie. Ce modèle ne reproduit aucune maladie réelle.

**Défi** : ajouter un masque, mis ou retiré avec le haut de la croix, qui divise le risque par deux.

<details>
<summary>Une solution</summary>

Créer une variable `masque` à **faux**, et l'inverser à chaque appui sur le haut de la croix. Avant la mesure, affecter 10 à `chance`, puis 20 si `masque` est vrai. Tirer alors l'entier au hasard entre 1 et `chance`.

</details>

**Différence avec MicroPython** : en texte, un point par carte entendue montre son état. Voir la page [en MicroPython](/docs/software/micropython/projets/plusieurs/epidemie).

**Pour comprendre** : [Annonces et proximité](/docs/software/blocs/explorer/radio/annonces-radio).
