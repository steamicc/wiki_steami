---
title: Le simulateur
sidebar_position: 4
description: 'Essayer un programme MakeCode sans carte : curseurs des capteurs, boutons, radio et exécution pas à pas.'
---

import TOCInline from '@theme/TOCInline';

# Le simulateur

La carte dessinée à gauche lance le programme toute seule, à chaque modification. Elle marche dans tous les navigateurs, sans carte ni câble.

<TOCInline toc={toc} />

## Faire varier un capteur

Dès qu'un programme utilise un capteur, son curseur apparaît sous la carte. Celui-ci lit la température, l'humidité et la pression :

![La carte simulée affiche Météo, 22 °C et une barre ; dessous, les curseurs de température, d'humidité et de pression](/img/software/makecode/simulateur.webp)

Déplacer un curseur : l'écran de la carte suit. Pour le mouvement, deux curseurs penchent la carte et deux boutons la secouent ou la lâchent.

| Partie de la carte            | Dans le simulateur                                           |
| ----------------------------- | ------------------------------------------------------------ |
| boutons A, B, MENU et flèches | se cliquent sur le dessin                                    |
| pastilles à toucher           | se cliquent, dès que le programme les utilise                |
| écran, LED, buzzer            | s'affichent et s'entendent                                   |
| capteurs                      | un curseur par mesure utilisée                               |
| radio                         | une [seconde carte](./plusieurs-cartes.md) s'ouvre et répond |

## Les boutons du simulateur

De gauche à droite, sous la carte :

1. **arrêter** ou **lancer** le programme ;
2. le **relancer** depuis le début, ce qui remet aussi les variables à zéro ;
3. le **mode Debug**, pour avancer pas à pas ;
4. **couper le son** de l'ordinateur ;
5. **photographier** la carte, pour illustrer un compte rendu ;
6. **agrandir** la carte, pour la montrer à la classe.

## Avancer pas à pas {#pas-a-pas}

Le bouton en forme d'insecte ouvre le mode Debug. **Step** exécute un bloc, encadré de jaune, puis s'arrête. La liste **Variables** montre la valeur de chaque variable à cet instant.

![Le mode Debug : le bouton Step, la variable temperature qui vaut 22, et le bloc si encadré de jaune](/img/software/makecode/debogueur.webp)

Pour s'arrêter à un endroit précis, cliquer sur le rond au début d'un bloc : il devient un point d'arrêt. La flèche verte exécute alors le programme jusque-là. **Quitter le mode Debug**, en haut, revient à l'édition.

## Ce que le simulateur ne montre pas

- Les vraies mesures : un seuil réglé au curseur se vérifie sur la carte.
- Le temps que prend chaque bloc : le programme peut être plus lent sur la carte.
- Le Bluetooth des téléphones et les fichiers du lecteur USB.

## Voir aussi

- [Plusieurs cartes](./plusieurs-cartes.md) : deux cartes simulées qui se parlent par radio
- [Données et graphiques](./donnees.md) : tracer la courbe d'un capteur simulé
- [Télécharger](./telecharger.md) : passer du simulateur à la carte
