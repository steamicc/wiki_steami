---
title: Zone de configuration
sidebar_position: 3
description: 'Lire et modifier les réglages que la carte garde en mémoire.'
---

# Zone de configuration

![Un personnage pose près de sa fiche d'identité ; un autre ferme un petit coffre avec un cadenas](/img/software/explorer/fichiers-configuration-banniere.webp)

La zone de configuration garde les réglages de la carte : son code de révision, son nom et les calibrations des capteurs. Elle se trouve dans le second microcontrôleur de la carte : ni un nouveau programme, ni l'installation de MicroPython, ni l'effacement des fichiers ne la touchent.

<Vittascience>

Les blocs de la zone sont dans **Entrées/Sorties › STeaMi**, sauf le dernier, dans **Capteurs › STeaMi** :

| Bloc                                                      | Ce qu'il fait                                                                                                                                                                                                     |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[STeaMi] …**, choix **nom**                             | renvoie le nom écrit dans la zone, ou un texte vide quand la zone n'a pas de nom ou que le DAPLink n'a pas de zone de configuration                                                                               |
| **[STeaMi] enregistrer le nom …**                         | écrit le nom dans la zone ; le reste de la zone (révision, étalonnages) est gardé                                                                                                                                 |
| **[Capteur] calibration enregistrée pour le composant …** | vrai si la zone garde un étalonnage pour ce composant : LIS2MDL (boussole et magnétomètre), ISM330DL (accéléromètre), IMP34DT05 (microphone), ou température du BME280, du WSEN-HIDS ou du WSEN-PADS ; faux sinon |

</Vittascience>

<MakeCode>

| Bloc                                     | Catégorie       | Ce qu'il fait                                                                                                                           |
| ---------------------------------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **nom de la carte**                      | Avancé › Carte  | donne le nom écrit dans la zone, ou un texte vide quand la zone n'a pas de nom ou que le DAPLink n'a pas de zone de configuration       |
| **nommer la carte …**                    | Avancé › Carte  | écrit le nom dans la zone ; le reste de la zone (révision, étalonnages) est gardé                                                       |
| **… : étalonnage enregistré en service** | Capteurs › plus | vrai si le capteur choisi (magnétomètre, accéléromètre, microphone, thermomètre…) utilise un étalonnage gardé dans la zone ; faux sinon |

</MakeCode>

## Lire la configuration

Ce programme écrit dans la console le nom de la carte, puis, pour la boussole, l'accéléromètre et le microphone, si un étalonnage est enregistré. Il ne modifie rien :

<Blocs sample="stockage/lire-configuration" alt="Programme en blocs : au démarrage, écrire dans la console Nom : suivi du nom de la carte STeaMi, puis Boussole :, Accéléromètre : et Micro :, suivis de vrai ou faux selon qu'un étalonnage est enregistré pour ce capteur" />

### Essayer la lecture

<Vittascience>

1. Lancer le programme : la console écrit quatre lignes, par exemple `Nom : STeaMi-01`, `Boussole : True`, `Accéléromètre : False` et `Micro : False`.
2. Repérer les lignes `False` : la carte ne garde pas d'étalonnage pour ces capteurs.
3. Débrancher la carte, la rebrancher, puis relancer le programme : les valeurs sont les mêmes. La zone les garde sans alimentation.

</Vittascience>

<MakeCode>

1. Lancer le programme : la console écrit quatre lignes, par exemple `Nom : STeaMi-01`, `Boussole : true`, `Accéléromètre : false` et `Micro : false`.
2. Repérer les lignes `false` : la carte ne garde pas d'étalonnage pour ces capteurs.
3. Débrancher la carte, la rebrancher, puis relancer le programme : les valeurs sont les mêmes. La zone les garde sans alimentation.

</MakeCode>

### Ce que disent les valeurs

Sur une carte sans nom ni étalonnage, la console affiche un nom vide, et la réponse « faux » trois fois. <Selon vittascience="calibration enregistrée" makecode="étalonnage enregistré en service" /> ne donne pas la correction : les blocs des capteurs l'appliquent d'eux-mêmes (voir [Une calibration appliquée sans rien faire](./calibrations.md#une-calibration-appliquée-sans-rien-faire)).

## Modifier la configuration

[![Lire la zone dans la copie du programme ; changer le nom dans la copie seule ; enregistrer : toute la zone est effacée, puis réécrite avec la copie. Ne pas débrancher pendant l'enregistrement](/img/diagrams/fichiers-configuration.svg)](pathname:///img/diagrams/fichiers-configuration.svg)

<Vittascience>

**[STeaMi] enregistrer le nom** écrit dans la zone de la puce DAPLink : le nom reste après un redémarrage, une mise à jour du programme et une réinstallation de MicroPython. L'écriture efface puis réécrit toute la zone et dure environ une seconde : le bloc se place au démarrage, jamais dans une boucle. Sans zone de configuration (ancien firmware DAPLink), le bloc arrête le programme avec une erreur : voir [Interface USB (DAPLink)](../../../reference/daplink/index.md) pour la mise à jour. Dans le simulateur, le bloc n'écrit rien sur une vraie carte.

</Vittascience>

<MakeCode>

**nommer la carte …** écrit dans la zone de la puce DAPLink : le nom reste après un redémarrage et après l'envoi d'un autre programme. L'écriture efface puis réécrit toute la zone et dure environ une seconde : le bloc se place dans **au démarrage**, jamais dans une boucle. Sans zone de configuration (ancien firmware DAPLink), le bloc ne fait rien, sans message : relire **nom de la carte** pour vérifier, et voir [Interface USB (DAPLink)](../../../reference/daplink/index.md) pour la mise à jour. Dans le simulateur, le bloc n'écrit rien sur une vraie carte.

</MakeCode>

Avant de changer le nom, lancer le programme de [lecture](#lire-la-configuration) et noter l'ancien : pour le remettre, l'enregistrer de nouveau avec le même bloc. Ne pas débrancher la carte pendant l'écriture : la zone resterait vide.

L'étalonnage de la boussole s'écrit aussi dans la zone, avec le choix <Selon vittascience="enregistrer dans la carte" makecode="et enregistrer" /> (voir [Boussole](/docs/software/blocs/explorer/mouvement/boussole/a-plat#enregistrer-la-calibration)). Les autres réglages, comme le code de révision, se modifient en MicroPython : voir [Modifier la configuration](../../../micropython/explorer/fichiers/configuration.md#modifier-la-configuration).
