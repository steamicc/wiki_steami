---
title: 'Un chronomètre de réaction'
sidebar_position: 8
description: "Appuyer le plus vite possible quand GO ! s'affiche."
---

# Un chronomètre de réaction

Mesurer ses réflexes : appuyer le plus vite possible quand le signal apparaît. La carte donne le temps de réaction, en millisecondes. 1000 millisecondes font une seconde.

**Matériel** : la carte seule.

## Jouer

[![D'abord une attente dont la durée change à chaque fois, puis le signal, puis l'appui. Le temps de réaction va du signal à l'appui](/img/diagrams/projet-reaction.svg)](pathname:///img/diagrams/projet-reaction.svg)

1. Attendre, le pouce près du **bouton A**, sans appuyer.
2. Quand « GO ! » s'affiche, appuyer le plus vite possible.
3. Lire son temps, puis attendre la manche suivante.
4. Après cinq manches, lire son meilleur temps.

Appuyer avant « GO ! » fait perdre la manche : « Trop tôt ! ».

## À l'écran

<video src="/img/software/blocs/projets/reaction-timer-video.webm" poster="/img/software/blocs/projets/reaction-timer-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : cinq manches : Attendre, GO !, un appui sur le bouton A, puis le temps ; la troisième est perdue car l'appui vient trop tôt ; à la fin, le meilleur temps"></video>

« Attendre... », puis « GO ! », puis le temps de la manche. À la fin, le meilleur temps.

## Le programme

<Blocs sample="mcp23009e/reaction-timer" alt="Programme en blocs : au démarrage, affecter à temps une liste vide ; pour chacune des cinq manches : afficher Manche et Attendre..., attendre un nombre aléatoire de millisecondes entre 1000 et 5000 ; si le bouton A a été appuyé, afficher Trop tôt !, sinon afficher GO !, noter l'heure, répéter jusqu'à ce que A soit appuyé, affecter à reaction les millisecondes écoulées, l'ajouter à temps, l'écrire et l'afficher ; attendre 1500 millisecondes ; à la fin, afficher le minimum de la liste, ou Aucun temps si elle est vide ; définir afficher avec titre et texte" />

## Comprendre le programme

- **Pourquoi l'attente change-t-elle à chaque fois ?** Pour empêcher de deviner. Elle est tirée au hasard, entre une et cinq secondes.
- **Comment repérer un appui trop tôt ?** Pendant l'attente, le programme ne regarde pas le bouton, mais la carte retient l'appui. **a été appuyé** le retrouve ensuite.
- **À quoi sert la variable `oublier` ?** Lire le bouton à la fin d'une manche efface un appui en trop, qui compterait pour la suivante.

<Vittascience>

- **Pourquoi compter de 1 à 6 pour cinq manches ?** **compter avec manche de 1 à 6** s'arrête juste avant 6.

</Vittascience>

<MakeCode>

- **Comment compter cinq manches ?** La variable `manche` part de 1 et augmente de 1 à la fin de chaque tour. La boucle **tant que** s'arrête quand elle dépasse 5.

</MakeCode>

**Défi** : afficher aussi la moyenne des temps, dans la console.

<details>
<summary>Une solution</summary>

À la fin, sous <Selon vittascience="écrire dans la console" makecode="envoyer le texte" /> « Meilleur », ajouter un bloc qui écrit <Selon vittascience="somme de la liste temps ÷ longueur de temps" makecode="moyenne de temps" />, arrondie.

</details>

**Différence avec MicroPython** : le programme en texte se joue avec la croix et écrit dans la console. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/reaction-timer).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
