---
title: Une boule magique
sidebar_position: 3
description: 'Poser une question, retourner la carte, lire la réponse.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites repondre projets reponse retournee -->

# Une boule magique

Penser à une question dont la réponse est oui ou non. Poser la carte écran vers le bas, puis la retourner : une réponse remonte peu à peu à la surface.

![Écran rond de la carte : une réponse en blanc dans un triangle bleu](/img/software/micropython/projets/boule-magique.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/boule-magique/boule-magique.ino

```

<EssayerExemple id="projets/boule-magique" source="sample" />

Le croquis attend `SCREEN_DOWN`, **puis** `SCREEN_UP`. La variable `retournee` se souvient de la première position : sans elle, une carte simplement posée écran vers le haut répondrait sans arrêt.

**Défi** : ne jamais donner deux fois de suite la même réponse.

<details>
<summary>Une solution</summary>

Retenir le numéro de la dernière réponse, en haut du croquis :

```cpp norun
int derniere = -1;  // pas encore de réponse
```

Dans `repondre()`, tirer de nouveau tant que le numéro est le même :

```cpp norun
  int choix = derniere;
  while (choix == derniere) {
    choix = random(NOMBRE_DE_REPONSES);
  }
  derniere = choix;
  Reponse reponse = REPONSES[choix];
```

</details>

**En MicroPython** : [Une boule magique](/docs/software/micropython/projets/jeux/boule-magique).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/arduino/explorer/mouvement/acceleration).
