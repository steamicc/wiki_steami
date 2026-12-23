---
title: 'Un thermomètre mini-maxi'
sidebar_position: 3
description: 'Garder la température la plus basse et la plus haute.'
---

<!-- cspell:ignore thermometre -->

# Un thermomètre mini-maxi

Comme les thermomètres de jardin, la carte retient la température la plus basse et la plus haute depuis le départ. A les ramène à la mesure du moment.

![Écran rond de la carte : Mini-maxi, 22 C au centre et 15 / 28 en bas](/img/software/blocs/ecrans/mini-maxi.webp)

<Blocs sample="projets/thermometre-mini-maxi" alt="Programme en blocs : au démarrage, affecter à mini la température et à maxi la valeur mini ; répéter indéfiniment : affecter à temperature la mesure ; si temperature < mini l'affecter à mini ; si temperature > maxi l'affecter à maxi ; si le bouton A a été appuyé, affecter temperature aux deux ; écrire les deux dans la console, afficher le titre Mini-maxi, la température en C et le sous-titre mini / maxi ; attendre 500 millisecondes" />

Au départ, `mini` et `maxi` valent la première mesure. Avec 0 pour départ, le minimum resterait bloqué à 0 dans une pièce chauffée.

Chaque mesure est ensuite comparée aux deux : elle prend la place de l'une ou de l'autre si elle la dépasse.

**Défi** : allumer la LED rouge quand un nouveau maximum est atteint.

<details>
<summary>Une solution</summary>

Ajouter **[LED] éteindre toutes les LED** au début de la boucle, puis **[LED] allumer la LED rouge** dans le bloc **si temperature > maxi**.

</details>

**Différence avec MicroPython** : le programme en texte dessine un cadran avec trois aiguilles. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/thermometre-mini-maxi).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/blocs/explorer/environnement/mesurer).
