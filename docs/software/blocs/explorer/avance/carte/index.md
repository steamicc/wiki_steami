---
title: Reconnaître la carte
sidebar_position: 0.5
description: Savoir en blocs si le programme tourne sur une STeaMi V1a, V1b ou V1c, et quelles fonctions elle porte.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Un programme pour toutes les cartes',
texte: 'Le même programme sur V1a, V1b et V1c.',
image: '/img/software/blocs/carte-version-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : V1c en titre, « distance : oui » en bas",
lien: '/docs/software/blocs/explorer/avance/carte/toutes-les-cartes',
ancres: ['un-programme-pour-toutes-les-cartes'],
},
{
titre: 'Les messages',
texte: 'Ce que veulent dire les lignes [STeaMi] de la console.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus',
lien: '/docs/software/blocs/explorer/avance/carte/messages',
ancres: ['les-messages'],
},
];

# Reconnaître la carte

Les trois révisions de la carte STeaMi (V1a, V1b et V1c) n'ont pas tout à fait les mêmes capteurs : la V1c n'a plus le capteur de lumière, de couleur et de gestes, par exemple. Les blocs des capteurs passent par une bibliothèque qui reconnaît la révision et choisit le composant présent sur la carte : un même programme tourne donc sur toutes.

<ChoixEditeur />

Les blocs de la carte sont dans la catégorie <Selon vittascience="Entrées/Sorties › STeaMi" makecode="Avancé › Carte" /> :

<Vittascience>

