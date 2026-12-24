---
title: Des lucioles qui s'accordent
sidebar_position: 2
description: 'Chaque carte se règle sur ses voisines, sans chef.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites presentes projets -->

# Des lucioles qui s'accordent

Voir des cartes se mettre à briller ensemble, sans chef. Certaines lucioles font de même, la nuit, dans la nature.

**Matériel** : deux cartes ou plus, avec ce même croquis et la [pile radio](/docs/software/preparer/pile-radio) sur chacune.

Une carte peut aussi exécuter le [programme en MicroPython](/docs/software/micropython/projets/plusieurs/lucioles) : les messages sont les mêmes.

## Essayer

[![Deux cartes brillent toutes les trois secondes, mais pas en même temps. À chaque éclat de sa voisine, chacune rapproche le sien de 30 % de l'écart. Au bout de quelques éclats, elles brillent presque ensemble](/img/diagrams/projet-lucioles.svg)](pathname:///img/diagrams/projet-lucioles.svg)

1. Démarrer les cartes l'une après l'autre et les poser côte à côte. Chacune brille toutes les trois secondes, à son propre rythme.
2. Regarder sans rien toucher : après quelques éclats, elles se rapprochent.
3. Attendre qu'elles brillent presque en même temps.
4. Redémarrer une carte : elle repart décalée, puis s'accorde de nouveau.

## À l'écran

<video src="/img/software/micropython/projets/lucioles-video.webm" poster="/img/software/micropython/projets/lucioles-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : trois lucioles côte à côte brillent d'abord chacune à son rythme, puis de plus en plus ensemble"></video>

Une luciole, dont le corps devient jaune quand elle brille ; la LED verte s'allume en même temps. En bas, « Voisines » donne le nombre de cartes entendues.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/lucioles/lucioles.ino

```

<EssayerExemple id="projets/lucioles" source="sample" />

## Comprendre le croquis

- **Comment une carte sait-elle que sa voisine brille ?** Chacune annonce par radio le nombre de fois où elle a brillé. Quand ce nombre change, la voisine vient de briller.
- **Comment se rapprochent-elles ?** À chaque éclat d'une voisine, la carte avance ou recule un peu le sien, de 30 % de l'écart (`ELAN`). Comme l'autre fait pareil, l'écart fond vite.
- **Pourquoi pas 100 % d'un coup ?** Avec plusieurs voisines, la carte sauterait de l'une à l'autre à chaque éclat. De petites corrections tiennent compte de toutes.
- **Pourquoi l'accord n'est-il pas parfait ?** Une annonce met un court instant à arriver. `RETARD_MS` en tient compte, mais ce temps varie un peu.

**Défi** : faire briller la LED en bleu tant que la carte n'a entendu aucune voisine.

<details>
<summary>Une solution</summary>

`presentes` compte les voisines entendues. Dans `briller()` :

```cpp norun
  led.on(presentes > 0 ? SteamiLed::GREEN : SteamiLed::BLUE);
```

</details>

**En MicroPython** : [Des lucioles qui s'accordent](/docs/software/micropython/projets/plusieurs/lucioles).

**Pour comprendre** : [Messages radio](/docs/software/arduino/explorer/radio/messages-radio).
