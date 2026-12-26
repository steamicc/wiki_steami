---
title: Zone de configuration
sidebar_position: 3
description: 'Lire et modifier les réglages que la carte garde en mémoire.'
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Zone de configuration

![Un personnage pose près de sa fiche d'identité ; un autre ferme un petit coffre avec un cadenas](/img/software/explorer/fichiers-configuration-banniere.webp)

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

La zone de configuration est une page de 1 Ko de la flash interne du STM32F103, entre le bootloader et le firmware du DAPLink. Elle garde, au format JSON :

- le code de révision de la carte (`rev`), qui dit si c'est une V1a, une V1b ou une V1c (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)) ;
- le nom de la carte (`name`) ;
- les [calibrations des capteurs](./calibrations.md) (`tc`, `cm`, `ca`, `mi`) ;
- un compteur de démarrages (`bc`).

Le détail du format est donné dans [DAPLink : Format JSON de la config zone](../../../reference/daplink/api-micropython.md#format-json-de-la-config-zone). Les bibliothèques MicroPython et [Arduino](../../../arduino/explorer/avance/carte/index.md#calibrations) lisent les mêmes clés : une calibration faite avec l'une sert à l'autre.

## Lire la configuration

`Steami.config()` renvoie la configuration de la carte, chargée au premier appel, ou `None` si le firmware DAPLink n'a pas de zone de configuration (les anciens firmwares) ou si la zone est illisible. Ce programme ne modifie rien :

```python file=.external/micropython-steami-sample/examples/stockage/lire-configuration/main.py

```

**Dossier** : <LienSample id="stockage/lire-configuration" />.

### Essayer la lecture

1. Lancer le programme. Après la ligne `[STeaMi] Board …` de `Steami.begin()`, la console écrit trois lignes, par exemple `Nom de la carte : STeaMi-01`, `Code de révision : 131` et `Release : V1c - trouvée par : config`.
2. Comparer la release affichée avec celle de la carte : voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version).
3. Débrancher la carte, la rebrancher, puis relancer le programme : les valeurs sont les mêmes. La zone les garde sans alimentation.

### Ce que disent les valeurs

`board_name` et `board_revision` valent `None` quand la zone ne contient pas ces valeurs. `Steami.origin()` vaut `config` quand la release vient du code de révision, `probe` quand elle a été reconnue à ses capteurs (voir le [README de `steami`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/README.md#release)).

### Afficher toute la zone

L'exemple [`show_config.py`](../../reference/exemples/steami-config/lecture.md#show_config) de `steami_config` affiche toute la zone : révision décodée, nom, calibrations, compteur de démarrages et contenu brut. Il ne modifie rien :

```python file=.external/micropython-steami-lib/lib/steami_config/examples/show_config.py

```

Ce programme crée lui-même le pont et la configuration : `SteamiConfig(DaplinkBridge(I2C("I2CINT")))`. Sans la couche `steami`, appeler `bridge.has_config_zone()` avant `load()` sur une carte dont le DAPLink est ancien : sur ces firmwares, les commandes de la zone de configuration bloquent le pont (voir [DaplinkBridge](../../../reference/daplink/api-micropython.md#daplinkbridge)). `Steami.config()` fait ce test.

## Modifier la configuration

:::danger

`save()` efface toute la zone de configuration, puis y écrit la copie que le programme a en mémoire : révision, nom, calibrations et compteur de démarrages. Avant un `save()` :

- lancer d'abord `show_config.py` et noter ce qu'il affiche. Une lecture ratée ressemble à une zone vide : `save()` effacerait alors les calibrations. Les programmes de cette page relisent donc la zone avec `load_strict()`, jusqu'à trois fois si elle paraît vide, et s'arrêtent avant `save()` quand elle est invalide ou qu'elle paraît vide alors que la carte y avait lu des réglages au démarrage. Une zone réellement vide est écrite : il n'y a rien à perdre (voir [Quand l'enregistrement échoue](#quand-lenregistrement-échoue)) ;
- ne pas interrompre le programme (bouton **Reset**, câble USB, **Arrêter**) pendant `save()` : entre l'effacement et l'écriture, la zone est vide.

:::

[![Lire la zone dans la copie du programme ; changer le nom dans la copie seule ; enregistrer : toute la zone est effacée, puis réécrite avec la copie. Ne pas débrancher pendant l'enregistrement](/img/diagrams/fichiers-configuration.svg)](pathname:///img/diagrams/fichiers-configuration.svg)

Les méthodes `set_…` et les affectations comme `config.board_name = "…"` ne changent que la copie en mémoire ; `save()` l'écrit dans la zone. Ce programme corrige le code de révision et le nom de la carte. Le code dépend de la release : reconnaître d'abord la carte avec [Identifier sa version](/docs/hardware/revisions#identifier-sa-version), puis prendre le programme de son onglet. Un code faux fait prendre la carte pour une autre release : sur une V1a ou une V1b enregistrée en `131`, `Temperature()` cherche le BME280 de la V1c et ne mesure plus rien.

<ReleaseTabs>
<Release releases="v1a">

```python file=.external/micropython-steami-sample/examples/stockage/modifier-configuration-v1a/main.py confirm="Réécrit toute la zone de configuration : code de révision 111 (V1a) et nom STeaMi-07"

```

**Dossier** : <LienSample id="stockage/modifier-configuration-v1a" />.

Au démarrage suivant, `Steami.begin()` affiche `[STeaMi] Board V1a (read from the board config, revision 111)`.

</Release>
<Release releases="v1b">

```python file=.external/micropython-steami-sample/examples/stockage/modifier-configuration-v1b/main.py confirm="Réécrit toute la zone de configuration : code de révision 121 (V1b) et nom STeaMi-07"

```

**Dossier** : <LienSample id="stockage/modifier-configuration-v1b" />.

Au démarrage suivant, `Steami.begin()` affiche `[STeaMi] Board V1b (read from the board config, revision 121)`.

</Release>
<Release releases="v1c">

```python file=.external/micropython-steami-sample/examples/stockage/modifier-configuration-v1c/main.py confirm="Réécrit toute la zone de configuration : code de révision 131 (V1c de série ; un prototype a le code 130) et nom STeaMi-07"

```

**Dossier** : <LienSample id="stockage/modifier-configuration-v1c" />.

Au démarrage suivant, `Steami.begin()` affiche `[STeaMi] Board V1c (read from the board config, revision 131)`.

</Release>
</ReleaseTabs>

### Essayer l'écriture

1. Lancer `show_config.py` et noter tout ce qu'il affiche, en particulier le nom et le code de révision. Si le code finit par `0`, la carte est un prototype : ne pas lancer le programme tel quel, il changerait ce code.
2. Choisir l'onglet de la carte, puis lancer le programme. La console écrit `Avant :` suivi du code et du nom actuels, puis `Enregistré`. Ne toucher ni à la carte ni au câble avant ce dernier mot.
3. Relancer `show_config.py` : le nom est maintenant `STeaMi-07`, et les calibrations sont toujours là.
4. Remettre l'ancien nom : dans une copie du programme, remplacer `'STeaMi-07'` par le nom noté, puis la lancer. Si la carte n'avait pas de nom, écrire `config.board_name = None`.

### Le code de révision

Ces programmes écrivent le code d'une carte de série. Un prototype a son propre code (`110`, `120` ou `130`, dans le même tableau). Le code de révision s'écrit une seule fois, par exemple par l'enseignant.

Les autres méthodes de `SteamiConfig` (calibrations, compteur de démarrages) sont listées dans [DAPLink : SteamiConfig](../../../reference/daplink/api-micropython.md#steamiconfig) et dans le [README de `steami_config`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami_config/README.md).

## Quand l'enregistrement échoue

`save()` fait d'abord les vérifications qui ne touchent pas la zone : la présence de la zone sur le firmware DAPLink, et la taille du texte JSON, qui doit rester sous 1024 octets. Elle efface ensuite la zone, puis l'écrit. En cas d'échec, elle lève une erreur `SteamiConfigSaveError` du module `steami_config`, une sorte d'`OSError`. Son attribut `reason` dit pourquoi, et son texte, `str(erreur)`, le dit en une phrase en anglais :

| `reason`                               | Texte de l'erreur                                                       | État de la zone              |
| -------------------------------------- | ----------------------------------------------------------------------- | ---------------------------- |
| `SteamiConfigSaveError.NO_CONFIG_ZONE` | `no DAPLink config zone, nothing written`                               | pas touchée                  |
| `SteamiConfigSaveError.TOO_LARGE`      | `the settings do not fit in the config zone, nothing written`           | pas touchée                  |
| `SteamiConfigSaveError.ERASE_FAILED`   | `the erase of the config zone failed, the zone may be partly erased`    | peut-être effacée en partie  |
| `SteamiConfigSaveError.WRITE_FAILED`   | `the write failed after the erase, the config zone is empty or partial` | vide, ou un texte JSON coupé |

L'attribut `zone_may_be_empty` vaut `True` pour les deux dernières : le code de révision, le nom et les calibrations enregistrés peuvent alors être perdus. La copie en mémoire les garde encore : appeler de nouveau `save()` avant la fin du programme peut les réécrire.

```python file=.external/micropython-steami-sample/examples/stockage/echec-enregistrement/main.py confirm="Réécrit toute la zone de configuration : nom STeaMi-07"

```

**Dossier** : <LienSample id="stockage/echec-enregistrement" />.

Sur une carte en état de marche, ce programme écrit `Enregistré` dès le premier essai, et la carte s'appelle `STeaMi-07`. Ne pas chercher à provoquer un échec en débranchant la carte : la zone resterait vide. Pour remettre l'ancien nom, voir [Essayer l'écriture](#essayer-lécriture).

Deux méthodes aident à ne pas écrire par-dessus une zone mal lue :

- `load()` relit la zone, mais un texte qui n'est pas du JSON valide lui donne une configuration vide, sans erreur : un `save()` effacerait ensuite tous les réglages. `load_strict()` relit la zone et lève une erreur `ValueError` quand elle ne contient pas un objet JSON valide ; la copie en mémoire reste alors telle qu'elle était. Une zone vide donne une configuration vide, sans erreur.
- `is_empty()` renvoie `True` quand la copie en mémoire n'a aucune valeur : une zone vide, mais aussi une lecture ratée. La tester avant un `save()`, et relire la zone si elle paraît vide sur une carte qui a des réglages.

Les [outils de calibration](../../reference/exemples/steami-config/ecriture.md#les-précautions-des-exemples) suivent ces précautions.
