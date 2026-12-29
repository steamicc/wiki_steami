---
title: Exemples DAPLINK_BRIDGE
sidebar_label: DAPLINK_BRIDGE (pont I²C du DAPLink)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

# Exemples DAPLINK_BRIDGE : pont I²C du DAPLink

Le DAPLink est le second microcontrôleur de la carte, un STM32F103 : c'est lui qui fait apparaître le lecteur **STEAMI** sur l'ordinateur et qui transmet les programmes au microcontrôleur principal, le STM32WB55. Un programme Arduino lui parle par le [bus I²C interne](../../explorer/broches/i2c/index.md#le-bus-ic-interne) de la carte, à l'adresse `0x3B`, avec le driver `SteamiDaplinkBridge` : le **pont**. Les drivers du fichier du lecteur USB ([DAPLINK_FLASH](./daplink-flash.md)) et de la zone de configuration ([STEAMI_CONFIG](./steami-config/index.md)) passent par lui. Les deux exemples de cette page se servent du pont seul, pour interroger le DAPLink : ce qu'il répond sur le bus, puis la release de son firmware.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Le protocole et ses commandes sont décrits sur la page [Interface USB (DAPLink)](/docs/software/reference/daplink/protocole-i2c), le STM32F103 sur la page [STM32F103CBT6, microcontrôleur interface](/docs/hardware/main-components/stm32f103).

Les trois révisions relient le STM32F103 au [bus I²C interne](/docs/hardware/pin-mapping/internal-bus#bus-i2c-interne-i2c1). Les exemples interrogent le pont DAPLink par ce bus. Leur fonctionnement sur V1a et V1b reste à vérifier.

Ces exemples sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → DAPLINK_BRIDGE** de l'Arduino IDE. Ils écrivent leurs messages en anglais, sur le moniteur série à 115200 bauds. Ils n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne. Ils ne font que lire : rien n'est écrit dans la flash externe ni dans la zone de configuration.

## Le pilote en bref {#le-driver-en-bref}

`SteamiDaplinkBridge bridge(Steami.wire());` crée le pont sur le bus I²C interne de la carte, où le STM32F103 répond à l'adresse `0x3B`. Les exemples appellent ensuite ces fonctions :

- `begin()` vérifie que le STM32F103 répond sur le bus, puis que son identifiant (registre WHO_AM_I) vaut `0x4C`. Sinon, elle renvoie `false`. `deviceId()` lit cet identifiant, et renvoie 0 si le STM32F103 ne répond pas.
- `busy()` lit le bit BUSY du registre d'état : `true` pendant que le DAPLink exécute une commande, par exemple une écriture dans la flash, et aussi quand il ne répond pas.
- `readError(error)` lit le registre d'erreur, ce qui le remet à 0. Elle renvoie `false` si le DAPLink ne répond pas.
- `hasConfigZone()` dit si le firmware DAPLink a la zone de configuration. Les firmwares qui ne l'ont pas se bloquent, jusqu'à ce que la carte soit débranchée, quand ils reçoivent une commande de configuration : le driver ne leur en envoie jamais. Un firmware qui annonce la commande GET_VERSION dans son registre d'état a toujours la zone, et le test s'arrête là. Les autres reçoivent une commande sans risque, la lecture du secteur 0 de la flash externe avec un numéro de secteur sur deux octets : un firmware sans zone n'attend qu'un octet pour ce numéro et signale une erreur. Le premier résultat net est gardé ; si le DAPLink ne répond pas, la fonction renvoie `false` et refait le test à l'appel suivant.
- `readConfig(zone, sizeof(zone))` lit le texte de la zone de configuration jusqu'au premier octet `0xFF`, la valeur d'une flash effacée, par blocs de 255 octets et 1023 octets au plus. Elle renvoie le nombre d'octets lus.
- `firmwareVersion(version)` lit la version du firmware DAPLink avec la commande GET_VERSION (0x02). Elle range le numéro N de la release `AAAA-MM-JJ.N` dans `version.release` et la date `AAAAMMJJ` dans `version.date`, deux entiers de 32 bits ; un firmware compilé localement donne 0 et 0.
- `firmwareReleaseName(name, sizeof(name))` écrit dans `name` le nom de la release, par exemple `2026-11-29.5`, ou `dev` pour un firmware compilé localement.

La commande GET_VERSION existe depuis la release [2026-11-29.5](https://github.com/steamicc/DAPLink/releases/tag/2026-11-29.5) du DAPLink. Un firmware plus ancien l'ignore, et la lecture qui suit retient alors le bus I²C jusqu'à 500 ms. Le driver ne l'envoie donc qu'à un firmware qui l'annonce : il lit d'abord le registre d'état, et ne continue que si ce registre arrive sans erreur, avec le bit BUSY à 0 et le bit VERSION (bit 0) à 1. Si BUSY vaut 1, il relit le registre pendant 500 ms au plus. Il vérifie ensuite que la réponse de 12 octets commence par la marque `STM1` (voir [Commande GET_VERSION](/docs/software/reference/daplink/protocole-i2c#commande-get_version)).

## bridge_info {#bridge_info}

**Ce qu'on observe** : au démarrage, le programme écrit une seule fois dans la console ce que le DAPLink répond sur le bus, une information par ligne. D'après le code de l'exemple, sur une carte dont le firmware DAPLink a la zone de configuration, les premières lignes sont :

```text
=== DAPLink bridge info ===
Address:     0x3B
WHO_AM_I:    0x4C
Busy:        no
Error:       0x00
Config zone: yes, 1024 bytes
```

[![Le programme interroge le DAPLink sur le bus I²C : adresse 0x3B, identifiant 0x4C, zone de configuration de 1024 octets. Si le DAPLink ne répond pas, une seule ligne : DAPLink bridge not found.](/img/diagrams/pilote-daplink-bridge-infos-arduino.svg)](pathname:///img/diagrams/pilote-daplink-bridge-infos-arduino.svg)

Suit la ligne `Stored:`, avec le nombre d'octets de la zone de configuration, puis le texte de la zone sur une seule ligne : sur une carte configurée, c'est le texte JSON du driver `SteamiConfig` (voir [Exemples STEAMI_CONFIG](./steami-config/index.md)). Chaque octet qui n'est pas un caractère imprimable s'affiche comme un point. Le programme ne fait plus rien ensuite. Si la console reste vide, appuyer sur le bouton Reset de la carte.

Les autres messages possibles :

- `DAPLink bridge not found (WHO_AM_I 0x00, expected 0x4C).` : le STM32F103 n'a pas répondu sur le bus I²C, ou pas avec l'identifiant attendu, qui s'affiche à la place de `0x00`. Le programme s'arrête là ;
- `Config zone: no (older firmware: update DAPLink to use it)` : le firmware DAPLink n'a pas de zone de configuration, ou n'a pas répondu clairement au test ; le programme s'arrête là. Le [mettre à jour](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) ;
- `Stored:      0 bytes (empty zone, or the first read failed)` : la zone est vide, ou la lecture de son premier bloc a échoué ;
- `(or the read stopped at the end of a block)` après le nombre d'octets : ce nombre est un multiple de 255, et la lecture a pu s'arrêter sur un bloc qui n'est pas arrivé.

```cpp file=.external/arduino-steami/examples/DAPLINK_BRIDGE/bridge_info/bridge_info.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme prévoit d'abord d'attendre la console série, au plus 2 secondes (`while (!Serial && millis() < 2000)`). Sur la STeaMi, `Serial` passe par le DAPLink et se déclare prêt dès `Serial.begin()` : la boucle s'arrête aussitôt, et une console ouverte après le démarrage peut manquer les lignes.

`bridge.begin()` vérifie ensuite que le DAPLink répond. La fonction `printHex()` de l'exemple écrit chaque octet en hexadécimal sur deux chiffres, précédé de `0x`. L'adresse affichée est la constante `DAPLINK_BRIDGE_DEFAULT_ADDR` du driver, et non une valeur lue sur la carte ; l'identifiant, lui, est relu avec `deviceId()`.

`readError()` lit le registre d'erreur, ce qui le remet à 0. Le programme ajoute `bad-parameter` si le bit 0 est à 1 et `command-failed` si le bit 7 est à 1. Le firmware garde le bit 7 jusqu'à cette lecture, ou jusqu'à la prochaine écriture, lecture de bloc ou lecture de nom : la ligne affiche `0x00` si aucune commande n'a échoué depuis la lecture précédente.

`hasConfigZone()` décide si la zone peut être lue. Si elle est là, `readConfig()` la lit dans le tableau `zone` de 1024 octets, et la fonction `printZone()` de l'exemple l'écrit caractère par caractère, en remplaçant par un point chaque octet hors de l'intervalle allant de l'espace à `~`. `readConfig()` ne signale pas d'erreur de lecture : quand un bloc n'arrive pas (DAPLink occupé, erreur I²C), elle renvoie les octets des blocs déjà lus, soit 0, 255, 510, 765 ou 1020 octets. Le driver ne peut pas distinguer ces cas d'une zone qui finit là : c'est pourquoi le programme ajoute une remarque après 0 octet et après un multiple de 255.

<EssayerExemple id="DAPLINK_BRIDGE/bridge_info" />

## firmware_version {#firmware_version}

**Ce qu'on observe** : au démarrage, le programme écrit une seule fois dans la console la release du firmware DAPLink de la carte, son numéro et sa date. D'après le code de l'exemple, avec la release 2026-11-29.5 :

```text
=== DAPLink firmware version ===
Release: 2026-11-29.5
Number:  5
Date:    20261129
```

[![Un firmware récent donne sa release, son numéro et sa date, par exemple 2026-11-29.5. Un firmware trop ancien ne connaît pas la question : le programme propose de le mettre à jour.](/img/diagrams/pilote-daplink-bridge-version-arduino.svg)](pathname:///img/diagrams/pilote-daplink-bridge-version-arduino.svg)

Avec un firmware compilé localement, les trois lignes donnent `dev`, `0` et `0`. Avec un firmware antérieur à 2026-11-29.5, qui n'a pas la commande GET_VERSION, le programme écrit à la place :

```text
=== DAPLink firmware version ===
Release: unknown (DAPLink firmware too old to report it).
Update the DAPLink firmware to read its release.
```

Ces deux lignes s'affichent aussi quand le DAPLink ne répond pas sur le bus pendant la lecture, reste occupé plus de 500 ms ou que sa réponse n'a pas la marque `STM1`. La page [Interface USB (DAPLink)](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) explique comment mettre le firmware à jour. Si le STM32F103 ne répond pas du tout sur le bus I²C, ou pas avec l'identifiant `0x4C`, le programme écrit seulement `DAPLink bridge not found.`.

L'exemple a été essayé sur une V1c lors de son écriture : avec un firmware DAPLink compilé localement, la console a écrit `Release: dev` ; avec la release 2026-11-25.3, `Release: unknown (DAPLink firmware too old to report it).`.

```cpp file=.external/arduino-steami/examples/DAPLINK_BRIDGE/firmware_version/firmware_version.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Après l'attente de la console et `bridge.begin()`, comme dans [bridge_info](#bridge_info), le programme appelle `firmwareVersion(version)`, puis `firmwareReleaseName(name, sizeof(name))`. Si l'une des deux renvoie `false`, la version est inconnue : il écrit les deux lignes de la version inconnue et s'arrête.

`firmwareVersion()` lit le registre d'état au premier appel, et garde la réponse dès qu'elle est nette (bit VERSION à 1 ou à 0, BUSY à 0) : avec un firmware ancien, le programme n'envoie donc rien d'autre que cette lecture. Après une erreur de bus, un DAPLink toujours occupé ou une réponse sans `STM1`, le registre sera relu à l'appel suivant. La version elle-même est relue à chaque appel : `firmwareReleaseName()` appelle `firmwareVersion()`, et le programme envoie donc deux fois la commande GET_VERSION. Quand elle renvoie `false`, `firmwareVersion()` ne touche pas à `version`.

`firmwareReleaseName()` écrit le nom avec `snprintf()` : la date `AAAAMMJJ` découpée en `AAAA-MM-JJ`, puis un point et le numéro, ou `dev` si le numéro vaut 0. Le tableau `name` de 24 octets suffit pour tout nom ; `2026-11-29.5` en demande 13, caractère nul compris. Si le tableau est trop petit, la fonction renvoie `false` et laisse une chaîne vide.

Le numéro et la date sont des entiers de 32 bits (`uint32_t`) : le programme les convertit en `unsigned long` pour les passer à `Serial.println()`. Pour comparer deux releases, comparer le numéro : il augmente à chaque release du DAPLink, quel que soit le jour.

<EssayerExemple id="DAPLINK_BRIDGE/firmware_version" />