| Bloc                                                      | Ce qu'il donne ou fait                                                                                                                                                                                            |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[STeaMi] …**, choix **version**                         | le nom de la révision : `V1a`, `V1b` ou `V1c`                                                                                                                                                                     |
| **[STeaMi] …**, choix **révision**                        | le code écrit dans la zone de configuration de la carte, par exemple `131` pour une V1c de série                                                                                                                  |
| **[STeaMi] …**, choix **origine de la version**           | comment la révision a été trouvée (voir [Comment la carte est reconnue](#comment-la-carte-est-reconnue))                                                                                                          |
| **[STeaMi] la carte est une V1c**                         | vrai sur une V1c                                                                                                                                                                                                  |
| **[STeaMi] la carte a la fonction …**                     | vrai si la carte a la fonction choisie (température, distance, boussole, lumière, écran…)                                                                                                                         |
| **[STeaMi] écrire l'état des composants dans la console** | écrit l'état de chaque composant, puis celui de l'écran (voir [Afficher la carte détectée](#afficher-la-carte-détectée))                                                                                          |
| **[Capteur] démarrer …** et **[Capteur] … : prêt**        | dans **Capteurs › STeaMi** : démarre une fonction de la carte ; le second dit si son composant a répondu (voir [La forme commune](/docs/software/blocs/explorer/avance/carte/toutes-les-cartes#la-forme-commune)) |

Le choix **nom** du bloc **[STeaMi] …** donne le nom de la carte : voir [Zone de configuration](/docs/software/blocs/explorer/fichiers/configuration).

</Vittascience>

<MakeCode>

| Bloc                                                      | Ce qu'il donne ou fait                                                                                                   |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **version de la carte**                                   | le nom de la révision : `V1a`, `V1b` ou `V1c`                                                                            |
| **numéro de révision de la carte**                        | le code écrit dans la zone de configuration de la carte, par exemple `131` pour une V1c de série                         |
| **origine de la version de la carte**                     | comment la révision a été trouvée (voir [Comment la carte est reconnue](#comment-la-carte-est-reconnue))                 |
| **la carte est une V1c**                                  | vrai sur une V1c                                                                                                         |
| **la carte a la fonction …**                              | vrai si la carte a la fonction choisie (température, distance, boussole, lumière, écran…)                                |
| **écrire les informations de la carte sur le port série** | écrit l'état de chaque composant, puis celui de l'écran (voir [Afficher la carte détectée](#afficher-la-carte-détectée)) |
| **adresses I2C des composants**                           | la liste des adresses des composants qui répondent, dans un tableau                                                      |

Dans **Capteurs › plus**, **démarrer : …** démarre un capteur, et **… : prêt** dit s'il a répondu (voir [La forme commune](/docs/software/blocs/explorer/avance/carte/toutes-les-cartes#la-forme-commune)). **état : …** dit ce qui ne va pas, et **composant : …** donne le nom du composant utilisé.

Le bloc **nom de la carte** donne le nom enregistré : voir [Zone de configuration](/docs/software/blocs/explorer/fichiers/configuration).

</MakeCode>

<AccueilCartes cartes={cartes} />

## Afficher la carte détectée

Le bloc <Selon vittascience="[STeaMi] écrire l'état des composants dans la console" makecode="écrire les informations de la carte sur le port série" /> écrit dans la console une ligne par composant de la révision reconnue, avec son adresse et son état, puis l'état de l'écran. Ce sont les lignes de `Steami.print_info()` en MicroPython : un composant s'affiche `OK` s'il a répondu, `not responding` s'il ne répond pas, et `not tried` tant qu'aucun bloc ne s'en est servi. La ligne de la révision, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)`, s'écrit une seule fois, au premier bloc qui reconnaît la carte : dès le démarrage de l'écran, quand le programme l'utilise. Le bloc ne la répète pas. Le sens de chaque ligne, avec un exemple complet, est détaillé dans [Afficher la carte détectée](/docs/software/micropython/explorer/avance/carte/detectee), en MicroPython.

## Comment la carte est reconnue

La révision est cherchée une seule fois, au premier bloc qui en a besoin, dans cet ordre :

1. le code de révision enregistré dans la zone de configuration de la carte, s'il existe (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)) ;
2. sinon, les capteurs qui répondent : un BME280 désigne une V1c, un WSEN-HIDS, un WSEN-PADS ou un APDS-9960 une V1a ou une V1b, sans pouvoir les distinguer (la version s'écrit alors `V1a/V1b`).

<Vittascience>

Le choix **origine de la version** du bloc **[STeaMi] …** dit d'où vient la réponse : `config` (zone de configuration), `probe` (capteurs qui répondent), `forced` (révision imposée par le programme) ou `none` (révision inconnue). Le choix **révision** donne le code lu dans la zone de configuration, ou `None` quand il n'y en a pas.

</Vittascience>

<MakeCode>

**origine de la version de la carte** dit d'où vient la réponse : `config` (zone de configuration), `sensors` (capteurs qui répondent) ou `unknown` (révision inconnue). **numéro de révision de la carte** donne le code lu dans la zone de configuration, ou `-1` quand il n'y en a pas.

</MakeCode>

Le détail est dans [Comment la carte est reconnue en MicroPython](/docs/software/micropython/explorer/avance/carte#comment-la-carte-est-reconnue).

## Calibrations

<Vittascience>

Les calibrations enregistrées dans la zone de configuration de la carte (température, accéléromètre, boussole, microphone) sont appliquées d'elles-mêmes : les blocs des capteurs donnent des mesures corrigées, sans rien à ajouter au programme. Le bloc **[Capteur] calibration enregistrée pour le composant …** dit si la zone garde un étalonnage pour un composant, **[Capteur] calibration appliquée au composant …** si le programme l'utilise, et les blocs d'étalonnage de la boussole peuvent écrire le leur dans la zone. Voir [Calibrations des capteurs](/docs/software/blocs/explorer/fichiers/calibrations) et [Calibration](/docs/software/blocs/reference/capteurs#calibration).

</Vittascience>

<MakeCode>

Les calibrations enregistrées dans la zone de configuration de la carte (température, accéléromètre, boussole, microphone) sont appliquées d'elles-mêmes : les blocs des capteurs donnent des mesures corrigées, sans rien à ajouter au programme. Le bloc **… : étalonnage enregistré en service** (Capteurs › plus) dit si un capteur utilise un étalonnage gardé dans la carte. **étalonner la boussole** peut enregistrer le sien. Voir [Calibrations des capteurs](/docs/software/blocs/explorer/fichiers/calibrations) et [Calibration](/docs/software/blocs/reference/capteurs#calibration).

</MakeCode>

## Forcer la release

Aucun bloc n'impose la révision : sur une carte qui n'est pas reconnue, un programme MicroPython le fait avec `Steami.begin("V1c")` (voir [Forcer la release en MicroPython](/docs/software/micropython/explorer/avance/carte/forcer)).

## Utiliser ses propres pilotes

Un programme MicroPython peut aussi créer lui-même le pilote d'un composant, par exemple d'un module branché sur la carte. Les blocs ne le font pas : voir [Utiliser ses propres pilotes](/docs/software/micropython/explorer/avance/carte/pilotes).

## Étapes suivantes

- [Explorer la carte](/docs/software/blocs/explorer) : les blocs de chaque fonction de la carte.
- [Écran](/docs/software/blocs/explorer/ecran) : dessiner sur l'écran rond.
- [Fichiers et réglages](/docs/software/blocs/explorer/fichiers) : le fichier du disque USB et la zone de configuration.

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/avance/carte) et [en Arduino](/docs/software/arduino/explorer/avance/carte).
- [Révisions de la carte](/docs/hardware/revisions) : les différences entre V1a, V1b et V1c.
