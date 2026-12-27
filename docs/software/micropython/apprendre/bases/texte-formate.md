---
title: Écrire une valeur dans un texte
sidebar_position: 12
description: 'Une phrase avec une mesure dedans.'
---

<!-- cspell:ignore bases ERQMRXU VWHDPL ellimac formate prenom planetes -->

# Écrire une valeur dans un texte

Un texte précédé de `f` peut contenir des valeurs entre accolades. Python remplace chaque accolade par sa valeur.

```python file=.external/micropython-steami-sample/examples/bases/texte-formate/main.py simuler consigne="Faire glisser Température ou Humidité : la phrase suivante change."

```

La console affiche :

```text
Il fait 21.5 °C, avec 45 % d'humidité.
```

![Les valeurs mesurées, 21.5237 et 45.183, prennent la place des accolades de la phrase, arrondies à une décimale et sans décimale : Il fait 21.5 °C, avec 45 % d'humidité](/img/diagrams/bases-texte-formate.svg)

Après le `:`, `.1f` demande une décimale et `.0f` aucune. La valeur gardée dans la variable ne change pas, seul l'affichage est arrondi.

**Défi** : ajouter la pression à la phrase, en hectopascals.

<details>
<summary>Une solution</summary>

Importer et démarrer le capteur, comme les deux autres :

```python norun
from steami import Humidity, Pressure, Temperature

barometre = Pressure()
barometre.begin()
```

Puis ajouter une phrase dans la boucle. Les accolades acceptent aussi un appel de fonction :

```python norun
    print(f'La pression est de {barometre.read():.0f} hPa.')
```

</details>

**Dossier** : <LienSample id="bases/texte-formate" />.

**La suite** : [Les fonctions](/docs/software/micropython/apprendre/bases/fonctions)
