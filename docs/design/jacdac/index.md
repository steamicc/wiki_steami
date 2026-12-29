---
title: Jacdac en détail
sidebar_position: 20
description: "Le fonctionnement de Jacdac sur la STeaMi pour qui développe un pilote ou cherche une panne : la norme expliquée, le câblage, l'alimentation, les quatre piles logicielles, les outils et les mesures."
---

<!-- cspell:ignore jacdac KittenBot Vittascience MakeCode CODAL -->

# Jacdac en détail

Cette section s'adresse à qui veut comprendre ce qui se passe sur la ligne Jacdac : écrire un pilote, ajouter un module, chercher une panne ou préparer une évolution de la carte. Elle demande des bases d'électronique et de liaison série.

Elle couvre les quatre piles logicielles qui parlent Jacdac sur la carte (la bibliothèque MicroPython, la bibliothèque Arduino, MakeCode et CODAL en C++) et les outils qui les entourent : émulateur de modules, suites d'essais, analyseur, tableau de bord et simulateurs.

Pour seulement utiliser les modules, les sections [Jacdac en MicroPython](../../software/micropython/parcours/jacdac/index.md) et [Jacdac en Arduino](../../software/arduino/parcours/jacdac/index.md) suffisent.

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

## Quelle bibliothèque dans quel outil {#outils}

Les outils ne font pas tous tourner le même code sur la carte. Avant de comparer deux comportements, vérifier d'où vient la bibliothèque.

| Outil                                        | Ce qui parle Jacdac sur la carte                                                                | À savoir                                                                                                                                                                                                                                                                                    |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Firmware MicroPython installé depuis le wiki | La base de la bibliothèque `jacdac`, dans le firmware, et un pilote par module, installé à part | Voir [La bibliothèque MicroPython en détail](./micropython.md)                                                                                                                                                                                                                              |
| Éditeur python.steami.cc                     | La même bibliothèque : l'éditeur installe les pilotes qu'un programme demande                   | Son simulateur exécute la vraie bibliothèque sur une ligne simulée, voir [Analyseur, tableau de bord, simulateurs](./outils-navigateur.md)                                                                                                                                                  |
| Croquis Arduino, bibliothèque STeaMi         | La bibliothèque Arduino, compilée avec le croquis                                               | Voir [La bibliothèque Arduino en détail](./arduino.md)                                                                                                                                                                                                                                      |
| Éditeur Vittascience                         | Un firmware et une bibliothèque MicroPython plus anciens, embarqués par l'éditeur               | Sans deux correctifs de redémarrages ([micropython-steami-lib#919](https://github.com/steamicc/micropython-steami-lib/pull/919), [micropython-steami-lib#920](https://github.com/steamicc/micropython-steami-lib/pull/920)). Relevé sur le dépôt de l'éditeur, version en ligne à confirmer |
| Éditeur makecode.steami.cc                   | La pile de MakeCode, sans rapport avec les deux bibliothèques                                   | Voir [Jacdac sous MakeCode et CODAL](./makecode-codal.md)                                                                                                                                                                                                                                   |
| Programme universel proposé par le wiki      | Un programme MakeCode déjà compilé                                                              | Compilé avant que les piles partagent une même adresse pour le tampon lu par USB : les pages regardent les deux adresses, voir [Lire les trames par USB](./pont-usb.md)                                                                                                                     |
| Programme CODAL en C++                       | La pile CODAL, de la même famille que celle de MakeCode                                         | Voir [Jacdac sous MakeCode et CODAL](./makecode-codal.md)                                                                                                                                                                                                                                   |

## Quel outil pour quelle question {#questions}

