---
title: Éditeurs et outils
sidebar_position: 6
description: Choisir entre l'Arduino IDE, un Codespace et PlatformIO pour écrire un croquis Arduino et le téléverser sur la carte STeaMi, ou lancer un programme directement depuis le wiki.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const ordinateur = [
{
titre: 'Arduino IDE',
texte: "L'éditeur d'Arduino, simple et complet, qui marche aussi hors ligne.",
image: '/img/software/arduino/accueil-arduino-ide.webp',
alt: "L'Arduino IDE avec la carte STeaMi Board choisie",
lien: '/docs/software/arduino/outils/arduino-ide',
},
{
titre: 'PlatformIO',
texte: 'Dans Visual Studio Code, pour des projets en plusieurs fichiers et le débogage pas à pas.',
image: '/img/software/arduino/vignette-platformio.webp',
alt: "Un programme arrêté sur un point d'arrêt dans Visual Studio Code",
lien: '/docs/software/arduino/outils/platformio',
},
];

export const navigateur = [
{
titre: 'Codespace',
texte: 'Un poste de travail en ligne, prêt à compiler, pour un ordinateur où rien ne s’installe.',
image: '/img/software/arduino/vignette-codespace.webp',
alt: 'Le terminal du Codespace : la liste des exemples et une compilation',
lien: '/docs/software/arduino/outils/codespace',
},
{
titre: 'Le bouton Essayer sur la carte',
texte: 'Lancer un programme du wiki, déjà compilé, sans quitter la page.',
image: '/img/software/arduino/vignette-essayer.webp',
alt: "Le bouton Essayer sur la carte, au-dessus d'un programme",
lien: '/docs/software/arduino/outils/essayer-sur-la-carte',
},
];

# Éditeurs et outils

Trois outils permettent d'écrire un croquis Arduino et de le téléverser sur la carte STeaMi. **Pour débuter, choisir l'[Arduino IDE](./arduino-ide.md)**. Si l'ordinateur ne permet pas de l'installer, prendre le [Codespace](./codespace/index.md).

Pour découvrir la carte avant d'installer quoi que ce soit, le bouton **Essayer sur la carte** lance les programmes du wiki : voir [Premier essai pas à pas](../demarrer/premier-essai.md).

## Sur l'ordinateur

<AccueilCartes cartes={ordinateur} />

## Dans le navigateur

<AccueilCartes cartes={navigateur} />

## Comparer les trois outils

|                                         | Arduino IDE                      | Codespace                         | PlatformIO                          |
| --------------------------------------- | -------------------------------- | --------------------------------- | ----------------------------------- |
| À installer                             | l'Arduino IDE et le paquet STM32 | rien                              | Visual Studio Code et son extension |
| Compte à créer                          | aucun                            | GitHub, à partir de 13 ans        | aucun                               |
| Marche sans internet, une fois installé | oui                              | non                               | oui, après le premier projet        |
| Bibliothèque STeaMi                     | à installer                      | déjà là                           | à déclarer dans le projet           |
| Moniteur série                          | oui                              | oui, avec Chrome ou Edge          | oui                                 |
| Convient pour                           | débuter                          | une classe aux postes verrouillés | des projets plus longs              |

Un seul outil à la fois peut parler à la carte : fermer ou déconnecter l'un avant d'utiliser l'autre.
