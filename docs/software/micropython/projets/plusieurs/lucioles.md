---
title: Des lucioles qui s'accordent
sidebar_position: 2
description: 'Chaque carte se règle sur ses voisines, sans chef.'
---

<!-- cspell:ignore activites projets -->

# Des lucioles qui s'accordent

Chaque carte brille toutes les trois secondes, en partant d'un moment différent. Peu à peu, les cartes voisines s'accordent, comme certaines lucioles, sans chef et sans horloge commune.

**Matériel** : deux cartes ou plus, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune. Sans carte, l'ouvrir dans deux onglets de STeaMi Python (voir [À plusieurs cartes](/docs/software/micropython/projets/plusieurs)).

![Écran rond de la carte : une luciole au ventre jaune allumé et Voisines : 1](/img/software/micropython/projets/lucioles.webp)

```python file=.external/micropython-steami-sample/examples/projets/lucioles/main.py

```

Quand une voisine brille, la carte avance ou recule un peu son propre éclat, de 30 % de l'écart. `RETARD_MS` tient compte du temps que met l'annonce à arriver. L'accord n'est pas parfait : dans le simulateur, il reste souvent deux à trois dixièmes de seconde d'écart.

**Défi** : faire briller la LED en bleu tant que la carte n'a entendu aucune voisine.

<details>
<summary>Une solution</summary>

`comptes` range les voisines entendues. Un dictionnaire vide vaut faux dans une condition :

```python norun
        led.on(Led.GREEN if comptes else Led.BLUE)
```

</details>

**Dossier** : <LienSample id="projets/lucioles" />.

**En Arduino** : [Des lucioles qui s'accordent](/docs/software/arduino/projets/plusieurs/lucioles).

**Pour comprendre** : [Messages radio](/docs/software/micropython/explorer/radio/messages-radio).
