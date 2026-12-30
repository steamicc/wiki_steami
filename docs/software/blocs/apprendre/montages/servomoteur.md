---
title: Animer un servomoteur
sidebar_position: 4
description: 'Un bras qui se place à un angle précis et y reste.'
---

<!-- cspell:ignore Novmicro -->

# Animer un servomoteur

Une figurine tourne la tête dans une vitrine, le gouvernail d'un bateau radiocommandé s'oriente, un bras de robot pose une pièce toujours au même endroit. Chaque fois, il faut atteindre un angle précis et y rester. C'est le travail du **servomoteur**.

Un moteur ordinaire tourne tant qu'il est alimenté. Un servomoteur mesure sa position, la corrige, et s'arrête à l'angle demandé.

**Matériel** : la carte, un adaptateur pour le connecteur edge, un petit servomoteur (par exemple un SG-90), une alimentation externe d'environ 5 V (par exemple un boîtier de 4 piles AA) et des fils. **Durée** : environ 30 minutes.

## Le montage

![Le signal du servomoteur sur P10, son alimentation 5 V externe, et la masse commune avec GND](/img/diagrams/montage-servomoteur.svg)

:::warning Une alimentation à part

Le connecteur de la carte ne donne que du 3,3 V, et un servomoteur demande beaucoup de courant. L'alimenter avec les piles, et ne relier **aucun fil** entre le + des piles et la carte.

:::

Débrancher la carte et retirer une pile, puis :

1. Relier le fil **noir ou marron** du servomoteur au **-** des piles.
2. Relier aussi ce **-** à la broche **GND** de la carte. C'est la **masse commune** : sans elle, le servomoteur tremble ou ne bouge pas.
3. Relier le fil **jaune ou orange**, le signal, à la broche **P10**.
4. Relier le fil **rouge** au **+** des piles.
5. Vérifier les couleurs : inverser le rouge et le noir peut abîmer le servomoteur.
6. Remettre la pile, puis brancher la carte. Un petit sursaut du bras est normal.

## Le programme

Le bras va d'un bout à l'autre de sa course : −90°, une seconde de pause, +90°, une seconde de pause, et ainsi de suite. La console écrit chaque angle.

<Blocs sample="inovmicro/i13-servomoteur" alt="Dans une boucle répétée indéfiniment, le servomoteur branché sur P10 est placé à -90°, l'angle s'affiche et le programme attend une seconde, puis il fait de même à +90°." />

## Comment ça marche

La carte parle au servomoteur par des **impulsions** : 50 fois par seconde, le fil de signal passe un court instant à 3,3 V. La durée de l'impulsion donne l'angle.

<Vittascience>

Elle est de 0,6 milliseconde pour −90°, 1,55 pour 0° et 2,5 pour +90°.

</Vittascience>

<MakeCode>

Elle est de 0,5 milliseconde pour −90°, 1,5 pour 0° et 2,5 pour +90°.

Le bloc du servomoteur compte les angles **de 0 à 180°**, et non de −90° à +90° : il suffit d'ajouter 90.

| Position du bras   | Angle dans le bloc |
| ------------------ | ------------------ |
| −90°, un bout      | 0                  |
| 0°, le centre      | 90                 |
| +90°, l'autre bout | 180                |

</MakeCode>

- <Selon vittascience="[Servomoteur] contrôler l'angle à" makecode="tourner le servo de P10 à … °" /> calcule la durée de l'impulsion et l'envoie. Un angle trop petit ou trop grand est ramené à la borne la plus proche.
- **La pause** laisse au bras le temps d'arriver.

<Vittascience>

À l'arrêt, le programme ramène le bras au centre. Le servomoteur continue à tenir cette position.

</Vittascience>

<MakeCode>

Le servomoteur tient sa position entre deux ordres. Le bloc **relâcher le servo de P10** le laisse libre.

</MakeCode>

Le menu du bloc propose P7, P10 et P11. P7 et P11 partagent leur compteur avec le buzzer : P10 est le choix le plus sûr.

### Si le bras tremble ou ne bouge pas

- Vérifier la masse commune : -, GND et fil noir ensemble.
- Vérifier les piles et le fil rouge.
- Vérifier que le signal est bien sur P10.
- Si le bras force et bourdonne aux deux bouts, ce modèle a une course plus courte. Réduire la course, par exemple de −60° à +60°.

<MakeCode>

Dans le bloc, −60° et +60° s'écrivent 30 et 150.

</MakeCode>

## À essayer

1. Changer les deux angles, par exemple −45° et +45°. Changer aussi les nombres dans les blocs <Selon vittascience="écrire dans la console" makecode="envoyer le texte" /> : ils ne se mettent pas à jour tout seuls.
2. Ajouter une courte pause au centre, avec un bloc <Selon vittascience="[Servomoteur] contrôler l'angle à 0" makecode="tourner le servo de P10 à 90 °" /> suivi d'une pause.
3. Raccourcir les pauses : à partir de quelle durée le bras n'a-t-il plus le temps d'arriver ?

<MakeCode>

Dans le bloc, −45° et +45° s'écrivent 45 et 135.

</MakeCode>

**Défi** : obtenir un mouvement lent et régulier, comme un essuie-glace. Le bras doit passer par tous les angles, par petits pas.

## Balayage par pas de 10° {#pwm-servo-sweep}

Ce second programme va de −90° à +90° par pas de 10°, avec 0,3 seconde entre deux angles, revient à −90°, puis se place au centre. Il ne tourne qu'une fois et garde le même montage. Chaque angle s'écrit dans la console, et le servomoteur reste maintenu au centre à la fin.

<Vittascience>

Les blocs **compter avec** vont jusqu'à 91 et −91, et non 90 et −90 : le compte s'arrête avant la valeur de fin.

</Vittascience>

<MakeCode>

La variable `angle` va de −90 à +90, et le bloc du servomoteur reçoit `angle + 90`. Chaque boucle **tant que** change `angle` de 10 à la fin de chaque tour. Les conditions, **angle < 91** et **angle > -91**, laissent passer 90 et −90.

</MakeCode>

<Blocs sample="activites/pwm-servo-sweep" alt="Programme en blocs : au démarrage, une boucle où angle va de -90 à 90 par pas de 10 : tourner le servomoteur de la broche P10 à cet angle, écrire angle dans la console, attendre 0.3 seconde ; puis une boucle où angle va de 90 à -90 par pas de -10, avec les mêmes trois étapes ; enfin remettre le servomoteur de la broche P10 au centre" />

La page [Sortie PWM](/docs/software/blocs/explorer/broches/connecteur/pwm) donne les autres usages de ce type de signal.

## Pour comprendre

- [Servomoteur](https://fr.wikipedia.org/wiki/Servomoteur) : ce que contient le petit boîtier.
- [Rétroaction](https://fr.wikipedia.org/wiki/R%C3%A9troaction) : mesurer, comparer, corriger, comme le régulateur de vitesse d'une voiture.
- [Robot industriel](https://fr.wikipedia.org/wiki/Robot_industriel) : des bras qui reposent sur le même principe.

**Pour la classe, avec MakeCode** : la fiche [Animer avec un servomoteur](https://wiki.labaixbidouille.com/ressources/lets-steam/r1as13-servomoteurs) du projet Let's STEAM, avec des modules Jacdac. Elle contient des notes pour l'enseignant, les corrigés et une version à imprimer.

_D'après la fiche [Animer avec un servomoteur](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i13-servomoteur) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Des blocs au code](/docs/software/blocs/apprendre/des-blocs-au-code)
