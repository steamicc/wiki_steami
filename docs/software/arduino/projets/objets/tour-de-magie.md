---
title: Un tour de magie
sidebar_position: 5
description: 'Un aimant caché commande la carte.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets elif -->

# Un tour de magie

Un camarade passe la main au-dessus du chapeau : rien. Le magicien passe la sienne, un petit aimant caché entre les doigts : un visage sort du chapeau. Garder l'aimant loin des cartes bancaires.

![Écran rond de la carte : un visage jaune souriant sort d'un chapeau gris au ruban rouge](/img/software/micropython/projets/tour-de-magie.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/tour-de-magie/tour-de-magie.ino

```

<EssayerExemple id="projets/tour-de-magie" source="sample" />

La Terre a son propre champ magnétique, et un meuble en fer le change. Le croquis mesure donc le champ **sans** aimant au démarrage, `repos`, puis surveille l'écart. Démarrer la carte avant de sortir l'aimant.

**Défi** : inverser le tour : le visage est là au départ, et l'aimant le fait disparaître.

<details>
<summary>Une solution</summary>

Échanger les deux cas, en déplaçant `!` :

```cpp norun
  if (!aimant && !sorti) {
```

et, plus bas :

```cpp norun
  } else if (sorti && aimant) {
```

</details>

**En MicroPython** : [Un tour de magie](/docs/software/micropython/projets/objets/tour-de-magie).

**Pour comprendre** : [Le champ magnétique](/docs/software/arduino/explorer/mouvement/boussole#mesurer-le-champ-magnétique).
