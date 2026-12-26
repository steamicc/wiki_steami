---
title: Visages
sidebar_position: 7
description: 'Afficher un visage content, triste ou surpris, un cœur, une coche ou une croix.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Visages

```cpp file=.external/arduino-steami-sample/examples/ecran/visages/visages.ino

```

<EssayerExemple id="ecran/visages" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un visage souriant jaune](/img/software/arduino/jumelles/ecran-visages-v1c.webp)

</Release>
</ReleaseTabs>

![Les seize dessins intégrés, huit par ligne : souriant, triste, surpris, endormi, en colère, amoureux aux yeux en cœur, tête de mort et neutre, puis clin d'œil, rieur, farceur qui tire la langue, perplexe, lunettes de soleil, coche, croix et cœur](/img/software/arduino/visages.webp)

`face()` dessine un visage ou un signe au centre de l'écran, dans le style des yeux affichés au démarrage. `SteamiFace` donne leurs noms :

| Nom         | Dessin                                    |
| ----------- | ----------------------------------------- |
| `HAPPY`     | visage souriant                           |
| `SAD`       | visage triste                             |
| `SURPRISED` | visage surpris, bouche ronde              |
| `SLEEPING`  | visage endormi                            |
| `ANGRY`     | visage en colère, sourcils froncés        |
| `LOVE`      | visage amoureux, yeux en cœur             |
| `NEUTRAL`   | visage neutre, bouche droite              |
| `WINK`      | clin d'œil                                |
| `JOY`       | visage qui rit, bouche ouverte            |
| `SILLY`     | visage qui tire la langue                 |
| `CONFUSED`  | visage perplexe, bouche de travers        |
| `COOL`      | visage à lunettes de soleil               |
| `SKULL`     | tête de mort, à dessiner sur un fond noir |
| `YES`       | coche                                     |
| `NO`        | croix                                     |
| `HEART`     | cœur                                      |

- **Couleur** : jaune par défaut, en gris presque blanc sur l'écran des V1a et V1b. Le second argument en choisit une autre : `face(SteamiFace::HEART, STEAMI_RED)` dessine un cœur rouge.
- **Taille** : avec `true` en second argument, `face(SteamiFace::HAPPY, true)` dessine un visage plus petit et un peu remonté, pour laisser la place à un titre et à un sous-titre.
- **Dessin personnel** : `face()` accepte aussi une grille de 8 × 8 carrés, un tableau de 8 octets, un par ligne de haut en bas. Chaque bit à 1 allume un carré, le bit de poids fort (`0x80`) à gauche. `SOURIRE`, ci-dessus, en est un.

Dans le programme, le bouton A passe au dessin suivant, le bouton B au précédent, et `SOURIRE` vient en dernier. Exemple à essayer : [ScreenFaces](../../../reference/exemples/steami-board/ecran/visages.md).
