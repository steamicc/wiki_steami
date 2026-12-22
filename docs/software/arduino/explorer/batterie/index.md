---
title: Batterie
sidebar_position: 8
description: 'Lire la charge de la batterie et suivre sa décharge.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Lire la charge, la tension et le courant',
texte: "Ce qu'il reste et ce que la carte consomme.",
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/arduino/explorer/batterie/charge',
ancres: ['lire-la-charge-la-tension-et-le-courant'],
},
{
titre: 'Capacité, santé et temps restant',
texte: "La capacité restante, l'usure et l'autonomie estimées par la jauge.",
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/arduino/explorer/batterie/sante',
ancres: ['capacité-santé-et-temps-restant'],
},
{
titre: 'Un tableau de bord de charge',
texte: "Charge, courant et temps restant sur l'écran.",
image: '/img/software/micropython/projets/charging-monitor.webp',
alt: "L'écran rond affiche Sur batterie, 80 %, une barre jaune, le courant et le temps restant",
lien: '/docs/software/arduino/explorer/batterie/tableau-de-bord',
},
{
titre: 'Une alarme de batterie faible',
texte: 'La LED rouge clignote à 20 % de charge, le buzzer sonne à 5 %.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/arduino/explorer/batterie/alarme',
},
{
titre: 'Un journal de la batterie',
texte: 'Une mesure par minute dans un fichier, pour tracer la décharge.',
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de l'interface USB de la carte et de son disque",
lien: '/docs/software/arduino/explorer/batterie/journal',
},
{
titre: 'Avec le pilote BQ27441',
texte: 'Tout ce que le composant sait faire, sans passer par la classe.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/arduino/explorer/batterie/pilote',
ancres: ['avec-le-driver-bq27441'],
},
];

# Batterie

La jauge BQ27441 mesure la batterie branchée sur la carte : sa charge, sa tension, son courant et son usure. Elle est alimentée par la batterie : sans batterie, quand la carte vit sur l'USB seul, elle ne répond pas. Le même croquis marche sur les trois releases.

Les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi et republié sous licence GPL-3.0, sauf quelques exemples de la bibliothèque STeaMi, signalés sur leur page. Au-dessus de chaque croquis, le bouton **Essayer sur la carte** envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

<AccueilCartes cartes={cartes} />

**En faire un projet** : [Le Tamagotchi de la batterie](/docs/software/arduino/projets/objets/tamagotchi).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/batterie) et [en blocs](/docs/software/blocs/explorer/batterie).
