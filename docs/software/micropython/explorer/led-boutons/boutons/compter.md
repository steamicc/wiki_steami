---
title: Compter les tapes
sidebar_position: 3
description: 'Combien de tapes en 20 secondes, bouton par bouton ?'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Compter les tapes

![Deux personnages appuient à toute vitesse sur leur bouton, chacun avec sa pile de jetons, devant un chronomètre](/img/software/explorer/boutons-compter-banniere.webp)

Ce programme compte les tapes brèves sur les sept boutons pendant 20 secondes, en direct à l'écran, avec `Buttons` et `Screen`. Le programme n'utilise ni LED ni buzzer.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : reste 15 s en haut, puis les compteurs des boutons A, B, MENU, HAUT, BAS, GAUCHE et DROITE, tous à 0, et Tapez ! en bas](/img/software/micropython/activites/compteur-de-tapes-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : reste 17 s en haut, puis les compteurs des boutons A, B, MENU, HAUT, BAS, GAUCHE et DROITE, tous à 0, et Tapez ! en bas](/img/software/micropython/activites/compteur-de-tapes-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/io/compteur-de-tapes/main.py

```

**Dossier** : <LienSample id="io/compteur-de-tapes" />.

## Essayer

[![Un compte à rebours 3, 2, 1 où les tapes ne comptent pas, 20 secondes où chaque tape compte, puis les totaux ; MENU recommence](/img/diagrams/commandes-compter.svg)](pathname:///img/diagrams/commandes-compter.svg)

1. Lancer le programme : l'écran affiche « Prêt ? » et compte 3, 2, 1. Les tapes faites à ce moment ne comptent pas.
2. Taper le plus vite possible sur les boutons pendant 20 secondes. L'écran donne une ligne par bouton (A, B, MENU, HAUT, BAS, GAUCHE et DROITE), en gris tant que le bouton n'a aucune tape, et les secondes restantes dans le titre (« reste 12 s »).
3. Lire la console : une ligne à chaque nouvelle tape. `A +2 (total 5)` veut dire deux tapes lues d'un coup, et cinq en tout pour le bouton A.
4. À la fin, le titre devient `TOTAL` suivi du nombre de tapes, et les lignes gardent les totaux. La console les écrit aussi.
5. Appuyer sur MENU : tout recommence au compte à rebours. Les autres boutons ne font rien.

## Comment ça marche

Les comptes viennent de `get_presses()` : chaque appel rend les appuis faits sur ce bouton depuis l'appel précédent, si bien que plusieurs tapes entre deux lectures comptent toutes, là où `was_pressed()` n'en rendrait qu'une. Juste avant les 20 secondes, un `get_presses()` par bouton oublie les tapes faites pendant le compte à rebours. Dessiner l'écran prend du temps : le programme ne le redessine que quand un compte change ou que la seconde affichée change, lit les boutons toutes les 5 ms environ entre deux dessins, et une dernière fois après la fin des 20 secondes, pour garder les tapes faites pendant le dernier dessin. Pendant un dessin, A, B et MENU ne perdent aucune tape ; en revanche, deux tapes sur les flèches pendant un même dessin n'en donnent qu'une (voir [Ne perdre aucun appui](/docs/software/micropython/explorer/led-boutons/boutons/appuis-brefs)).
