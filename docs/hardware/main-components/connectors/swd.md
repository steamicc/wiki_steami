---
sidebar_position: 5
title: 'Port SWD'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Port SWD (debug)

Port de service pour la programmation et le débogage du STM32F103 (puce d'interface DAPLink). Il porte le repère J8 et la sérigraphie « JTAG ».

Un flash du STM32F103 par ce port avec effacement complet de la puce, comme l'installation du [bootloader DAPLink](/docs/manufacturing/preparation/bootloader-daplink), vide aussi sa config zone : nom de la carte, code de révision et calibrations. Sur une carte déjà configurée, la sauvegarder avant, puis la réécrire (voir [DAPLink : Sauvegarder et réécrire la config zone](/docs/software/preparer/mettre-a-jour-daplink#sauvegarder-et-réécrire-la-config-zone)).

## Caractéristiques

| Caractéristique | Détail                                                                                                                                                |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repère          | J8, sérigraphie « JTAG », face avant, à gauche au-dessus du joystick                                                                                  |
| Protocole       | SWD (Serial Wire Debug)                                                                                                                               |
| Empreinte       | V1b et V1c : 1 rangée de 5 trous métallisés (perçage 0,7 mm), au pas de 1,27 mm ; V1a : 2 × 5 pastilles au pas de 1,27 mm, voir [Releases](#releases) |
| Équipement      | Aucun connecteur soudé sur les cartes V1b et V1c photographiées ; non vérifiable pour la V1a                                                          |
| Tension VREF    | +3V3_STLINK (alimentation du STM32F103), par la résistance R71 de 0 Ω                                                                                 |
| Protection      | Diodes ESD D16 à D19 (ESD8351XV2T1G) sur VREF, SWDIO, NRST et SWCLK                                                                                   |
| Compatibilité   | Sondes SWD (Black Magic Probe, ST-Link), reliées fil à fil                                                                                            |

## Brochage

Le symbole du schéma FP11 est un connecteur de 10 positions dont seules les broches impaires sont reliées (indices A1, B1 et C). Sur le circuit imprimé de la V1b et de la V1c, ces cinq broches forment une seule rangée. Sur celui de la V1a, elles forment la colonne intérieure d'une empreinte de 2 × 5 pastilles, à la même place et dans le même ordre (voir [Releases](#releases)).

| Position dans la rangée | Broche J8 | Nom        | Signal       | Pin STM32F103 | Test Point |
| ----------------------- | --------- | ---------- | ------------ | ------------- | ---------- |
| 1 (pastille carrée)     | 1         | JTAG_GND   | GND          | (aucune)      | -          |
| 2                       | 3         | JTAG_VREF  | VREF         | (aucune)      | -          |
| 3                       | 5         | JTAG_SWDIO | STLINK_SWDIO | PA13          | -          |
| 4                       | 7         | JTAG_NRST  | STLINK_NRST  | NRST          | -          |
| 5                       | 9         | JTAG_SWCLK | STLINK_SWCLK | PA14          | -          |

La pastille carrée, repère habituel de la broche 1, est à l'extrémité de la rangée la plus proche du connecteur de bord. Contrôler la continuité entre cette pastille et GND avant de souder ou de brancher une sonde.

![Gros plan de J8 sur une STeaMi V1c, sous l'inscription JTAG : une rangée verticale de cinq pastilles. De haut en bas : broche 9 SWCLK (PA14 du STM32F103), broche 7 NRST (reset du STM32F103), broche 5 SWDIO (PA13), broche 3 VREF (3,3 V du STM32F103) et broche 1 GND, la pastille carrée, en bas, du côté du connecteur de bord](/img/hardware/swd/j8-broches-v1c.png)

J8 sur une V1c, connecteur de bord vers le bas : la broche 1 (GND) est la pastille carrée, en bas de la rangée.

:::note Nomenclature
Les nomenclatures A, B1 et C donnent pour J8 un SAMTEC FTS-105-01-F-D, une embase de 2 rangées de 5 broches au pas de 1,27 mm. En V1b et en V1c, elle ne correspond pas à l'empreinte du circuit imprimé, qui n'a qu'une rangée de 5 trous. En V1a, l'empreinte est bien celle de cette embase, mais le contour de la carte traverse sa colonne paire.

Seule la nomenclature B1 classe J8 parmi les [composants non montés](../../components/not-fitted.md). Les nomenclatures A et C le placent dans la liste principale, donc comme monté, mais les cartes V1b et V1c photographiées n'ont aucun connecteur sur J8. Pour la V1a, l'équipement n'est pas vérifiable.

Pour équiper le port d'une V1b ou d'une V1c, souder une barrette mâle traversante de 1 rangée de 5 broches au pas de 1,27 mm.
:::

Aucune release n'offre donc le connecteur Cortex Debug standard (2 × 5 broches) : même en V1a, la colonne paire n'est pas reliée. Relier la sonde fil à fil, ou, sans rien souder, par une pince à pointes pogo au pas de 1,27 mm posée sur les 5 trous (le montage habituel) : GND, SWDIO, SWCLK et, selon la sonde, VREF (référence de tension) et NRST.

![Carte STeaMi V1c vue de biais, posée à plat : la pince pogo noire serre le bord gauche de la carte, ses deux plaquettes violettes de part et d'autre du circuit imprimé ; celle du dessus, marquée « 1.27 », reçoit la nappe de fils de couleur et couvre J8, au-dessus et à gauche du joystick](/img/hardware/swd/pince-pogo-sur-j8-cote.jpg)

Pince pogo au pas de 1,27 mm serrée sur J8 d'une V1c, sans rien souder.

VREF est relié sans résistance au 3,3 V du STM32F103 (+3V3_STLINK, sortie du régulateur LD3985 par R71 et R111 de 0 Ω, schémas FP11 et FP14). Sur une ST-LINK/V2 officielle, la broche VAPP est une entrée qui mesure cette tension. Sur une clé clone « ST-LINK V2 », la broche 3.3V est une sortie : reliée à VREF pendant que la carte est branchée en USB, elle se retrouve en parallèle du LD3985. Avec une clé clone, ce fil peut rester débranché, la carte étant alimentée par l'USB (voir [Fabrication : Bootloader DAPLink](/docs/manufacturing/preparation/bootloader-daplink#câblage)).

![Clé clone « ST-LINK V2 » au boîtier doré, prise USB à gauche, nappe de cinq fils de couleur branchée sur son connecteur à droite ; le brochage est gravé sur le boîtier : 1 RST, 2 SWCLK, 3 SWIM, 4 SWDIO, 5 et 6 GND, 7 et 8 3.3V, 9 et 10 5.0V](/img/hardware/swd/stlink-v2-clone.jpg)

Clé clone « ST-LINK V2 » et son brochage gravé : RST en 1, SWCLK en 2, SWDIO en 4, GND en 5 et 6, sortie 3.3V en 7 et 8.

## Releases

<ReleaseTabs>
<Release releases="v1a">

Les fichiers de fabrication VerA (16/12/2021) donnent pour J8 une empreinte de 2 × 5 pastilles au pas de 1,27 mm, celle de l'embase FTS-105-01-F-D de la nomenclature (10 positions).

- **Broches reliées** : seules les broches impaires, sur la colonne intérieure, sont routées : GND, VREF, SWDIO, NRST et SWCLK, comme en V1b et V1c (feuille FP11 de l'indice A1). La pastille 1 est carrée.
- **Colonne paire** : les broches 2 à 10 n'ont aucune piste, et le contour de la carte traverse cette colonne.
- **Position** : les cinq broches utiles ont la même position et le même ordre qu'en V1b et V1c.
- **Perçage** : aucun fichier VerA disponible ne donne le diamètre de perçage.
- **Équipement** : aucune photo identifiée d'une V1a ne permet de savoir si J8 était soudé.

</Release>
<Release releases="v1b v1c">

Le port est identique sur la V1b et la V1c : même feuille FP11 dans les schémas B1 et C, même position et même empreinte de 5 pastilles en une rangée dans les fichiers de placement des deux indices (face avant, x = -22,5692, y = -34,4724, rotation 84°).

</Release>
</ReleaseTabs>

## Schémas

<a href="/img/schematics/composants/swd-v1c.webp" target="_blank"><img src="/img/schematics/composants/swd-v1c.webp" alt="Feuille FP11 de la V1c, sans le cartouche : le connecteur J8 à 10 broches, les lignes STLINK_SWDIO, STLINK_SWCLK et STLINK_NRST et leurs diodes de protection." loading="lazy" width="1165" height="1176" style={{width: '100%', maxWidth: '874px', height: 'auto'}} /></a>

[Feuille de schéma FP11-Port_JTAG, indice C (V1c) (PNG)](/img/schematics/FP11-Port_JTAG-V1c.png), ou [en PDF](/docs/schematics/FP11-Port_JTAG-V1c.pdf)

- [Schéma V1c (PDF) : FP11, page 12/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)

## Voir aussi

- [STM32F103 : MCU interface](../stm32f103.md)
- [Conception : Service et USB](../../../design/service-usb.md)
- [Tous les connecteurs](./index.md)
