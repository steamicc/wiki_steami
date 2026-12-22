---
title: 'Scénario 2 : deux relais'
sidebar_position: 2
description: "L'information passe par deux relais."
---

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : deux relais

Quatre cartes forment une chaîne plus longue : le capteur `STeaMi-S` annonce une distance, le premier relais `STeaMi-R1` la classe en trois niveaux, le second relais `STeaMi-R2` répète ce code, et l'actionneur `STeaMi-A`, qui n'écoute que `STeaMi-R2`, allume sa LED. Le code vaut 0 sous 300 mm (LED rouge), 1 de 300 à 600 mm (LED verte) et 2 au-delà ou quand le capteur ne voit rien (LED bleue).

:::warning Ne pas mêler les scénarios

Le code 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner les deux scénarios à portée l'un de l'autre.

:::

**Matériel** : quatre cartes, une par rôle, chacune avec la [pile radio](/docs/software/preparer/pile-radio) (voir [Scénarios à plusieurs cartes](/docs/software/blocs/parcours/scenarios)).

## Capteur {#scenario-2-peripheral-1}

Le capteur mesure la distance chaque seconde et l'annonce sur 2 octets, toutes les 150 ms. La distance vaut -1 quand le capteur ne voit rien. L'écran montre le nom de la carte, la distance et le courant de la batterie.

<Blocs sample="activites/scenario-2-peripheral-1" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-S, écrit dans la console, diffuser toutes les 150 ms ; répéter indéfiniment, distance_locale reçoit la distance en mm et courant le courant de la batterie en mA, diffuser le nom NOM_CARTE et la valeur distance_locale sur 2 octets ; effacer l'écran, écrire NOM_CARTE, Moi : et distance_locale, puis I: et le courant arrondi à 1 décimale en mA, actualiser l'écran, attendre 1000 millisecondes" />

## Premier relais {#scenario-2-relay-1}

Le premier relais écoute `STeaMi-S`. À chaque nouvelle distance, il annonce le code sur 1 octet et allume 500 ms la LED de ce code. Quand `STeaMi-S` se tait depuis 3 s, il arrête l'annonce.

<Blocs sample="activites/scenario-2-relay-1" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-R1, SEUIL_PROCHE_MM 300 et SEUIL_MOYEN_MM 600, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui ne commence pas par STeaMi-R et a une valeur : si nouvelle diffusion de nom reçue, écrire dans la console Reçu de, le nom et la valeur en mm, et si le nom est STeaMi-S, nouvelle_distance reçoit vrai et distance_relayee la valeur ; ajouter aux lignes les 4 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie, actualiser l'écran ; si nouvelle_distance, écrire dans la console la distance annoncée, puis selon distance_relayee, entre 0 et SEUIL_PROCHE_MM, diffuser le nom NOM_CARTE et la valeur 0 sur 1 octet et allumer la LED rouge, entre 0 et SEUIL_MOYEN_MM, diffuser 1 et allumer la LED verte, sinon diffuser 2 et allumer la LED bleue, puis attendre 500 millisecondes et éteindre la LED ; sinon si la valeur diffusée par STeaMi-S est nulle, arrêter la diffusion ; attendre 200 millisecondes" />

## Second relais {#scenario-2-relay-2}

Le second relais écoute `STeaMi-R1`. À chaque nouveau code, il le réannonce sous son nom et allume 500 ms la LED de ce code. Tout code autre que 0 et 1 est réannoncé comme 2.

<Blocs sample="activites/scenario-2-relay-2" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-R2, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui a une valeur : si le nom ne commence pas par STeaMi-R et qu'une nouvelle diffusion est reçue, écrire dans la console Reçu de, le nom et la valeur en mm ; sinon si le nom est STeaMi-R1 et qu'une nouvelle diffusion est reçue, écrire dans la console Présence reçue de, le nom et la valeur, nouveau_code reçoit vrai et presence la valeur ; ajouter aux lignes les 4 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, E: et le courant de la batterie arrondi à 2 décimales en mA, puis les lignes, actualiser l'écran ; si nouveau_code, écrire dans la console la présence annoncée, puis si presence = 0, diffuser le nom NOM_CARTE et la valeur 0 sur 1 octet et allumer la LED rouge, si presence = 1, diffuser 1 et allumer la LED verte, sinon diffuser 2 et allumer la LED bleue, puis attendre 500 millisecondes et éteindre la LED ; sinon si la valeur diffusée par STeaMi-R1 est nulle, arrêter la diffusion ; attendre 200 millisecondes" />

## Actionneur {#scenario-2-peripheral-2}

L'actionneur écoute `STeaMi-R2` seulement : le code passe donc par les deux relais. À chaque nouveau code, il allume 200 ms la LED rouge, verte ou bleue.

<Blocs sample="activites/scenario-2-peripheral-2" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-A, écrit dans la console, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui a une valeur et ne commence pas par STeaMi-R, ou qui est STeaMi-R2 : si le nom n'est pas STeaMi-R2 et qu'une nouvelle diffusion est reçue, écrire dans la console Reçu de, le nom et la valeur en mm ; ajouter aux lignes les 4 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie, actualiser l'écran ; si nouvelle diffusion de STeaMi-R2 reçue et valeur diffusée par STeaMi-R2 non nulle, presence reçoit cette valeur ; si presence = 0, écrire dans la console Présence détectée à moins de 300 mm ! et allumer la LED rouge, si presence = 1, écrire Présence détectée entre 300 mm et 600 mm ! et allumer la LED verte, si presence = 2, écrire Présence détectée au-delà de 600 mm ! et allumer la LED bleue ; attendre 200 millisecondes, éteindre la LED ; attendre 300 millisecondes" />

**Différences avec MicroPython** : chaque carte annonce ou écoute sans arrêt, et une seule boucle fait tout le travail. Un relais garde son annonce tant que la carte qu'il écoute parle, au lieu d'annoncer 500 ms par message reçu. Les cartes se reconnaissent à leur nom exact. Voir le [scénario 2 en MicroPython](/docs/software/micropython/parcours/scenarios/scenario-2).
