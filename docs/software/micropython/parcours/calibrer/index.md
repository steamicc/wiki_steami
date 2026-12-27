---
title: Calibrer les capteurs
sidebar_position: 6
description: Une activité pour comprendre et faire la calibration des capteurs de la carte STeaMi, capteur par capteur, du collège au lycée.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: "Calibrer l'accéléromètre",
texte: "Poser la carte à plat et corriger l'écart à la pesanteur.",
image: '/img/software/micropython/projets/spirit-level.webp',
alt: 'Écran rond : la bulle au centre du repère',
lien: '/docs/software/micropython/parcours/calibrer/accelerometre',
ancres: ['accelerometre'],
},
{
titre: 'Calibrer la température',
texte: "Corriger l'échauffement de la carte avec un thermomètre.",
image: '/img/software/blocs/premier-programme-v1c.webp',
alt: "L'écran rond affiche Bonjour et la température",
lien: '/docs/software/micropython/parcours/calibrer/temperature',
ancres: ['temperature'],
},
{
titre: 'Calibrer la boussole',
texte: 'Faire tourner la carte pour trouver le champ à retirer.',
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "Une rose des vents sur l'écran rond",
lien: '/docs/software/micropython/parcours/calibrer/boussole',
ancres: ['boussole'],
},
{
titre: 'Calibrer le microphone',
texte: "Comparer le niveau à celui d'un sonomètre.",
image: '/img/software/micropython/activites/sound-meter-v1c.webp',
alt: 'Sonomètre : jauge verte du niveau sonore',
lien: '/docs/software/micropython/parcours/calibrer/microphone',
ancres: ['microphone'],
},
];

<!-- cspell:ignore activites accelerometre boussole -->

# Calibrer les capteurs

![Un personnage pose un poids étalon sur une balance ; un autre règle la balance avec un tournevis pour que l'aiguille tombe sur le bon repère](/img/software/parcours/parcours-calibrer-banniere.webp)

Un capteur ne mesure jamais exactement la grandeur qu'il vise. Son composant a ses propres défauts, et la carte qui le porte le perturbe : elle chauffe, elle porte des pièces aimantées. **Calibrer** un capteur, c'est comparer sa mesure à une **référence** connue, en déduire une **correction**, puis vérifier que la mesure corrigée est juste.

Cette activité suit cette démarche pour les quatre capteurs dont la carte sait garder une calibration : l'accéléromètre, le capteur de température, la boussole et le microphone. Chaque page propose un programme pour les élèves, au collège comme au lycée, puis un encart pour le lycée et une partie pour l'enseignant, qui enregistre la calibration sur la carte.

:::note Ce que les programmes modifient

Les programmes des élèves n'écrivent rien sur la carte : la correction qu'ils trouvent disparaît à l'arrêt du programme. Seuls les outils de la partie enseignant enregistrent une calibration, dans la zone de configuration de la carte (voir [Calibrations des capteurs](/docs/software/micropython/explorer/fichiers/calibrations)) ; le bouton **Essayer sur la carte** demande alors une confirmation.

Une carte neuve n'a aucune calibration enregistrée : faire l'activité avec les élèves d'abord, enregistrer ensuite. Sur une carte déjà calibrée, les programmes des élèves mesurent quand même le capteur seul, sans la calibration enregistrée, et disent au démarrage qu'elle existe.

:::

Les programmes sont dans le dossier `examples/activites` du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample). Chacun s'accompagne de deux modules d'aide, `calibration.py` (les calculs et la saisie aux boutons) et `show_lines.py` (l'affichage), envoyés avec lui par le bouton **Essayer sur la carte** (voir [Lancer un programme](/docs/software/micropython/projets#lancer-un-programme)). Les textes de l'écran sont sans accents, pour l'écran de la V1a et de la V1b.

<AccueilCartes cartes={cartes} />

## La démarche {#demarche}

Pour chaque capteur, les cinq mêmes étapes :

1. **Constater** : le capteur affiche une valeur qui n'est pas tout à fait celle attendue.
2. **Choisir une référence** : une valeur connue de la grandeur mesurée. Elle vient d'un phénomène physique (la pesanteur, le champ magnétique terrestre) ou d'un instrument plus juste (un thermomètre, un sonomètre).
3. **Mesurer l'écart** : faire la moyenne de plusieurs mesures, pour que le hasard d'une seule mesure ne compte pas, puis calculer l'**écart = valeur mesurée − valeur de référence**.
4. **Corriger** : retirer l'écart à chaque nouvelle mesure, **valeur corrigée = valeur mesurée − écart**.
5. **Vérifier** : dans une autre situation, la valeur corrigée doit rester proche de la référence. Sinon, la correction ne vaut que pour la situation de départ.

Par exemple, un capteur qui affiche 25,3 °C à côté d'un thermomètre qui indique 23,1 °C a un écart de 25,3 − 23,1 = 2,2 °C. Corrigée, sa mesure suivante de 25,0 °C devient 25,0 − 2,2 = 22,8 °C.

:::tip Au lycée

Un écart constant ne suffit pas toujours : un capteur peut aussi se tromper un peu plus quand la grandeur augmente. La correction devient alors une fonction affine, **valeur corrigée = valeur mesurée × gain + décalage**. Deux points de mesure (m₁, r₁) et (m₂, r₂), chacun avec sa référence, la déterminent : gain = (r₂ − r₁) / (m₂ − m₁), puis décalage = r₁ − gain × m₁. Les deux points doivent être assez éloignés : trop proches, une petite erreur de mesure donne un gain absurde.

La moyenne réduit le bruit de mesure : la dispersion (l'écart-type) de N mesures indique de combien une mesure isolée s'écarte en général de leur moyenne.

:::

## Voir aussi

- [Calibrer une série de cartes](/docs/software/preparer/calibrer-cartes) : enregistrer les calibrations des cartes d'une classe.
- La même activité [en Arduino](/docs/software/arduino/parcours/calibrer) et [en blocs](/docs/software/blocs/parcours/calibrer).
- [Calibrations des capteurs](/docs/software/micropython/explorer/fichiers/calibrations) : ce que la carte enregistre et comment elle l'applique.
- [Calibration](/docs/software/micropython/reference/capteurs#calibration) : les calibrations appliquées par les classes de la couche `steami`.
- [Exemples STEAMI_CONFIG](/docs/software/micropython/reference/exemples/steami-config) : les outils de calibration de la bibliothèque.
