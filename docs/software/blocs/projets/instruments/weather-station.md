---
title: 'Une station météo'
sidebar_position: 5
description: 'Quatre pages : température, humidité, pression et boussole.'
---

# Une station météo

La carte montre une mesure par page. A ou la flèche droite passe à la suivante, B ou la flèche gauche à la précédente.

![Écran rond de la carte : la courbe de la pression entre 950 et 1050 hPa](/img/software/blocs/ecrans/meteo.webp)

<Blocs sample="steami-board/weather-station" alt="Programme en blocs : au démarrage, affecter à page la valeur 0 et à pressions une liste vide ; définir dessiner avec page et courbe : afficher la température, la jauge de l'humidité, le graphique des pressions entre 950 et 1050 ou la boussole selon la page ; répéter indéfiniment : A ou Droite avance la page, B ou Gauche la recule, avec le reste de la division par 4 ; ajouter la pression à la liste, supprimer le premier élément si elle en a plus de 40, dessiner, attendre 200 millisecondes" />

La variable `page` va de 0 à 3, et la fonction `dessiner` choisit quoi montrer.

La liste `pressions` garde les 40 dernières mesures. Quand elle en a une de trop, la plus ancienne, au début, est supprimée : la courbe se décale vers la gauche.

**Défi** : ajouter une cinquième page, avec la charge de la batterie.

<details>
<summary>Une solution</summary>

Dans `dessiner`, ajouter une branche **sinon si page = 4**, qui affiche **[BQ27441] état de charge (%)**. Dans la boucle, les pages vont maintenant de 0 à 4 : remplacer 4 par 5 dans les deux divisions, et 3 par 4 pour reculer.

</details>

**Différence avec MicroPython** : sur une V1a ou une V1b, le programme en texte change aussi de page d'un geste de la main. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/weather-station).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/blocs/explorer/environnement/mesurer).
