---
title: Compter les tapes
sidebar_position: 3
description: 'Combien de tapes en 20 secondes, bouton par bouton ?'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Compter les tapes

![Deux personnages appuient à toute vitesse sur leur bouton, chacun avec sa pile de jetons, devant un chronomètre](/img/software/explorer/boutons-compter-banniere.webp)

Ce croquis compte les tapes brèves sur les sept boutons pendant 20 secondes, en direct à l'écran. Le croquis n'utilise ni LED ni buzzer.

```cpp file=.external/arduino-steami-sample/examples/io/compteur-de-tapes/compteur-de-tapes.ino

```

<EssayerExemple id="io/compteur-de-tapes" source="sample" />

## Essayer

[![Un compte à rebours 3, 2, 1 où les tapes ne comptent pas, 20 secondes où chaque tape compte, puis les totaux ; MENU recommence](/img/diagrams/commandes-compter.svg)](pathname:///img/diagrams/commandes-compter.svg)

1. Lancer le croquis : l'écran affiche « Prêt ? » et compte 3, 2, 1. Les tapes faites à ce moment ne comptent pas.
2. Taper le plus vite possible sur les boutons pendant 20 secondes. L'écran donne une ligne par bouton (A, B, MENU, HAUT, BAS, GAUCHE et DROITE), en gris tant que le bouton n'a aucune tape, et les secondes restantes en bas (« reste 12 s »).
3. Lire le moniteur série : une ligne à chaque nouvelle tape. `A : 5` donne le total du bouton A ; `A : 5 (+2)` dit en plus que deux tapes ont été lues d'un coup.
4. À la fin, le titre devient `Total :` suivi du nombre de tapes, et les lignes gardent les totaux. Le moniteur série les écrit aussi.
5. Appuyer sur MENU : tout recommence au compte à rebours. Les autres boutons ne font rien.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Tapes en titre, une ligne par bouton (A, B, MENU, HAUT, BAS, GAUCHE, DROITE) à 0, et reste 17 s en jaune en bas](/img/software/arduino/jumelles/io-compteur-de-tapes-v1c.webp)

</Release>
</ReleaseTabs>

## Comment ça marche

Les comptes viennent de `getPresses()` : chaque appel rend les appuis faits sur ce bouton depuis l'appel précédent, si bien que plusieurs tapes entre deux lectures comptent toutes, là où `wasPressed()` n'en rendrait qu'une. Juste avant les 20 secondes, un `getPresses()` par bouton oublie les tapes faites pendant le compte à rebours. Dessiner l'écran prend du temps : le croquis ne le redessine que quand un compte change ou que la seconde affichée change, lit les boutons toutes les 5 ms environ entre deux dessins, et une dernière fois après la fin des 20 secondes, pour garder les tapes faites pendant le dernier dessin. Pendant un dessin, A, B et MENU ne perdent aucune tape ; en revanche, deux tapes sur les flèches pendant un même dessin n'en donnent qu'une (voir [Ne perdre aucun appui](/docs/software/arduino/explorer/led-boutons/boutons/appuis-brefs)).
