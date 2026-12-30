---
title: 'Scénario 2 : actionneur'
sidebar_position: 4
sidebar_label: Actionneur
description: 'Programmer la carte qui allume sa LED selon le code du second relais.'
---

<!-- cspell:ignore activites projets réannonce réannoncé -->

# Scénario 2 : actionneur

L'actionneur prend le code de `STeaMi-R2` seulement : le code passe donc par les deux relais. L'écran montre aussi les distances annoncées par les autres cartes. À chaque nouveau code, il allume 200 ms la LED rouge, verte ou bleue.

[![STeaMi-A est la dernière carte de la chaîne. Il reçoit le code de STeaMi-R2 : 0, il allume sa LED rouge ; 1, sa LED verte ; 2, sa LED bleue. Il n'annonce rien.](/img/diagrams/scenario-2-actionneur.svg)](pathname:///img/diagrams/scenario-2-actionneur.svg)

**Matériel** : une carte V1c, V1b ou V1a pour ce rôle, avec sa [pile radio](/docs/software/preparer/pile-radio). La chaîne complète demande quatre cartes : voir [Scénario 2 : deux relais](/docs/software/blocs/parcours/scenarios/scenario-2).

<Blocs sample="activites/scenario-2-peripheral-2" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, NOM_CARTE vaut STeaMi-A, écrit dans la console, démarrer l'écoute des appareils ; répéter indéfiniment, pour chaque nom des appareils dont le nom commence par STeaMi qui a une valeur et ne commence pas par STeaMi-R, ou qui est STeaMi-R2 : si le nom n'est pas STeaMi-R2 et qu'une nouvelle diffusion est reçue, écrire dans la console Reçu de, le nom et la valeur en mm ; ajouter aux lignes les 4 premières cartes ; effacer l'écran, écrire NOM_CARTE en haut, les lignes et le courant de la batterie ; si nouvelle diffusion de STeaMi-R2 reçue et STeaMi-R2 entendue, presence reçoit cette valeur ; si presence = 0, écrire dans la console Présence détectée à moins de 300 mm ! et allumer la LED rouge, si presence = 1, écrire Présence détectée entre 300 mm et 600 mm ! et allumer la LED verte, si presence = 2, écrire Présence détectée au-delà de 600 mm ! et allumer la LED bleue ; attendre 200 millisecondes, éteindre la LED ; attendre 300 millisecondes" />

**Dernière carte** : lancer toute la chaîne, dans l'[ordre de mise en route](/docs/software/blocs/parcours/scenarios/scenario-2#mise-en-route).
