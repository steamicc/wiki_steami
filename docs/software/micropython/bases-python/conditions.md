---
title: Conditions
sidebar_position: 2
description: 'Choisir ce que fait la carte STeaMi avec if, elif, else, and, or et not, en MicroPython.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore bases elif -->

# Conditions

Une condition pose une question dont la réponse est vrai ou faux : la température dépasse-t-elle 25 °C ? le bouton est-il appuyé ? Selon la réponse, le programme exécute certaines lignes ou les saute.

<TOCInline toc={toc} />

## Si, sinon si, sinon {#conditions}

`if` (si), `elif` (sinon si) et `else` (sinon) choisissent une branche parmi plusieurs. La LED devient bleue sous 19 °C, rouge au-dessus de 25 °C et verte entre les deux.

![La LED de la carte trois fois : bleue quand il fait froid, verte entre les deux, rouge quand il fait chaud](/img/software/micropython/bases/conditions.webp)

```python file=.external/micropython-steami-sample/examples/bases/conditions/main.py

```

La console affiche :

```text
Trop froid : 15.0
Bien : 21.0
Trop chaud : 28.0
```

Python lit les conditions de haut en bas et s'arrête à la première qui est vraie. **Une seule** branche est exécutée. Ce sont les espaces au début des lignes, l'indentation, qui disent quelles lignes appartiennent à la branche.

**Défi** : ajouter une quatrième couleur, le magenta, au-dessus de 30 °C. Le rouge et le bleu allumés ensemble le donnent.

<details>
<summary>Une solution</summary>

La nouvelle branche se place **avant** celle des 25 °C. Après elle, elle ne servirait jamais : à 32 °C, `temperature > 25` est déjà vrai.

```python norun
    if temperature < 19:
        led.on(Led.BLUE)
        print('Trop froid :', temperature)
    elif temperature > 30:
        led.on(Led.RED)
        led.on(Led.BLUE)
        print('Beaucoup trop chaud :', temperature)
    elif temperature > 25:
        led.on(Led.RED)
        print('Trop chaud :', temperature)
    else:
        led.on(Led.GREEN)
        print('Bien :', temperature)
```

</details>

**Dossier** : <LienSample id="bases/conditions" />.

## Et, ou, non {#et-ou-non}

`and` (et), `or` (ou) et `not` (non) combinent des conditions. La LED est verte quand A et B sont appuyés ensemble, bleue quand un seul l'est.

```python file=.external/micropython-steami-sample/examples/bases/et-ou-non/main.py

```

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
