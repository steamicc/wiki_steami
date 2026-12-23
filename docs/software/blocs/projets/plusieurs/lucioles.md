---
title: "Des lucioles qui s'accordent"
sidebar_position: 2
description: 'Chaque carte se règle sur ses voisines, sans chef.'
---

<!-- cspell:ignore projets ecouter -->

# Des lucioles qui s'accordent

Chaque carte brille toutes les trois secondes, en partant d'un moment différent. Peu à peu, les cartes voisines s'accordent, comme certaines lucioles, sans chef et sans horloge commune.

**Matériel** : deux cartes ou plus, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune. Sans carte, l'ouvrir dans la [page à deux éditeurs](/docs/software/blocs/explorer/radio/annonces-radio#essayer-sans-deuxieme-carte).

![Écran rond de la carte : une luciole au ventre jaune allumé et Voisines : 1](/img/software/blocs/ecrans/luciole.webp)

<Blocs sample="projets/lucioles" alt="Programme en blocs : au démarrage, démarrer l'écoute, mettre eclats et avant à 0 et avance au hasard entre 0 et 3000 ; répéter indéfiniment : faire la somme des valeurs annoncées par les voisines ; affecter à passe le temps écoulé plus avance ; si la somme a changé, ajouter à avance 0,3 fois l'écart avec la voisine ; si passe atteint 3000, ajouter 1 à eclats, l'annoncer et allumer la LED verte ; éteindre au bout de 400 millisecondes ; définir dessiner avec allumee et voisines" />

Chaque carte annonce le nombre de fois où elle a brillé. Quand la **somme** de ces nombres change, une voisine vient de briller.

La carte avance ou recule alors un peu son propre éclat, de 30 % de l'écart, par le plus court chemin. L'accord n'est pas parfait, car une annonce met un court instant à arriver : dans le simulateur, il reste environ deux dixièmes de seconde.

**Défi** : faire briller la LED en bleu tant que la carte n'entend aucune voisine.

<details>
<summary>Une solution</summary>

Autour du bloc qui allume la LED, ajouter un **si … sinon** : si **longueur de cartes = 0**, allumer en bleu, sinon en vert. À l'extinction, éteindre les deux couleurs.

</details>

**Différence avec MicroPython** : en texte, une voisine trop lointaine ne compte pas. Voir la page [en MicroPython](/docs/software/micropython/projets/plusieurs/lucioles).

**Pour comprendre** : [Annonces et proximité](/docs/software/blocs/explorer/radio/annonces-radio).
