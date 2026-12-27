---
title: 'Scénario 2 : second relais'
sidebar_position: 3
sidebar_label: Second relais
description: 'Programmer la carte qui répète le code du premier relais.'
---

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : second relais

Le second relais écoute `STeaMi-R1`. À chaque nouveau code, il le réannonce sous son nom et allume 500 ms la LED de ce code. Tout code autre que 0 et 1 est réannoncé comme 2.

[![STeaMi-R2 est la troisième carte de la chaîne. Il reçoit le code de STeaMi-R1, ici 0, allume sa LED de la même couleur, rouge, et répète le code sous son nom.](/img/diagrams/scenario-2-relais-2.svg)](pathname:///img/diagrams/scenario-2-relais-2.svg)

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande quatre cartes : voir [Scénario 2 : deux relais](/docs/software/blocs/parcours/scenarios/scenario-2).

<Blocs sample="activites/scenario-2-relay-2" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-R2, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui a une valeur : si le nom ne commence pas par STeaMi-R et qu'une nouvelle diffusion est reçue, écrire dans la console Reçu de, le nom et la valeur en mm ; sinon si le nom est STeaMi-R1 et qu'une nouvelle diffusion est reçue, écrire dans la console Présence reçue de, le nom et la valeur, nouveau_code reçoit vrai et presence la valeur ; ajouter aux lignes les 4 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, E: et le courant de la batterie arrondi à 2 décimales en mA, puis les lignes, actualiser l'écran ; si nouveau_code, écrire dans la console la présence annoncée, puis si presence = 0, diffuser le nom NOM_CARTE et la valeur 0 sur 1 octet et allumer la LED rouge, si presence = 1, diffuser 1 et allumer la LED verte, sinon diffuser 2 et allumer la LED bleue, puis attendre 500 millisecondes et éteindre la LED ; sinon si la valeur diffusée par STeaMi-R1 est nulle, arrêter la diffusion ; attendre 200 millisecondes" />

**Carte suivante** : [actionneur](/docs/software/blocs/parcours/scenarios/scenario-2/actionneur).
