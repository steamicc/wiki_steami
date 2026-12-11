---
title: Zone de configuration
sidebar_position: 3
---

# Zone de configuration

La zone de configuration garde les réglages de la carte : son code de révision, son nom et les calibrations des capteurs. Elle se trouve dans le second microcontrôleur de la carte : ni l'installation de MicroPython ni l'effacement des fichiers ne la touchent.

Les blocs de la zone sont dans **Entrées/Sorties › STeaMi** :

| Bloc                                   | Ce qu'il fait                                                                                                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **nom de la carte STeaMi**             | renvoie le nom écrit dans la zone, ou un texte vide quand la zone n'a pas de nom ou que le DAPLink n'a pas de zone de configuration                                            |
| **écrire le nom de la carte STeaMi …** | écrit le nom dans la zone ; le reste de la zone (révision, étalonnages) est gardé                                                                                              |
| **étalonnage enregistré : … ?**        | vrai si la zone garde un étalonnage pour ce capteur : boussole et magnétomètre, accéléromètre, microphone, ou température du BME280, du WSEN-HIDS ou du WSEN-PADS ; faux sinon |

## Lire la configuration

Ce programme écrit dans la console le nom de la carte, puis, pour la boussole, l'accéléromètre et le microphone, si un étalonnage est enregistré. Il ne modifie rien :

<Blocs sample="stockage/lire-configuration" alt="Programme en blocs : au démarrage, écrire dans la console Nom : suivi du nom de la carte STeaMi, puis Boussole :, Accéléromètre : et Micro : suivis de étalonnage enregistré pour la boussole et le magnétomètre, l'accéléromètre et le microphone" />

Sur une carte sans nom ni étalonnage, la console affiche un nom vide et `False` trois fois. **étalonnage enregistré** dit seulement si la zone garde un étalonnage : les blocs des capteurs l'appliquent d'eux-mêmes (voir [Une calibration appliquée sans rien faire](./calibrations.md#une-calibration-appliquée-sans-rien-faire)).

## Modifier la configuration

**écrire le nom de la carte STeaMi** écrit dans la zone de la puce DAPLink : le nom reste après un redémarrage, une mise à jour du programme et une réinstallation de MicroPython. L'écriture efface puis réécrit toute la zone et dure environ une seconde : le bloc se place au démarrage, jamais dans une boucle. Sans zone de configuration (ancien firmware DAPLink), le bloc arrête le programme avec une erreur : voir [Interface USB (DAPLink)](../../reference/daplink/index.md) pour la mise à jour. Dans le simulateur, le bloc n'écrit rien sur une vraie carte.

Les blocs d'étalonnage de la boussole et du magnétomètre écrivent aussi dans la zone, avec le choix **enregistrer sur la carte** (voir [Boussole](../capteurs/boussole.md#enregistrer-la-calibration)). Les autres réglages, comme le code de révision, se modifient en MicroPython : voir [Modifier la configuration](../../micropython/stockage/configuration.md#modifier-la-configuration).
