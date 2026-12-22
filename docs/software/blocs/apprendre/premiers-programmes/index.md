---
title: Premiers programmes
sidebar_position: 1
description: "Faire clignoter la LED RGB, lire les boutons, jouer un son, écrire à l'écran et afficher la température avec les blocs de la carte STeaMi."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Faire clignoter la LED',
texte: 'Rouge, vert, bleu : un premier programme qui se voit.',
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée en jaune',
lien: '/docs/software/blocs/apprendre/premiers-programmes/led',
ancres: ['faire-clignoter-la-led-rgb'],
},
{
titre: 'Lire les boutons',
texte: 'Un duel de réflexes : le premier qui appuie allume sa LED.',
image: '/img/software/fiches/bouton.webp',
alt: "La carte STeaMi vue de face, avec l'emplacement de ses boutons",
lien: '/docs/software/blocs/apprendre/premiers-programmes/boutons',
ancres: ['lire-les-boutons'],
},
{
titre: 'Jouer un son',
texte: 'Une note tant que le bouton est appuyé.',
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond',
lien: '/docs/software/blocs/apprendre/premiers-programmes/son',
ancres: ['jouer-un-son'],
},
{
titre: "Écrire à l'écran",
texte: 'Un titre, un cœur et une ligne de tirets.',
image: '/img/software/fiches/i10-texte.webp',
alt: 'Écran rond de la STeaMi V1c : Hello World en haut, <3 au centre, une ligne de tirets en bas',
lien: '/docs/software/blocs/apprendre/premiers-programmes/texte',
},
{
titre: "Afficher la température à l'écran",
texte: "Une mesure sur l'écran rond.",
image: '/img/software/blocs/premier-programme-v1c.webp',
alt: "L'écran rond affiche Bonjour et la température",
lien: '/docs/software/blocs/apprendre/premiers-programmes/ecran',
},
];

# Premiers programmes

La LED RGB, les boutons A, B et MENU et le buzzer ont leurs propres blocs, dans les palettes de la carte. Les trois premiers programmes s'en servent. Le quatrième écrit à l'écran, le cinquième y affiche la température.

Ces programmes fonctionnent de la même façon sur les V1a, V1b et V1c. Ils supposent le site [vittascience.steami.cc](https://vittascience.steami.cc/steami/) ouvert et la carte branchée, comme dans le [Premier essai pas à pas](/docs/software/blocs/demarrer/premier-essai). Sous chaque programme, le MicroPython que le site produit : le bouton **Essayer sur la carte** le lance sans passer par le site.

<AccueilCartes cartes={cartes} />

## Les blocs de la carte

| Élément de la carte | Bloc                                                    | Palette                         |
| ------------------- | ------------------------------------------------------- | ------------------------------- |
| LED RGB             | **[LED] allumer la LED …**, **[LED] éteindre la LED …** | Affichage › STeaMi              |
| boutons A, B, MENU  | **le bouton … est appuyé**                              | Entrées/Sorties › STeaMi        |
| buzzer              | **[Buzzer STeaMi] jouer … Hz pendant … ms**             | Actionneurs › Musique           |
| console             | **écrire dans la console**                              | Communication › Connexion série |

Les blocs **si … alors** viennent de la palette Logique, **attendre** de Entrées/Sorties › Temps. Les quatre flèches du D-PAD se choisissent dans le même menu que A, B et MENU (voir [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons)).

## Étapes suivantes

- [Explorer la carte](/docs/software/blocs/explorer) : lire les capteurs de la carte.
- [Écran](/docs/software/blocs/explorer/ecran) : dessiner et afficher des mesures sur l'écran rond.
- [Utiliser Vittascience](/docs/software/blocs/outils) : la console, le simulateur et les autres outils du site.
