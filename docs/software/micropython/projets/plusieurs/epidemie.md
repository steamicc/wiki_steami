---
title: Simuler une épidémie par radio
sidebar_position: 4
description: 'La classe entière devient un modèle de contagion.'
---

<!-- cspell:ignore activites projets -->

# Simuler une épidémie par radio

Chaque carte est une personne : verte si elle est saine, rouge si elle est malade, bleue si elle est guérie. A rend malade une première carte. Une carte saine proche d'une malade a une chance sur dix par seconde de l'attraper. B vaccine, MENU rend saine.

**Matériel** : deux cartes ou plus, une par personne, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune. Sans carte, l'ouvrir dans deux onglets de STeaMi Python (voir [À plusieurs cartes](/docs/software/micropython/projets/plusieurs)).

![Écran rond de la carte : un grand disque rouge, Malade, et le temps restant ; un petit point au-dessus pour la carte voisine](/img/software/micropython/projets/epidemie.webp)

```python file=.external/micropython-steami-sample/examples/projets/epidemie/main.py

```

La force du signal radio sert de distance : sous `SIGNAL_MIN`, la carte malade est jugée trop loin. C'est approximatif, car un corps ou un mur affaiblit aussi le signal. Les petits points du haut sont les cartes entendues. La console compte chaque sorte, et l'onglet [Courbes](/docs/software/micropython/outils/steami-python/courbes) trace l'épidémie. Ce modèle ne reproduit aucune maladie réelle.

**Défi** : ajouter un masque, mis ou retiré avec le haut de la croix, qui divise le risque par deux.

<details>
<summary>Une solution</summary>

Créer la variable, à côté de `secondes = 0` :

```python norun
masque = False
```

Lire le bouton, avec les autres :

```python norun
    if boutons.was_pressed('UP'):
        masque = not masque
        print('Masque :', masque)
```

Calculer le risque chaque seconde, avant la boucle `for` :

```python norun
        risque = RISQUE / 2 if masque else RISQUE
```

Enfin, remplacer `random() < RISQUE` par `random() < risque`.

</details>

**Dossier** : <LienSample id="projets/epidemie" />.

**En Arduino** : [Simuler une épidémie par radio](/docs/software/arduino/projets/plusieurs/epidemie).

**Pour comprendre** : [Messages radio](/docs/software/micropython/explorer/radio/messages-radio).
