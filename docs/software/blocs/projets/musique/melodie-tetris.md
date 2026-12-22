---
title: La mélodie de Tetris
sidebar_position: 1
description: 'Une partition écrite note par note, jouée en boucle.'
---

<!-- cspell:ignore Tetris Korobeïniki Novmicro -->

# La mélodie de Tetris

Le bip d'un four, la sonnerie d'un réveil, la musique d'une vieille console de jeu : un petit composant vibre et met l'air en mouvement. La STeaMi a le sien, le **buzzer**, soudé au dos de la carte.

L'air joué ici est « Korobeïniki », une chanson russe de 1861, devenue célèbre avec le jeu Tetris.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 30 minutes.

## Le programme

Le buzzer joue la mélodie en boucle, jusqu'à l'arrêt du programme. Un tour dure environ 13 secondes.

<Blocs sample="inovmicro/i07-musique" alt="Programme en blocs Vittascience qui définit les fréquences des notes, les durées et la liste partition du thème de Tetris. Dans une boucle infinie, il parcourt chaque note pour la jouer avec tone, attend sa durée puis 30 ms, et coupe le son avec no_tone à l'arrêt." />

![Le dos de la carte STeaMi : un trait part du buzzer, le composant rond au centre, vers l'étiquette Emplacement du buzzer](/img/software/fiches/buzzer.webp)

## Comment ça marche

Une note, c'est une **hauteur** et une **durée**.

- **La hauteur** est une fréquence, en hertz (Hz) : le nombre de vibrations par seconde. La variable `LA_4` vaut 440, le La du diapason. `LA_3` vaut 220 et vibre deux fois moins vite : c'est le même La, une octave plus bas.
- **La durée** est en millisecondes. Une noire dure deux croches : `NOIRE` vaut 500 et `CROCHE` 250. À ce rythme, il passe environ 120 noires par minute.
- **La liste `partition`** contient toutes les notes. Chaque note est elle-même une petite liste de deux valeurs : la fréquence, puis la durée.
- **Pour chaque élément `note` dans la liste `partition`** prend les notes une par une. Dans `note`, **le premier élément** est la fréquence et **l'élément 1** la durée : le programme numérote les éléments à partir de 0.
- **[Buzzer STeaMi] jouer … Hz pendant … ms** lance le son et passe aussitôt au bloc suivant : il faut donc **attendre** la même durée, sinon la note suivante couperait celle-ci.
- **Attendre 30 millisecondes** laisse un petit silence, pour détacher les notes.
- **Dans tous les cas** contient le bloc qui coupe le son quand le programme s'arrête.

La partition est séparée des blocs qui la jouent. Pour jouer un autre air, seule la liste change.

## À essayer

1. Accélérer : donner 300 à `NOIRE` et 150 à `CROCHE`. La noire doit rester le double de la croche.
2. Changer la fréquence d'une note, par exemple donner 880 à `LA_4` : toutes les notes `LA_4` de la partition montent d'une octave.
3. Retirer le bloc **attendre 30 millisecondes** : deux La qui se suivent s'entendent presque comme un seul.

**Défi** : jouer une mélodie avec le bouton A et une autre avec le bouton B. Il faut une seconde liste, et le bloc **le bouton … a été appuyé** dans la boucle.

## Pour comprendre

- [Onde sonore](https://fr.wikipedia.org/wiki/Onde_sonore) : comment un son voyage dans l'air.
- [Chiptune](https://fr.wikipedia.org/wiki/Chiptune) : la musique née avec les consoles des années 1980.
- [Buzzer](/docs/software/blocs/explorer/son/buzzer) : les autres façons de jouer un son avec la carte.

La fiche du LAB donne aussi des airs de [Super Mario Bros, Pac-Man, Kirby et Zelda](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i07-musique), prêts à jouer.

_D'après la fiche [Composer une mélodie](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i07-musique) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
