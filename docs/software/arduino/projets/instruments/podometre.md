---
title: Un podomètre
sidebar_position: 1
description: "Compter ses pas avec l'accéléromètre."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Un podomètre

Marcher avec la carte à la main ou dans une poche. L'arc avance vers l'objectif, et un visage content le fête. MENU remet à zéro.

![Écran rond de la carte : 3 pas et le début d'un arc jaune](/img/software/micropython/projets/podometre.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/podometre/podometre.ino

```

<EssayerExemple id="projets/podometre" source="sample" />

À chaque pas, la force mesurée monte puis redescend. Le croquis utilise **deux** seuils : un pas compte au-dessus de 1,25 g, et le suivant n'est possible qu'après un retour sous 1,1 g. Avec un seul seuil, une force qui tremble autour de lui compterait plusieurs pas.

**Défi** : afficher aussi la distance parcourue, avec des pas de 65 cm.

<details>
<summary>Une solution</summary>

Ajouter une constante, à mesurer sur sa propre marche :

```cpp norun
const float PAS_M = 0.65;  // longueur d'un pas
```

Puis, dans `afficher()`, après la ligne qui montre le nombre de pas :

```cpp norun
    char distance[16];
    snprintf(distance, sizeof(distance), "%d m", (int)lrintf(pas * PAS_M));
    ecran.subtitle(distance);
```

</details>

**En MicroPython** : [Un podomètre](/docs/software/micropython/projets/instruments/podometre).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/arduino/explorer/mouvement/acceleration).
