---
title: Analyseur, tableau de bord, simulateurs
sidebar_position: 17
description: "Ce que montrent vraiment les outils du navigateur pour Jacdac sur la STeaMi : d'où viennent leurs trames, ce qui est mesuré, ce qui est simulé et ce que chacun ne voit pas."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Vittascience KittenBot jacdac -->

# Analyseur, tableau de bord, simulateurs

Plusieurs pages web montrent des modules Jacdac ou des trames : le tableau de bord du wiki, l'éditeur STeaMi Python avec son analyseur et son simulateur, MakeCode, Vittascience. Elles ne regardent pas la même chose. Cette page dit, pour chacune, d'où viennent les trames et ce qu'il ne faut pas en conclure.

<TOCInline toc={toc} />

## D'où viennent les trames

| Outil                                       | Source des trames                                 | Temps                        | Limite                                                                  |
| ------------------------------------------- | ------------------------------------------------- | ---------------------------- | ----------------------------------------------------------------------- |
| Tableau de bord du wiki                     | RAM de la carte, par le [pont USB](./pont-usb.md) | heure d'arrivée dans la page | la forme des trames, les trames fausses, ce que le programme ne lit pas |
| Éditeur STeaMi Python, modules de la carte  | même pont                                         | heure d'arrivée dans la page | comme le tableau de bord                                                |
| Analyseur, échanges en direct               | même pont                                         | aucun, seulement un ordre    | les durées, les silences, les collisions                                |
| Analyseur, capture d'une ligne du programme | broche PB7 échantillonnée par la carte            | mesuré, 0,25 µs par point    | tout ce qui sort de la capture : 12,5 ms au plus, deux passages         |
| Simulateur de STeaMi Python                 | ligne simulée, vraie bibliothèque                 | simulé, signal dessiné       | la forme des trames, l'alimentation, les redémarrages                   |
| Simulateur de MakeCode                      | modules simulés par une page externe              | simulé                       | ne s'exécute plus dès qu'une vraie carte Jacdac est branchée en USB     |
| Simulateur de Vittascience                  | ligne simulée sans aucun module                   | aucun                        | toute réponse d'un module                                               |

Pour un comportement répétable sur une vraie ligne, avec des durées contrôlées, l'outil est l'[émulateur de modules](./emulateur.md), qui n'est pas une page web.

Aucun de ces outils ne remplace un essai sur de vrais modules : voir [Essayer la bibliothèque](./essais.md).

## La table des modules

Le [tableau de bord du wiki](../../software/preparer/tableau-de-bord-jacdac.md) et le panneau des modules branchés de l'éditeur STeaMi Python partagent le même décodeur, [`jacdac-modules.mjs`][modules], dans le paquet `board-connection`. Il ne reçoit que les trames du [pont USB](./pont-usb.md).

Deux règles en découlent :

- un module existe par ses annonces ;
- une valeur n'est connue que si le programme la lit ou l'écrit. Le décodeur ne demande rien aux modules.

### Ce qui est montré par service

| Service              | Ce qui est montré                               |
| -------------------- | ----------------------------------------------- |
| par défaut           | registre `0x101`, la mesure                     |
| relais               | registre `0x001`                                |
| LED (anneau)         | registre `0x002`, les couleurs                  |
| servomoteur          | registre `0x002` (angle), puis `0x001` (moteur) |
| alimentation (Power) | registre `0x181`                                |
| vibreur              | la dernière commande `0x80` du programme        |
| ruban de LED         | la dernière commande `0x81` du programme        |

Le vibreur et le ruban n'ont rien à lire : la table affiche ce que le programme leur a demandé, pas ce qu'ils ont fait.

### Temporisations

