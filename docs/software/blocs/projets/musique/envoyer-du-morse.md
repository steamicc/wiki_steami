---
title: Envoyer du Morse
sidebar_position: 3
description: 'A pour un point, B pour un trait : la carte devient un émetteur.'
---

<!-- cspell:ignore Novmicro -->

# Envoyer du Morse

Le **code Morse** transmet un message avec deux signaux seulement, un court et un long. Chaque lettre est une suite de **points** et de **traits**. Inventé dans les années 1830 pour le télégraphe, il a servi pendant plus d'un siècle, surtout en mer. SOS, trois points, trois traits, trois points, en est le message le plus connu.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 30 minutes.

## Le programme

Le bouton A joue un point, le bouton B un trait. La console écrit `.` ou `-` à chaque signal.

<Blocs sample="inovmicro/i06-code-morse" alt="Après l'affichage d'un message d'accueil, une boucle répétée indéfiniment teste les boutons : si A a été appuyé, afficher « . », jouer 440 Hz pendant 100 ms et attendre 100 ms ; si B a été appuyé, afficher « - », jouer 440 Hz pendant 300 ms et attendre 300 ms." />

![Tableau du code Morse international : les points et les traits de chaque lettre et de chaque chiffre](/img/software/fiches/morse-international.svg)

## Comment ça marche

- **Le bouton A a été appuyé** répond vrai si A a été appuyé depuis la dernière question. Garder le doigt sur le bouton ne donne donc qu'un seul point. Un appui fait pendant un signal n'est pas perdu : il est joué juste après.
- <Selon vittascience="[Buzzer STeaMi] jouer 440 Hz pendant 100 ms" makecode="jouer la note 440 pendant 100 ms" /> envoie un point. Avec Vittascience, le programme n'attend pas la fin du son : le bloc **attendre** qui suit, de la même durée, laisse le signal se terminer.
- **Le trait** est fait de la même façon, avec 300 millisecondes.

<Vittascience>

- **La console** écrit les signaux à la suite, sur la même ligne, car la case **end =** du bloc **écrire dans la console** contient un texte vide.
- **Dans tous les cas** contient le bloc qui coupe le son quand le programme s'arrête.

</Vittascience>

<MakeCode>

- **La console** écrit les signaux à la suite, grâce au bloc **envoyer le texte … sans aller à la ligne**. Elle s'ouvre avec **Afficher données**, sous la carte simulée.

</MakeCode>

Pour être compris, un message respecte des durées, comptées en **unités** :

| Signal ou silence          | Durée    | Ici    |
| -------------------------- | -------- | ------ |
| Point                      | 1 unité  | 100 ms |
| Trait                      | 3 unités | 300 ms |
| Silence entre deux signaux | 1 unité  | 100 ms |
| Silence entre deux lettres | 3 unités | 300 ms |
| Silence entre deux mots    | 7 unités | 700 ms |

Le programme fait durer les points et les traits. Les silences dépendent de la personne qui appuie.

## À essayer

1. Envoyer SOS : A A A, une pause, B B B, une pause, A A A. La console doit écrire `...---...`.
2. Envoyer son prénom, à l'aide du tableau. Quelqu'un d'autre le retrouve à l'oreille.
3. Aller deux fois plus vite : 50 millisecondes pour le point et 150 pour le trait. Avec Vittascience, changer chaque durée à deux endroits : dans le bloc du buzzer et dans la pause qui le suit. Avec MakeCode, un seul endroit suffit.
4. Avec une deuxième carte, lancer [Écouter du Morse](/docs/software/blocs/projets/musique/morse-micro) : elle entend les signaux et écrit les lettres. Poser les deux cartes côte à côte, car le buzzer ne porte pas loin. Laisser deux secondes entre deux lettres, plus que dans le tableau : elle attend une seconde de silence avant d'écrire.

**Défi** : faire envoyer SOS tout seul par le bouton Menu, avec les bons silences. Un bloc **répéter … fois**, réglé sur 3, évite de recopier les mêmes blocs.

## Pour comprendre

- [Code Morse international](https://fr.wikipedia.org/wiki/Code_Morse_international) : la table complète et l'histoire du code.
- [SOS](https://fr.wikipedia.org/wiki/SOS) : pourquoi ce signal de détresse a été choisi.

Le sens inverse, retrouver les lettres à partir des signaux, est fait par [Écouter du Morse](/docs/software/blocs/projets/musique/morse-micro), au son, ou par [Écrire en Morse](/docs/software/blocs/projets/musique/morse-code), avec la croix.

**Pour la classe, avec MakeCode** : la fiche [Envoyer des messages en code Morse](https://wiki.labaixbidouille.com/ressources/lets-steam/r1as06-morse) du projet Let's STEAM. Elle contient des notes pour l'enseignant, les corrigés et une version à imprimer.

_D'après la fiche [Envoyer des messages en code Morse](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i06-code-morse) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
