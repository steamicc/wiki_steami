---
title: Solide, liquide, gaz
sidebar_position: 1
description: 'Des particules qui bougent plus quand il fait chaud.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites deplacer projets -->

# Solide, liquide, gaz

Vingt particules réagissent à la température de la carte. Cette matière imaginaire fond à 26 °C et bout à 30 °C : souffler sur la carte, ou la tenir entre ses mains, suffit à la réchauffer.

![Trois écrans ronds côte à côte : particules bleues bien rangées pour Solide, blanches au fond du récipient pour Liquide, rouges et dispersées pour Gaz](/img/software/micropython/projets/etats-matiere.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/etats-matiere/etats-matiere.ino

```

<EssayerExemple id="projets/etats-matiere" source="sample" />

Solide : chaque particule tremble autour de sa place. Liquide : elles se déplacent au hasard, sans dépasser la surface. Gaz : elles filent tout droit et rebondissent. Leur **nombre** ne change jamais. Le modèle ignore beaucoup de choses : les particules réelles sont bien plus nombreuses, se cognent entre elles et s'attirent.

**Défi** : faire accélérer les particules du gaz quand la température monte.

<details>
<summary>Une solution</summary>

À 30 °C, la vitesse ne change pas ; à 40 °C, elle double. `voler()` doit connaître la température, et `(int)` garde un nombre entier de pixels :

```cpp norun
void voler(Particule &p, float temperature) {
  p.x += p.vitesseX * (int)(temperature - 20) / 10;
  p.y += p.vitesseY * (int)(temperature - 20) / 10;
```

Dans `deplacer()`, la lui donner :

```cpp norun
    voler(p, temperature);
```

</details>

**En MicroPython** : [Solide, liquide, gaz](/docs/software/micropython/projets/modeles/etats-matiere).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/arduino/explorer/environnement/mesurer).
