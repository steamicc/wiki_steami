---
title: 'Une tortue qui dessine'
sidebar_position: 5
description: 'Avancer, tourner, recommencer : des figures en quelques blocs.'
---

# Une tortue qui dessine

Dessiner en donnant des ordres très simples, « avance » et « tourne », à une tortue qui laisse un trait derrière elle. C'est l'idée du langage Logo.

**Matériel** : la carte seule.

## Essayer

[![La tortue avance et trace un premier côté, tourne de 90 degrés sur place, puis avance encore. En répétant quatre fois avancer puis tourner, elle dessine un carré et revient à son point de départ](/img/diagrams/projet-tortue.svg)](pathname:///img/diagrams/projet-tortue.svg)

1. Démarrer le programme et suivre le trait : la tortue dessine un carré.
2. Appuyer sur le **bouton A** pour le dessin suivant : une étoile, une spirale, puis une rosace.
3. Trouver le carré dans le programme et changer son angle de 90 en 80. Que devient le dessin ?

## À l'écran

<video src="/img/software/blocs/projets/tortue-video.webm" poster="/img/software/blocs/projets/tortue-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : un carré, une étoile, une spirale puis une rosace se dessinent trait après trait ; le bouton A passe au dessin suivant"></video>

Le dessin, tracé trait après trait. La tortue elle-même ne se voit pas.

## Le programme

<Blocs sample="projets/tortue" alt="Programme en blocs : au démarrage, affecter à x et y la valeur 64, à angle et numero la valeur 0 ; répéter indéfiniment : effacer l'écran, dessiner la figure numero, attendre un appui sur A et passer au numéro suivant ; définir aller avec nouveau_x et nouveau_y ; définir avancer avec longueur et couleur : tracer une ligne depuis x, y dans la direction de angle, montrer l'écran et attendre 50 millisecondes ; définir tourner avec degres ; définir carre, etoile, spirale et rosace avec ces trois ordres" />

## Comprendre le programme

- **Que retient la tortue ?** Sa position, `x` et `y`, et sa direction, `angle`. Chaque ordre part de là où le précédent s'est arrêté.
- **Pourquoi 90 degrés pour un carré ?** Pour revenir dans sa direction de départ, la tortue doit faire un tour complet, 360 degrés. Avec quatre coins, cela fait 360 ÷ 4 = 90 degrés par coin.
- **Et 144 degrés pour l'étoile ?** Une étoile à cinq branches demande **deux** tours complets : 720 ÷ 5 = 144 degrés.

**Défi** : dessiner une maison, un carré surmonté d'un toit.

<details>
<summary>Une solution</summary>

Définir une fonction **maison** : aller en 42, 56, puis quatre fois avancer de 44 et tourner de 90. Pour le toit : tourner de −60, avancer de 44, tourner de 120, avancer de 44. Ajouter un cas pour `numero` = 4, et remplacer 4 par 5 dans le reste de la division.

</details>

**Différence avec MicroPython** : en texte, une **classe** `Tortue` range ensemble la position, la direction et les ordres. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/tortue).

**Pour comprendre** : [Dessiner](/docs/software/blocs/explorer/ecran/dessiner).
