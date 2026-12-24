---
title: Simuler une épidémie par radio
sidebar_position: 4
description: 'La classe entière devient un modèle de contagion.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Simuler une épidémie par radio

Voir comment une maladie passe d'une personne à l'autre. Chaque carte joue une personne : saine, malade ou guérie.

**Matériel** : deux cartes ou plus, une par personne, avec ce même croquis et la [pile radio](/docs/software/preparer/pile-radio) sur chacune.

Une carte peut aussi exécuter le [programme en MicroPython](/docs/software/micropython/projets/plusieurs/epidemie) : les messages sont les mêmes.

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

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/epidemie/epidemie.ino

```

<EssayerExemple id="projets/epidemie" source="sample" />

## Comprendre le croquis

- **Comment la maladie passe-t-elle ?** Chaque carte annonce son état par radio. Une fois par seconde, une carte saine tire au sort pour chaque malade proche : elle a une chance sur dix de tomber malade.
- **Comment la carte sait-elle qui est proche ?** Plus une carte est loin, plus son signal radio est faible. En dessous de `SIGNAL_MIN`, elle est jugée trop loin. C'est approximatif : un corps ou un mur affaiblit aussi le signal.
- **Suivre l'épidémie** : le moniteur série compte les cartes saines, malades et guéries, seconde après seconde.
- **Est-ce une vraie maladie ?** Non. C'est un modèle très simple, qui ne reproduit aucune maladie réelle.

**Défi** : ajouter un masque, mis ou retiré avec le haut de la croix, qui divise le risque par deux.

<details>
<summary>Une solution</summary>

Créer la variable, à côté de `secondes` :

```cpp norun
bool masque = false;
```

Lire le bouton dans `loop()`, avec les autres :

```cpp norun
  if (boutons.wasPressed(SteamiButton::UP)) {
    masque = !masque;
    Serial.println(masque ? "Avec masque" : "Sans masque");
  }
```

Enfin, changer la dernière ligne de `attraper()` :

```cpp norun
  float risque = masque ? RISQUE / 2 : RISQUE;
  return random(32768) / 32768.0f < risque;
```

</details>

**En MicroPython** : [Simuler une épidémie par radio](/docs/software/micropython/projets/plusieurs/epidemie).

**Pour comprendre** : [Messages radio](/docs/software/arduino/explorer/radio/messages-radio).
