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
texte: "Assembler des blocs dans le navigateur, sur vittascience.steami.cc, sans rien installer. Pour débuter dès le collège, avec le code MicroPython produit à côté des blocs.",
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
alt: "L'écran rond affiche un visage souriant en gros pixels",
lien: '/docs/software/micropython/explorer/ecran/widgets/visages',
},
{
titre: 'Un graphe en direct',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-graphe-v1c.webp',
alt: "L'écran rond affiche le titre Pression, la dernière valeur, 1016, et la courbe des mesures entre 950 et 1050",
lien: '/docs/software/micropython/explorer/ecran/widgets/graphe',
},
{
titre: 'Un menu aux boutons',
sousTitre: 'Écran, boutons',
image: '/img/software/micropython/jumelles/ecran-menu-v1c.webp',
alt: "L'écran rond affiche un menu à quatre choix, Température, Humidité, Pression et Boussole, avec Température sélectionné",
lien: '/docs/software/micropython/explorer/ecran/widgets/menu',
},
{
titre: 'Une montre',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-montre-v1c.webp',
alt: "L'écran rond affiche une horloge à aiguilles avec ses graduations",
lien: '/docs/software/micropython/explorer/ecran/widgets/montre',
},
{
titre: 'Un sonomètre',
sousTitre: 'Capteurs',
image: '/img/software/arduino/jumelles/microphone-sonometre-v1c.webp',
alt: "L'écran rond affiche Son en titre et le niveau sonore, 56,2 dB SPL, sur une jauge graduée de 30 à 100",
lien: '/docs/software/micropython/explorer/son/microphone/niveau#afficher-le-niveau-sur-lécran',
},
{
titre: 'Du texte mis en page',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-texte-v1c.webp',
alt: "L'écran rond affiche Nord en haut, Lundi, Été et 23 °C au centre, Sud en bas",
lien: '/docs/software/micropython/explorer/ecran/dessiner/texte',
},
];

# Programmation

La carte STeaMi se programme de trois façons : en MicroPython, en Arduino (C++) ou en blocs. Les trois donnent accès aux mêmes capteurs, au même écran rond et aux mêmes boutons, et la plupart des pages existent dans les trois langages.

Pour un premier essai, la page [Premiers pas](../premiers-pas.md) aide à choisir un langage et à lancer un premier programme, sur la carte ou dans le simulateur de Vittascience.

Le même programme tourne sur toutes les cartes et s'écrit presque pareil dans les trois langages : la page [Un programme, toutes les cartes, tous les langages](./un-programme/index.md) le montre sur un exemple.

<AccueilCartes cartes={cartes} />

## Mesurer, afficher, réagir

Cliquer sur une photo pour ouvrir son exemple en MicroPython. Pour voir le même exemple dans un autre langage, choisir ensuite **Arduino** ou **Blocs** dans le sélecteur en haut de la page.

<AccueilGalerie photos={photos} />

## Préparer la carte et l'ordinateur

- [Premiers pas avec mpremote](./micropython/outils/mpremote/premiers-pas.md) : brancher la carte, installer mpremote et lancer un premier programme MicroPython.
- [Préparer et dépanner](./preparer/index.md) : la pile radio Bluetooth, la mise à jour de l'interface USB, l'accès à la carte sous Linux, et une page [Dépannage](./preparer/depannage.md) classée par symptôme.

## Référence

- [Compatibilité par composant](./reference/compatibility.md) : le support de chaque composant de la carte en blocs, en MicroPython et en Arduino.
- [Interface USB (DAPLink)](./reference/daplink/index.md) : le firmware qui relie l'ordinateur à la carte, son protocole I2C et son API.
- [CODAL et MakeCode](./reference/codal.md) : les anciens environnements, qui ne sont plus suivis, gardés pour l'historique.

## Ressources

- [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) : les drivers MicroPython et leurs exemples.
- [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib) : les drivers Arduino.
- [DAPLink](https://github.com/steamicc/DAPLink) : le firmware du STM32F103 (branche `release_letssteam`).
- [MicroPython](https://docs.micropython.org/en/latest/) : la documentation officielle de MicroPython.
- [stm32python.gitlab.io](https://stm32python.gitlab.io/fr/) : des tutoriels STM32 et MicroPython.
- [Activités STeaMi du Wiki@LAB](https://wiki.labaixbidouille.com/projets/inovmicro-exao) : les fiches pédagogiques MicroPython et ExAO du LAB (projet I-NOVMICRO #2).
