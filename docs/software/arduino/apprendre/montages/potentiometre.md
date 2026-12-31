---
title: Régler avec un potentiomètre
sidebar_position: 2
description: "Tourner un bouton pour changer la luminosité d'une LED."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Novmicro -->

# Régler avec un potentiomètre

Le bouton de volume d'une enceinte, un variateur de lampe, le mini-stick d'une manette : la position d'un bouton règle un appareil. Le composant qui fait le lien est souvent un **potentiomètre**. Il change une position en une tension électrique.

Ici, tourner le bouton rend une LED plus ou moins lumineuse.

**Matériel** : la carte, un adaptateur pour le connecteur edge, une plaque d'essai, un potentiomètre de 10 kΩ, une LED, une résistance de 330 Ω et des fils ([où les acheter](/docs/hardware/ou-se-procurer#montages)). **Durée** : environ 30 minutes.

## Le montage

![Un potentiomètre entre 3V3 et GND, son curseur sur P3 ; une LED et une résistance de 330 Ω en série entre P10 et GND](/img/diagrams/montage-potentiometre.svg)

La plaque d'essai et le sens d'une LED sont expliqués dans [Un premier circuit](/docs/software/arduino/apprendre/montages/premier-circuit). Débrancher la carte, puis :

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

La LED suit le bouton. Cinq fois par seconde environ, la valeur lue s'écrit dans le moniteur série.

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i05-potentiometre/i05-potentiometre.ino

```

<EssayerExemple id="inovmicro/i05-potentiometre" source="sample" />

## Comment ça marche

- **La lecture** : `analogRead(P3)` mesure la tension de l'entrée **analogique** P3. Avec `analogReadResolution(16)`, elle donne un nombre de 0 (0 V) à 65535 (3,3 V).
- **La lumière** : `analogWriteFrequency(1000)` prépare une sortie qui s'allume et s'éteint 1000 fois par seconde. L'œil ne voit pas le clignotement. Plus la broche reste allumée longtemps à chaque fois, plus la LED paraît lumineuse. Cette technique s'appelle la **PWM**.
- **Le réglage** : `analogWrite(P10, valeur)` fixe cette part de temps. Avec `analogWriteResolution(16)`, l'échelle va aussi de 0 à 65535 : aucun calcul n'est nécessaire.
- **L'affichage** : `tour % TOURS_PAR_AFFICHAGE` donne le reste de la division par 10. Il vaut 0 un tour sur dix.

Sans le montage, la broche P3 n'est reliée à rien : la valeur varie au hasard.

## À essayer

1. Tourner jusqu'aux deux bouts et noter les valeurs extrêmes. Elles n'atteignent pas toujours les limites, et bougent un peu même sans toucher au bouton : c'est le **bruit** de la mesure.
2. Inverser le réglage sans toucher aux fils : écrire `analogWrite(P10, 65535 - valeur)`.
3. Donner à `PAUSE` la valeur 500 : la LED suit le bouton avec du retard.

**Défi** : fabriquer une jauge d'essence. La LED de la carte s'allume en rouge quand le niveau passe sous 10 %, et en vert au-dessus.

Les pages [Entrée analogique](/docs/software/arduino/explorer/broches/connecteur/entree-analogique) et [Sortie PWM](/docs/software/arduino/explorer/broches/connecteur/pwm) donnent les broches possibles.

## Pour comprendre

- [Potentiomètre](https://fr.wikipedia.org/wiki/Potentiom%C3%A8tre) : ce qui se passe à l'intérieur quand le bouton tourne.
- [Convertisseur analogique-numérique](https://fr.wikipedia.org/wiki/Convertisseur_analogique-num%C3%A9rique) : comment une tension devient un nombre.
- [Modulation de largeur d'impulsion](https://fr.wikipedia.org/wiki/Modulation_de_largeur_d%27impulsions) : régler une lumière en l'allumant et en l'éteignant très vite.

_D'après la fiche [Contrôler avec un potentiomètre](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i05-potentiometre) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Mesurer la lumière](/docs/software/arduino/apprendre/montages/capteur-lumiere)
