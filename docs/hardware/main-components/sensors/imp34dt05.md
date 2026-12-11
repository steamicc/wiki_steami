---
sidebar_position: 7
title: 'IMP34DT05'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Microphone IMP34DT05

Microphone MEMS avec sortie numérique PDM (Pulse Density Modulation).

## Sur la carte

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/imp34dt05-v1c.webp" alt="Gros plan de la face avant de la STeaMi V1c : le IMP34DT05 (U5) est entouré. À côté, la face avant entière, réduite, avec le cadre du gros plan." loading="lazy" width="912" height="450" style={{width: '100%', maxWidth: '912px', height: 'auto'}} />
<figcaption>Face avant : le IMP34DT05 (U5) est entouré. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/imp34dt05-v1b.webp" alt="Gros plan de la face avant de la STeaMi V1b : le IMP34DT05 (U5) est entouré. À côté, la face avant entière, réduite, avec le cadre du gros plan." loading="lazy" width="913" height="450" style={{width: '100%', maxWidth: '913px', height: 'auto'}} />
<figcaption>Face avant : le IMP34DT05 (U5) est entouré. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

</Release>
</ReleaseTabs>

## Caractéristiques

| Caractéristique | Détail                                                             |
| --------------- | ------------------------------------------------------------------ |
| Modèle          | [IMP34DT05](https://www.st.com/en/mems-and-sensors/imp34dt05.html) |
| Fabricant       | STMicroelectronics                                                 |
| Type            | MEMS PDM omnidirectionnel                                          |
| Application     | Industrielle (haute qualité)                                       |
| Signal data     | MIC_IN (MICRO_DATA) → PA10                                         |
| Signal clock    | MIC_CLK (MICRO_CLK) → PA3                                          |
| Datasheet       | [PDF](https://www.st.com/resource/en/datasheet/imp34dt05.pdf)      |

## Schémas

<a href="/img/schematics/composants/imp34dt05-v1c.webp" target="_blank"><img src="/img/schematics/composants/imp34dt05-v1c.webp" alt="Feuille FP5 de la V1c, sans le cartouche : le microphone IMP34DT05 (U5) et ses lignes MICRO_DATA et MICRO_CLK." loading="lazy" width="1282" height="788" style={{width: '100%', maxWidth: '900px', height: 'auto'}} /></a>

[Feuille de schéma FP5-Microphone, indice C (V1c) (PNG)](/img/schematics/FP5-Microphone-V1c.png), ou [en PDF](/docs/schematics/FP5-Microphone-V1c.pdf)

- [Schéma V1c (PDF) : FP5, page 6/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)

## Voir aussi

- [Driver MicroPython : im34dt05](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/im34dt05)
- [Microphone en MicroPython](/docs/software/micropython/capteurs/microphone) et [en Arduino](/docs/software/arduino/capteurs/microphone)
- [Tous les capteurs](./index.md)
