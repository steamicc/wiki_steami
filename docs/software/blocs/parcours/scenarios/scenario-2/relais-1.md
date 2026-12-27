---
title: 'Scénario 2 : premier relais'
sidebar_position: 2
sidebar_label: Premier relais
description: 'Programmer la carte qui reçoit la distance et la classe en trois niveaux.'
---

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : premier relais

Le premier relais écoute `STeaMi-S`. À chaque nouvelle distance, il annonce le code sur 1 octet et allume 500 ms la LED de ce code. Quand `STeaMi-S` se tait depuis 3 s, il arrête l'annonce.

[![STeaMi-R1 est la deuxième carte de la chaîne. Il reçoit la distance de STeaMi-S, 114 mm : moins de 300 mm, il allume sa LED rouge et annonce 0. Il annonce 1 pour une distance moyenne, 2 pour loin ou rien.](/img/diagrams/scenario-2-relais-1.svg)](pathname:///img/diagrams/scenario-2-relais-1.svg)

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande quatre cartes : voir [Scénario 2 : deux relais](/docs/software/blocs/parcours/scenarios/scenario-2).

<Blocs sample="activites/scenario-2-relay-1" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-R1, SEUIL_PROCHE_MM 300 et SEUIL_MOYEN_MM 600, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui ne commence pas par STeaMi-R et a une valeur : si nouvelle diffusion de nom reçue, écrire dans la console Reçu de, le nom et la valeur en mm, et si le nom est STeaMi-S, nouvelle_distance reçoit vrai et distance_relayee la valeur ; ajouter aux lignes les 4 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie, actualiser l'écran ; si nouvelle_distance, écrire dans la console la distance annoncée, puis selon distance_relayee, entre 0 et SEUIL_PROCHE_MM, diffuser le nom NOM_CARTE et la valeur 0 sur 1 octet et allumer la LED rouge, entre 0 et SEUIL_MOYEN_MM, diffuser 1 et allumer la LED verte, sinon diffuser 2 et allumer la LED bleue, puis attendre 500 millisecondes et éteindre la LED ; sinon si la valeur diffusée par STeaMi-S est nulle, arrêter la diffusion ; attendre 200 millisecondes" />

**Carte suivante** : [second relais](/docs/software/blocs/parcours/scenarios/scenario-2/relais-2).