| Question                                                   | Outil                                                                                               | Page                                                                                                        |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Quelle forme ont les trames sur la ligne, en microsecondes | L'émulateur Arduino et sa commande `physical on`, ou la capture mesurée de l'analyseur de l'éditeur | [Émulateur de modules](./emulateur.md), [Analyseur, tableau de bord, simulateurs](./outils-navigateur.md)   |
| Quels modules le programme voit, et avec quelles valeurs   | Le tableau de bord du wiki ou le panneau des modules de l'éditeur, qui lisent les trames par USB    | [Lire les trames par USB](./pont-usb.md), [Analyseur, tableau de bord, simulateurs](./outils-navigateur.md) |
| Essayer un programme sans carte ni module                  | Le simulateur de l'éditeur, ou les tests sur ordinateur                                             | [Analyseur, tableau de bord, simulateurs](./outils-navigateur.md), [Essayer la bibliothèque](./essais.md)   |
| Répéter exactement le même geste, ou provoquer une panne   | L'émulateur de modules, sur une seconde STeaMi                                                      | [Émulateur de modules](./emulateur.md)                                                                      |
| Un pilote fonctionne-t-il sur de vrais modules             | Les suites matérielles, au banc                                                                     | [Essayer la bibliothèque](./essais.md)                                                                      |
| Un module redémarre-t-il                                   | Le comptage par le compteur d'annonces                                                              | [Modules qui redémarrent](./redemarrages.md)                                                                |
| Une durée est-elle acceptée par les vrais modules          | Les mesures déjà faites                                                                             | [Ce que tolèrent les vrais modules](./tolerances.md)                                                        |

Aucun outil sans vrai module ne reproduit le programme des modules KittenBot, leur alimentation ni leurs redémarrages.

## Les pages

La norme et la carte :

- [La ligne de données](./ligne.md) : un seul fil pour tous, et la forme d'une trame.
- [Trames, services et événements](./trames.md) : le contenu des messages, décodé octet par octet.
- [Alimentation](./alimentation.md) : ce que demande la norme et ce que fournit le rail 5 V de la carte.
- [Émettre et recevoir avec la STeaMi](./steami.md) : câblage, rôle des broches et durées sur la ligne, pile par pile.
- [Ce que tolèrent les vrais modules](./tolerances.md) : les durées de trame que les modules acceptent ou refusent, et les règles qui en découlent.

Le code :

- [De la norme au code](./implementation.md) : où chaque notion se trouve dans les bibliothèques, et comment ajouter un module.
- [La bibliothèque MicroPython en détail](./micropython.md) : fichiers, port, envoi, réception, bus et portage.
- [La bibliothèque Arduino en détail](./arduino.md) : la ligne, le DMA, les interruptions, et ce qui diffère de MicroPython.
- [Jacdac sous MakeCode et CODAL](./makecode-codal.md) : les deux piles reprises du micro:bit et le programme universel.
- [Lire les trames par USB](./pont-usb.md) : le tampon qu'une page web lit dans la mémoire de la carte.

Les modules :

- [Les modules du kit A](./kit-a.md) : services, registres et comportements relevés.
- [Les modules du kit B](./kit-b.md) : capteurs, actionneurs et alimentation, ce qui est relevé et ce qui reste à confirmer.
- [Les modules du kit climat](./kit-climat.md) : le Climate Action Kit et sa Breakout Board, essayés sur les vrais modules, et le capteur de pH, écrit d'après la norme.
- [Modules qui redémarrent](./redemarrages.md) : causes, déroulé de l'enquête, essais qui restent et méthode de recherche.

Les outils :

- [Émulateur de modules](./emulateur.md) : une seconde STeaMi joue le rôle des modules, pilotée depuis un ordinateur.
- [Essayer la bibliothèque](./essais.md) : tests sur ordinateur, scénarios sur l'émulateur, suites sur de vrais modules, et ce qui reste à essayer.
- [Analyseur, tableau de bord, simulateurs](./outils-navigateur.md) : d'où viennent les trames que chaque outil montre, et ce qu'il ne voit pas.

## Sources de la norme

- [Protocole](https://jacdac.github.io/jacdac-docs/reference/protocol/), [ligne série à un fil](https://jacdac.github.io/jacdac-docs/reference/single-wire-serial/) et [spécification électrique](https://jacdac.github.io/jacdac-docs/reference/electrical-spec/)
- [Guide de conception électrique](https://jacdac.github.io/jacdac-docs/ddk/design/electrical/) et [catalogue des services](https://jacdac.github.io/jacdac-docs/services/)
- [jacdac-docs](https://github.com/microsoft/jacdac-docs) : les fichiers sources de ces pages
- [jacdac-c](https://github.com/microsoft/jacdac-c) : l'implémentation de référence en C
