---
title: Calibrer les capteurs
sidebar_position: 6
description: Une activité en blocs pour comprendre et faire la calibration des capteurs de la carte STeaMi, capteur par capteur, du collège au lycée.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: "Calibrer l'accéléromètre",
texte: "Poser la carte à plat et corriger l'écart à la pesanteur.",
image: '/img/software/micropython/projets/spirit-level.webp',
alt: 'Écran rond : la bulle au centre du repère',
lien: '/docs/software/blocs/parcours/calibrer/accelerometre',
ancres: ['accelerometre'],
},
{
titre: 'Calibrer la température',
texte: "Corriger l'échauffement de la carte avec un thermomètre.",
image: '/img/software/blocs/premier-programme-v1c.webp',
alt: "L'écran rond affiche Bonjour et la température",
lien: '/docs/software/blocs/parcours/calibrer/temperature',
ancres: ['temperature'],
},
{
titre: 'Calibrer la boussole',
texte: 'Faire tourner la carte pour trouver le champ à retirer.',
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "Une rose des vents sur l'écran rond",
lien: '/docs/software/blocs/parcours/calibrer/boussole',
ancres: ['boussole'],
},
{
titre: 'Calibrer le microphone',
texte: "Comparer le niveau à celui d'un sonomètre.",
image: '/img/software/micropython/activites/sound-meter-v1c.webp',
alt: 'Sonomètre : jauge verte du niveau sonore',
lien: '/docs/software/blocs/parcours/calibrer/microphone',
ancres: ['microphone'],
},
];

<!-- cspell:ignore activites accelerometre -->

# Calibrer les capteurs

![Un personnage pose un poids étalon sur une balance ; un autre règle la balance avec un tournevis pour que l'aiguille tombe sur le bon repère](/img/software/parcours/parcours-calibrer-banniere.webp)

Un capteur ne mesure jamais exactement la grandeur qu'il vise. Son composant a ses propres défauts, et la carte qui le porte le perturbe : elle chauffe, elle porte des pièces aimantées. **Calibrer** un capteur, c'est comparer sa mesure à une **référence** connue, en déduire une **correction**, puis vérifier que la mesure corrigée est juste.

Cette activité suit cette démarche pour les quatre capteurs dont la carte sait garder une calibration : l'accéléromètre, le capteur de température, la boussole et le microphone. Chaque page donne un programme en blocs pour les élèves, puis un encart pour le lycée et une partie pour l'enseignant, qui enregistre la calibration sur la carte.

Les programmes en blocs restent courts. Pour l'accéléromètre, la température et le microphone, la valeur de référence s'écrit dans le bloc <Selon vittascience="affecter à reference" makecode="définir reference à" /> avant d'envoyer le programme, et le bouton **A** mesure l'écart. Les programmes de la même activité [en MicroPython](/docs/software/micropython/parcours/calibrer) font davantage : réglage de la référence aux boutons, correction à deux points pour le lycée, enregistrement sur la carte.

:::note Ce que les programmes modifient

Les programmes en blocs de cette activité n'écrivent rien sur la carte, sauf le programme qui calibre la [boussole](/docs/software/blocs/parcours/calibrer/boussole#boussole-enseignant) quand l'enregistrement y est demandé.

Les blocs des capteurs appliquent la calibration déjà enregistrée sur la carte (voir [Calibrations des capteurs](/docs/software/blocs/explorer/fichiers/calibrations)). Une carte neuve n'en a aucune : les blocs donnent alors la mesure du capteur seul. Sur une carte déjà calibrée, la mesure est déjà corrigée, et l'écart trouvé est proche de zéro. Faire l'activité avec les élèves d'abord, enregistrer ensuite.

:::

<ChoixEditeur />

<AccueilCartes cartes={cartes} />

## La démarche {#demarche}

Pour chaque capteur, les cinq mêmes étapes :

1. **Constater** : le capteur affiche une valeur qui n'est pas tout à fait celle attendue.
2. **Choisir une référence** : une valeur connue de la grandeur mesurée. Elle vient d'un phénomène physique (la pesanteur, le champ magnétique terrestre) ou d'un instrument plus juste (un thermomètre, un sonomètre).
3. **Mesurer l'écart** : faire la moyenne de plusieurs mesures, pour que le hasard d'une seule mesure ne compte pas, puis calculer l'**écart = valeur mesurée − valeur de référence**.
4. **Corriger** : retirer l'écart à chaque nouvelle mesure, **valeur corrigée = valeur mesurée − écart**.
5. **Vérifier** : dans une autre situation, la valeur corrigée doit rester proche de la référence. Sinon, la correction ne vaut que pour la situation de départ.

Par exemple, un capteur qui affiche 25,3 °C à côté d'un thermomètre qui indique 23,1 °C a un écart de 25,3 − 23,1 = 2,2 °C. Corrigée, sa mesure suivante de 25,0 °C devient 25,0 − 2,2 = 22,8 °C.

Les programmes de l'accéléromètre, de la température et du microphone suivent le même plan. Celui de la boussole garde le minimum et le maximum du champ, puis affiche le centre.

- **Au démarrage**, la variable `reference` reçoit la valeur de référence et la variable `ecart` vaut 0.
- **Répéter indéfiniment**, la mesure du capteur va dans la variable `mesure`, et l'écran affiche `mesure − ecart`. Tant que **A** n'a pas été appuyé, c'est la mesure elle-même.
- **Si le bouton A a été appuyé**, un bloc <Selon vittascience="répéter" makecode="répéter … fois" /> additionne plusieurs mesures dans la variable `somme`. Leur moyenne, `somme` divisée par le nombre de mesures, moins `reference`, donne l'écart. L'écran affiche ensuite la mesure corrigée.

:::tip Au lycée

Un écart constant ne suffit pas toujours : un capteur peut aussi se tromper un peu plus quand la grandeur augmente. La correction devient alors une fonction affine, **valeur corrigée = valeur mesurée × gain + décalage**. Deux points de mesure (m₁, r₁) et (m₂, r₂), chacun avec sa référence, la déterminent : gain = (r₂ − r₁) / (m₂ − m₁), puis décalage = r₁ − gain × m₁. Les deux points doivent être assez éloignés : trop proches, une petite erreur de mesure donne un gain absurde.

La moyenne réduit le bruit de mesure : la dispersion (l'écart-type) de N mesures indique de combien une mesure isolée s'écarte en général de leur moyenne.

:::

## Voir aussi

- La même activité [en MicroPython](/docs/software/micropython/parcours/calibrer) et [en Arduino](/docs/software/arduino/parcours/calibrer).
- [Fichiers et réglages](/docs/software/blocs/explorer/fichiers) : ce que la carte garde entre deux démarrages.
- [Boussole](/docs/software/blocs/explorer/mouvement/boussole) : le cap, la direction et l'étalonnage en blocs.
