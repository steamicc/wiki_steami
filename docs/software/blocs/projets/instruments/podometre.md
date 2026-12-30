---
title: Un podomètre
sidebar_position: 1
description: "Compter ses pas avec l'accéléromètre."
---

<!-- cspell:ignore leve podometre -->

# Un podomètre

Compter ses pas en marchant. La carte sent la petite secousse que donne chaque pas.

**Matériel** : la carte, alimentée par sa batterie.

## Essayer

[![La force mesurée monte puis redescend à chaque pas. Un pas compte quand elle dépasse 1,25 g, et le suivant n'est possible qu'après un retour sous 1,1 g. Une force qui tremble autour de 1,25 g ne compte donc qu'une fois](/img/diagrams/projet-podometre.svg)](pathname:///img/diagrams/projet-podometre.svg)

1. Tenir la carte à la main, ou la mettre dans une poche.
2. Marcher : le nombre augmente à chaque pas, et l'arc avance vers 100.
3. Appuyer sur le **bouton MENU** pour remettre le compteur à zéro.

<Vittascience>

Dans le simulateur de Vittascience, monter le curseur **Accéléromètre · X** au maximum, puis le ramener à 0 : c'est un pas.

</Vittascience>

<MakeCode>

Dans le simulateur, cliquer sur **secouer**, sous la carte : c'est un pas.

</MakeCode>

## À l'écran

<video src="/img/software/blocs/projets/podometre-video.webm" poster="/img/software/blocs/projets/podometre-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le nombre de pas augmente à chaque secousse, puis le bouton MENU remet le compteur à zéro"></video>

Le grand nombre est celui des pas. L'arc autour de l'écran montre le chemin parcouru vers l'objectif de 100 pas.

## Le programme

<Blocs sample="projets/podometre" alt="Programme en blocs : au démarrage, affecter à pas la valeur 0 et à pied_leve la valeur faux, puis afficher pas ; définir afficher avec pas : effacer l'écran, afficher la jauge de 0 à 100 et la valeur avec l'unité pas ; répéter indéfiniment : affecter à force la force totale de l'accéléromètre ; si force > 1.25 et non pied_leve alors affecter à pied_leve la valeur vrai, ajouter 1 à pas, l'écrire dans la console, l'afficher et attendre 300 millisecondes ; si force < 1.1 alors affecter à pied_leve la valeur faux ; si le bouton Menu a été appuyé remettre pas à 0 et l'afficher ; attendre 20 millisecondes" altMakecode="Programme en blocs : au démarrage, pas vaut 0 et pied_leve vaut faux, puis afficher pas ; fonction afficher avec pas : effacer l'écran, afficher la jauge de 0 à 100 et la valeur avec l'unité pas ; quand le bouton MENU est appuyé, définir pas à 0 et l'afficher ; répéter indéfiniment : définir force à la force totale de l'accéléromètre ; si force > 1.25 et non pied_leve alors définir pied_leve à vrai, modifier pas de 1, l'écrire dans la console, l'afficher et attendre 300 millisecondes ; si force < 1.1 alors définir pied_leve à faux ; attendre 20 millisecondes" />

## Comprendre le programme

- **Que mesure la carte ?** L'accéléromètre mesure une force. Carte immobile, elle vaut 1 g : c'est la pesanteur. À chaque pas, elle monte, puis redescend.
- **Quand un pas compte-t-il ?** Quand la force dépasse 1,25 g : c'est le premier seuil.
- **À quoi sert le second seuil ?** Une force ne monte pas en ligne droite, elle tremble. Avec un seul seuil, elle pourrait le franchir trois fois pendant le même pas. Le pas suivant n'est donc possible qu'après un retour sous 1,1 g.
- **Le compte est faux ?** Tout le monde ne marche pas pareil. Compter 50 pas dans sa tête, comparer avec la carte, puis changer un peu les deux seuils.

**Défi** : afficher aussi la distance parcourue, avec des pas de 65 cm.

<details>
<summary>Une solution</summary>

Dans la fonction `afficher`, sous le bloc qui affiche la valeur, ajouter <Selon vittascience="[Écran] afficher le sous-titre" makecode="afficher le sous-titre" /> avec un bloc <Selon vittascience="créer le texte" makecode="concaténation" /> : **pas × 0.65**, arrondi, puis « m » avec un espace devant.

</details>

**Différence avec MicroPython** : le programme en texte fête l'objectif de 100 pas avec un visage content. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/podometre).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/blocs/explorer/mouvement/acceleration).
