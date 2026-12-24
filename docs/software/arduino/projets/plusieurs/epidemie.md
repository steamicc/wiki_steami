---
title: Simuler une épidémie par radio
sidebar_position: 4
description: 'La classe entière devient un modèle de contagion.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Simuler une épidémie par radio

Chaque carte est une personne : verte si elle est saine, rouge si elle est malade, bleue si elle est guérie. A rend malade une première carte. Une carte saine proche d'une malade a une chance sur dix par seconde de l'attraper. B vaccine, MENU rend saine.

**Matériel** : deux cartes ou plus, une par personne, avec ce même croquis et la [pile radio](/docs/software/preparer/pile-radio) sur chacune. Une carte peut aussi exécuter le [programme en MicroPython](/docs/software/micropython/projets/plusieurs/epidemie) : les messages sont les mêmes.

![Écran rond de la carte : un grand disque rouge, Malade, et le temps restant ; un petit point au-dessus pour la carte voisine](/img/software/micropython/projets/epidemie.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/epidemie/epidemie.ino

```

<EssayerExemple id="projets/epidemie" source="sample" />

La force du signal radio sert de distance : sous `SIGNAL_MIN`, la carte malade est jugée trop loin. C'est approximatif, car un corps ou un mur affaiblit aussi le signal. Les petits points du haut sont les cartes entendues. Le moniteur série compte chaque sorte, seconde après seconde. Ce modèle ne reproduit aucune maladie réelle.

**Défi** : ajouter un masque, mis ou retiré avec le haut de la croix, qui divise le risque par deux.

<details>
<summary>Une solution</summary>

Créer la variable, à côté de `secondes` :

```cpp norun
bool masque = false;
```

Lire le bouton dans `loop()`, avec les autres :

```cpp norun
  if (boutons.wasPressed(SteamiButton::UP)) {
    masque = !masque;
    Serial.println(masque ? "Avec masque" : "Sans masque");
  }
```

Enfin, changer la dernière ligne de `attraper()` :

```cpp norun
  float risque = masque ? RISQUE / 2 : RISQUE;
  return random(32768) / 32768.0f < risque;
```

</details>

**En MicroPython** : [Simuler une épidémie par radio](/docs/software/micropython/projets/plusieurs/epidemie).

**Pour comprendre** : [Messages radio](/docs/software/arduino/explorer/radio/messages-radio).
