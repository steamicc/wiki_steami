---
title: 'Une boucle dans une boucle'
sidebar_position: 8
description: 'Dessiner un damier.'
---

# Une boucle dans une boucle

La première boucle choisit une ligne. Pour chaque ligne, la seconde parcourt toutes les colonnes : avec 8 lignes et 8 colonnes, le dessin se fait 64 fois.

![Écran rond de la carte rempli par un damier jaune et bleu](/img/software/blocs/ecrans/damier.webp)

<Blocs sample="bases/boucles-imbriquees" alt="Programme en blocs : au démarrage, effacer l'écran ; une boucle parcourt les 8 lignes et, dans celle-ci, une autre parcourt les 8 colonnes : si ligne + colonne est pair, dessiner un rectangle plein jaune de 16 sur 16 à la position 16 × colonne, 16 × ligne, sinon le même en bleu ; enfin écrire 64 cases dans la console" />

Une case sur deux est jaune : celles dont la somme **ligne + colonne** est paire.

L'écran compte 128 unités de large : 8 cases de 16 le remplissent.

<Vittascience>

Les blocs **compter avec** vont de 0 à 8, mais s'arrêtent juste avant 8 : `ligne` et `colonne` prennent les valeurs 0 à 7. **[Écran] actualiser l'écran** est après les deux boucles : le damier apparaît d'un coup.

</Vittascience>

<MakeCode>

Les blocs **pour … variant de 0 à 7** comptent 7 : `ligne` et `colonne` prennent huit valeurs, de 0 à 7. L'écran montre le dessin à la première pause, ou à la fin du programme : le damier apparaît donc d'un coup.

</MakeCode>

**Défi** : dessiner un damier de 16 cases sur 16.

<details>
<summary>Une solution</summary>

Remplacer <Selon vittascience="8 par 16" makecode="7 par 15" /> dans les deux boucles, et 16 par 8 partout dans les deux rectangles : position, largeur et hauteur. Le damier compte alors 256 cases : corriger aussi le texte écrit dans la console.

</details>

**La suite** : [Les listes](/docs/software/blocs/apprendre/bases/listes)
