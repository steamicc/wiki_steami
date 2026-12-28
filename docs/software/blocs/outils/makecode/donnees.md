---
title: Données et graphiques
sidebar_position: 6
description: "Lire les textes et tracer les courbes qu'un programme MakeCode envoie, depuis le simulateur ou la carte."
---

# Données et graphiques

Les blocs de **Données** envoient des textes et des nombres à l'ordinateur. L'éditeur les affiche, et trace une courbe pour chaque nombre qui a un nom.

## Envoyer une mesure

| Bloc                                         | Ce qu'il fait                                            |
| -------------------------------------------- | -------------------------------------------------------- |
| **envoyer le texte …**                       | envoie un texte ou une valeur, sur une ligne             |
| **envoyer le texte … sans aller à la ligne** | envoie un texte ; l'envoi suivant continue la même ligne |
| **envoyer au graphique … = …**               | envoie un nombre avec son nom, pour en tracer la courbe  |

## Voir la courbe

1. Placer **envoyer au graphique « Température » = température (°C)** dans **répéter indéfiniment**, avec une pause d'une seconde. Ce programme est prêt sur la page [Liaisons série](../../explorer/broches/uart.md).
2. Cliquer sur **Afficher données**, sous la carte simulée.
3. Déplacer le curseur du thermomètre : la courbe suit, avec la dernière valeur à gauche et l'échelle à droite.

![La courbe de la température entre 9 et 31 °C, et dessous les lignes « Température: 26 », « Température: 18 »… ; en haut les boutons pause, téléchargement et copie](/img/software/makecode/donnees.webp)

Chaque nom a sa courbe : envoyer aussi l'humidité permet de comparer les deux.

Quand la carte est [connectée](./telecharger.md#avec-chrome-ou-edge), un second bouton **Afficher données** apparaît avec le nom de la carte : il montre les vraies mesures.

## Garder les mesures

En haut du graphique :

- **pause** fige la courbe, le temps de la lire ;
- la **flèche vers le bas** enregistre les mesures dans un fichier `.csv`, à ouvrir avec un tableur ;
- la **copie** place le texte reçu dans le presse-papiers.

**Revenir en arrière** ramène aux blocs.

## Voir aussi

- [Le simulateur](./simulateur.md) : faire varier un capteur sans carte
- [Mesurer](../../apprendre/mesurer/index.md) : des programmes qui utilisent ces blocs
