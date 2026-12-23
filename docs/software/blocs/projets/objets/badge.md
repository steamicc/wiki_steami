---
title: 'Un badge animé'
sidebar_position: 1
description: 'Son nom, entouré de points qui tournent.'
---

# Un badge animé

Écrire son nom à la place de « Camille », huit lettres au plus. A change la couleur, B ajoute un visage. Posée écran vers le bas, la carte efface son dessin.

![Écran rond de la carte : Camille en jaune, entouré de douze points dont trois allumés](/img/software/blocs/ecrans/badge.webp)

<Blocs sample="projets/badge" alt="Programme en blocs : au démarrage, affecter à nom Camille et à couleurs une liste de quatre couleurs, calculer avec cosinus et sinus la place de douze points ; répéter indéfiniment : A passe à la couleur suivante, B change visage en son contraire ; si l'écran est vers le bas, effacer l'écran, sinon dessiner et ajouter 1 à image ; attendre 120 millisecondes ; définir dessiner avec couleur, visage et image : le nom, seul ou avec un visage, puis les douze points, dont un sur quatre en couleur" />

Trois points sur douze sont allumés : ceux dont **i − image** est divisible par 4. `image` augmente à chaque tour de boucle : les points semblent tourner.

Leurs places sont calculées une seule fois, au démarrage, dans les listes `places_x` et `places_y`.

**Défi** : ajouter sa classe ou son métier sous le nom.

<details>
<summary>Une solution</summary>

Dans **dessiner**, sous le bloc qui écrit le nom en grand, ajouter **[Écran] afficher le sous-titre** avec le texte « 4e B ».

</details>

**Différence avec MicroPython** : le programme en texte propose cinq couleurs. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/badge).

**Pour comprendre** : [Orientation](/docs/software/blocs/explorer/mouvement/orientation).
