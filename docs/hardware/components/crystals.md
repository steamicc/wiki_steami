---
sidebar_position: 11
title: 'Cristaux'
---

import OctopartButton from '@site/src/components/OctopartButton';

# Cristaux et oscillateurs

:::info Release
Les repères sont ceux de la nomenclature de l'indice B1 (V1b). Les composants retirés ou modifiés sur la V1c sont listés dans [BOM complète](./index.md#différences-selon-la-release).
:::

[![Face arrière d'une V1c. X1, 32 MHz, est l'horloge principale du STM32WB55, U6. X2, 32 kHz, donne l'heure au STM32WB55. X4, 8 MHz, est l'horloge principale du STM32F103, U17.](/img/hardware/reperes/quartz.webp)](pathname:///img/hardware/reperes/quartz.webp)

| Composant    | Description                  | Fabricant                                                         | Référence                                             | Qté | Repères | Datasheet |
| ------------ | ---------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------- | --- | ------- | --------- |
| 830103552209 | Quartz 32 MHz, 9 pF, 10 ppm  | [Wurth](https://www.we-online.com/en/components/products/WE-XTAL) | 830103552209 <br/><OctopartButton q="830103552209" /> | 1   | X1      |           |
| 830062558    | Quartz 32 kHz, 12 pF, 30 ppm | [Wurth](https://www.we-online.com/en/components/products/WE-XTAL) | 830062558 <br/><OctopartButton q="830062558" />       | 1   | X2      |           |
| 830108313809 | Quartz 8 MHz, 12 pF, 20 ppm  | [Wurth](https://www.we-online.com/en/components/products/WE-XTAL) | 830108313809 <br/><OctopartButton q="830108313809" /> | 1   | X4      |           |

## Utilisation

- **32 MHz** : Horloge principale du [STM32WB55RG](../main-components/stm32wb55.md)
- **32 kHz** : Horloge RTC (Real Time Clock) du [STM32WB55RG](../main-components/stm32wb55.md)
- **8 MHz** : Horloge principale du [STM32F103CBT6](../main-components/stm32f103.md) (microcontrôleur interface)
