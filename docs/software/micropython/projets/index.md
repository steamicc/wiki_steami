---
title: Réaliser un projet
sidebar_position: 4
description: 'Jeux, instruments de mesure, musique, animations et projets à plusieurs cartes en MicroPython pour la carte STeaMi.'
parite_sections_seules:
  - Lancer un programme depuis l'ordinateur
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore dino activites projets -->

export const cartes = [
{
titre: 'Jeux et défis',
texte: 'Dé, quiz, tir à la corde, Snake, Dino Steam et Puissance 4.',
image: '/img/software/micropython/projets/quiz-tables.webp',
alt: 'Écran rond de la carte : une multiplication et deux réponses, A et B',
lien: '/docs/software/micropython/projets/jeux',
ancres: ['snake', 'dino-steam', 'tic-tac-toe'],
},
{
titre: 'Instruments de mesure',
texte: 'Podomètre, étages, thermomètre mini-maxi, isolants, vitesse et sonomètre.',
image: '/img/software/micropython/projets/thermometre-mini-maxi.webp',
alt: 'Écran rond de la carte : un cadran gradué et trois aiguilles',
lien: '/docs/software/micropython/projets/instruments',
ancres: ['sound-meter'],
},
{
titre: 'Musique et sons',
texte: 'Un métronome et un accordeur.',
image: '/img/software/micropython/activites/tuner-v1c.webp',
alt: "L'accordeur sur l'écran rond : la note entendue et son écart en cents",
lien: '/docs/software/micropython/projets/musique',
ancres: ['tuner'],
},
{
titre: 'Objets et animations',
texte: 'Badge, bougie à souffler, tortue qui dessine, tour de magie, lampe à claquements.',
image: '/img/software/micropython/projets/bougie.webp',
alt: 'Écran rond de la carte : une bougie allumée',
lien: '/docs/software/micropython/projets/objets',
ancres: ['clap-led'],
},
{
titre: 'Simuler et modéliser',
texte: 'Les états de la matière, le nombre pi au hasard et le jeu de la vie.',
image: '/img/software/micropython/projets/pi-au-hasard.webp',
alt: 'Écran rond de la carte : des points jaunes dans un disque et bleus autour',
lien: '/docs/software/micropython/projets/modeles',
},
{
titre: 'À plusieurs cartes',
texte: 'Patate chaude, lucioles, alarme de porte, épidémie, chasse au trésor et position par radio.',
image: '/img/software/micropython/projets/lucioles.webp',
alt: 'Écran rond de la carte : une luciole au ventre allumé',
lien: '/docs/software/micropython/projets/plusieurs',
},
];

# Réaliser un projet

Des programmes complets, à lancer tels quels puis à transformer. La plupart ne demandent ni montage ni matériel en plus de la carte ; les projets à plusieurs cartes en demandent au moins deux.

<AccueilCartes cartes={cartes} />

## Choisir un projet

| Envie                             | Projets                                                                                                                                                    |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Commencer par un programme court  | [sept secondes](./jeux.md#sept-secondes), [la boule magique](./jeux.md#boule-magique), [la respiration](./objets.md#respiration)                           |
| Jouer à deux avec une seule carte | [le tir à la corde](./jeux.md#tir-a-la-corde), [le mot sur le front](./jeux.md#mot-sur-le-front)                                                           |
| Faire une expérience de sciences  | [les isolants phoniques](./instruments.md#isolant-phonique), [la vitesse](./instruments.md#vitesse), [les états de la matière](./modeles.md#etats-matiere) |
| Réviser les maths                 | [le quiz des tables](./jeux.md#quiz-tables), [le dé](./jeux.md#de), [pi au hasard](./modeles.md#pi-au-hasard), [la tortue](./objets.md#tortue)             |
| Faire participer toute la classe  | [l'épidémie](./plusieurs.md#epidemie), [les lucioles](./plusieurs.md#lucioles), [la patate chaude](./plusieurs.md#patate-chaude)                           |

Les notions utilisées (listes, fonctions, boucles) sont expliquées une par une dans [Bases de Python](../apprendre/bases/index.md).

## Du programme au projet

1. **Lancer** le programme avec **Ouvrir dans STeaMi Python**, d'abord sur la carte simulée. Dans l'éditeur, ces projets sont aussi dans l'onglet **Exemples**, groupe **Petits projets**.
2. **Changer les constantes**, les noms en majuscules au début du code : une durée, un seuil, une liste de mots.
3. **Relever le défi**, puis comparer avec la solution repliée.
4. **Garder le programme sur la carte** : **Envoyer sur la carte** l'enregistre, et il démarre seul sur batterie (voir [Essayer et envoyer sur la carte](../outils/steami-python/carte.md)).

## Lancer un programme depuis l'ordinateur {#lancer-un-programme}

Si un programme s'arrête sur un module ou une fonction inconnue, le firmware MicroPython de la carte est trop ancien : le mettre à jour (voir [Installation du firmware](../demarrer/installation.md)). Les activités Bluetooth demandent la pile radio du second cœur (voir [La pile radio](../explorer/radio/index.md#la-pile-radio)).

Sous le code d'une activité, le bouton **Essayer sur la carte** lance le programme sur la carte branchée, avec ses modules d'aide, sans rien installer (voir [Premier essai pas à pas](../demarrer/premier-essai.md)). Les activités qui modifient la carte demandent d'abord une confirmation. La démo à menus est trop grosse pour le bouton : la lancer avec `mpremote`.

Avec `mpremote`, récupérer le dépôt, par exemple avec git :

```bash
git clone https://github.com/steamicc/micropython-steami-sample.git
cd micropython-steami-sample
```

Chaque exemple est un dossier autonome, qui contient tous les modules dont il a besoin. Pour essayer un programme, carte branchée, monter son dossier, ouvrir la console et importer `main` : les modules d'aide du dossier deviennent importables, sans rien copier sur la carte.

```bash
cd examples/activites/snake
mpremote mount . repl
```

```text
>>> import main
```

La console affiche les messages du programme ; Ctrl-C l'arrête, Ctrl-] quitte mpremote. Ne pas lancer un programme sans fin par `mpremote mount . run main.py` : Ctrl-C y bloquerait mpremote (voir [Un programme sans fin avec mount](../outils/mpremote/commandes.md#un-programme-sans-fin-avec-mount)).

Pour qu'un programme tourne sans ordinateur, l'installer sur la carte : copiés à la racine, les fichiers du dossier restent sur la carte, et `main.py` démarre à chaque mise sous tension. C'est le cas des activités de consommation, qui ne mesurent que câble USB débranché, du robot, qui roule loin de l'ordinateur, et des activités à plusieurs cartes. `mpremote rm :main.py` retire le programme de démarrage (voir [Copier des fichiers sur la carte](../outils/mpremote/commandes.md#copier)).

```bash
cd examples/activites/snake
mpremote cp *.py :
mpremote reset
```

Les modules d'aide d'un exemple (`show_lines.py`, `ks4034f.py`, `servo.py`, `mesh.py`…) sont copiés dans chaque dossier : un exemple ne dépend d'aucun fichier d'un autre dossier. Seule la démo à menus a un `pins.py`, qui crée l'écran et les capteurs de ses dix fichiers.

:::note Pas encore essayés sur une carte

Ces programmes et les solutions des défis ont été essayés dans le simulateur de STeaMi Python, pas encore sur une carte. Les seuils qui dépendent d'un capteur (pas, souffle, aimant, signal radio) sont à ajuster.

:::

## Voir aussi

- La même page [en Arduino](../../arduino/projets/index.md) et [en blocs](../../blocs/projets/index.md).
