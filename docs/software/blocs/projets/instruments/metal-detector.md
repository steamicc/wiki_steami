---
title: 'Un détecteur de métaux'
sidebar_position: 10
description: 'Le métal change le champ magnétique mesuré par la carte.'
---

<!-- cspell:ignore ecart -->

# Un détecteur de métaux

Garder la carte loin de tout métal pendant les deux premières secondes, puis approcher une clé, des ciseaux ou un aimant. Plus le champ change, plus la jauge monte et plus le bip est aigu.

![Écran rond de la carte : une jauge au tiers et 20.2 uT au centre](/img/software/blocs/ecrans/metaux.webp)

<Blocs sample="lis2mdl/metal-detector" alt="Programme en blocs : au démarrage, écrire Garder la carte loin de tout métal, faire la moyenne de 20 mesures de la force totale du magnétomètre dans repos et l'écrire dans la console ; répéter indéfiniment : affecter à ecart la valeur absolue de la force totale moins repos, afficher la jauge et la valeur en uT ; si ecart > 8, jouer 800 + 35 × ecart Hz pendant 60 ms ; attendre 150 millisecondes" />

La Terre a son propre champ magnétique. Le programme le mesure d'abord, `repos`, puis ne regarde que l'**écart**.

Le **minimum de la liste** formée de `ecart` et de 60 limite la valeur à 60 : la jauge ne déborde pas, et le son ne devient pas trop aigu.

Ce sont surtout le fer et l'acier qui changent le champ : une feuille d'aluminium ne se voit pas.

**Défi** : allumer la LED rouge pendant l'alerte.

<details>
<summary>Une solution</summary>

Ajouter **[LED] allumer la LED rouge** dans le bloc **si ecart > 8**, et **[LED] éteindre toutes les LED** dans une branche **sinon**.

</details>

**Différence avec MicroPython** : le programme en texte écrit ses mesures dans la console, avec une barre de texte. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/metal-detector).

**Pour comprendre** : [Boussole](/docs/software/blocs/explorer/mouvement/boussole).
