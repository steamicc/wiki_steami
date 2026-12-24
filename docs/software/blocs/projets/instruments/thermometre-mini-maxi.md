---
title: 'Un thermomètre mini-maxi'
sidebar_position: 3
description: 'Garder la température la plus basse et la plus haute.'
---

<!-- cspell:ignore thermometre -->

# Un thermomètre mini-maxi

Savoir jusqu'où la température est descendue et montée, même sans avoir regardé. La carte retient la valeur la plus basse et la plus haute, comme un thermomètre de jardin.

**Matériel** : la carte seule.

## Essayer

[![La température monte et descend. Le maximum ne la suit que lorsqu'elle monte plus haut que lui ; le minimum, que lorsqu'elle descend plus bas](/img/diagrams/projet-mini-maxi.svg)](pathname:///img/diagrams/projet-mini-maxi.svg)

1. Démarrer le programme : le minimum et le maximum valent la première mesure.
2. Réchauffer le capteur en soufflant doucement sur la carte : le maximum monte.
3. Attendre que la carte refroidisse : la température redescend, mais le maximum reste à sa place.
4. Laisser la carte près d'une fenêtre pendant quelques heures, puis lire les deux valeurs.
5. Appuyer sur le **bouton A** pour tout recommencer à partir de la température du moment.

## À l'écran

![Écran rond de la carte : Mini-maxi, 22 C au centre et 15 / 28 en bas](/img/software/blocs/ecrans/mini-maxi.webp)

Au centre, la température en ce moment. En bas, le minimum et le maximum : `15 / 28` se lit « 15 °C au plus bas, 28 °C au plus haut ».

## Le programme

<Blocs sample="projets/thermometre-mini-maxi" alt="Programme en blocs : au démarrage, affecter à mini la température et à maxi la valeur mini ; répéter indéfiniment : affecter à temperature la mesure ; si temperature < mini l'affecter à mini ; si temperature > maxi l'affecter à maxi ; si le bouton A a été appuyé, affecter temperature aux deux ; écrire les deux dans la console, afficher le titre Mini-maxi, la température en C et le sous-titre mini / maxi ; attendre 500 millisecondes" />

## Comprendre le programme

- **Comment garder le minimum ?** Le programme compare chaque mesure à `mini`. Si elle est plus basse, elle prend sa place ; sinon, rien ne change. Il fait l'inverse avec `maxi`.
- **Pourquoi partir de la première mesure ?** En partant de 0, le minimum resterait bloqué à 0 dans une pièce chauffée : aucune mesure ne descendrait plus bas.

**Défi** : allumer la LED rouge quand un nouveau maximum est atteint.

<details>
<summary>Une solution</summary>

Ajouter **[LED] éteindre toutes les LED** au début de la boucle, puis **[LED] allumer la LED rouge** dans le bloc **si temperature > maxi**.

</details>

**Différence avec MicroPython** : le programme en texte dessine un cadran avec trois aiguilles. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/thermometre-mini-maxi).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/blocs/explorer/environnement/mesurer).
