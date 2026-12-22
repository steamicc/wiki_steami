---
title: Reconnaître la carte
sidebar_position: 0.5
description: Savoir en blocs si le programme tourne sur une STeaMi V1a, V1b ou V1c, et quelles fonctions elle porte.
---

# Reconnaître la carte

Les trois révisions de la carte STeaMi (V1a, V1b et V1c) n'ont pas tout à fait les mêmes capteurs : la V1c n'a plus le capteur de lumière, de couleur et de gestes, par exemple. Les blocs des capteurs passent par le paquet `steami` de MicroPython, qui reconnaît la révision et choisit le composant présent sur la carte : un même programme tourne donc sur toutes. Les blocs de la carte sont dans la catégorie **Entrées/Sorties › STeaMi** :

| Bloc                                                      | Ce qu'il donne ou fait                                                                                                                                |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[STeaMi] …**, choix **version**                         | le nom de la révision : `V1a`, `V1b` ou `V1c`                                                                                                         |
| **[STeaMi] …**, choix **révision**                        | le code écrit dans la zone de configuration de la carte, par exemple `131` pour une V1c de série                                                      |
| **[STeaMi] …**, choix **origine de la version**           | comment la révision a été trouvée (voir [Comment la carte est reconnue](#comment-la-carte-est-reconnue))                                              |
| **[STeaMi] la carte est une V1c**                         | vrai sur une V1c                                                                                                                                      |
| **[STeaMi] la carte a la fonction …**                     | vrai si la carte a la fonction choisie (température, distance, boussole, lumière, écran…)                                                             |
| **[STeaMi] écrire l'état des composants dans la console** | écrit l'état de chaque composant, puis celui de l'écran (voir [Afficher la carte détectée](#afficher-la-carte-détectée))                              |
| **[Capteur] démarrer …** et **[Capteur] … : prêt**        | dans **Capteurs › STeaMi** : démarre une fonction de la carte ; le second dit si son composant a répondu (voir [La forme commune](#la-forme-commune)) |

Le choix **nom** du bloc **[STeaMi] …** donne le nom de la carte : voir [Zone de configuration](../fichiers/configuration.md).

## Afficher la carte détectée

Le bloc **[STeaMi] écrire l'état des composants dans la console** écrit une ligne par composant de la révision reconnue, avec son adresse et son état, puis l'état de l'écran. Ce sont les lignes de `Steami.print_info()` en MicroPython : un composant s'affiche `OK` s'il a répondu, `not responding` s'il ne répond pas, et `not tried` tant qu'aucun bloc ne s'en est servi. La ligne de la révision, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)`, s'écrit une seule fois, au premier bloc qui reconnaît la carte : dès le démarrage du programme quand il utilise un bloc d'écran, puisque l'écran se démarre à l'initialisation. Le bloc ne la répète pas. Le sens de chaque ligne, avec un exemple complet, est détaillé dans [Afficher la carte détectée en MicroPython](../../../micropython/explorer/avance/carte.md#afficher-la-carte-détectée).

## Comment la carte est reconnue

La révision est cherchée une seule fois, au premier bloc qui en a besoin, dans cet ordre :

1. le code de révision enregistré dans la zone de configuration de la carte, s'il existe (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)) ;
2. sinon, les capteurs qui répondent : un BME280 désigne une V1c, un WSEN-HIDS, un WSEN-PADS ou un APDS-9960 une V1a ou une V1b, sans pouvoir les distinguer (la version s'écrit alors `V1a/V1b`).

Le choix **origine de la version** du bloc **[STeaMi] …** dit d'où vient la réponse : `config` (zone de configuration), `probe` (capteurs qui répondent), `forced` (révision imposée par le programme) ou `none` (révision inconnue). Le choix **révision** donne le code lu dans la zone de configuration, ou `None` quand il n'y en a pas.

Le détail est dans [Comment la carte est reconnue en MicroPython](../../../micropython/explorer/avance/carte.md#comment-la-carte-est-reconnue).

## Un programme pour toutes les cartes

Ce programme écrit la révision dans la console et sur l'écran, puis dit si la carte mesure la distance :

<Blocs sample="carte/version" alt="Programme en blocs : au démarrage, effacer l'écran, écrire la version de la carte dans la console, afficher la version en titre, si la carte a la fonction distance, afficher le sous-titre « distance : oui », sinon « distance : non », actualiser l'écran" />

Sur une V1c, la console écrit la ligne `[STeaMi] Board V1c (…)`, au démarrage de l'écran, puis `V1c`, et l'écran montre :

![Écran rond de 240 pixels d'une V1c : V1c en titre, « distance : oui » en bas](/img/software/blocs/carte-version-v1c.webp)

### La forme commune

Un bloc de capteur démarre de lui-même sa fonction à sa première lecture. **[Capteur] démarrer …** la démarre à l'avance, et **[Capteur] … : prêt** la démarre aussi, puis renvoie vrai si son composant a répondu, faux sinon : un programme peut ainsi tester une fonction avant de s'en servir. Ces deux blocs correspondent à `begin()` des classes MicroPython (voir [La forme commune en MicroPython](../../../micropython/explorer/avance/carte.md#la-forme-commune)).

### Quel composant pour quelle fonction

Les blocs des capteurs affichent le nom du composant de la carte pour laquelle l'éditeur est ouvert : **[BME280] humidité** pour une V1c, **[WSEN_HIDS] humidité** pour une V1a ou une V1b. L'éditeur s'ouvre pour une V1c ; pour une V1a ou une V1b, ouvrir [l'éditeur pour une V1a](https://vittascience.steami.cc/steami/?board=v1a) ou [pour une V1b](https://vittascience.steami.cc/steami/?board=v1b). Les blocs du capteur de lumière, de couleur et de gestes (**[APDS9960] …**) n'apparaissent que pour ces deux révisions. Le programme, lui, ne dépend pas de ce choix : le même bloc lit le bon capteur sur les trois révisions. Le tableau des composants utilisés pour chaque fonction et chaque révision est dans [Quel composant pour quelle fonction](../../../micropython/explorer/avance/carte.md#quel-composant-pour-quelle-fonction), en MicroPython.

### Quand une fonction manque

Un bloc de capteur absent de la carte n'arrête pas le programme : il renvoie 0, et la console l'explique une fois, en anglais. Un programme écrit pour une V1a ou une V1b avec le bloc **[APDS9960] lumière ambiante** écrit, lancé sur une V1c :

```text
[STeaMi] Light: this STeaMi is a V1c, it has no light sensor (APDS-9960 is on V1a/V1b only). read() will return 0. (E20)
```

Pour ne pas afficher ce 0 comme une vraie mesure, tester d'abord **[STeaMi] la carte a la fonction lumière**.

### Aller plus loin : les drivers partagés

Les blocs couvrent l'usage courant de chaque capteur. Une mesure ou un réglage qu'ils n'offrent pas, comme la plage de mesure du gyroscope, passe par le pilote du composant, en MicroPython : voir [Aller plus loin : les drivers partagés](../../../micropython/explorer/avance/carte.md#aller-plus-loin--les-drivers-partagés).

## Calibrations

Les calibrations enregistrées dans la zone de configuration de la carte (température, accéléromètre, boussole, microphone) sont appliquées d'elles-mêmes : les blocs des capteurs donnent des mesures corrigées, sans rien à ajouter au programme. Le bloc **[Capteur] calibration enregistrée pour le composant …** dit si la zone garde un étalonnage pour un composant, **[Capteur] calibration appliquée au composant …** si le programme l'utilise, et les blocs d'étalonnage de la boussole peuvent écrire le leur dans la zone. Voir [Les calibrations des capteurs](../fichiers/calibrations.md) et [Calibration](../../reference/capteurs.md#calibration).

## Forcer la release

Aucun bloc n'impose la révision : sur une carte qui n'est pas reconnue, un programme MicroPython le fait avec `Steami.begin("V1c")` (voir [Forcer la release en MicroPython](../../../micropython/explorer/avance/carte.md#forcer-la-release)).

## Utiliser ses propres drivers

Un programme MicroPython peut aussi créer lui-même le pilote d'un composant, par exemple d'un module branché sur la carte. Les blocs ne le font pas : voir [Utiliser ses propres drivers](../../../micropython/explorer/avance/carte.md#utiliser-ses-propres-drivers).

## Les messages

Les blocs écrivent dans la console les mêmes messages que les programmes MicroPython, en anglais, une fois chacun : une ligne qui commence par `[STeaMi]` et finit par un code, comme `E10` quand un composant ne répond pas ou `E20` quand la fonction n'existe pas sur cette révision (voir [Quand une fonction manque](#quand-une-fonction-manque)). La liste des codes, leur cause et ce qu'il faut faire sont dans [Les messages en MicroPython](../../../micropython/explorer/avance/carte.md#les-messages).

### Corriger le code de révision

Aucun bloc n'écrit le code de révision : il se corrige en MicroPython, une seule fois, par exemple par l'enseignant (voir [Modifier la configuration](../../../micropython/explorer/fichiers/configuration.md#modifier-la-configuration)).

## Étapes suivantes

- [Explorer la carte](../index.md) : les blocs de chaque fonction de la carte.
- [Écran](../ecran/index.md) : dessiner sur l'écran rond.
- [Fichiers et réglages](../fichiers/index.md) : le fichier du disque USB et la zone de configuration.

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/avance/carte.md) et [en Arduino](../../../arduino/explorer/avance/carte.md).
- [Reconnaître la carte en MicroPython](../../../micropython/explorer/avance/carte.md) : ce que fait `Steami` et comment la carte est détectée.
- [Révisions de la carte](../../../../hardware/revisions.md) : les différences entre V1a, V1b et V1c.
