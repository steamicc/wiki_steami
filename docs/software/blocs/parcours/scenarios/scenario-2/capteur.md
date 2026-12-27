---
title: 'Scénario 2 : capteur'
sidebar_position: 1
sidebar_label: Capteur
description: "Programmer la carte qui mesure une distance et l'annonce par Bluetooth."
---

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : capteur

Le capteur mesure la distance chaque seconde et l'annonce sur 2 octets, toutes les 150 ms. La distance vaut -1 quand le capteur ne voit rien. L'écran montre le nom de la carte, la distance et le courant de la batterie.

[![STeaMi-S est la première carte de la chaîne. Il mesure la distance de la main une fois par seconde, l'écrit à l'écran et l'annonce : 114 pour 114 mm, −1 quand il n'y a rien devant.](/img/diagrams/scenario-2-capteur.svg)](pathname:///img/diagrams/scenario-2-capteur.svg)

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande quatre cartes : voir [Scénario 2 : deux relais](/docs/software/blocs/parcours/scenarios/scenario-2).

<Blocs sample="activites/scenario-2-peripheral-1" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-S, écrit dans la console, diffuser toutes les 150 ms ; répéter indéfiniment, distance_locale reçoit la distance en mm et courant le courant de la batterie en mA, diffuser le nom NOM_CARTE et la valeur distance_locale sur 2 octets ; effacer l'écran, écrire NOM_CARTE, Moi : et distance_locale, puis I: et le courant arrondi à 1 décimale en mA, actualiser l'écran, attendre 1000 millisecondes" />

**Carte suivante** : [premier relais](/docs/software/blocs/parcours/scenarios/scenario-2/relais-1).
