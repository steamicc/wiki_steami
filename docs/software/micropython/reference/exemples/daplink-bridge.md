---
title: Exemples DAPLINK_BRIDGE
sidebar_label: DAPLINK_BRIDGE (pont I²C du DAPLink)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

# Exemples DAPLINK_BRIDGE : pont I²C du DAPLink

Le DAPLink est le second microcontrôleur de la carte, un STM32F103 : c'est lui qui fait apparaître le lecteur **STEAMI** sur l'ordinateur et qui transmet les programmes au microcontrôleur principal, le STM32WB55. Un programme MicroPython lui parle par le [bus I²C interne](/docs/software/micropython/explorer/broches/i2c#bus-interne-i2c1) de la carte, `I2C("I2CINT")`, à l'adresse `0x3B`, avec la classe `DaplinkBridge` du driver `daplink_bridge` : le **pont**. Les drivers du fichier du lecteur USB (`daplink_flash`) et de la zone de configuration (`steami_config`) passent par lui (voir [Fichiers et réglages](/docs/software/micropython/explorer/fichiers)). Les deux exemples de cette page se servent du pont seul, pour interroger le DAPLink : ce qu'il répond sur le bus, puis la release de son firmware.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Le protocole et ses commandes sont décrits sur la page [Interface USB (DAPLink)](/docs/software/reference/daplink/protocole-i2c), avec l'API complète du pont ([DaplinkBridge](/docs/software/reference/daplink/api-micropython#daplinkbridge)), le STM32F103 sur la page [STM32F103CBT6, microcontrôleur interface](/docs/hardware/main-components/stm32f103).

Les trois révisions relient le STM32F103 au [bus I²C interne](/docs/hardware/pin-mapping/internal-bus#bus-i2c-interne-i2c1). Les exemples interrogent le pont DAPLink par ce bus. Leur fonctionnement sur V1a et V1b reste à vérifier.

Ces exemples sont ceux de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/daplink_bridge/examples`}><code>lib/daplink_bridge/examples</code></a>, à la version suivie par le wiki. Chacun se lance depuis cette page avec le bouton **Essayer sur la carte** placé au-dessus de son code (voir [Premier essai pas à pas](/docs/software/micropython/demarrer/premier-essai)) : la console s'ouvre sous le programme. Ils écrivent leurs messages en anglais, une seule fois, puis s'arrêtent d'eux-mêmes. Ils n'utilisent pas l'écran. Ils ne font que lire : rien n'est écrit dans la flash externe ni dans la zone de configuration, et le bouton les lance sans demander de confirmation.

## Le pilote en bref {#le-driver-en-bref}

`DaplinkBridge(I2C("I2CINT"))` crée le pont sur le bus I²C interne de la carte, où le STM32F103 répond à l'adresse `0x3B`, la valeur par défaut du paramètre `address`. Les exemples créent eux-mêmes ce bus avec `I2C("I2CINT")` ; un programme qui se sert aussi des classes de la couche `steami` passe plutôt au pont `Steami.i2c()`, qui renvoie ce même bus (voir [Bus interne (I2C1)](/docs/software/micropython/explorer/broches/i2c#bus-interne-i2c1)). Les exemples appellent ensuite ces méthodes :

- `device_id()` lit l'identifiant du STM32F103 (registre WHO_AM_I), qui vaut `0x4C` : c'est la constante `DAPLINK_BRIDGE_WHO_AM_I_VAL` du module `daplink_bridge.const`. Le driver n'a pas de méthode `begin()` : si le STM32F103 ne répond pas sur le bus, `device_id()` lève `OSError`.
- `busy()` lit le bit BUSY du registre d'état : `True` pendant que le DAPLink exécute une commande, par exemple une écriture dans la flash. Elle lève `OSError` si le DAPLink ne répond pas sur le bus.
- `read_error()` lit le registre d'erreur, ce qui le remet à 0, et renvoie l'octet brut : le bit 0 (`ERROR_BAD_PARAM`) signale un paramètre invalide, le bit 7 (`ERROR_CMD_FAILED`) une commande qui a échoué. Elle lève `OSError` si le DAPLink ne répond pas.
- `has_config_zone()` dit si le firmware DAPLink a la zone de configuration. Les firmwares qui ne l'ont pas se bloquent, jusqu'à ce que la carte soit débranchée, quand ils reçoivent une commande de configuration : le driver ne leur en envoie jamais. Un firmware qui annonce la commande GET_VERSION dans son registre d'état a toujours la zone, et le test s'arrête là. Les autres reçoivent une commande sans risque, la lecture du secteur 0 de la flash externe avec un numéro de secteur sur deux octets : un firmware sans zone n'attend qu'un octet pour ce numéro et signale une erreur. Le premier résultat net est gardé en mémoire ; si le DAPLink ne répond pas ou reste occupé plus de 500 ms, la méthode renvoie `False` et refait le test à l'appel suivant.
- `read_config()` lit le contenu de la zone de configuration jusqu'au premier octet `0xFF`, la valeur d'une flash effacée, par blocs de 256 octets et 1024 octets au plus. Elle le renvoie en `bytes`, `b""` pour une zone vide. Avant chaque bloc, elle attend que le DAPLink ne soit plus occupé, puis marque une pause de 100 ms. Une erreur de bus, ou un DAPLink encore occupé au bout de 30 secondes, lève `OSError`.
- `firmware_version()` lit la version du firmware DAPLink avec la commande GET_VERSION (0x02). Elle renvoie un tuple de deux entiers, `(release, date)` : le numéro N de la release `AAAA-MM-JJ.N` et la date `AAAAMMJJ`. Un firmware compilé localement donne `(0, 0)`. Elle renvoie `None` quand la version est inconnue.
- `firmware_release_name()` renvoie le nom de la release, par exemple `"2026-11-29.5"`, `"dev"` pour un firmware compilé localement, ou `None` dans les cas où `firmware_version()` renvoie `None`.

La commande GET_VERSION existe depuis la release [2026-11-29.5](https://github.com/steamicc/DAPLink/releases/tag/2026-11-29.5) du DAPLink. Un firmware plus ancien l'ignore, et la lecture qui suit retient alors le bus I²C jusqu'à 500 ms. Le driver ne l'envoie donc qu'à un firmware qui l'annonce : il lit d'abord le registre d'état, et ne continue que si ce registre arrive sans erreur, avec le bit BUSY à 0 et le bit VERSION (bit 0) à 1. Si BUSY vaut 1, il relit le registre toutes les 5 ms, pendant 500 ms au plus. Il vérifie ensuite que la réponse de 12 octets commence par la marque `STM1` (voir [Commande GET_VERSION](/docs/software/reference/daplink/protocole-i2c#commande-get_version)). Un résultat connu est gardé en mémoire, la version comme l'absence de la commande : le bus n'est lu qu'au premier appel. Un DAPLink qui n'a pas répondu est interrogé de nouveau à l'appel suivant.

## bridge_info.py {#bridge_info}

**Ce qu'on observe** : le programme écrit une seule fois dans la console ce que le DAPLink répond sur le bus, une information par ligne, puis s'arrête. D'après le code de l'exemple, sur une carte dont le firmware DAPLink a la zone de configuration, les premières lignes sont :

```text
=== DAPLink bridge info ===
Address:     0x3B
WHO_AM_I:    0x4C
Busy:        no
Error:       0x00
Config zone: yes, 1024 bytes
```

[![Le programme interroge le DAPLink sur le bus I²C : adresse 0x3B, identifiant 0x4C, zone de configuration de 1024 octets. Si le DAPLink ne répond pas, une seule ligne : DAPLink bridge not found.](/img/diagrams/pilote-daplink-bridge-infos.svg)](pathname:///img/diagrams/pilote-daplink-bridge-infos.svg)

Suit la ligne `Stored:`, avec le nombre d'octets de la zone de configuration, puis le texte de la zone sur une seule ligne : sur une carte configurée, c'est le texte JSON de `SteamiConfig` (voir [La zone de configuration](/docs/software/micropython/explorer/fichiers/configuration)). Chaque octet qui n'est pas un caractère imprimable s'affiche comme un point.

Les autres messages possibles :

- `DAPLink bridge not found (WHO_AM_I no answer, expected 0x4C).` : le STM32F103 n'a pas répondu sur le bus I²C. S'il répond avec un autre identifiant, celui-ci s'affiche à la place de `no answer`, par exemple `0x00`. Le programme s'arrête là ;
- `Busy:        (no answer)` ou `Error:       (no answer)` : le DAPLink n'a pas répondu à la lecture de ce registre. Le programme continue ;
- `Config zone: no (older firmware: update DAPLink to use it)` : le firmware DAPLink n'a pas de zone de configuration, ou n'a pas répondu clairement au test ; le programme s'arrête là. Le [mettre à jour](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) ;
- `Stored:      0 bytes (empty zone)` : la zone est vide, son premier octet vaut `0xFF` ;
- `Stored:      read failed (…)` : la lecture de la zone a levé `OSError`, dont le message s'affiche entre les parenthèses. Le programme s'arrête là.

```python file=.external/micropython-steami-lib/lib/daplink_bridge/examples/bridge_info.py

```

**Comment ça marche** : le programme crée le pont sur `I2C("I2CINT")`, puis lit l'identifiant avec `device_id()` dans un bloc `try` : une `OSError`, le STM32F103 muet sur le bus, donne `None`. Si l'identifiant n'est pas `0x4C`, le programme écrit le message d'absence et s'arrête par `raise SystemExit`, qui termine le programme sans message d'erreur. L'adresse affichée est l'attribut `address` du pont, la valeur donnée à sa création (ici celle par défaut), et non une valeur lue sur la carte.

Les lectures suivantes ont chacune leur bloc `try` : un DAPLink qui ne répond plus donne `(no answer)` au lieu d'arrêter le programme sur une erreur. `read_error()` lit le registre d'erreur, ce qui le remet à 0. Le programme ajoute `bad-parameter` si le bit 0 est à 1 et `command-failed` si le bit 7 est à 1. Le firmware garde le bit 7 jusqu'à cette lecture, ou jusqu'à la prochaine écriture, lecture de bloc ou lecture de nom : la ligne affiche `0x00` si aucune commande n'a échoué depuis la lecture précédente.

`has_config_zone()` décide si la zone peut être lue. La taille affichée, 1024 octets, est la constante `CONFIG_SIZE` du driver, et non une valeur lue sur la carte. `read_config()` lit ensuite la zone, et la fonction `printable()` de l'exemple en fait une chaîne, en remplaçant par un point chaque octet hors de l'intervalle allant de l'espace (`0x20`) à `~` (`0x7E`), retours à la ligne compris. Comme la lecture s'arrête au premier `0xFF`, la longueur affichée est celle du texte rangé dans la zone.

C'est l'équivalent du croquis Arduino [bridge_info](/docs/software/arduino/reference/exemples/daplink-bridge#bridge_info). Le croquis Arduino lit la zone par blocs de 255 octets et ne signale pas une lecture interrompue ; le driver MicroPython lève `OSError`, et l'exemple l'affiche.

## firmware_version.py {#firmware_version}

**Ce qu'on observe** : le programme écrit une seule fois dans la console la release du firmware DAPLink de la carte, son numéro et sa date, puis s'arrête. D'après le code de l'exemple, avec la release 2026-11-29.5 :

```text
=== DAPLink firmware ===
Release:  2026-11-29.5
Number:   5
Date:     20261129
```

[![Un firmware récent donne sa release, son numéro et sa date, par exemple 2026-11-29.5. Un firmware trop ancien ne connaît pas la question : le programme propose de le mettre à jour.](/img/diagrams/pilote-daplink-bridge-version.svg)](pathname:///img/diagrams/pilote-daplink-bridge-version.svg)

Avec un firmware compilé localement, les trois lignes donnent `dev`, `0` et `0`. Avec un firmware antérieur à 2026-11-29.5, qui n'a pas la commande GET_VERSION, le programme écrit à la place :

```text
=== DAPLink firmware ===
Version unknown: this DAPLink firmware is older than the
I2C version command (GET_VERSION), or the bridge did not answer.
Update the DAPLink firmware to read its release here.
```

Ces trois lignes s'affichent aussi quand le DAPLink ne répond pas sur le bus pendant la lecture, reste occupé plus de 500 ms ou que sa réponse n'a pas la marque `STM1`. Contrairement à [bridge_info.py](#bridge_info), le programme ne vérifie pas l'identifiant du STM32F103 : s'il ne répond pas du tout sur le bus I²C, ce sont aussi ces trois lignes qui s'affichent. La page [Interface USB (DAPLink)](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) explique comment mettre le firmware à jour.

```python file=.external/micropython-steami-lib/lib/daplink_bridge/examples/firmware_version.py

```

**Comment ça marche** : le programme crée le pont sur `I2C("I2CINT")`, puis appelle `firmware_version()`. Si elle renvoie `None`, la version est inconnue : il écrit les lignes de la version inconnue. Sinon, il range le tuple dans `release` et `date`, puis écrit le nom donné par `firmware_release_name()`, le numéro et la date. `print()` sépare ses arguments par une espace, qui s'ajoute à celles de l'étiquette : la valeur commence ainsi dans la même colonne sur les trois lignes.

`firmware_version()` lit le registre d'état au premier appel, et n'envoie GET_VERSION que si le bit VERSION est à 1 : avec un firmware ancien, le programme n'envoie donc rien d'autre que cette lecture. Le résultat est gardé en mémoire : `firmware_release_name()` appelle de nouveau `firmware_version()`, qui rend la version déjà lue sans repasser par le bus. La commande GET_VERSION n'est donc envoyée qu'une fois, alors que le croquis Arduino [firmware_version](/docs/software/arduino/reference/exemples/daplink-bridge#firmware_version), son équivalent, l'envoie deux fois.

`firmware_release_name()` construit le nom avec `"{:04d}-{:02d}-{:02d}.{}".format(...)` : la date `AAAAMMJJ` découpée en `AAAA-MM-JJ`, puis un point et le numéro, ou `dev` si le numéro vaut 0. Pour comparer deux releases, comparer le numéro : il augmente à chaque release du DAPLink, quel que soit le jour.
