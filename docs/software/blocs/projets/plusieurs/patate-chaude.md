---
title: 'La patate chaude'
sidebar_position: 1
description: 'La passer avant la fin du temps, par radio.'
---

<!-- cspell:ignore projets ecouter -->

# La patate chaude

Se passer une patate brûlante de carte en carte, et ne surtout pas la garder quand le temps est écoulé.

**Matériel** : deux cartes ou plus, une par joueur, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune.

<Vittascience>

Sans carte, ouvrir le programme dans la [page à deux éditeurs](/docs/software/blocs/explorer/radio/annonces-radio#essayer-sans-deuxieme-carte).

Dans cette page, les deux cartes simulées portent le même nom : remplacer, au démarrage, **nom par défaut de la carte** par `STeaMi-AAAA` dans un éditeur et par `STeaMi-BBBB` dans l'autre.

</Vittascience>

<MakeCode>

Sans carte, le simulateur suffit : une ligne, sous la carte simulée, joue une deuxième carte. Appuyer sur **A** : la patate part chez elle. Pour la renvoyer, écrire `2:0000:12` sur cette ligne et valider avec **Entrée** : deuxième passe, la patate est chez 0000, la carte simulée, et il reste 12 secondes. À chaque renvoi, augmenter le premier nombre de 2 : 4, puis 6.

</MakeCode>

## Jouer

[![La patate est chez la carte BC46, avec 12 secondes restantes. Un appui sur le bouton A la passe à une autre carte, prise au hasard. Celle qui l'a quand il reste 0 seconde a perdu](/img/diagrams/projet-patate-chaude.svg)](pathname:///img/diagrams/projet-patate-chaude.svg)

1. Appuyer sur le **bouton A** d'une carte : la patate part chez un joueur pris au hasard.
2. La carte qui l'a affiche un grand disque jaune et bipe de plus en plus vite.
3. Appuyer vite sur son **bouton A** : la patate passe à une autre carte. La passer coûte une seconde.
4. La partie dure de 15 à 30 secondes, tirées au hasard. La carte qui a la patate à la fin a perdu. À la dernière seconde, il est trop tard pour la passer.
5. N'importe quelle carte peut relancer une partie avec son **bouton A**.

## À l'écran

<video src="/img/software/blocs/projets/patate-chaude-video.webm" poster="/img/software/blocs/projets/patate-chaude-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : trois cartes côte à côte ; le disque jaune passe de l'une à l'autre avec le bouton A, puis le temps s'arrête et l'écran donne le nom de la carte qui a perdu"></video>

En haut, le nom de sa carte : quatre lettres ou chiffres. Un disque jaune : la patate est ici ! « Ouf... » : elle est chez un autre joueur, dont le nom est écrit en bas.

## Le programme

<Blocs sample="projets/patate-chaude" alt="Programme en blocs : au démarrage, affecter à moi les 4 derniers caractères du nom de la carte, à passe et reste la valeur 0, écouter la radio et annoncer ; répéter indéfiniment : écouter ; si A est appuyé, donner la patate avec 15 à 30 secondes si la partie n'est pas en cours, ou avec le temps qui reste si je la tiens ; si je la tiens, biper, retirer 1 à reste chaque seconde et annoncer la perte à 0 ; afficher ; définir annoncer, donner avec secondes, ecouter et afficher" />

## Comprendre le programme

- **Que disent les cartes par radio ?** Un court message, par exemple `7:BC46:12` : c'est la septième passe, la patate est chez BC46, il reste 12 secondes.
- **À quoi sert le numéro de passe ?** À reconnaître la nouvelle la plus récente. Une carte qui entend un numéro plus grand que le sien retient ce message et le répète ; les autres messages sont trop vieux.
- **Et si un message se perd ?** Ce n'est pas grave : chaque carte répète le sien sans arrêt, le suivant dira la même chose.

**Défi** : faire des parties plus courtes.

<details>
<summary>Une solution</summary>

Dans la boucle, remplacer 15 et 30 par 8 et 15 dans <Selon vittascience="entier aléatoire entre … et …" makecode="nombre au hasard de … à …" />.

</details>

**Différence avec MicroPython** : en texte, seule la carte qui a perdu relance la partie. Voir la page [en MicroPython](/docs/software/micropython/projets/plusieurs/patate-chaude).

**Pour comprendre** : [Annonces et proximité](/docs/software/blocs/explorer/radio/annonces-radio).
