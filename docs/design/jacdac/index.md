---
title: Jacdac en détail
sidebar_position: 20
description: "Le fonctionnement de Jacdac sur la STeaMi pour qui développe un pilote ou cherche une panne : la norme expliquée, le câblage, l'alimentation et les mesures."
---

# Jacdac en détail

Cette section s'adresse à qui veut comprendre ce qui se passe sur la ligne Jacdac : écrire un pilote, ajouter un module, chercher une panne ou préparer une évolution de la carte. Elle demande des bases d'électronique et de liaison série.

Pour simplement utiliser les modules, elle n'est pas nécessaire : la section [Jacdac en MicroPython](/docs/software/micropython/parcours/jacdac) suffit.

## Jacdac en quelques phrases

Jacdac est une norme ouverte de Microsoft pour brancher des modules à une carte sans rien configurer. Un câble à trois conducteurs porte les données, l'alimentation et la masse. Tous les modules partagent la même ligne, s'annoncent d'eux-mêmes et disent ce qu'ils savent faire. Un programme demande « la position d'un curseur » sans connaître la puce qui la mesure.

La norme se lit en trois couches :

![La norme Jacdac se lit en trois couches. Messages : qui parle, à qui, pour dire quoi, par exemple « le curseur est à 60 % ». Ligne : comment un octet passe sur le fil, en niveaux hauts et bas. Électrique : quelles tensions et quels courants, sur trois conducteurs, données, alimentation et masse.](/img/diagrams/accueil-jacdac-couches.svg)

| Couche     | Question                                 | Page                                          |
| ---------- | ---------------------------------------- | --------------------------------------------- |
| Électrique | Quelles tensions, quels courants ?       | [Alimentation](./alimentation.md)             |
| Ligne      | Comment un octet passe-t-il sur le fil ? | [La ligne de données](./ligne.md)             |
| Messages   | Qui parle, à qui, pour dire quoi ?       | [Trames, services et événements](./trames.md) |

## Norme, mesure ou hypothèse

Les pages distinguent quatre sortes d'affirmations :

- **Norme** : écrit dans la documentation publique de Jacdac.
- **Conception** : lu sur les schémas et les nomenclatures de la carte.
- **Mesuré** : relevé sur des cartes et des modules réels, avec les conditions de l'essai.
- **Calculé** ou **supposé** : déduit, mais pas vérifié sur la carte.

Les mesures portent sur quelques exemplaires des deux kits de KittenBot (A et B). Elles ne disent rien des modules d'autres fabricants.

## Les pages

1. [La ligne de données](./ligne.md) : un seul fil pour tous, et la forme d'une trame.
2. [Trames, services et événements](./trames.md) : le contenu des messages, décodé octet par octet.
3. [Alimentation](./alimentation.md) : ce que demande la norme et ce que fournit le rail 5 V de la carte.
4. [Émettre et recevoir avec la STeaMi](./steami.md) : câblage, réglages du STM32WB55 et pièges.
5. [De la norme au code](./implementation.md) : où chaque notion se trouve dans les bibliothèques, et comment ajouter un module.
6. [Les modules du kit A](./kit-a.md) : services, registres et comportements relevés.
7. [Les modules du kit B](./kit-b.md) : capteurs, actionneurs et alimentation, ce qui est relevé et ce qui reste à confirmer.
8. [Modules qui redémarrent](./redemarrages.md) : causes, déroulé de l'enquête, essais qui restent et méthode de recherche.
9. [Émulateur de modules](./emulateur.md) : une seconde STeaMi joue le rôle des modules, pilotée depuis un ordinateur.

## Sources de la norme

- [Protocole](https://jacdac.github.io/jacdac-docs/reference/protocol/), [ligne série à un fil](https://jacdac.github.io/jacdac-docs/reference/single-wire-serial/) et [spécification électrique](https://jacdac.github.io/jacdac-docs/reference/electrical-spec/)
- [Guide de conception électrique](https://jacdac.github.io/jacdac-docs/ddk/design/electrical/) et [catalogue des services](https://jacdac.github.io/jacdac-docs/services/)
- [jacdac-docs](https://github.com/microsoft/jacdac-docs) : les fichiers sources de ces pages
- [jacdac-c](https://github.com/microsoft/jacdac-c) : l'implémentation de référence en C
