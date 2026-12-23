---
title: Un podomètre
sidebar_position: 1
description: "Compter ses pas avec l'accéléromètre."
---

<!-- cspell:ignore leve podometre -->

# Un podomètre

Marcher avec la carte à la main ou dans une poche : le nombre augmente et l'arc avance vers 100 pas. MENU remet à zéro.

Dans le simulateur de Vittascience, monter le curseur **Accéléromètre · X** au maximum, puis le ramener à 0 : c'est un pas.

![Écran rond de la carte : 3 pas et le début d'un arc](/img/software/blocs/projets/podometre.webp)

<Blocs sample="projets/podometre" alt="Programme en blocs : au démarrage, affecter à pas la valeur 0 et à pied_leve la valeur faux, puis afficher pas ; définir afficher avec pas : effacer l'écran, afficher la jauge de 0 à 100 et la valeur avec l'unité pas, actualiser l'écran ; répéter indéfiniment : affecter à force la force totale de l'accéléromètre ; si force > 1.25 et non pied_leve alors affecter à pied_leve la valeur vrai, ajouter 1 à pas, l'écrire dans la console, l'afficher et attendre 300 millisecondes ; si force < 1.1 alors affecter à pied_leve la valeur faux ; si le bouton Menu a été appuyé remettre pas à 0 et l'afficher ; attendre 20 millisecondes" />

À chaque pas, la force mesurée monte puis redescend. Le programme utilise **deux** seuils : un pas compte au-dessus de 1,25 g, et le suivant n'est possible qu'après un retour sous 1,1 g. Avec un seul seuil, une force qui tremble autour de lui compterait plusieurs pas.

**Défi** : afficher aussi la distance parcourue, avec des pas de 65 cm.

<details>
<summary>Une solution</summary>

Dans la fonction `afficher`, avant **[Écran] actualiser l'écran**, ajouter **[Écran] afficher le sous-titre** avec un bloc **créer le texte** : **pas × 0.65**, arrondi, puis « m » avec un espace devant.

</details>

**Différence avec MicroPython** : le programme en texte fête l'objectif de 100 pas avec un visage content. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/podometre).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/blocs/explorer/mouvement/acceleration).
