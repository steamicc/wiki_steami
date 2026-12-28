---
title: La fréquence dominante
sidebar_position: 2
description: "La hauteur d'un son : un sifflement, une note."
---

<!-- cspell:ignore activites projets -->

# La fréquence dominante

![Un gros tuba produit une onde large ; une petite flûte, une onde serrée](/img/software/explorer/microphone-frequence-banniere.webp)

Ce programme écrit dans la console, chaque seconde, la fréquence du son le plus fort, en hertz.

<Blocs sample="microphone/frequence" alt="Programme en blocs : répéter indéfiniment, écrire la fréquence du son dans la console, attendre 1 seconde" />

## Essayer

[![Un son grave de 500 Hz fait 5 vagues en 10 millisecondes, un son aigu de 1000 Hz en fait 10 ; un son trop faible, sous 50 dB, n'a pas de fréquence à lire](/img/diagrams/son-frequence.svg)](pathname:///img/diagrams/son-frequence.svg)

1. Lancer le programme sans faire de bruit. Dans une pièce assez calme, la console écrit <Selon vittascience="nan" makecode="0" />. Sinon, le bruit de fond donne des nombres qui sautent.
2. Siffler une note et la tenir : la valeur reste à peu près la même, par exemple `1200.35`.
3. Siffler plus aigu, puis plus grave : la valeur monte, puis descend.
4. Avec un générateur de sons sur un téléphone ou un ordinateur, jouer un son de 500 Hz, puis de 1000 Hz : la console écrit environ `500`, puis `1000`.
5. Parler : la valeur saute, car une voix n'a pas de fréquence unique.

## Comment ça marche

Avec un son pur de 1000 Hz joué par le haut-parleur d'un ordinateur posé à côté, la console écrit :

```text
999.998
1000.07216
1000.2369
```

Quand le son est plus faible que le seuil, ici 50 dB, le bloc renvoie <Selon vittascience="nan" makecode="0" /> : il n'y a pas de fréquence à lire.
