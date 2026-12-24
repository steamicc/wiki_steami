---
title: Solide, liquide, gaz
sidebar_position: 1
description: 'Des particules qui bougent plus quand il fait chaud.'
---

<!-- cspell:ignore activites projets -->

# Solide, liquide, gaz

Vingt particules réagissent à la température de la carte. Cette matière imaginaire fond à 26 °C et bout à 30 °C : souffler sur la carte, ou la tenir entre ses mains, suffit à la réchauffer. Dans le simulateur, déplacer le curseur **Température**.

![Trois écrans ronds côte à côte : particules bleues bien rangées pour Solide, blanches au fond du récipient pour Liquide, rouges et dispersées pour Gaz](/img/software/micropython/projets/etats-matiere.webp)

```python file=.external/micropython-steami-sample/examples/projets/etats-matiere/main.py

```

Solide : chaque particule tremble autour de sa place. Liquide : elles se déplacent au hasard, sans dépasser la surface. Gaz : elles filent tout droit et rebondissent. Leur **nombre** ne change jamais. Le modèle ignore beaucoup de choses : les particules réelles sont bien plus nombreuses, se cognent entre elles et s'attirent.

**Défi** : faire accélérer les particules du gaz quand la température monte.

<details>
<summary>Une solution</summary>

À 30 °C, la vitesse ne change pas ; à 40 °C, elle double. `int()` et `//` gardent un nombre entier de pixels :

```python norun
        particules[i][axe] += vitesses[i][axe] * int(temperature - 20) // 10
```

</details>

**Dossier** : <LienSample id="projets/etats-matiere" />.

**En Arduino** : [Solide, liquide, gaz](/docs/software/arduino/projets/modeles/etats-matiere).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer).
