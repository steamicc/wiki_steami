---
title: Animer un servomoteur
sidebar_position: 4
description: 'Un bras qui se place à un angle précis et y reste.'
---

<!-- cspell:ignore Novmicro -->

# Animer un servomoteur

Une figurine tourne la tête dans une vitrine, le gouvernail d'un bateau radiocommandé s'oriente, un bras de robot pose une pièce toujours au même endroit. Chaque fois, il faut atteindre un angle précis et y rester. C'est le travail du **servomoteur**.

Un moteur ordinaire tourne tant qu'il est alimenté. Un servomoteur mesure sa position, la corrige, et s'arrête à l'angle demandé.

**Matériel** : la carte, les modules [Servo](/docs/software/micropython/parcours/jacdac/servo) et [Power](/docs/software/micropython/parcours/jacdac/power) du kit Jacdac B de KittenBot, un petit servomoteur (par exemple un SG-90) et un chargeur USB-C. **Durée** : environ 30 minutes.

## Le montage

![La carte, le module Servo et le module Power sur un même câble ; le servomoteur sur la sortie 1, le chargeur sur le module Power ; le bras à 0°, au centre à 90°, puis à 180°](/img/diagrams/montage-servomoteur.svg)

1. Brancher le servomoteur sur la sortie 1 du module Servo, marquée `S1`, en suivant les couleurs de fils écrites sur le module : marron, rouge, orange.
2. Relier les modules Servo et Power au connecteur Jacdac de la carte, dans n'importe quel ordre.
3. Brancher le chargeur sur le module Power.
4. Brancher la carte. Fixer un bras léger sur l'axe, sans forcer.

:::warning Le module Power est nécessaire

Un servomoteur demande plus de courant que la carte n'en donne. Sans le module Power et son chargeur, le bras ne tourne pas, ou mal.

:::

## Le programme

Le bras va d'un bout à l'autre de sa course : 0°, une seconde de pause, 180°, une seconde de pause, et ainsi de suite. La console écrit chaque angle.

<Blocs sample="inovmicro/i13-servomoteur" alt="Dans une boucle répétée indéfiniment, le servomoteur de la sortie 1 du module Servo est placé à 0°, l'angle s'affiche et le programme attend une seconde, puis il fait de même à 180°." />

## Comment ça marche

Le module Servo parle au servomoteur par des **impulsions** : 50 fois par seconde, il met le fil de signal à l'état haut un court instant. La durée de l'impulsion, le plus souvent de 0,5 à 2,5 millisecondes, donne l'angle. Le programme n'a pas à la calculer : la carte envoie l'angle au module, et le module fabrique le signal.

- <Selon vittascience="[Servo Jacdac] mettre la sortie 1 à l'angle … °" makecode="tourner le servo 1 à … °" /> envoie l'angle au module Servo, de 0 à 180°.
- **La pause** laisse au bras le temps d'arriver : le bloc n'attend pas la fin du mouvement.

<Vittascience>

À l'arrêt, le programme ramène le bras au centre, à 90°. Le servomoteur continue à tenir cette position. La console aide en cas de problème : `J01` veut dire que le module Servo ne répond pas, `J05` que le module Power manque. Le simulateur de l'éditeur ne montre pas les modules Jacdac : essayer ce programme sur la carte.

</Vittascience>

<MakeCode>

Les blocs du module viennent de l'extension `jacdac-servo`, déjà ajoutée à cet exemple (voir [Extensions](/docs/software/blocs/outils/makecode/extensions)). Le servomoteur tient sa position entre deux ordres.

</MakeCode>

### Si le bras tremble ou ne bouge pas

- Vérifier que le module Power est branché, avec son chargeur.
- Vérifier le sens de la prise du servomoteur et la sortie : `S1`.
- Si le bras force et bourdonne aux deux bouts, ce modèle a une course plus courte. Réduire la course, par exemple de 30° à 150°.

## À essayer

1. Changer les deux angles, par exemple 45° et 135°. Changer aussi les nombres dans les blocs <Selon vittascience="écrire dans la console" makecode="envoyer le texte" /> : ils ne se mettent pas à jour tout seuls.
2. Ajouter une courte pause au centre : un bloc du servomoteur réglé sur 90°, suivi d'une pause.
3. Raccourcir les pauses : à partir de quelle durée le bras n'a-t-il plus le temps d'arriver ?

**Défi** : obtenir un mouvement lent et régulier, comme un essuie-glace. Le bras doit passer par tous les angles, par petits pas.

## Balayage par pas de 10° {#pwm-servo-sweep}

Ce second programme va de 0° à 180° par pas de 10°, avec 0,3 seconde entre deux angles, revient à 0°, puis se place au centre, à 90°. Il ne tourne qu'une fois et garde le même montage. Chaque angle du balayage s'écrit dans la console, et le servomoteur reste maintenu au centre à la fin.

<Vittascience>

Les blocs **compter avec** vont jusqu'à 181 et −1, et non 180 et 0 : le compte s'arrête avant la valeur de fin.

</Vittascience>

<MakeCode>

Chaque boucle **tant que** change `angle` de 10 à la fin de chaque tour. Les conditions, **angle < 181** et **angle > -1**, laissent passer 180 et 0.

</MakeCode>

<Blocs sample="activites/pwm-servo-sweep" alt="Programme en blocs : au démarrage, une boucle où angle va de 0 à 180 par pas de 10 : placer le servomoteur de la sortie 1 à cet angle, écrire angle dans la console, attendre 0.3 seconde ; puis une boucle où angle va de 180 à 0 par pas de -10, avec les mêmes trois étapes ; enfin remettre le servomoteur au centre, à 90 degrés" />

La page [Sortie PWM](/docs/software/blocs/explorer/broches/connecteur/pwm) montre ce type de signal, produit par une broche de la carte.

## Pour comprendre

- [Servomoteur](https://fr.wikipedia.org/wiki/Servomoteur) : ce que contient le petit boîtier.
- [Rétroaction](https://fr.wikipedia.org/wiki/R%C3%A9troaction) : mesurer, comparer, corriger, comme le régulateur de vitesse d'une voiture.
- [Robot industriel](https://fr.wikipedia.org/wiki/Robot_industriel) : des bras qui reposent sur le même principe.

**Pour la classe, avec MakeCode** : la fiche [Animer avec un servomoteur](https://wiki.labaixbidouille.com/ressources/lets-steam/r1as13-servomoteurs) du projet Let's STEAM, avec des modules Jacdac. Elle contient des notes pour l'enseignant, les corrigés et une version à imprimer.

_D'après la fiche [Animer avec un servomoteur](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i13-servomoteur) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Des blocs au code](/docs/software/blocs/apprendre/des-blocs-au-code)
