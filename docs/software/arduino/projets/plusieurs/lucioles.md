---
title: Des lucioles qui s'accordent
sidebar_position: 2
description: 'Chaque carte se règle sur ses voisines, sans chef.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites presentes projets -->

# Des lucioles qui s'accordent

Chaque carte brille toutes les trois secondes, en partant d'un moment différent. Peu à peu, les cartes voisines s'accordent, comme certaines lucioles, sans chef et sans horloge commune.

**Matériel** : deux cartes ou plus, avec ce même croquis et la [pile radio](/docs/software/preparer/pile-radio) sur chacune. Une carte peut aussi exécuter le [programme en MicroPython](/docs/software/micropython/projets/plusieurs/lucioles) : les messages sont les mêmes.

![Écran rond de la carte : une luciole au ventre jaune allumé et Voisines : 1](/img/software/micropython/projets/lucioles.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/lucioles/lucioles.ino

```

<EssayerExemple id="projets/lucioles" source="sample" />

Quand une voisine brille, la carte avance ou recule un peu son propre éclat, de 30 % de l'écart. `RETARD_MS` tient compte du temps que met l'annonce à arriver. L'accord n'est pas parfait.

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
