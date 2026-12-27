---
title: Zone de configuration
sidebar_position: 3
description: 'Lire et modifier les réglages que la carte garde en mémoire.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Zone de configuration

![Un personnage pose près de sa fiche d'identité ; un autre ferme un petit coffre avec un cadenas](/img/software/explorer/fichiers-configuration-banniere.webp)

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

La zone de configuration est une page de 1 Ko de la flash interne du STM32F103, le second microcontrôleur de la carte, entre le bootloader et le firmware du DAPLink. Elle garde, au format JSON :

- le code de révision de la carte, qui dit si c'est une V1a, une V1b ou une V1c (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)) ;
- le nom de la carte ;
- les [calibrations des capteurs](./calibrations.md) ;
- un compteur de démarrages.

Le détail du format est donné dans [DAPLink : Format JSON de la config zone](../../../reference/daplink/api-micropython.md#format-json-de-la-config-zone). Les bibliothèques [MicroPython](../../../micropython/explorer/fichiers/configuration.md) et Arduino lisent les mêmes clés : une calibration faite avec l'une sert à l'autre. Pilote : bibliothèque STeaMi, classe `SteamiConfig`.

## Lire la configuration

`Steami.config()` renvoie la configuration de la carte, lue au premier appel comme en MicroPython, ou `nullptr` si le firmware DAPLink n'a pas de zone de configuration (les anciens firmwares) ou si la zone est illisible. D'après la documentation de la bibliothèque, elle marche aussi quand la release a été forcée (à confirmer sur la carte). Ce programme ne modifie rien :

```cpp file=.external/arduino-steami-sample/examples/stockage/lire-configuration/lire-configuration.ino

```

<EssayerExemple id="stockage/lire-configuration" source="sample" />

### Essayer la lecture

1. Téléverser le croquis et regarder le moniteur série : il écrit par exemple `Nom de la carte : STeaMi-01`, `Code de révision : 131` et `Release : V1c - trouvée par : config`. S'il reste vide, appuyer sur le bouton **Reset**.
2. Comparer la release affichée avec celle de la carte : voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version).
3. Débrancher la carte, la rebrancher, puis appuyer sur **Reset** : les valeurs sont les mêmes. La zone les garde sans alimentation, et un téléversement ne l'efface pas.

### Ce que disent les valeurs

`boardName()` et `boardRevision()` renvoient `false` quand la zone ne contient pas cette valeur. `Steami.origin()` vaut `SteamiOrigin::CONFIG` quand la release vient du code de révision, `SteamiOrigin::PROBE` quand elle a été reconnue à ses capteurs, `SteamiOrigin::NONE` quand la release est inconnue, et `SteamiOrigin::FORCED_RUNTIME` ou `SteamiOrigin::FORCED_DEFINE` quand elle a été forcée (voir [Comment la carte est reconnue](../avance/carte/index.md#comment-la-carte-est-reconnue)).

### Afficher toute la zone

L'exemple **STeaMi → STEAMI_CONFIG → show_config** affiche toute la zone : révision décodée, nom, calibrations et compteur de démarrages. Il ne modifie rien. Ce programme crée lui-même le pont et la configuration (`SteamiConfig config(bridge)`) ; sans la classe `Steami`, il faut appeler `bridge.hasConfigZone()` avant `load()` sur une carte dont le DAPLink est ancien : sur ces firmwares, les commandes de la zone de configuration bloquent le pont. `Steami.config()` fait ce test.

## Modifier la configuration

:::danger

`save()` efface toute la zone de configuration, puis y écrit la copie que le programme a en mémoire : révision, nom, calibrations et compteur de démarrages. Avant un `save()` :

- lancer d'abord le programme de [lecture](#lire-la-configuration), ou **show_config**, et noter ce qu'il affiche. `Steami.config()` renvoie `nullptr` quand le texte lu est coupé ou illisible, et les programmes de cette page s'arrêtent alors avant `save()`. Mais une lecture qui échoue dès le début ressemble à une zone vide, et `save()` effacerait les calibrations : ces programmes relisent donc la zone jusqu'à trois fois quand elle paraît vide. Si le programme de lecture n'affiche ni nom ni code de révision sur une carte qui en a, appuyer sur **Reset** et relire avant d'écrire ;
- ne pas interrompre le programme (bouton **Reset**, câble USB, téléversement) pendant `save()` : entre l'effacement et l'écriture, la zone est vide.

:::

[![Lire la zone dans la copie du programme ; changer le nom dans la copie seule ; enregistrer : toute la zone est effacée, puis réécrite avec la copie. Ne pas débrancher pendant l'enregistrement](/img/diagrams/fichiers-configuration.svg)](pathname:///img/diagrams/fichiers-configuration.svg)

`setBoardRevision()`, `setBoardName()` et les autres méthodes `set…` ne changent que la copie en mémoire ; `save()` l'écrit dans la zone et renvoie `false` si l'écriture échoue. Ce programme corrige le code de révision et le nom de la carte. Le code dépend de la release : reconnaître d'abord la carte avec [Identifier sa version](/docs/hardware/revisions#identifier-sa-version), puis prendre le programme de son onglet. Un code faux fait prendre la carte pour une autre release : sur une V1a ou une V1b enregistrée en `131`, `SteamiTemperature` cherche le BME280 de la V1c et ne mesure plus rien.

<ReleaseTabs>
<Release releases="v1a">

```cpp file=.external/arduino-steami-sample/examples/stockage/modifier-configuration-v1a/modifier-configuration-v1a.ino

```

<EssayerExemple id="stockage/modifier-configuration-v1a" source="sample" confirmation="Réécrit toute la zone de configuration : code de révision 111 (V1a) et nom STeaMi-07" />

Au démarrage suivant, `Steami.begin()` affiche `[STeaMi] Board V1a (read from the board config, revision 111)`.

</Release>
<Release releases="v1b">

```cpp file=.external/arduino-steami-sample/examples/stockage/modifier-configuration-v1b/modifier-configuration-v1b.ino

```

<EssayerExemple id="stockage/modifier-configuration-v1b" source="sample" confirmation="Réécrit toute la zone de configuration : code de révision 121 (V1b) et nom STeaMi-07" />

Au démarrage suivant, `Steami.begin()` affiche `[STeaMi] Board V1b (read from the board config, revision 121)`.

</Release>
<Release releases="v1c">

```cpp file=.external/arduino-steami-sample/examples/stockage/modifier-configuration-v1c/modifier-configuration-v1c.ino

```

<EssayerExemple id="stockage/modifier-configuration-v1c" source="sample" confirmation="Réécrit toute la zone de configuration : code de révision 131 (V1c de série ; un prototype a le code 130) et nom STeaMi-07" />

Au démarrage suivant, `Steami.begin()` affiche `[STeaMi] Board V1c (read from the board config, revision 131)`.

</Release>
</ReleaseTabs>

### Essayer l'écriture

1. Téléverser [show_config](../../reference/exemples/steami-config/lecture.md#show_config) et noter tout ce qu'il affiche, en particulier le nom et le code de révision. Si le code finit par `0`, la carte est un prototype : ne pas téléverser le croquis tel quel, il changerait ce code.
2. Choisir l'onglet de la carte, puis téléverser le croquis. Le moniteur série écrit `Avant :` suivi du code actuel, si la zone en a un, puis `Enregistré`. Ne toucher ni à la carte ni au câble avant ce dernier mot. Le message `La zone est vide : aucun réglage à garder` n'arrête pas le croquis : il écrit quand même.
3. Téléverser de nouveau **show_config** : le nom est maintenant `STeaMi-07`, et les calibrations sont toujours là. Ne pas laisser le croquis d'écriture sur la carte : il réécrirait la zone à chaque démarrage.
4. Remettre l'ancien nom : dans une copie du croquis, remplacer `"STeaMi-07"` par le nom noté, puis la téléverser. Si la carte n'avait pas de nom, écrire `config->clearBoardName();` à la place de cette ligne. Finir par **show_config**.

### Le code de révision

Ces programmes écrivent le code d'une carte de série. Un prototype a son propre code (`110`, `120` ou `130`, dans le même tableau). Le code de révision s'écrit une seule fois, par exemple par l'enseignant.

Les autres méthodes de `SteamiConfig` (calibrations, compteur de démarrages) sont listées dans [DAPLink : SteamiConfig](../../../reference/daplink/api-micropython.md#steamiconfig).

## Quand l'enregistrement échoue

`save()` fait d'abord les vérifications qui ne touchent pas la zone : la présence de la zone sur le firmware DAPLink, et la taille du texte JSON, qui doit rester sous 1024 octets. Elle efface ensuite la zone, puis l'écrit. En cas d'échec, elle renvoie `false` : les bibliothèques Arduino n'utilisent pas d'exceptions. `lastSaveError()` dit alors pourquoi, avec une valeur de `SteamiConfig::SaveError`, et `SteamiConfig::saveErrorText()` la traduit en une phrase en anglais :

| `lastSaveError()`                         | Texte de `saveErrorText()`                                              | État de la zone              |
| ----------------------------------------- | ----------------------------------------------------------------------- | ---------------------------- |
| `SteamiConfig::SaveError::NO_CONFIG_ZONE` | `no DAPLink config zone, nothing written`                               | pas touchée                  |
| `SteamiConfig::SaveError::TOO_LARGE`      | `the settings do not fit in the config zone, nothing written`           | pas touchée                  |
| `SteamiConfig::SaveError::ERASE_FAILED`   | `the erase of the config zone failed, the zone may be partly erased`    | peut-être effacée en partie  |
| `SteamiConfig::SaveError::WRITE_FAILED`   | `the write failed after the erase, the config zone is empty or partial` | vide, ou un texte JSON coupé |

`SteamiConfig::saveErrorMayHaveEmptiedZone()` renvoie `true` pour les deux dernières : le code de révision, le nom et les calibrations enregistrés peuvent alors être perdus. La copie en mémoire les garde encore : appeler de nouveau `save()` avant la fin du programme peut les réécrire. Ce programme essaie jusqu'à trois fois, et s'arrête dès que la zone n'a pas été touchée.

```cpp file=.external/arduino-steami-sample/examples/stockage/echec-enregistrement/echec-enregistrement.ino

```

<EssayerExemple id="stockage/echec-enregistrement" source="sample" confirmation="Réécrit toute la zone de configuration : nom STeaMi-07" />

Sur une carte en état de marche, ce croquis écrit `Enregistré` dès le premier essai, et la carte s'appelle `STeaMi-07`. Ne pas chercher à provoquer un échec en débranchant la carte : la zone resterait vide. Le croquis réécrit la zone à chaque démarrage : en téléverser un autre ensuite. Pour remettre l'ancien nom, voir [Essayer l'écriture](#essayer-lécriture).

Deux précautions évitent d'écrire par-dessus une zone mal lue :

- `load()` relit la zone et renvoie `false` quand elle ne contient pas un objet JSON valide. Contrairement au `load_strict()` de MicroPython, qui garde la copie en mémoire telle qu'elle était, `load()` la vide dans ce cas : un `save()` effacerait ensuite tous les réglages. Une zone vide donne une configuration vide, avec `true`.
- `isEmpty()` renvoie `true` quand la copie en mémoire n'a aucune valeur : une zone vide, mais aussi une lecture ratée. La tester avant un `save()`, et relire la zone si elle paraît vide sur une carte qui a des réglages.
