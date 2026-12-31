---
title: Régler avec un potentiomètre
sidebar_position: 2
description: "Tourner un bouton pour changer la luminosité d'une LED."
---

<!-- cspell:ignore Novmicro -->

# Régler avec un potentiomètre

Le bouton de volume d'une enceinte, un variateur de lampe, le mini-stick d'une manette : la position d'un bouton règle un appareil. Le composant qui fait le lien est souvent un **potentiomètre**. Il change une position en une tension électrique.

Ici, tourner le bouton rend une LED plus ou moins lumineuse.

**Matériel** : la carte, un adaptateur pour le connecteur edge, une plaque d'essai, un potentiomètre de 10 kΩ, une LED, une résistance de 330 Ω et des fils ([où les acheter](/docs/hardware/ou-se-procurer#montages)). **Durée** : environ 30 minutes.

## Le montage

![Un potentiomètre entre 3V3 et GND, son curseur sur P3 ; une LED et une résistance de 330 Ω en série entre P10 et GND](/img/diagrams/montage-potentiometre.svg)

La plaque d'essai et le sens d'une LED sont expliqués dans [Un premier circuit](/docs/software/blocs/apprendre/montages/premier-circuit). Débrancher la carte, puis :

1. Enfoncer le potentiomètre avec ses trois pattes dans **trois colonnes différentes**.
2. Relier une patte du bord à **GND** et l'autre patte du bord à **3V3**.
3. Relier la patte du **milieu**, le curseur, à **P3**.
4. Relier la patte **longue** de la LED à **P10**.
5. Placer la résistance de 330 Ω entre la patte **courte** de la LED et **GND**.
6. Vérifier chaque fil, puis brancher la carte.

:::warning 3,3 V au plus

Alimenter le potentiomètre avec la broche **3V3**, jamais avec du 5 V : une entrée de la carte ne supporte pas plus de 3,3 V.

:::

Quand le bouton tourne d'un bout à l'autre, la tension du curseur passe de 0 à 3,3 V. Si le réglage va dans le mauvais sens, échanger les fils 3V3 et GND.

## Le programme

La LED suit le bouton. Plusieurs fois par seconde, la valeur lue s'écrit dans la console.

<Blocs sample="inovmicro/i05-potentiometre" alt="Au démarrage, les blocs règlent la sortie PWM de la broche P10 à 1 kHz. Dans une boucle sans fin, ils lisent la broche P3, en déduisent la luminosité de la LED, écrivent la valeur sur la console un tour sur dix et attendent 20 ms." />

## Comment ça marche

<Vittascience>

- **Lire la broche analogique** mesure la tension de P3 et donne un nombre de 0 (0 V) à 4095 (3,3 V), rangé dans `valeur`. Le programme le divise par 4095 pour obtenir la variable `part`, de 0 à 1.
- **Appliquer un signal carré** de 1000 Hz sur P10 allume et éteint la LED 1000 fois par seconde. L'œil ne voit pas le clignotement.
- **Écrire le rapport cyclique** fixe la part du temps où la LED est allumée, de 0 à 100 %. Plus elle est grande, plus la LED paraît lumineuse. Cette technique s'appelle la **PWM**.
- **L'affichage** : la variable `tour` compte les tours de boucle. Le test **`tour` est divisible par 10** est vrai un tour sur dix. La console reçoit alors la valeur, sur une échelle de 0 à 65535.
- **À l'arrêt**, **arrêter le signal PWM de la broche** éteint la LED.

</Vittascience>

<MakeCode>

- **valeur analogique de la broche P3** mesure la tension de P3 et donne un nombre de 0 (0 V) à 1023 (3,3 V). Le programme le multiplie par 4 pour le ranger dans `valeur`, puis le divise par 4095 pour obtenir la variable `part`, de 0 à 1.
- **régler les impulsions de la broche P10 à 1000 Hz** allume et éteint la LED 1000 fois par seconde. L'œil ne voit pas le clignotement.
- **écrire la valeur analogique … sur la broche P10** fixe la part du temps où la LED est allumée, de 0 (jamais) à 1023 (toujours). Plus elle est grande, plus la LED paraît lumineuse. Cette technique s'appelle la **PWM**. Le programme multiplie `part` par 1023 pour passer à cette échelle.
- **L'affichage** : la variable `tour` compte les tours de boucle. Le **reste de** `tour` / 10 vaut 0 un tour sur dix. La console reçoit alors la valeur, sur une échelle de 0 à 65535.

</MakeCode>

Sans le montage, la broche P3 n'est reliée à rien : la valeur varie au hasard.

## À essayer

1. Tourner jusqu'aux deux bouts et noter les valeurs extrêmes. Elles n'atteignent pas toujours les limites, et bougent un peu même sans toucher au bouton : c'est le **bruit** de la mesure.
2. Inverser le réglage sans toucher aux fils : dans le bloc qui commande la LED, remplacer `part` par 1 − `part`.
3. Mettre 500 millisecondes au lieu de 20 dans la pause : la LED suit le bouton avec du retard, et la console n'écrit plus que toutes les 5 secondes.

**Défi** : fabriquer une jauge d'essence. La LED de la carte s'allume en rouge quand le niveau passe sous 10 %, et en vert au-dessus. La variable `part` vaut alors 0,1.

Les pages [Entrée analogique](/docs/software/blocs/explorer/broches/connecteur/entree-analogique) et [Sortie PWM](/docs/software/blocs/explorer/broches/connecteur/pwm) donnent les broches possibles.

## Pour comprendre

- [Potentiomètre](https://fr.wikipedia.org/wiki/Potentiom%C3%A8tre) : ce qui se passe à l'intérieur quand le bouton tourne.
- [Convertisseur analogique-numérique](https://fr.wikipedia.org/wiki/Convertisseur_analogique-num%C3%A9rique) : comment une tension devient un nombre.
- [Modulation de largeur d'impulsion](https://fr.wikipedia.org/wiki/Modulation_de_largeur_d%27impulsions) : régler une lumière en l'allumant et en l'éteignant très vite.

**Pour la classe, avec MakeCode** : la fiche [Contrôler avec un potentiomètre](https://wiki.labaixbidouille.com/ressources/lets-steam/r1as05-potentiometre) du projet Let's STEAM, avec un module Jacdac à la place du montage. Elle contient des notes pour l'enseignant, les corrigés et une version à imprimer.

_D'après la fiche [Contrôler avec un potentiomètre](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i05-potentiometre) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Mesurer la lumière](/docs/software/blocs/apprendre/montages/capteur-lumiere)
