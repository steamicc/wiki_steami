---
title: 'Simuler une épidémie par radio'
sidebar_position: 4
description: 'La classe entière devient un modèle de contagion.'
---

<!-- cspell:ignore projets ecouter -->

# Simuler une épidémie par radio

Voir comment une maladie passe d'une personne à l'autre. Chaque carte joue une personne : saine, malade ou guérie.

**Matériel** : deux cartes ou plus, une par personne, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune.

<Vittascience>

Sans carte, ouvrir le programme dans la [page à deux éditeurs](/docs/software/blocs/explorer/radio/annonces-radio#essayer-sans-deuxieme-carte).

</Vittascience>

<MakeCode>

Sans carte, le simulateur suffit : il ouvre une [seconde carte](/docs/software/blocs/outils/makecode/plusieurs-cartes) avec le même programme. Appuyer sur le **A** d'une carte : l'autre finit par tomber malade. Baisser le curseur du signal éloigne les cartes.

</MakeCode>

## Essayer

[![Une carte saine, verte, proche d'une carte malade a une chance sur dix par seconde de tomber malade. Une carte malade, rouge, guérit après 20 secondes. Une carte guérie, bleue, ne retombe pas malade. Le vaccin fait passer directement de saine à guérie](/img/diagrams/projet-epidemie.svg)](pathname:///img/diagrams/projet-epidemie.svg)

1. Donner une carte à chaque joueur. Toutes sont vertes : elles sont saines.
2. Sur **une seule** carte, appuyer sur le **bouton A** : elle devient rouge, donc malade.
3. Se déplacer dans la pièce. Une carte saine qui reste près d'une malade finit par tomber malade.
4. Attendre : une carte malade guérit au bout de 20 secondes et devient bleue. Elle ne peut plus être contaminée.
5. Appuyer sur le **bouton MENU** de chaque carte pour les rendre saines, puis recommencer en vaccinant d'abord quelques joueurs avec le **bouton B**. La maladie passe-t-elle aussi vite ?

## À l'écran

<video src="/img/software/blocs/projets/epidemie-video.webm" poster="/img/software/blocs/projets/epidemie-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : trois cartes côte à côte ; la première devient rouge, elle rend les deux autres malades, puis toutes guérissent et passent au bleu"></video>

Un grand disque de la couleur de son état : vert, rouge ou bleu. En bas, « Malades : 1 sur 3 » se lit « une carte malade parmi les trois entendues ».

## Le programme

<Blocs sample="projets/epidemie" alt="Programme en blocs : au démarrage, écouter la radio et devenir saine ; répéter indéfiniment : A rend malade, B guérie, MENU saine ; chaque seconde, compter les cartes dont la valeur diffusée est 1 ; si je suis saine et que le signal d'une carte malade dépasse -80 dBm, une chance sur dix de devenir malade ; si je suis malade depuis 20 secondes, devenir guérie ; envoyer le nombre de malades à la console et l'afficher ; définir devenir avec nouvel_etat : le retenir et l'annoncer ; définir afficher avec malades et voisines" />

## Comprendre le programme

- **Comment la maladie passe-t-elle ?** Chaque carte annonce son état par radio. Une fois par seconde, une carte saine tire au sort pour chaque malade proche : elle a une chance sur dix de tomber malade.
- **Comment la carte sait-elle qui est proche ?** Plus une carte est loin, plus la **puissance du signal** est faible. En dessous de −80 dBm, elle est jugée trop loin. C'est approximatif : un corps ou un mur affaiblit aussi le signal.
- **Est-ce une vraie maladie ?** Non. C'est un modèle très simple, qui ne reproduit aucune maladie réelle.

<Vittascience>

- **Suivre l'épidémie** : **tracer le graphe** envoie chaque seconde le nombre de malades. Dans la console, le bouton **Graphique** en dessine la courbe.

</Vittascience>

<MakeCode>

- **Suivre l'épidémie** : le programme envoie chaque seconde le nombre de malades, à lire avec **Afficher données**, sous la carte simulée. Le bloc **envoyer au graphique Malades = malades** en dessine la courbe.

</MakeCode>

**Défi** : ajouter un masque, mis ou retiré avec le haut de la croix, qui divise le risque par deux.

<details>
<summary>Une solution</summary>

Créer une variable `masque` à **faux**, et l'inverser à chaque appui sur le haut de la croix. Avant la mesure, donner 10 à `chance`, puis 20 si `masque` est vrai. Tirer alors l'entier au hasard entre 1 et `chance`.

</details>

**Différence avec MicroPython** : en texte, un point par carte entendue montre son état. Voir la page [en MicroPython](/docs/software/micropython/projets/plusieurs/epidemie).

**Pour comprendre** : [Annonces et proximité](/docs/software/blocs/explorer/radio/annonces-radio).
