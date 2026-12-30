---
title: 'Une station météo'
sidebar_position: 5
description: 'Quatre pages : température, humidité, pression et boussole.'
---

# Une station météo

Consulter plusieurs mesures sur le même écran, une page à la fois, comme sur une montre.

**Matériel** : la carte seule.

## Essayer

[![Quatre pages en boucle : température, humidité, pression, boussole. Le bouton A passe à la suivante, le bouton B revient à la précédente](/img/diagrams/projet-pages-meteo.svg)](pathname:///img/diagrams/projet-pages-meteo.svg)

1. Démarrer le programme : la température s'affiche.
2. Appuyer sur le **bouton A**, ou sur la **droite** de la croix, pour la page suivante.
3. Appuyer sur le **bouton B**, ou sur la **gauche** de la croix, pour revenir en arrière.
4. Après la dernière page, la première revient.

## À l'écran

<video src="/img/software/blocs/projets/weather-station-video.webm" poster="/img/software/blocs/projets/weather-station-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le bouton A passe de la température à l'humidité, puis à la courbe de la pression et à la boussole qui tourne"></video>

Selon la page : la température, l'humidité avec une jauge, une courbe pour la pression ou une boussole.

## Le programme

<Blocs sample="steami-board/weather-station" alt="Programme en blocs : au démarrage, affecter à page la valeur 0 et à pressions une liste vide ; définir dessiner avec page et courbe : afficher la température, la jauge de l'humidité et sa valeur, le graphique des pressions entre 950 et 1050 ou la boussole selon la page ; répéter indéfiniment : A ou Droite avance la page, B ou Gauche la recule, avec le reste de la division par 4 ; ajouter la pression à la liste, supprimer le premier élément si elle en a plus de 40, dessiner, attendre 200 millisecondes" altMakecode="Programme en blocs : au démarrage, page vaut 0 et pressions est un tableau vide ; fonction dessiner avec page et courbe : afficher la température, la jauge de l'humidité et sa valeur, le graphique des pressions entre 950 et 1050 ou la boussole selon la page ; quand le bouton A ou droite est appuyé, avancer la page, et quand le bouton B ou gauche est appuyé, la reculer, avec le reste de la division par 4 ; répéter indéfiniment : ajouter la pression au tableau, supprimer la première valeur s'il en a plus de 40, dessiner, attendre 200 millisecondes" />

## Comprendre le programme

- **Comment la carte sait-elle quelle page montrer ?** La variable `page` va de 0 à 3, et la fonction `dessiner` choisit quoi afficher.
- **Comment revenir de la page 3 à la page 0 ?** Avec le **reste de la division par 4** : 3 + 1 = 4, et le reste de 4 ÷ 4 est 0.
- **Comment la courbe avance-t-elle ?** La liste `pressions` garde les 40 dernières mesures. À chaque nouvelle mesure en trop, la plus ancienne est supprimée : la courbe glisse vers la gauche.

**Défi** : ajouter une cinquième page, avec la charge de la batterie.

<details>
<summary>Une solution</summary>

Dans `dessiner`, ajouter une branche **sinon si page = 4**, qui affiche <Selon vittascience="[BQ27441] état de charge (%)" makecode="batterie : charge (%)" />. Les pages vont maintenant de 0 à 4 : dans les actions des boutons, remplacer 4 par 5 dans les divisions, et 3 par 4 pour reculer.

</details>

**Différence avec MicroPython** : sur une V1a ou une V1b, le programme en texte change aussi de page d'un geste de la main. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/weather-station).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/blocs/explorer/environnement/mesurer).
