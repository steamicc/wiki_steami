---
title: 'Scénario 1 : trois cartes'
sidebar_position: 1
description: 'Un capteur, un relais, un actionneur.'
---

<!-- cspell:ignore activites projets -->

# Scénario 1 : trois cartes

Trois cartes forment une chaîne : le capteur `STeaMi-S` annonce une distance, le relais `STeaMi-R` en tire une commande, et l'actionneur `STeaMi-A` allume sa LED selon cette commande. La commande vaut 1 (LED verte) quand un objet est à 300 mm au plus du capteur, et 0 (LED rouge) au-delà ou quand le capteur ne voit rien. Chaque rôle a son programme, avec le nom de la carte écrit dedans.

:::warning Ne pas mêler les scénarios

Le code 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner les deux scénarios à portée l'un de l'autre.

:::

**Matériel** : trois cartes, une par rôle, chacune avec la [pile radio](/docs/software/preparer/pile-radio) (voir [Scénarios à plusieurs cartes](/docs/software/blocs/parcours/scenarios)).

## Capteur {#scenario-1-peripheral-1}

Le capteur mesure la distance chaque seconde et l'annonce sur 2 octets, toutes les 150 ms. La distance vaut -1 quand le capteur ne voit rien. L'écran montre le nom de la carte, la distance et le courant de la batterie.

<Blocs sample="activites/scenario-1-peripheral-1" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-S, écrit dans la console, diffuser toutes les 150 ms ; répéter indéfiniment, distance_locale reçoit la distance en mm et courant le courant de la batterie en mA, diffuser le nom NOM_CARTE et la valeur distance_locale sur 2 octets ; effacer l'écran, écrire NOM_CARTE, Moi : et distance_locale, puis I: et le courant arrondi à 1 décimale en mA, actualiser l'écran, attendre 1000 millisecondes" />

## Relais {#scenario-1-relay}

Le relais écoute les cartes STeaMi. À chaque nouvelle distance de `STeaMi-S`, il annonce la commande sur 1 octet et allume sa LED 500 ms, de la couleur de la commande. Quand `STeaMi-S` se tait depuis 3 s, il arrête l'annonce. L'écran montre les distances de 3 cartes entendues et le courant de la batterie.

<Blocs sample="activites/scenario-1-relay" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-R et SEUIL_MM 300, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui ne commence pas par STeaMi-R et a une valeur : si nouvelle diffusion de nom reçue, écrire dans la console Reçu de, le nom et la valeur en mm, et si le nom est STeaMi-S, nouvelle_distance reçoit vrai et distance_relayee la valeur ; ajouter aux lignes les 3 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie, actualiser l'écran ; si nouvelle_distance, si distance_relayee est inférieure à 0 ou supérieure à SEUIL_MM, diffuser le nom NOM_CARTE et la valeur 0 sur 1 octet et allumer la LED rouge, sinon diffuser la valeur 1 sur 1 octet et allumer la LED verte, puis attendre 500 millisecondes et éteindre la LED ; sinon si la valeur diffusée par STeaMi-S est nulle, arrêter la diffusion ; attendre 200 millisecondes" />

## Actionneur {#scenario-1-peripheral-2}

L'actionneur écoute le relais `STeaMi-R`. À chaque nouvelle commande, il allume 200 ms la LED verte (1) ou rouge (0). Il montre aussi à l'écran les distances des cartes STeaMi qu'il entend directement.

<Blocs sample="activites/scenario-1-peripheral-2" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-A, écrit dans la console, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui ne commence pas par STeaMi-R et a une valeur : si nouvelle diffusion de nom reçue, écrire dans la console Reçu de, le nom et la valeur en mm ; ajouter aux lignes les 3 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie, actualiser l'écran ; si nouvelle diffusion de STeaMi-R reçue et valeur diffusée par STeaMi-R non nulle, presence reçoit cette valeur, écrite dans la console ; si presence = 1, écrire Présence détectée ! et allumer la LED verte, sinon écrire Aucune présence détectée. et allumer la LED rouge ; attendre 200 millisecondes, éteindre la LED ; attendre 300 millisecondes" />

**Différences avec MicroPython** : chaque carte annonce ou écoute sans arrêt, et une seule boucle fait tout le travail. Le relais garde son annonce tant que le capteur parle, au lieu d'annoncer 500 ms par distance reçue. Les cartes se reconnaissent à leur nom exact. Voir le [scénario 1 en MicroPython](/docs/software/micropython/parcours/scenarios/scenario-1).
