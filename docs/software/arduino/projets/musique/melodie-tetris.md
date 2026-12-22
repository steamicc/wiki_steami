---
title: La mélodie de Tetris
sidebar_position: 1
description: 'Une partition écrite note par note, jouée en boucle.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Tetris Korobeïniki frequence duree Novmicro -->

# La mélodie de Tetris

Le bip d'un four, la sonnerie d'un réveil, la musique d'une vieille console de jeu : un petit composant vibre et met l'air en mouvement. La STeaMi a le sien, le **buzzer**, soudé au dos de la carte.

L'air joué ici est « Korobeïniki », une chanson russe de 1861, devenue célèbre avec le jeu Tetris.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 30 minutes.

## Le programme

Le buzzer joue la mélodie en boucle, tant que la carte est alimentée. Un tour dure environ 13 secondes.

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i07-musique/i07-musique.ino

```

<EssayerExemple id="inovmicro/i07-musique" source="sample" />

![Le dos de la carte STeaMi : un trait part du buzzer, le composant rond au centre, vers l'étiquette Emplacement du buzzer](/img/software/fiches/buzzer.webp)

## Comment ça marche

Une note, c'est une **hauteur** et une **durée**.

- **La hauteur** est une fréquence, en hertz (Hz) : le nombre de vibrations par seconde. `LA_4 = 440` donne le La du diapason. `LA_3 = 220` vibre deux fois moins vite : c'est le même La, une octave plus bas. Le chiffre du nom est celui de l'octave.
- **La durée** est en millisecondes. Une noire dure deux croches : `NOIRE = 500` et `CROCHE = 250`. À ce rythme, il passe environ 120 noires par minute.
- **`struct Note`** crée un nouveau type, qui réunit deux nombres : `frequence` et `dureeMs`.
- **`PARTITION[]`** est un tableau de notes. Chaque ligne en décrit une : `{MI_4, NOIRE}`.
- **La fonction `jouerNote()`** joue une note. `tone(SPEAKER, …)` lance le son sur la broche du buzzer et rend la main tout de suite : sans le `delay(dureeMs)` qui suit, la note suivante couperait celle-ci.
- **`loop()`** parcourt le tableau. `for (const Note& note : PARTITION)` se lit « pour chaque note de la partition ». `delay(30)` laisse un petit silence, pour détacher les notes.

La partition est séparée du code qui la joue. Pour jouer un autre air, seul le tableau change.

## À essayer

1. Accélérer : `NOIRE = 300` et `CROCHE = 150`. La noire doit rester le double de la croche.
2. Monter d'une octave : dans `jouerNote()`, écrire `tone(SPEAKER, frequence * 2, dureeMs)`.
3. Supprimer `delay(30)` : les deux La qui se suivent s'entendent presque comme un seul.

**Défi** : jouer une mélodie avec le bouton A et une autre avec le bouton B. Écrire un second tableau, puis lire les boutons avec `SteamiButtons`, comme dans [Trois mélodies](/docs/software/arduino/projets/musique/melodie).

## Pour comprendre

- [Onde sonore](https://fr.wikipedia.org/wiki/Onde_sonore) : comment un son voyage dans l'air.
- [Chiptune](https://fr.wikipedia.org/wiki/Chiptune) : la musique née avec les consoles des années 1980.
- [Buzzer](/docs/software/arduino/explorer/son/buzzer) : les autres façons de jouer un son avec la carte.

La fiche du LAB donne aussi des airs de [Super Mario Bros, Pac-Man, Kirby et Zelda](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i07-musique), prêts à jouer.

_D'après la fiche [Composer une mélodie](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i07-musique) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
