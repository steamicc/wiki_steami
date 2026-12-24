---
title: Sept secondes, pile
sidebar_position: 5
description: 'Arrêter le chronomètre à sept secondes, sans le voir.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites Resultat projets -->

# Sept secondes, pile

Appuyer sur A, compter sept secondes dans sa tête, appuyer de nouveau. L'écran montre le temps réel et garde le meilleur écart.

![Écran rond de la carte : Trop court, 6.93 s en vert et le record](/img/software/micropython/projets/sept-secondes.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/sept-secondes/sept-secondes.ino

```

<EssayerExemple id="projets/sept-secondes" source="sample" />

`millis()` compte les millisecondes depuis le démarrage. Une seule lecture ne dit rien, mais la différence entre deux donne une durée : `millis() - debut`. `abs()` retire le signe : une seconde trop tôt ou trop tard, l'écart est le même.

**Défi** : afficher aussi l'écart moyen de tous les essais. Diminue-t-il avec l'entraînement ?

<details>
<summary>Une solution</summary>

Créer deux variables, à côté de `record` :

```cpp norun
long total = 0;  // la somme des écarts, en ms
int essais = 0;
```

Dans `loop()`, les mettre à jour après chaque essai :

```cpp norun
  long ecart = abs(duree - CIBLE_MS);
  total += ecart;
  essais++;
```

Dans `montrerResultat()`, préparer la moyenne, puis l'afficher à la place de « A : rejouer » :

```cpp norun
  char moyenne[16];
  char ligne2[28];
  enSecondes(moyenne, sizeof(moyenne), total / essais);
  snprintf(ligne2, sizeof(ligne2), "Moyenne %s s", moyenne);
  ecran.subtitle(ligne, ligne2);
```

</details>

**En MicroPython** : [Sept secondes, pile](/docs/software/micropython/projets/jeux/sept-secondes).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
