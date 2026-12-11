---
title: 1. Bootloader DAPLink
sidebar_position: 1
---

import TOCInline from '@theme/TOCInline';
import daplink from '@site/daplink.json';
import easyflash from '@site/easyflash.json';

export const dap = daplink.release;
export const dapBl = `https://github.com/steamicc/DAPLink/releases/download/${dap}/stm32f103xb_bl.bin`;
export const easyflashTag = `https://github.com/steamicc/DapLink-EasyFlash/releases/tag/${easyflash.release}`;

# 1. Bootloader DAPLink

Le bootloader DAPLink est le premier programme qui démarre sur le STM32F103. Il occupe les 47 premiers Ko de sa flash, à partir de 0x08000000, et présente le lecteur **MAINTENANCE** qui sert ensuite à installer et à mettre à jour le firmware DAPLink (voir [Chaîne de démarrage](/docs/hardware/main-components/stm32f103#chaîne-de-démarrage)).

C'est la seule étape qui demande une sonde externe : sur une carte neuve, le STM32F103 est vide, et aucun programme ne peut l'écrire par l'USB. Elle n'est faite qu'une fois : les étapes suivantes passent par l'USB. Le firmware DAPLink ne remplace pas le bootloader de lui-même, mais il l'écrit si l'on copie un fichier de bootloader sur le lecteur **STEAMI**, parce que le mode automation est actif par défaut ([`flash_decoder.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/daplink/drag-n-drop/flash_decoder.c), [`settings_rom.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/daplink/settings/settings_rom.c)). Ne pas le faire en série : une coupure pendant cette copie obligerait à reprendre la sonde (voir [Architecture flash F103](/docs/software/reference/daplink#architecture-flash-f103)).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Matériel

- une sonde **ST-Link** (ST-LINK/V2 ou équivalent). Les scripts OpenOCD de DapLink-EasyFlash ([`configs/f1x-*.cfg`](https://github.com/steamicc/DapLink-EasyFlash/tree/main/configs)) chargent `interface/stlink.cfg` : une autre sonde (Black Magic Probe, J-Link) demanderait d'autres scripts ;
- une **pince à pointes pogo** pour accéder au port SWD **J8** du STM32F103 sans rien souder, puisque aucun connecteur n'y est soudé (voir [Port SWD](/docs/hardware/main-components/connectors/swd)). C'est une pince à ressort qui serre le bord de la carte et porte une plaquette de pointes pogo interchangeable : prendre la plaquette **au pas de 1,27 mm, en simple rangée** (les plaquettes au pas de 1,5, 2,0 ou 2,54 mm, ou en double rangée, ne tombent pas sur les trous de J8). Une plaquette de plus de 5 pointes convient : n'en relier que 5 à la sonde, en alignant la première sur la pastille carrée de J8 ;
- un câble USB-C qui transporte les données ;
- [DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash/releases), dans sa dernière version, <a href={easyflashTag}>{easyflash.release}</a> : l'archive `xpack` de son système (Linux ou Windows), qui contient OpenOCD. La v1.4.2 est la première dont l'archive Linux utilise son propre OpenOCD ([DapLink-EasyFlash#71](https://github.com/steamicc/DapLink-EasyFlash/pull/71)).

![Pince à pointes pogo posée sur une table, vue de côté : un ressort à gauche entre les deux bras noirs, et à droite, au bout des mâchoires, deux plaquettes violettes qui portent les pointes ; celle du premier plan est marquée « 1.27 » et reçoit la nappe de fils de couleur](/img/hardware/swd/pince-pogo.jpg)

Pince à pointes pogo : la plaquette du premier plan, marquée « 1.27 », est au pas de 1,27 mm.

## Fichier

Le fichier du bootloader est <a href={dapBl}><code>stm32f103xb_bl.bin</code></a>, de la release du DAPLink retenue par le wiki ({dap}, voir [Versions retenues](../index.md#versions-retenues)). Cette page suit [`daplink.json`](https://github.com/steamicc/wiki_steami/blob/main/daplink.json) : la release et le lien changent avec lui. Il fait 48 128 octets, soit 0xBC00 : exactement la zone du bootloader, de 0x08000000 à 0x0800BBFF. Le fichier du firmware de l'[étape 2](./firmware-daplink.md), `stm32f103xb_steami32_if_crc.bin`, se télécharge en même temps : DapLink-EasyFlash enchaîne les deux étapes.

## Câblage

Relier la pince pogo à la sonde selon le tableau ci-dessous, puis la poser sur les 5 trous de J8, pastille carrée côté GND. Le brochage est celui du schéma de câblage du [README de DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash/blob/main/README_fr.md#steami) (photographié sur une carte verte, V1a ou V1b : J8 a la même position et le même ordre sur la V1c).

| Position sur J8     | Signal       | Broche de la sonde ST-Link                                 |
| ------------------- | ------------ | ---------------------------------------------------------- |
| 1 (pastille carrée) | GND          | GND                                                        |
| 2                   | VREF         | 3.3V (clé clone) ou VAPP, broche 1 (ST-LINK/V2 officielle) |
| 3                   | STLINK_SWDIO | SWDIO                                                      |
| 4                   | STLINK_NRST  | RST                                                        |
| 5                   | STLINK_SWCLK | SWCLK                                                      |

La pastille carrée est à l'extrémité de la rangée la plus proche du connecteur de bord. Contrôler la continuité entre cette pastille et GND avant le premier branchement.

![Carte STeaMi V1c vue de dessus, la pince pogo serrée sur son bord gauche : la plaquette violette marquée « 1.27 » couvre J8, au-dessus et à gauche du joystick, et la nappe de cinq fils de couleur part vers la gauche ; juste sous la plaquette, à gauche du joystick, trois petits trous dorés en colonne, ceux de J9](/img/hardware/swd/pince-pogo-sur-j8.jpg)

Pince posée sur J8 d'une V1c. La plaquette cache J8. Les trois trous visibles juste en dessous, à gauche du joystick, sont ceux de J9, le port série du STM32F103 (voir [Composants non montés](/docs/hardware/components/not-fitted)) : ne pas y poser la pince.

La position 2 de J8 est reliée sans résistance au 3,3 V du STM32F103 (+3V3_STLINK, sortie du régulateur LD3985 par R71 et R111 de 0 Ω, schémas FP11 et FP14). Sur une ST-LINK/V2 officielle, VAPP est une entrée qui mesure cette tension. Sur une clé clone, la broche 3.3V est une sortie : une fois la carte branchée en USB, elle se retrouve en parallèle du LD3985. C'est le câblage photographié dans le README de DapLink-EasyFlash. Comme la carte est alimentée par l'USB pendant toute la procédure, ce fil peut aussi rester débranché avec une clé clone.

Les scripts de DapLink-EasyFlash déclarent `reset_config none separate` : ils font des resets logiciels (SYSRESETREQ) et n'utilisent pas le fil RST. Il reste utile pour reprendre une puce qui ne répond plus en SWD : remplacer alors `reset_config none separate` par `reset_config srst_only srst_nogate connect_assert_srst`.

Le README demande de câbler la sonde et de la brancher à l'ordinateur **avant** de brancher la carte en USB.

## Avec DapLink-EasyFlash

L'onglet **DAPLink** de l'outil fait les étapes 1 et 2 en un seul passage ([`tab_daplink.rs`](https://github.com/steamicc/DapLink-EasyFlash/blob/main/src/ui/tab_daplink.rs)) :

1. Lancer DapLink-EasyFlash et ouvrir l'onglet **DAPLink**.
2. **Bootloader file** : choisir `stm32f103xb_bl.bin`.
3. **Firmware file** : choisir `stm32f103xb_steami32_if_crc.bin`.
4. Laisser **(Optional) User program** vide : MicroPython s'installe à l'[étape 5](./micropython.md). Le champ **Target mount name** ne sert que s'il y a un programme utilisateur.
5. **Timeout (s) for mount points** : temps d'attente du lecteur **MAINTENANCE**, 10 s par défaut.
6. Appuyer sur **Start**.

Le journal enchaîne alors :

| Ligne du journal               | Ce que fait l'outil                                                                                                     |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `Unlock target`                | Lève la protection en lecture du STM32F103 (`stm32f1x unlock 0`)                                                        |
| `Erase target`                 | Efface toute sa flash (`stm32f1x mass_erase 0`), config zone comprise                                                   |
| `Flash bootloader`             | Écrit le bootloader à 0x08000000 et le vérifie (`program … verify reset exit 0x08000000`)                               |
| `Wait for 'MAINTENANCE' drive` | Attend le lecteur du bootloader, qui démarre seul faute de firmware d'interface                                         |
| `Copy firmware to MAINTENANCE` | Copie le firmware DAPLink : c'est l'[étape 2](./firmware-daplink.md)                                                    |
| `No user file. Skip.`          | Aucun programme utilisateur à copier. La copie du firmware est finie, pas son écriture : attendre le lecteur **STEAMI** |

:::caution Carte déjà configurée

`Erase target`, comme la commande `stm32f1x mass_erase 0` de la [ligne de commande](#en-ligne-de-commande), vide la config zone du STM32F103 : nom de la carte, code de révision et calibrations. Sur une carte neuve, elle est vide, et l'[étape 6](./configuration-usine.md) l'écrit. Pour reprendre par la sonde une carte déjà configurée, sauvegarder la zone avant, tant que le DAPLink répond, puis la réécrire une fois le lecteur **STEAMI** revenu (voir [DAPLink : Sauvegarder et réécrire la config zone](/docs/software/preparer/mettre-a-jour-daplink#sauvegarder-et-réécrire-la-config-zone)), ou refaire l'étape 6.

:::

## En ligne de commande

Les trois premières lignes du journal correspondent à trois appels d'OpenOCD, avec les scripts [`f1x-unlock.cfg`](https://github.com/steamicc/DapLink-EasyFlash/blob/main/configs/f1x-unlock.cfg), [`f1x-mass-erase.cfg`](https://github.com/steamicc/DapLink-EasyFlash/blob/main/configs/f1x-mass-erase.cfg) et [`f1x-flash.cfg`](https://github.com/steamicc/DapLink-EasyFlash/blob/main/configs/f1x-flash.cfg). Les mêmes commandes, sans l'interface graphique :

```bash
openocd -f interface/stlink.cfg -f target/stm32f1x.cfg \
  -c "reset_config none separate" -c "init" -c "reset halt" \
  -c "stm32f1x unlock 0" -c "reset halt" -c "exit"

openocd -f interface/stlink.cfg -f target/stm32f1x.cfg \
  -c "reset_config none separate" -c "init" -c "reset halt" \
  -c "stm32f1x mass_erase 0" -c "reset halt" -c "exit"

openocd -f interface/stlink.cfg -f target/stm32f1x.cfg \
  -c "transport select hla_swd" -c "reset_config none separate" \
  -c "init" -c "reset halt" \
  -c "program stm32f103xb_bl.bin verify reset exit 0x08000000"
```

Ces commandes reprennent les scripts de l'outil ; elles n'ont pas encore été lancées telles quelles sur une V1c.

Le dépôt micropython-steami-lib a aussi les cibles `make daplink-deploy-bootloader` (pyOCD) et `make daplink-deploy-bootloader-openocd`, qui compilent le bootloader depuis les sources puis l'écrivent à 0x08000000 avec une sonde externe (voir son [`Makefile`](https://github.com/steamicc/micropython-steami-lib/blob/main/Makefile)). La cible pyOCD, celle par défaut, utilise la définition `stm32f103rc` (`DAPLINK_PYOCD_TARGET` dans [`env.mk`](https://github.com/steamicc/micropython-steami-lib/blob/main/env.mk)), dont les secteurs font 2 Ko, alors que les pages du STM32F103CB font 1 Ko : elle n'est sûre que sur une puce vierge. Sur une carte déjà configurée, la config zone (0x0800BC00) est en jeu : elle partage avec la fin de la zone du bootloader le secteur de 2 Ko de cette définition, de 0x0800B800 à 0x0800BFFF. Ce cas n'a pas été essayé : sauvegarder la zone avant (voir [DAPLink : Sauvegarder et réécrire la config zone](/docs/software/preparer/mettre-a-jour-daplink#sauvegarder-et-réécrire-la-config-zone)). Préférer la variante OpenOCD, ou le fichier de la release, qui évite aussi de compiler.

## Résultat attendu

Après `Flash bootloader`, le STM32F103 redémarre sur le bootloader. Comme le firmware d'interface manque, le bootloader reste actif et le lecteur **MAINTENANCE** apparaît sur l'ordinateur ([`main_bootloader.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/daplink/bootloader/main_bootloader.c)). Si l'outil affiche `TIMEOUT : The device 'MAINTENANCE' was not found.`, vérifier le câble USB (données), puis augmenter le délai.

Avec DapLink-EasyFlash, laisser la pince en place jusqu'à la fin de l'étape 2 : l'outil copie le firmware DAPLink dès qu'il voit **MAINTENANCE**, sans pause ([`tab_daplink.rs`](https://github.com/steamicc/DapLink-EasyFlash/blob/main/src/ui/tab_daplink.rs)), et `No user file. Skip.` s'affiche dès la fin de la copie, avant que le bootloader ait fini d'écrire. Retirer la sonde une fois le lecteur **STEAMI** apparu (voir le [résultat attendu de l'étape 2](./firmware-daplink.md#résultat-attendu)) : les étapes suivantes passent toutes par le câble USB.
