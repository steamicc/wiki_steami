---
title: 'Un tour de magie'
sidebar_position: 4
description: 'Un aimant caché commande la carte.'
---

# Un tour de magie

Faire sortir un visage d'un chapeau d'un simple geste de la main. Le secret : un petit aimant caché entre les doigts.

**Matériel** : la carte et un petit aimant. Garder l'aimant loin des cartes bancaires.

## Essayer

[![Une main vide au-dessus de la carte ne change pas le champ magnétique : rien ne se passe. Une main qui cache un aimant le change de plus de 40 microteslas : le visage sort du chapeau](/img/diagrams/projet-tour-de-magie.svg)](pathname:///img/diagrams/projet-tour-de-magie.svg)

1. Laisser l'aimant loin de la carte, puis démarrer le programme. Attendre que le chapeau s'affiche.
2. Cacher l'aimant entre ses doigts, sans le montrer.
3. Demander à un camarade de passer la main au-dessus de la carte : rien ne se passe.
4. Passer sa propre main, avec l'aimant : le visage sort du chapeau.
5. Éloigner la main : le visage se cache.

## À l'écran

<video src="/img/software/blocs/projets/tour-de-magie-video.webm" poster="/img/software/blocs/projets/tour-de-magie-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : un aimant s'approche, et un visage jaune sort du chapeau ; l'aimant s'éloigne, et il y rentre"></video>

Un chapeau, puis le visage qui en sort quand l'aimant approche.

## Le programme

<Blocs sample="projets/tour-de-magie" alt="Programme en blocs : définir dessiner avec hauteur : un cercle jaune et ses deux yeux, placés selon la hauteur, puis le chapeau par-dessus ; au démarrage, faire la moyenne de 20 mesures de la force totale du magnétomètre dans repos, affecter à sorti faux et dessiner le chapeau seul ; répéter indéfiniment : affecter à aimant valeur absolue de la force moins repos > 40 ; si aimant et non sorti, faire monter le visage avec une note de plus en plus aiguë, attendue avant le pas suivant ; si sorti et non aimant, le cacher ; attendre 50 millisecondes" />

## Comprendre le programme

- **Que sent la carte ?** Son magnétomètre mesure le champ magnétique, celui qui oriente aussi les boussoles. Une main ne le change pas ; un aimant, oui.
- **Pourquoi démarrer sans l'aimant ?** Même sans lui, le champ n'est pas nul : la Terre en crée un, et un meuble en fer le modifie. Le programme mesure donc d'abord cette valeur normale, `repos`.
- **Quand le visage sort-il ?** Quand le champ s'écarte de `repos` de plus de 40 microteslas.
- **Pourquoi semble-t-il sortir du chapeau ?** Le chapeau est dessiné après le visage, donc par-dessus : il cache ce qui dépasse en bas.
- **Le tour ne marche pas ?** Approcher davantage l'aimant, ou redémarrer la carte en l'éloignant bien.

**Défi** : rendre le tour plus facile, avec un aimant plus faible.

<details>
<summary>Une solution</summary>

Baisser le seuil, 40, par exemple à 20. Trop bas, un simple objet en fer déclencherait le tour.

</details>

**Différence avec MicroPython** : le visage du programme en texte sourit. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/tour-de-magie).

**Pour comprendre** : [Boussole](/docs/software/blocs/explorer/mouvement/boussole).
