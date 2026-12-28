---
title: Objets et animations
sidebar_position: 4
description: 'Dix objets en blocs pour la carte STeaMi : une alarme, une bougie à souffler, un badge, un tour de magie, un animal virtuel et d’autres.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: 'Une alarme de mouvement',
texte: "La carte sonne si quelqu'un la bouge ou s'en approche.",
image: '/img/software/fiches/accelerometre.webp',
alt: "Le dos de la carte STeaMi, avec l'accéléromètre près du centre",
lien: '/docs/software/blocs/projets/objets/alarme-mouvement',
},
{
titre: 'Interrupteur à claquement',
texte: "Taper dans les mains allume la LED, recommencer l'éteint.",
image: '/img/software/micropython/activites/clap-led-v1c.webp',
alt: "L'écran rond : l'état de la lampe et le nombre de claquements",
lien: '/docs/software/blocs/projets/objets/clap-led',
},
{
titre: 'Un minuteur',
texte: 'Un compte à rebours pour cuire un œuf.',
image: '/img/software/fiches/i14-decompte.webp',
alt: 'Écran rond : Temps restant 02:59 et une barre presque pleine',
lien: '/docs/software/blocs/projets/objets/minuteur',
},
{
titre: 'Une bougie à souffler',
texte: 'Le microphone entend le souffle.',
image: '/img/software/blocs/ecrans/bougie.webp',
alt: 'Écran rond de la carte : une bougie grise et sa flamme rouge et jaune',
lien: '/docs/software/blocs/projets/objets/bougie',
},
{
titre: 'Une respiration guidée',
texte: 'Un cercle grandit et rétrécit, au rythme du souffle.',
image: '/img/software/blocs/ecrans/respiration.webp',
alt: 'Écran rond de la carte : un grand cercle bleu et le mot Inspire',
lien: '/docs/software/blocs/projets/objets/respiration',
},
{
titre: 'Un tour de magie',
texte: 'Un aimant caché commande la carte.',
image: '/img/software/blocs/ecrans/magie.webp',
alt: "Écran rond de la carte : un visage jaune sort d'un chapeau gris au ruban rouge",
lien: '/docs/software/blocs/projets/objets/tour-de-magie',
},
{
titre: 'Une serrure à combinaison',
texte: 'Un code secret à composer avec la croix.',
image: '/img/software/blocs/ecrans/serrure.webp',
alt: 'Écran rond de la carte : Serrure, puis 4 sur 5',
lien: '/docs/software/blocs/projets/objets/combination-lock',
},
{
titre: 'Un badge animé',
texte: 'Son nom, entouré de points qui tournent.',
image: '/img/software/blocs/ecrans/badge.webp',
alt: 'Écran rond de la carte : Camille en jaune, entouré de douze points dont trois allumés',
lien: '/docs/software/blocs/projets/objets/badge',
},
{
titre: 'Une tortue qui dessine',
texte: 'Avancer, tourner, recommencer : des figures en quelques blocs.',
image: '/img/software/blocs/ecrans/tortue.webp',
alt: 'Écran rond de la carte : une rosace de carrés rouges',
lien: '/docs/software/blocs/projets/objets/tortue',
},
{
titre: 'Un animal virtuel',
texte: 'Répondre à ses besoins avant la fin du temps.',
image: '/img/software/blocs/ecrans/animal.webp',
alt: "Écran rond de la carte : Je m'ennuie, un visage triste et le menu manger, jouer",
lien: '/docs/software/blocs/projets/objets/tamagotchi',
},
];

# Objets et animations

La carte devient une alarme, un badge, un animal virtuel ou un tour de magie. Le programme envoyé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Téléverser avec Vittascience](/docs/software/blocs/outils/vittascience/fonctionnement#ce-que-fait-téléverser) ou [Télécharger avec MakeCode](/docs/software/blocs/outils/makecode/telecharger)).

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/objets) et [en Arduino](/docs/software/arduino/projets/objets).
