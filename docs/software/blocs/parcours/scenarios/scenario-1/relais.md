---
title: 'Scénario 1 : relais'
sidebar_position: 2
sidebar_label: Relais
description: 'Programmer la carte qui reçoit la distance et annonce une commande.'
---

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 1 : relais

Le relais écoute les cartes STeaMi. À chaque nouvelle distance de `STeaMi-S`, il annonce la commande sur 1 octet et allume sa LED 500 ms, de la couleur de la commande. Quand `STeaMi-S` se tait depuis 3 s, il arrête l'annonce. L'écran montre les distances de 3 cartes entendues et le courant de la batterie.

[![STeaMi-R est la deuxième carte de la chaîne. Il reçoit la distance de STeaMi-S, 114 mm : elle est de 300 mm au plus, il allume sa LED verte et annonce 1. Au-delà, ou sans rien devant le capteur, il annonce 0.](/img/diagrams/scenario-1-relais.svg)](pathname:///img/diagrams/scenario-1-relais.svg)

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande trois cartes : voir [Scénario 1 : trois cartes](/docs/software/blocs/parcours/scenarios/scenario-1).

<Blocs sample="activites/scenario-1-relay" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-R et SEUIL_MM 300, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui ne commence pas par STeaMi-R et a une valeur : si nouvelle diffusion de nom reçue, écrire dans la console Reçu de, le nom et la valeur en mm, et si le nom est STeaMi-S, nouvelle_distance reçoit vrai et distance_relayee la valeur ; ajouter aux lignes les 3 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie, actualiser l'écran ; si nouvelle_distance, si distance_relayee est inférieure à 0 ou supérieure à SEUIL_MM, diffuser le nom NOM_CARTE et la valeur 0 sur 1 octet et allumer la LED rouge, sinon diffuser la valeur 1 sur 1 octet et allumer la LED verte, puis attendre 500 millisecondes et éteindre la LED ; sinon si la valeur diffusée par STeaMi-S est nulle, arrêter la diffusion ; attendre 200 millisecondes" />

**Carte suivante** : [actionneur](/docs/software/blocs/parcours/scenarios/scenario-1/actionneur).
