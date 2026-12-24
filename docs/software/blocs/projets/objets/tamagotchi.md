---
title: 'Un animal virtuel'
sidebar_position: 10
description: 'Répondre à ses besoins avant la fin du temps.'
---

# Un animal virtuel

S'occuper d'un petit animal qui vit dans la carte : lui donner à manger quand il a faim, jouer avec lui quand il s'ennuie.

**Matériel** : une carte avec sa batterie. Sans batterie, le jeu ne peut pas marcher.

## Jouer

[![Deux besoins, deux réponses : à « J'ai faim », répondre manger ; à « Je m'ennuie », répondre jouer. Il y a 5 secondes pour choisir](/img/diagrams/projet-tamagotchi.svg)](pathname:///img/diagrams/projet-tamagotchi.svg)

1. Lire ce que demande l'animal : « J'ai faim » ou « Je m'ennuie ».
2. Choisir la réponse, manger ou jouer, avec le **haut** ou le **bas** de la croix.
3. Valider avec le **bouton A**, en moins de 5 secondes.
4. Une bonne réponse le rend content et donne un point.

Quand la batterie passe sous 10 %, l'animal s'endort.

## À l'écran

<video src="/img/software/blocs/projets/tamagotchi-video.webm" poster="/img/software/blocs/projets/tamagotchi-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : l'animal a faim ou s'ennuie ; la croix choisit manger ou jouer, une bonne réponse le fait sourire, une mauvaise le fâche"></video>

Le besoin en haut, le visage de l'animal, puis le menu avec les deux réponses.

## Le programme

<Blocs sample="bq27441/tamagotchi" alt="Programme en blocs : au démarrage, affecter à besoins la liste J'ai faim, Je m'ennuie et à points la valeur 0 ; répéter tant que la charge de la batterie vaut au moins 10 % : montrer Tout va bien, tirer besoin au hasard entre 0 et 1, jouer un son ; si la réponse demandée est égale à besoin, ajouter un point et montrer Merci !, sinon montrer Raté ; attendre 2 secondes ; à la fin, montrer Bonne nuit ; définir dessiner, demander avec besoin et montrer avec texte et humeur" />

## Comprendre le programme

- **Que renvoie la fonction `demander` ?** Un nombre : 0 pour manger, 1 pour jouer, −1 si le temps est écoulé.
- **Comment savoir si la réponse est bonne ?** Les besoins portent les mêmes numéros : 0 pour la faim, 1 pour l'ennui. Il suffit de comparer les deux nombres.
- **L'animal dort dès le départ ?** La carte n'a pas de batterie, ou elle est presque vide : la charge vaut moins de 10 %.

**Défi** : laisser de moins en moins de temps pour répondre.

<details>
<summary>Une solution</summary>

Dans **demander**, remplacer 5000 par **5000 − 500 × points**. Prendre le maximum de cette valeur et de 1000, pour garder au moins une seconde.

</details>

**Différence avec MicroPython** : en texte, l'animal est dessiné point par point et grandit quand la batterie se vide. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/tamagotchi).

**Pour comprendre** : [Lire la charge, la tension et le courant](/docs/software/blocs/explorer/batterie/charge).
