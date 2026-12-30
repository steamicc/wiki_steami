---
title: Programmation
sidebar_position: 1
description: Programmer la carte STeaMi en blocs, en MicroPython ou en Arduino, et préparer la carte et l'ordinateur.
---

import { AccueilCartes, AccueilGalerie } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'MicroPython',
texte: "Écrire en Python, avec les drivers de tous les capteurs déjà dans le firmware. Le bouton Essayer sur la carte lance les exemples du wiki depuis le navigateur.",
image: '/img/software/micropython/accueil-micropython.webp',
alt: "Un programme MicroPython qui importe Humidity, Pressure et Temperature de la bibliothèque steami, puis démarre les trois capteurs",
lien: '/docs/software/micropython/',
},
{
titre: 'Arduino',
texte: "Écrire en C++ avec l'Arduino IDE ou PlatformIO, ou sans rien installer dans un Codespace. La bibliothèque STeaMi reprend les noms de MicroPython.",
image: '/img/software/arduino/accueil-arduino-ide.webp',
alt: "Un croquis dans l'Arduino IDE, carte STeaMi Board choisie, qui fait clignoter la LED en rouge, vert puis bleu",
lien: '/docs/software/arduino/',
},
{
titre: 'Blocs',
texte: "Assembler des blocs dans le navigateur, avec Vittascience ou MakeCode, sans rien installer. Pour débuter dès le collège, avec le code MicroPython ou JavaScript à côté des blocs.",
image: '/blocs/carte__premier-programme.svg',
alt: "Un programme en blocs : répéter indéfiniment, effacer l'écran, dessiner le titre Bonjour et la température, attendre 1 seconde",
lien: '/docs/software/blocs/',
},
];

export const photos = [
{
titre: "Une jauge d'humidité",
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-jauge-v1c.webp',
alt: "L'écran rond affiche une jauge d'humidité graduée de 0 à 100, à 25,1 %",
lien: '/docs/software/micropython/explorer/ecran/widgets/jauge',
},
{
titre: 'Une boussole',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "L'écran rond affiche une rose des vents graduée N, E, S, W et son aiguille",
lien: '/docs/software/micropython/explorer/ecran/widgets/boussole',
},
{
titre: 'Des visages',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-face-gallery-v1c.webp',
alt: "L'écran rond affiche un visage souriant jaune",
lien: '/docs/software/micropython/explorer/ecran/widgets/visages',
},
{
titre: 'Un graphe en direct',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-graphe-v1c.webp',
alt: "L'écran rond affiche le titre Pression, la dernière valeur, 1016, et la courbe des mesures entre 950 et 1050",
lien: '/docs/software/micropython/explorer/ecran/widgets/graphe',
},
];

# Programmation

La carte STeaMi se programme de trois façons : en MicroPython, en Arduino (C++) ou en blocs. Les trois donnent accès aux mêmes capteurs, au même écran rond et aux mêmes boutons, et la plupart des pages existent dans les trois langages.

Pour un premier essai, la page [Premiers pas](../premiers-pas.md) aide à choisir un langage et à lancer un premier programme, sur la carte ou dans le simulateur de Vittascience.

Le même programme tourne sur toutes les cartes et s'écrit presque pareil dans les trois langages : la page [Un programme, toutes les cartes, tous les langages](./un-programme/index.md) le montre sur un exemple.

<AccueilCartes cartes={cartes} />

## Choisir ce que l'on veut faire

Dans chaque langage, les pages sont rangées de la même façon.

### Apprendre {#apprendre}

Des programmes courts, une notion à la fois, à suivre dans l'ordre. C'est par là que commence un débutant : [en blocs](./blocs/apprendre/index.md), [en MicroPython](./micropython/apprendre/index.md), [en Arduino](./arduino/apprendre/index.md).

### Explorer la carte {#explorer}

Une page par composant, pour savoir ce qu'il mesure ou commande : [en blocs](./blocs/explorer/index.md), [en MicroPython](./micropython/explorer/index.md), [en Arduino](./arduino/explorer/index.md).

### Réaliser un projet {#projets}

Des jeux, des instruments de mesure, de la musique et des projets à plusieurs cartes : [en MicroPython](./micropython/projets/index.md), où ils sont les plus nombreux, [en Arduino](./arduino/projets/index.md), [en blocs](./blocs/projets/index.md).

### Suivre un parcours {#parcours}

Des activités sur un même thème, à mener sur plusieurs séances : [en MicroPython](./micropython/parcours/index.md), [en Arduino](./arduino/parcours/index.md), [en blocs](./blocs/parcours/index.md). La page [Pour la classe](./pour-la-classe/index.md) aide à préparer une séance.

## Mesurer, afficher, réagir

Cliquer sur une photo pour ouvrir son exemple en MicroPython. Pour voir le même exemple dans un autre langage, choisir ensuite **Arduino** ou **Blocs** dans le sélecteur en haut de la page.

<AccueilGalerie photos={photos} />

## Préparer la carte et l'ordinateur

- **Démarrer** : préparer la carte et lancer un premier programme, [en blocs](./blocs/demarrer/index.md), [en MicroPython](./micropython/demarrer/index.md) ou [en Arduino](./arduino/demarrer/index.md).
- [Préparer et dépanner](./preparer/index.md) : la pile radio Bluetooth, la mise à jour de l'interface USB, l'accès à la carte sous Linux, et une page [Dépannage](./preparer/depannage.md) classée par symptôme.

## Référence

- [Compatibilité par composant](./reference/compatibility.md) : le support de chaque composant de la carte en blocs, en MicroPython et en Arduino.
- [Interface USB (DAPLink)](./reference/daplink/index.md) : le firmware qui relie l'ordinateur à la carte, son protocole I2C et son API.
- [CODAL et MakeCode](./reference/codal.md) : la programmation en C++ avec CODAL, sur lequel repose MakeCode.

## Ressources

- [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) : les drivers MicroPython et leurs exemples.
- [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib) : les drivers Arduino.
- [DAPLink](https://github.com/steamicc/DAPLink) : le firmware du STM32F103 (branche `release_letssteam`).
- [MicroPython](https://docs.micropython.org/en/latest/) : la documentation officielle de MicroPython.
- [stm32python.gitlab.io](https://stm32python.gitlab.io/fr/) : des tutoriels STM32 et MicroPython.
- [Activités STeaMi du Wiki@LAB](https://wiki.labaixbidouille.com/projets/inovmicro-exao) : les fiches pédagogiques MicroPython et ExAO du LAB (projet I-NOVMICRO #2).
- [Fiches Let's STEAM du Wiki@LAB](https://wiki.labaixbidouille.com/projets/lets-steam) : quinze fiches d'activités en blocs avec MakeCode, à imprimer pour la classe (projet Erasmus+).
