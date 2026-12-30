---
title: 'Scénario 1 : actionneur'
sidebar_position: 3
sidebar_label: Actionneur
description: 'Programmer la carte qui allume sa LED selon la commande du relais.'
---

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 1 : actionneur

L'actionneur écoute le relais `STeaMi-R`. À chaque nouvelle commande, il allume 200 ms la LED verte (1) ou rouge (0). Il montre aussi à l'écran les distances des cartes STeaMi qu'il entend directement.

[![STeaMi-A est la dernière carte de la chaîne. Il reçoit le code de STeaMi-R : 1, il allume sa LED verte ; 0, sa LED rouge. Il n'annonce rien.](/img/diagrams/scenario-1-actionneur.svg)](pathname:///img/diagrams/scenario-1-actionneur.svg)

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande trois cartes : voir [Scénario 1 : trois cartes](/docs/software/blocs/parcours/scenarios/scenario-1).

<Blocs sample="activites/scenario-1-peripheral-2" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-A, écrit dans la console, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui ne commence pas par STeaMi-R et a une valeur : si nouvelle diffusion de nom reçue, écrire dans la console Reçu de, le nom et la valeur en mm ; ajouter aux lignes les 3 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie ; si nouvelle diffusion de STeaMi-R reçue et STeaMi-R entendue, presence reçoit cette valeur, écrite dans la console ; si presence = 1, écrire Présence détectée ! et allumer la LED verte, sinon écrire Aucune présence détectée. et allumer la LED rouge ; attendre 200 millisecondes, éteindre la LED ; attendre 300 millisecondes" altMakecode="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-A, écrit dans la console, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui ne commence pas par STeaMi-R et qui est entendue : si nouvelle diffusion de nom reçue, écrire dans la console Reçu de, le nom et la valeur en mm ; ajouter aux lignes les 3 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie ; si nouvelle diffusion de STeaMi-R reçue et STeaMi-R entendue, presence reçoit cette valeur, écrite dans la console ; si presence = 1, écrire Présence détectée ! et allumer la LED verte, sinon écrire Aucune présence détectée. et allumer la LED rouge ; attendre 200 millisecondes, éteindre la LED ; attendre 300 millisecondes" />

**Dernière carte** : lancer toute la chaîne, dans l'[ordre de mise en route](/docs/software/blocs/parcours/scenarios/scenario-1#mise-en-route).
