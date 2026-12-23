---
title: 'Une respiration guidée'
sidebar_position: 3
description: 'Un cercle grandit et rétrécit, au rythme du souffle.'
---

# Une respiration guidée

Inspirer pendant que le cercle grandit, bloquer, puis souffler pendant qu'il rétrécit. Suivre ce rythme quelques minutes aide à se calmer.

![Écran rond de la carte : un grand cercle bleu et le mot Inspire](/img/software/blocs/ecrans/respiration.webp)

<Blocs sample="projets/respiration" alt="Programme en blocs : définir dessiner avec texte et rayon : effacer l'écran, dessiner un cercle plein bleu au centre et le texte par-dessus ; répéter indéfiniment : compter avec rayon de 20 à 58 par pas de 1, dessiner Inspire et attendre 60 millisecondes ; dessiner Bloque, attendre 2 secondes ; compter avec rayon de 57 à 19 par pas de -1, dessiner Souffle et attendre 110 millisecondes" />

La même boucle sert dans les deux sens : un pas de 1 fait grandir le cercle, un pas de -1 le fait rétrécir.

L'attente est plus longue en soufflant : le souffle dure plus longtemps que l'inspiration.

**Défi** : ralentir l'inspiration.

<details>
<summary>Une solution</summary>

Augmenter la première attente, par exemple de 60 à 90 millisecondes.

</details>

**Différence avec MicroPython** : le programme en texte se met en pause avec A, et ses durées ne dépendent pas de la vitesse du dessin. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/respiration).

**Pour comprendre** : [Dessiner des formes](/docs/software/blocs/explorer/ecran/dessiner).
