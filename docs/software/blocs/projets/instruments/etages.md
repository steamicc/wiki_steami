---
title: 'Compter les étages'
sidebar_position: 2
description: "La pression de l'air baisse quand on monte."
---

# Compter les étages

Monter un escalier avec la carte : elle affiche la hauteur gagnée et l'étage. La pression de l'air baisse d'environ 1 hPa quand on monte de 8,3 m, et le capteur sent un écart bien plus petit. A fixe le point de départ.

![Écran rond de la carte : Étage 12, puis 35.3 m et A : départ ici](/img/software/blocs/ecrans/etages.webp)

<Blocs sample="projets/etages" alt="Programme en blocs : au démarrage, affecter à depart le résultat de mesurer ; définir mesurer : faire la moyenne de 10 pressions prises toutes les 50 millisecondes ; répéter indéfiniment : si le bouton A a été appuyé, affecter de nouveau depart ; affecter à hauteur (depart - mesurer) × 8.3, arrondi avec 1 décimale ; l'écrire dans la console, afficher le titre Étage avec hauteur ÷ 3 arrondi, la hauteur en m et le sous-titre A : départ ici" />

La fonction `mesurer` fait la moyenne de dix pressions : une seule mesure tremble trop pour distinguer deux étages.

Le programme compte 3 m par étage. La météo change aussi la pression, mais lentement ; une porte qui claque peut tromper la carte un instant.

**Défi** : adapter le calcul à un bâtiment dont les étages font 2,5 m.

<details>
<summary>Une solution</summary>

Dans le titre, remplacer 3 par 2.5 dans **hauteur ÷ 3**.

</details>

**Différence avec MicroPython** : le programme en texte compte les étages montés, et redescendre ne retire rien. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/etages).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/blocs/explorer/environnement/mesurer).
