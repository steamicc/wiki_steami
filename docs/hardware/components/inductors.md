---
sidebar_position: 5
title: 'Inductances'
---

import OctopartButton from '@site/src/components/OctopartButton';

# Inductances et ferrites

:::info Release
Cette liste reprend la nomenclature de l'indice B1 (V1b). Les composants retirés ou modifiés sur la V1c sont listés dans [BOM complète](./index.md#différences-selon-la-release).
:::

[![Face arrière d'une V1c. L4, 10 µH, est à côté du STM32WB55. FB1, une ferrite, et L1, le filtre de mode commun, sont près de l'USB. FB2, une ferrite, est près du connecteur Jacdac J5. L2 et L5 sont sur la face avant ; L2 est sous l'écran.](/img/hardware/reperes/inductances.webp)](pathname:///img/hardware/reperes/inductances.webp)

## Inductances

| Valeur | Description                                                             | Fabricant                                                        | Référence                                                     | Qté | Repères |
| ------ | ----------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------- | --- | ------- |
| 2.2 uH | Inductance fixe 2,2 uH ±20 %, 1,89 A, 74 mΩ, 3x3x1,2 mm                 | [TDK](https://www.tdk.com/)                                      | VLS3012CX-2R2M-1 <br/><OctopartButton q="VLS3012CX-2R2M-1" /> | 1   | L2      |
| 15 uH  | Inductance fixe 15 uH ±20 %, 0,84 A, 132 mΩ (V1a, V1b ; absente en V1c) | [Wurth](https://www.we-online.com/en/components/products/WE-LQS) | 74404043150A <br/><OctopartButton q="74404043150A" />         | 1   | L3      |
| 10 uH  | Inductance fixe 10 uH +/- 20% 0.1A 0805                                 | [Murata](https://www.murata.com/)                                | LQM21FN100M70L <br/><OctopartButton q="LQM21FN100M70L" />     | 1   | L4      |
| 10 uH  | Inductance fixe 10 uH +/- 20% 1.12A 3x3x1.2mm                           | [TDK](https://www.tdk.com/)                                      | VLS3012CX-100M-1 <br/><OctopartButton q="VLS3012CX-100M-1" /> | 1   | L5      |

## Ferrites

| Valeur            | Description       | Fabricant                                                        | Référence                                                 | Qté | Repères |
| ----------------- | ----------------- | ---------------------------------------------------------------- | --------------------------------------------------------- | --- | ------- |
| 300 Ohm @ 100 MHz | Chip Ferrite Bead | [Wurth](https://www.we-online.com/en/components/products/WE-CBF) | 742792641 <br/><OctopartButton q="742792641" />           | 1   | FB1     |
| 330 Ohm @ 100 MHz | Chip Ferrite Bead | [Murata](https://www.murata.com/)                                | BLM18RK102SN1D <br/><OctopartButton q="BLM18RK102SN1D" /> | 1   | FB2     |

## Filtres

| Composant | Description                           | Fabricant                                                         | Référence                                       | Qté | Repères |
| --------- | ------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------- | --- | ------- |
| 744230900 | Filtre de mode commun haute fréquence | [Wurth](https://www.we-online.com/en/components/products/WE-CNSW) | 744230900 <br/><OctopartButton q="744230900" /> | 1   | L1      |
