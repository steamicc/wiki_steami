---
title: Une bougie à souffler
sidebar_position: 2
description: 'Souffler sur la carte éteint la flamme.'
---

<!-- cspell:ignore activites projets -->

# Une bougie à souffler

Souffler sur la carte éteint la flamme, et un filet de fumée monte. A la rallume.

![Écran rond de la carte : une bougie blanche et sa flamme rouge et jaune](/img/software/micropython/projets/bougie.webp)

```python file=.external/micropython-steami-sample/examples/projets/bougie/main.py

```

Le microphone entend le souffle comme un bruit fort. Un claquement de mains est fort aussi, mais bref : la flamme ne s'éteint que si le bruit dépasse `SEUIL_DB` pendant quatre images de suite. Si le bruit de la pièce suffit à l'éteindre, augmenter ce seuil.

**Défi** : fabriquer une bougie farceuse, qui se rallume toute seule au bout de quelques secondes.

<details>
<summary>Une solution</summary>

`etape` compte déjà les images depuis l'extinction :

```python norun
        if boutons.was_pressed('A') or etape > 40:
            allumee = True
            images_fortes = 0
            print('Allumée')
```

</details>

**Dossier** : <LienSample id="projets/bougie" />.

**En Arduino** : [Une bougie à souffler](/docs/software/arduino/projets/objets/bougie).

**Pour comprendre** : [Le niveau sonore](/docs/software/micropython/explorer/son/microphone/niveau).
