---
title: 'Les capteurs : classes et composants'
sidebar_position: 1
description: Les blocs des capteurs de la carte STeaMi, rangés par fonction.
---

# Les capteurs : classes et composants

Les blocs des capteurs de la carte sont dans <Selon vittascience="Capteurs › STeaMi" makecode="Capteurs" />. Chacun donne une mesure, à brancher dans un autre bloc : <Selon vittascience="[Écran] afficher la valeur" makecode="afficher la valeur" />, <Selon vittascience="écrire dans la console" makecode="envoyer le texte" />, une condition **si**, un calcul.

<ChoixEditeur />

## Avant de commencer

Une mesure est lue au moment où le bloc s'exécute. Pour suivre une mesure qui change, placer les blocs dans **Répéter indéfiniment**, avec <Selon vittascience="attendre … seconde(s)" makecode="pause … ms" /> pour régler le rythme.

<MakeCode>

Les blocs **quand … dépasse …**, **quand un son dépasse … dB** et **quand la carte est …** surveillent une mesure tout seuls : ils se posent à part, hors de la boucle.

</MakeCode>

## Quel composant répond selon la release

<Vittascience>

Les blocs portent le nom du composant de la carte pour laquelle l'éditeur est ouvert, par exemple **[BME280] humidité** pour une V1c et **[WSEN_HIDS] humidité** pour une V1a ou une V1b (voir [Quel composant pour quelle fonction](/docs/software/blocs/explorer/avance/carte/toutes-les-cartes#quel-composant-pour-quelle-fonction)).

</Vittascience>

<MakeCode>

Les blocs portent le nom de la mesure, le même pour toutes les cartes : **humidité relative (%)**, par exemple. Le bloc **composant : …**, dans **Capteurs › plus**, donne le nom du composant qui répond.

</MakeCode>

Le programme lit le bon capteur sur les trois révisions. Le tableau des composants de chaque révision est dans [Capteurs en MicroPython](../../micropython/reference/capteurs.md#quel-composant-répond-selon-la-release).

[![Photos des deux faces d'une V1c. Face avant : le BME280 mesure la température, l'humidité et la pression ; le VL53L1X, la distance ; l'IMP34DT05 est le microphone. Face arrière : l'ISM330DL mesure le mouvement, le LIS2MDL sert de boussole et le BQ27441 suit la batterie. La V1c n'a pas de capteur de lumière, de couleur ni de gestes.](/img/hardware/reperes/capteurs.webp)](pathname:///img/hardware/reperes/capteurs.webp)

### Reconnaître la carte

Le capteur de lumière, de couleur et de gestes n'existe que sur les V1a et V1b. Lancés sur une V1c, ses blocs renvoient 0 : voir [Reconnaître la carte](../explorer/avance/carte/index.md).

<Vittascience>

Ces blocs n'apparaissent que dans l'éditeur ouvert pour ces révisions.

</Vittascience>

<MakeCode>

Ces blocs sont dans **Capteurs › plus**, quelle que soit la carte.

</MakeCode>

## Les pages par fonction

| Page                                                                  | Blocs                                                                    |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [Mouvement](../explorer/mouvement/index.md)                           | accélération, vitesse angulaire, orientation, carte secouée, chute libre |
| [Boussole](../explorer/mouvement/boussole/index.md)                   | cap, direction, champ magnétique, étalonnage                             |
| [Distance](../explorer/distance/index.md)                             | distance, objet proche                                                   |
| [Température, humidité, pression](../explorer/environnement/index.md) | température, humidité, pression et altitude, point de rosée              |
| [Lumière, couleur et gestes](../explorer/lumiere/index.md)            | lumière ambiante, couleur, geste (V1a et V1b)                            |
| [Batterie](../explorer/batterie/index.md)                             | charge, tension, courant, capacité, santé, temps restant, en charge      |
| [Microphone](../explorer/son/microphone/index.md)                     | niveau sonore, son fort, fréquence, durée de mesure, échantillons        |

## Calibration

Les calibrations enregistrées dans la carte (température, accéléromètre, boussole) sont appliquées sans rien faire. La boussole a ses propres blocs d'étalonnage : voir [Boussole](/docs/software/blocs/explorer/mouvement/boussole/a-plat#calibration). L'activité [Calibrer les capteurs](../parcours/calibrer/index.md) explique la démarche capteur par capteur, pour la classe.

## Aller plus loin : les pilotes

Chaque composant a aussi son pilote dans la bibliothèque MicroPython, inclus dans le firmware, sauf ceux des composants propres aux V1a et V1b, qui s'installent à part. Il donne accès à tout ce que le composant sait faire : modes de mesure, filtres, réglages. Les pilotes n'ont pas de bloc : voir [Aller plus loin : les pilotes](../../micropython/reference/capteurs.md#aller-plus-loin--les-pilotes), et la section « Avec le pilote » en bas de chaque page.

## Les capteurs Grove

<Vittascience>

Les autres sous-catégories de **Capteurs** (Gaz, Météo, Son et lumière, Distance et mouvement) lisent des modules à brancher sur la carte, par exemple un capteur de CO2 SCD30 ou un capteur d'humidité du sol. Ces blocs ne sont pas décrits dans ce wiki.

</Vittascience>

<MakeCode>

MakeCode n'a pas de blocs pour les modules Grove. Un module simple, comme un bouton ou un potentiomètre, se lit avec les blocs de **Broches** ; les modules Jacdac ont leurs [extensions](/docs/software/blocs/outils/makecode/extensions).

</MakeCode>

## Voir aussi

- La même page [en MicroPython](../../micropython/reference/capteurs.md) et [en Arduino](../../arduino/reference/capteurs.md).
