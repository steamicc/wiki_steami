---
title: 'Un animal virtuel'
sidebar_position: 10
description: 'Répondre à ses besoins avant la fin du temps.'
---

# Un animal virtuel

L'animal a faim ou s'ennuie. Haut et bas choisissent la réponse, A la valide, en moins de cinq secondes. La bonne réponse le rend content et rapporte un point. Il s'endort quand la batterie de la carte passe sous 10 %.

![Écran rond de la carte : Je m'ennuie, un visage triste et le menu manger, jouer](/img/software/blocs/ecrans/animal.webp)

<Blocs sample="bq27441/tamagotchi" alt="Programme en blocs : au démarrage, affecter à besoins la liste J'ai faim, Je m'ennuie et à points la valeur 0 ; répéter tant que la charge de la batterie vaut au moins 10 % : montrer Tout va bien, tirer besoin au hasard entre 0 et 1, jouer un son ; si la réponse demandée est égale à besoin, ajouter un point et montrer Merci !, sinon montrer Raté ; attendre 2 secondes ; à la fin, montrer Bonne nuit ; définir dessiner, demander avec besoin et montrer avec texte et humeur" />

**demander** est une fonction qui renvoie un nombre : 0 pour manger, 1 pour jouer, −1 si le temps est écoulé. Les besoins ont les mêmes numéros : comparer les deux suffit.

Le programme a besoin d'une batterie : sans elle, la charge vaut 0 et l'animal dort tout de suite.

**Défi** : laisser de moins en moins de temps pour répondre.

<details>
<summary>Une solution</summary>

Dans **demander**, remplacer 5000 par **5000 − 500 × points**. Prendre le maximum de cette valeur et de 1000, pour garder au moins une seconde.

</details>

**Différence avec MicroPython** : en texte, l'animal est dessiné point par point et grandit quand la batterie se vide. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/tamagotchi).

**Pour comprendre** : [Lire la charge, la tension et le courant](/docs/software/blocs/explorer/batterie/charge).
