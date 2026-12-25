---
title: Si, sinon si, sinon
sidebar_position: 4
description: 'Une couleur de LED selon la température.'
---

<!-- cspell:ignore bases elif -->

# Si, sinon si, sinon

Une condition pose une question dont la réponse est vrai ou faux : la température dépasse-t-elle 25 °C ? le bouton est-il appuyé ? Selon la réponse, le programme exécute certaines lignes ou les saute.

`if` (si), `elif` (sinon si) et `else` (sinon) choisissent une branche parmi plusieurs. La LED devient bleue sous 19 °C, rouge au-dessus de 25 °C et verte entre les deux.

![La LED de la carte trois fois : bleue quand il fait froid, verte entre les deux, rouge quand il fait chaud](/img/software/micropython/bases/conditions.webp)

```python file=.external/micropython-steami-sample/examples/bases/conditions/main.py simuler consigne="Faire glisser Température sous 19 °C, puis au-dessus de 25 °C : la LED change de couleur."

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

**La suite** : [Et, ou, non](/docs/software/micropython/apprendre/bases/et-ou-non)
