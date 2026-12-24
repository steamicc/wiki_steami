---
title: Une respiration guidée
sidebar_position: 3
description: 'Un cercle qui grandit et rétrécit, à suivre pour se calmer.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une respiration guidée

Inspirer pendant que le cercle grandit, bloquer, souffler pendant qu'il rétrécit. A met en pause.

![Écran rond de la carte : Inspire, écrit dans un disque bleu](/img/software/micropython/projets/respiration.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/respiration/respiration.ino

```

<EssayerExemple id="projets/respiration" source="sample" />

La taille dépend de la **part** du temps écoulé, un nombre entre 0 et 1. Que la carte dessine vite ou lentement, l'étape dure toujours le même temps.

**Défi** : s'arrêter après cinq respirations, avec un message.

<details>
<summary>Une solution</summary>

Au début de `loop()`, `return` termine le tour sans lancer de nouvelle respiration :

```cpp norun
  if (compte == 5) {
    dessinerCercle("Bravo", 1);
    ecran.show();
    delay(1000);
    return;
  }
```

</details>

**En MicroPython** : [Une respiration guidée](/docs/software/micropython/projets/objets/respiration).

**Pour comprendre** : [Les formes](/docs/software/arduino/explorer/ecran/dessiner/formes).
