---
title: Objets et animations
sidebar_position: 4
description: 'Douze programmes en Arduino pour la carte STeaMi : un badge, une bougie à souffler, un visage du confort, une respiration guidée, une tortue qui dessine, un tour de magie, une alarme, une lampe à claquements, un minuteur, une serrure à code, un Tamagotchi et une démo à menus.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Tamagotchi -->

export const cartes = [
{
titre: 'Un badge animé',
texte: 'Son nom, entouré de points qui tournent.',
image: '/img/software/micropython/projets/badge.webp',
alt: 'Écran rond : le badge animé',
lien: '/docs/software/arduino/projets/objets/badge',
},
{
titre: 'Une bougie à souffler',
texte: 'Souffler sur la carte éteint la flamme.',
image: '/img/software/micropython/projets/bougie.webp',
alt: 'Écran rond : une bougie allumée',
lien: '/docs/software/arduino/projets/objets/bougie',
},
{
titre: 'Un visage pour le confort',
texte: 'Content, triste ou en colère selon la température et l’humidité.',
image: '/img/software/micropython/projets/visage-confort.webp',
alt: 'Écran rond : un visage vert et souriant, 21.5 C et 49 %',
lien: '/docs/software/arduino/projets/objets/visage-confort',
},
{
titre: 'Une respiration guidée',
texte: 'Un cercle qui grandit et rétrécit, à suivre pour se calmer.',
image: '/img/software/micropython/projets/respiration.webp',
alt: 'Écran rond : le cercle de la respiration',
lien: '/docs/software/arduino/projets/objets/respiration',
},
{
titre: 'Une tortue qui dessine',
texte: 'Avancer, tourner, recommencer : des figures en quelques lignes.',
image: '/img/software/micropython/projets/tortue.webp',
alt: 'Écran rond : une figure tracée par la tortue',
lien: '/docs/software/arduino/projets/objets/tortue',
},
{
titre: 'Un tour de magie',
texte: 'Un aimant caché commande la carte.',
image: '/img/software/micropython/projets/tour-de-magie.webp',
alt: 'Écran rond du tour de magie',
lien: '/docs/software/arduino/projets/objets/tour-de-magie',
},
{
titre: 'Une alarme de mouvement',
texte: "La carte sonne si quelqu'un la bouge ou s'en approche.",
image: '/img/software/fiches/accelerometre.webp',
alt: "Le dos de la carte STeaMi, avec l'accéléromètre près du centre",
lien: '/docs/software/arduino/projets/objets/alarme-mouvement',
},
{
titre: 'Interrupteur à claquement',
texte: "Taper dans les mains allume la LED, recommencer l'éteint.",
image: '/img/software/arduino/activites/clap-led-v1c.webp',
alt: "L'écran rond : l'état de la lampe et le nombre de claquements",
lien: '/docs/software/arduino/projets/objets/clap-led',
},
{
titre: 'Un minuteur',
texte: 'Un compte à rebours pour cuire un œuf.',
image: '/img/software/fiches/i14-decompte.webp',
alt: 'Écran rond : Temps restant 02:59 et une barre presque pleine',
lien: '/docs/software/arduino/projets/objets/minuteur',
},
{
titre: 'La serrure à combinaison',
texte: 'Un code secret à saisir au D-PAD.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus, avec son D-PAD',
lien: '/docs/software/arduino/projets/objets/combination-lock',
},
{
titre: 'Le Tamagotchi de la batterie',
texte: 'Une créature à nourrir et à distraire, qui grandit quand la batterie se vide.',
image: '/img/software/micropython/projets/tamagotchi.webp',
alt: "Écran rond : l'animal dit « J'ai faim »",
lien: '/docs/software/arduino/projets/objets/tamagotchi',
},
{
titre: 'Le tour de la carte en un programme',
texte: 'Une démo à menus : LED, boutons, buzzer, capteurs, écran et Bluetooth.',
image: '/img/software/arduino/activites/demo-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : MENU en haut, puis LED, sélectionné avec une flèche sur une barre claire, BOUTONS, BUZZER, CAPTEURS, GESTES et ÉCRAN",
lien: '/docs/software/arduino/projets/objets/demo',
},
];

# Objets et animations

La carte devient un objet qui réagit : à un mouvement, à un claquement de mains, à un souffle, au temps qui passe, à un code secret, à l'état de sa batterie.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/objets) et [en blocs](/docs/software/blocs/projets/objets).
