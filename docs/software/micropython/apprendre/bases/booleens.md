---
title: Vrai ou faux
sidebar_position: 2
description: 'Retenir un état allumé ou éteint.'
---

<!-- cspell:ignore bases booleens binaire allumee randint -->

# Vrai ou faux

Une variable peut ne garder qu'un oui ou un non : `True` (vrai) ou `False` (faux). On l'appelle un booléen. Ici, `allumee` retient l'état de la LED, et chaque appui sur A l'inverse.

![La LED de la carte allumée en vert, entre la croix et les boutons A, B et MENU](/img/software/micropython/bases/booleens.webp)

```python file=.external/micropython-steami-sample/examples/bases/booleens/main.py simuler consigne="Appuyer sur A : la LED s'allume en vert. Un second appui l'éteint."

```

La console affiche :

```text
Allumée : True
Allumée : False
```

`not allumee` donne le contraire de `allumee`. Le même bouton sert donc à allumer et à éteindre, comme un interrupteur.

**Défi** : ajouter le bouton B, qui éteint toujours la LED.

<details>
<summary>Une solution</summary>

Ajouter deux lignes juste avant `if allumee:` :

```python norun
    if boutons.was_pressed('B'):
        allumee = False
```

</details>

**Dossier** : <LienSample id="bases/booleens" />.

**La suite** : [Le hasard](/docs/software/micropython/apprendre/bases/hasard)