| Durée  | Constante           | Effet                                                                                                                     |
| ------ | ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| 2 s    | `ABSENCE_MODULE_MS` | un module sans trame depuis 2 s est retiré (il s'annonce toutes les 500 ms)                                               |
| 500 ms | `TROU_MAX_MS`       | un trou plus long entre deux trames ne compte que pour 500 ms : un programme en pause ne fait pas disparaître les modules |
| 10 s   | `MUTISME_MS`        | le programme a lu des modules puis ne demande plus rien : il est dit muet                                                 |
| 100 ms | `CADENCE_MS`        | la table est publiée 10 fois par seconde au plus                                                                          |
| 30 s   | `DUREE_MS`          | durée gardée par les courbes du tableau de bord                                                                           |
| 1,5 s  | `PATIENCE_MS`       | à la connexion, attente avant de dire qu'aucun programme ne parle aux modules                                             |

Après Ctrl-C, MicroPython continue d'annoncer la carte en arrière-plan. Des trames arrivent donc encore : seule l'absence de demande pendant 10 s fait dire que le programme ne lit plus.

### Pièges de décodage

- Accéléromètre. Les axes sont retournés (`-y`, `x`, `-z`) avant l'affichage, pour donner ceux de la bibliothèque : la puce est tournée sur le module du kit B (fonction `axesDroits()`).
- Événements. Les copies d'un même événement, reconnues à leur compteur, ne comptent qu'une fois. Un compteur d'annonces qui redescend (module redémarré) fait oublier le compteur d'événements. L'événement de changement d'état (`0x04`) est ignoré.
- Module pas encore annoncé. Ses paquets attendent son annonce, 32 au plus.
- Carte sous MakeCode. Un programme MakeCode annonce des services pour la carte elle-même (classes `0x103C4EE5`, `0x12DC1FCA`, `0x1E4B7E66`). La table ne les montre pas comme un module.
- Modules Power. Ils diffusent en permanence des trames qui portent le drapeau de commande. Le décodeur les prenait pour une parole du programme, ce qui empêchait l'état muet. Corrigé dans l'éditeur par [micropython-steami-editor#672](https://github.com/steamicc/micropython-steami-editor/pull/672).

## L'analyseur de STeaMi Python

Le sous-onglet Jacdac de l'analyseur logique a deux modes sur la carte, et un troisième dans le simulateur. Mode d'emploi : [Observer le fil Jacdac](../../software/micropython/outils/steami-python/analyseur/jacdac.md).

### Échanges en direct, sans mesure

Carte connectée et aucune ligne observée, l'analyseur reconstruit les échanges du programme à partir des trames du pont USB ([`echangesReels.mjs`][reels]). Ils ont un ordre et aucun temps : rien n'est mesuré. La liste garde 500 échanges et 50 trames de fond, et se met à jour toutes les 100 ms.

Dès qu'une ligne du programme est observée, la capture mesurée prend leur place.

### Capture mesurée de la ligne {#capture}

« Essayer et observer la ligne N », avec la carte choisie, installe un observateur MicroPython sur la carte ([`observation/carte.mjs`][observateur]) :

| Élément           | Valeur                                                                         |
| ----------------- | ------------------------------------------------------------------------------ |
| Signal lu         | octet bas de `GPIOB->IDR` (`0x48000410`), dont le bit 7 est PB7                |
| Cadence           | 4 MHz : un bit de 1 µs fait 4 points                                           |
| Mécanisme         | TIM17 cadence DMA2 canal 7, jamais en mode circulaire                          |
| Tampon            | `min(50000, gc.mem_free() // 2)` octets, soit 12,5 ms de ligne au plus         |
| Début et fin      | une marque avant la ligne observée lance la capture, une marque après l'arrête |
| Passages capturés | les deux premiers passages par la ligne observée                               |

Les registres ont été éprouvés sur une V1c et une V1b, d'après le fichier.

Conséquences pour qui lit une capture :

- la recherche des modules dure 600 ms, bien plus qu'une capture : l'observateur ouvre le bus Jacdac avant de lancer le programme ;
- la liste des modules part avant chaque capture, lue dans `jacdac._bus` de la bibliothèque du programme ;
- quand la mémoire manque, le tampon est rendu et rien n'est capturé ;
- le premier passage sert souvent à préparer le module : regarder plutôt le second.

**Mesuré** une fois sur une V1c avec le Light Sensor du kit A : une question et sa réponse en 864,5 µs, dont 250,5 µs de silence avant la réponse du module.

La capture est prise sur la broche de la carte qui émet (câblage dans [Émettre et recevoir avec la STeaMi](./steami.md)). Pour mesurer la forme des trames depuis l'autre bout du câble, utiliser le rapport `physical` de l'[émulateur](./emulateur.md).

### Décodage d'une capture

Règles de [`bus/jacdac.mjs`][busjd] :

| Règle                                                          | Valeur                           |
| -------------------------------------------------------------- | -------------------------------- |
| Un niveau bas plus long est une impulsion, de départ ou de fin | 9,6 µs                           |
| Un niveau plus court est un parasite, ignoré                   | 0,3 µs                           |
| Une impulsion plus loin du dernier octet ouvre une autre trame | 40 µs                            |
| Lecture d'un bit                                               | un quart de bit avant son milieu |

Chaque octet est repris sur le front de son bit de départ. Les bits sont lus avant leur milieu parce que la ligne remonte tôt. Une trame est dite juste (entière, contrôle bon), fausse, ou coupée par la fin de la capture.

### Assemblage des échanges

Le même fichier classe chaque trame, mesurée ou simulée : lecture, écriture, commande, événement, ou « fond » (annonce, diffusion, trame sans demande vue, trame fausse ou coupée).

- Une question est rendue « sans réponse » quand la même question est renvoyée, quand la carte a envoyé 4 autres demandes depuis, ou à la fin de la capture.
- Les répétitions d'un événement sont écartées ; les 8 derniers événements de chaque service sont gardés pour les reconnaître.
- L'expéditeur est déduit des drapeaux. Une diffusion à une classe de service porte le drapeau de commande quel que soit son émetteur : les modules Power en envoient.

### Dans le simulateur

Le signal du sous-onglet Jacdac est dessiné à partir des octets, pas mesuré, et les échanges n'ont aucun temps. Une question y est rendue « sans réponse » après 100 ms (`journalJacdac.mjs`).

## Le simulateur de STeaMi Python

Mode d'emploi : [Brancher des modules Jacdac](../../software/micropython/outils/steami-python/simulateur/connecteur-modules/modules-jacdac.md).

### Ce qui est vrai et ce qui est simulé

Le simulateur exécute la vraie bibliothèque `jacdac`, à partir des sources de la release, contre une ligne simulée placée derrière `machine.UART(1)` ([`ligneJacdac.mjs`][ligne]).

| Élément                      | Dans le simulateur                                                                             |
| ---------------------------- | ---------------------------------------------------------------------------------------------- |
| `Bus`, pilotes des modules   | le code de la bibliothèque, inchangé                                                           |
| Port                         | `jacdac_port_stm32wb`, chargé sur toute plate-forme                                            |
| Code natif (`jacdac_native`) | absent : le port prend ses versions Python, `pause()` n'attend pas                             |
| Pont USB (`_jacdac_bridge`)  | absent                                                                                         |
| Ligne                        | la carte relit tout ce qu'elle écrit, TX et RX étant reliés comme sur la carte                 |
| Modules                      | des données (identifiant, services, registres, droit d'écriture) et un comportement facultatif |

La ligne ne connaît aucun type de module. Elle répond à une lecture par un rapport, à une écriture avec accusé par un accusé, et ignore les diffusions.

### Écarts connus avec les vrais modules

| Rythme                                | Simulateur                                 | Kit A, relevé ([Les modules du kit A](./kit-a.md)) | [Émulateur](./emulateur.md)               |
| ------------------------------------- | ------------------------------------------ | -------------------------------------------------- | ----------------------------------------- |
| Période des annonces                  | 500 ms                                     | 523 ms                                             | 523 ms                                    |
| Copies d'un événement                 | 0, 20 et 40 ms                             | 0, 21 et 123 ms                                    | 0, 20 et 120 ms                           |
| Réponse à une lecture ou une écriture | 1 ms après la fin de la trame, à confirmer | 250,5 µs, une mesure ([capture](#capture))         | au moins 2 ms après le dernier octet reçu |

L'écart de 20 ms entre les copies vient de jacdac-c, pas d'une mesure sur le kit (commentaire de `ligneJacdac.mjs`). La première annonce d'un module part 37 ms après son branchement, puis est décalée d'un module à l'autre, jusqu'à 518 ms environ : le fichier donne cet étalement comme mesuré, sans les conditions.

**Supposé** : les modules simulés suivent la norme, pas le firmware des modules KittenBot. Ceux du kit B, du Climate Action Kit et le capteur de pH n'ont pas été comparés aux vrais : le vrai Line Sensor, par exemple, ne répond que 0 ou 100 %. Le simulateur ne reproduit pas :

- la forme des trames ni les collisions ;
- l'alimentation : le servomoteur tourne sans module Power ;
- les redémarrages de modules (voir [Modules qui redémarrent](./redemarrages.md)) ;
- le silence de l'Ultrasonic Sensor ([micropython-steami-lib#866](https://github.com/steamicc/micropython-steami-lib/issues/866), ouverte).

Un programme qui passe dans le simulateur a donc une logique juste, sans rien prouver sur la ligne.

### Choix des modules et identifiants

`modulesJacdac.mjs` décide des modules à brancher d'après les fichiers du programme :

| Le programme                                                 | Modules branchés                     |
| ------------------------------------------------------------ | ------------------------------------ |
| n'importe pas `jacdac`                                       | aucun                                |
| nomme des classes de modules                                 | un module par classe nommée          |
| crée deux objets d'une classe, ou appelle `choose` deux fois | deux modules de ce type, jamais plus |
| ne fait que `devices()`                                      | les six du kit A                     |

Les identifiants sont fixes et croissent avec l'emplacement. La bibliothèque trie les modules par identifiant : l'emplacement donne donc le rang dans `devices()`, le même à chaque lancement. Le kit A occupe 12 emplacements, deux par type. Les extensions en ont 16 autres, dont le premier octet d'identifiant commence à 226. `identify()` fait clignoter le module 2 s.

### Modules ajoutés par des extensions

Hors du kit A, les modules simulés sont des extensions du dépôt [steami-simulator-extensions](https://github.com/steamicc/steami-simulator-extensions) : accéléromètre, Env Sensor, vibreur, relais, servomoteur, ruban, Power, ultrasons, et ceux du Climate Action Kit avec le capteur de pH. Le guide [Créer un module Jacdac](https://github.com/steamicc/steami-simulator-extensions/blob/main/docs/creer-un-module-jacdac.md) construit un capteur d'humidité du sol.

Bornes imposées à une extension (`LIMITES` dans `modulesExternes.mjs`) :

| Borne                 | Valeur  |
| --------------------- | ------- |
| Modules               | 16      |
| Services par module   | 8       |
| Registres par service | 40      |
| Octets par registre   | 236     |
| Numéro de registre    | `0xFFF` |
| Événements en attente | 64      |

Ce que le programme écrit est regroupé pour l'extension en un message toutes les 50 ms au plus. Un registre constant ou en lecture seule ignore l'écriture du programme.

## Le simulateur de MakeCode

Quand un projet utilise une extension Jacdac, un panneau de modules simulés s'ouvre sous la carte. C'est une page externe, celle de jacdac-docs, pas un code de la STeaMi. Avec une carte Jacdac branchée en USB, ce simulateur devient un relais vers la carte et n'exécute plus le programme : comportement de pxt-jacdac, identique sur le micro:bit ([makecode-steami#28](https://github.com/steamicc/makecode-steami/pull/28)).

Le reste est décrit dans [Jacdac sous MakeCode et CODAL](./makecode-codal.md) et, côté utilisateur, dans [Les extensions](../../software/blocs/outils/makecode/extensions.md).

## Vittascience

État lu sur la branche `feat/steami-functional-blocks` de [steamicc/interfaces](https://github.com/steamicc/interfaces). La branche par défaut ne contient rien sur Jacdac. À confirmer : ce qui est en ligne sur vittascience.steami.cc n'a pas été relu.

- Pas de bloc Jacdac. Les seuls blocs qui touchent le connecteur sont ceux de l'UART (RX sur PB7, TX sur PB6). La PR [interfaces#244](https://github.com/steamicc/interfaces/pull/244) le dit : les blocs Jacdac n'en font pas partie.
- La bibliothèque s'installe à l'import. Un programme Python qui importe `jacdac` fait copier la bibliothèque dans `/flash/lib` avant le téléversement : seuls les fichiers absents ou différents partent, et la carte contrôle le sha256 de chacun. Détails dans [De la norme au code](./implementation.md).
- Le simulateur n'a aucun module. Il charge le vrai `jacdac.py` de la bibliothèque embarquée sur un connecteur vide (`simulator/src/steami/jacdac.py`, [interfaces#275](https://github.com/steamicc/interfaces/pull/275)) : ce qui est envoyé n'obtient jamais de réponse. Un programme y tourne donc comme sur une carte sans module branché.
- La bibliothèque embarquée est en retard. L'éditeur fixe la version de la bibliothèque et du firmware qu'il installe (`STEAMI_LIBRARIES_VERSION`). Celle de la branche est antérieure à deux correctifs des redémarrages de modules, [micropython-steami-lib#919](https://github.com/steamicc/micropython-steami-lib/pull/919) et [micropython-steami-lib#920](https://github.com/steamicc/micropython-steami-lib/pull/920), et au pont USB ([micropython-steami-lib#957](https://github.com/steamicc/micropython-steami-lib/pull/957)). Les pages de cette section décrivent une bibliothèque plus récente : voir [Modules qui redémarrent](./redemarrages.md).

## Voir aussi

- [Lire les trames par USB](./pont-usb.md) : le mécanisme commun au tableau de bord, à l'éditeur et à MakeCode.
- [Émulateur de modules](./emulateur.md) : des modules joués par une seconde carte, et la mesure de la forme des trames.
- [Essayer la bibliothèque](./essais.md) : ce que prouve chaque étage d'essais.
- [Tableau de bord Jacdac](../../software/preparer/tableau-de-bord-jacdac.md), [Observer le fil Jacdac](../../software/micropython/outils/steami-python/analyseur/jacdac.md) et [Brancher des modules Jacdac](../../software/micropython/outils/steami-python/simulateur/connecteur-modules/modules-jacdac.md) : les modes d'emploi.

[modules]: https://github.com/steamicc/micropython-steami-editor/blob/main/packages/board-connection/src/jacdac-modules.mjs
[reels]: https://github.com/steamicc/micropython-steami-editor/blob/main/apps/editor/src/carte/echangesReels.mjs
[observateur]: https://github.com/steamicc/micropython-steami-editor/blob/main/apps/editor/src/observation/carte.mjs
[busjd]: https://github.com/steamicc/micropython-steami-editor/blob/main/apps/editor/src/bus/jacdac.mjs
[ligne]: https://github.com/steamicc/micropython-steami-editor/blob/main/apps/editor/src/simulateur/puces/ligneJacdac.mjs
