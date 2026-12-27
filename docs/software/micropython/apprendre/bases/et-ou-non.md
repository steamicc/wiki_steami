---
title: Et, ou, non
sidebar_position: 5
description: 'Combiner deux boutons.'
---

<!-- cspell:ignore bases elif -->

# Et, ou, non

`and` (et), `or` (ou) et `not` (non) combinent des conditions. La LED est verte quand A et B sont appuyés ensemble, bleue quand un seul l'est.

```python file=.external/micropython-steami-sample/examples/bases/et-ou-non/main.py simuler consigne="Tenir A, ou tenir B : LED bleue. Tenir les deux, avec les touches du clavier ou deux doigts : LED verte."

```

![Le bas de la carte V1c, quatre fois. Aucun bouton : la LED est éteinte. A seul ou B seul : la LED est bleue, car a or b est vrai. A et B ensemble : la LED est verte, car a and b est vrai.](/img/diagrams/bases-et-ou-non.svg)

| A      | B      | `a and b` | `a or b` | `not a` |
| ------ | ------ | --------- | -------- | ------- |
| lâché  | lâché  | faux      | faux     | vrai    |
| appuyé | lâché  | faux      | vrai     | faux    |
| lâché  | appuyé | faux      | vrai     | vrai    |
| appuyé | appuyé | vrai      | vrai     | faux    |

L'ordre des questions compte. `a or b` est vrai aussi quand les deux boutons sont appuyés : poser cette question en premier empêcherait la LED de devenir verte.

**Défi** : allumer la LED en rouge quand aucun bouton n'est appuyé.

<details>
<summary>Une solution</summary>

Ajouter une branche à la fin :

```python norun
    if a and b:
        led.on(Led.GREEN)
    elif a or b:
        led.on(Led.BLUE)
    elif not a and not b:
        led.on(Led.RED)
```

`else:` suffirait ici : quand les deux premières conditions sont fausses, aucun bouton n'est appuyé.

</details>

**Dossier** : <LienSample id="bases/et-ou-non" />.

**La suite** : [La boucle for](/docs/software/micropython/apprendre/bases/boucle-for)
