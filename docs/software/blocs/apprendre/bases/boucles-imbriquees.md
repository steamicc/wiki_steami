---
title: 'Une boucle dans une boucle'
sidebar_position: 8
description: 'Dessiner un damier.'
---

# Une boucle dans une boucle

La première boucle choisit une ligne. Pour chaque ligne, la seconde parcourt toutes les colonnes : avec 8 lignes et 8 colonnes, le dessin se fait 64 fois.

![Écran rond de la carte rempli par un damier jaune et bleu](/img/software/blocs/ecrans/damier.webp)

<Blocs sample="bases/boucles-imbriquees" alt="Programme en blocs : au démarrage, effacer l'écran ; compter avec ligne de 0 à 8 par pas de 1, compter avec colonne de 0 à 8 par pas de 1 : si ligne + colonne est pair, dessiner un rectangle plein jaune de 16 sur 16 à la position 16 × colonne, 16 × ligne, sinon le même en bleu ; actualiser l'écran et écrire 64 cases dans la console" />

Une case sur deux est jaune : celles dont la somme **ligne + colonne** est paire.

L'écran compte 128 unités de large : 8 cases de 16 le remplissent. **[Écran] actualiser l'écran** est après les deux boucles : le damier apparaît d'un coup.

**Défi** : dessiner un damier de 16 cases sur 16.

<details>
<summary>Une solution</summary>

Remplacer 8 par 16 dans les deux boucles, et 16 par 8 partout dans les deux rectangles : position, largeur et hauteur. Le damier compte alors 256 cases : corriger aussi le texte écrit dans la console.

</details>

**La suite** : [Les listes](/docs/software/blocs/apprendre/bases/listes)
