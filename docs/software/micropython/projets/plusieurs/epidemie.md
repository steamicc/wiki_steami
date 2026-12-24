---
title: Simuler une épidémie par radio
sidebar_position: 4
description: 'La classe entière devient un modèle de contagion.'
---

<!-- cspell:ignore activites projets -->

# Simuler une épidémie par radio

Voir comment une maladie passe d'une personne à l'autre. Chaque carte joue une personne : saine, malade ou guérie.

**Matériel** : deux cartes ou plus, une par personne, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune.

Sans carte, ouvrir le programme dans deux onglets de STeaMi Python (voir [À plusieurs cartes](/docs/software/micropython/projets/plusieurs)).

## Essayer

[![Une carte saine, verte, proche d'une carte malade a une chance sur dix par seconde de tomber malade. Une carte malade, rouge, guérit après 20 secondes. Une carte guérie, bleue, ne retombe pas malade. Le vaccin fait passer directement de saine à guérie](/img/diagrams/projet-epidemie.svg)](pathname:///img/diagrams/projet-epidemie.svg)

1. Donner une carte à chaque joueur. Toutes sont vertes : elles sont saines.
2. Sur **une seule** carte, appuyer sur le **bouton A** : elle devient rouge, donc malade.
3. Se déplacer dans la pièce. Une carte saine qui reste près d'une malade finit par tomber malade.
4. Attendre : une carte malade guérit au bout de 20 secondes et devient bleue. Elle ne peut plus être contaminée.
5. Appuyer sur le **bouton MENU** de chaque carte pour les rendre saines, puis recommencer en vaccinant d'abord quelques joueurs avec le **bouton B**. La maladie passe-t-elle aussi vite ?

## À l'écran

<video src="/img/software/micropython/projets/epidemie-video.webm" poster="/img/software/micropython/projets/epidemie-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : trois cartes côte à côte ; la première devient rouge, elle rend les deux autres malades, puis toutes guérissent et passent au bleu"></video>

Un grand disque de la couleur de son état : vert, rouge ou bleu. Les petits points du haut sont les autres cartes entendues, chacune de sa couleur.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/epidemie/main.py

```

## Comprendre le programme

- **Comment la maladie passe-t-elle ?** Chaque carte annonce son état par radio. Une fois par seconde, une carte saine tire au sort pour chaque malade proche : elle a une chance sur dix de tomber malade.
- **Comment la carte sait-elle qui est proche ?** Plus une carte est loin, plus son signal radio est faible. En dessous de `SIGNAL_MIN`, elle est jugée trop loin. C'est approximatif : un corps ou un mur affaiblit aussi le signal.
- **Suivre l'épidémie** : la console compte les cartes saines, malades et guéries, et l'onglet [Courbes](/docs/software/micropython/outils/steami-python/courbes) en trace l'évolution.
- **Est-ce une vraie maladie ?** Non. C'est un modèle très simple, qui ne reproduit aucune maladie réelle.

**Défi** : ajouter un masque, mis ou retiré avec le haut de la croix, qui divise le risque par deux.

<details>
<summary>Une solution</summary>

Créer la variable, à côté de `secondes = 0` :

```python norun
masque = False
```

Lire le bouton, avec les autres :

```python norun
    if boutons.was_pressed('UP'):
        masque = not masque
        print('Masque :', masque)
```

Calculer le risque chaque seconde, avant la boucle `for` :

```python norun
        risque = RISQUE / 2 if masque else RISQUE
```

Enfin, remplacer `random() < RISQUE` par `random() < risque`.

</details>

**Dossier** : <LienSample id="projets/epidemie" />.

**En Arduino** : [Simuler une épidémie par radio](/docs/software/arduino/projets/plusieurs/epidemie).

**Pour comprendre** : [Messages radio](/docs/software/micropython/explorer/radio/messages-radio).
