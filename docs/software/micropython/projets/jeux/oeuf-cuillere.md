---
title: La course à l'œuf
sidebar_position: 7
description: "Avancer sans faire tomber l'œuf, la carte tenue à plat."
---

<!-- cspell:ignore activites projets -->

# La course à l'œuf

Tenir la carte à plat comme une cuillère, et marcher sans faire tomber l'œuf. Il roule du côté où la carte penche. A lance une partie.

![Écran rond de la carte : un œuf blanc au jaune visible, dans un grand cercle](/img/software/micropython/projets/oeuf-cuillere.webp)

```python file=.external/micropython-steami-sample/examples/projets/oeuf-cuillere/main.py

```

À chaque image, l'inclinaison change la **vitesse**, et la vitesse change la **position**. L'œuf continue donc de rouler un peu quand la carte redevient plate. `FREIN` lui retire 3 % de sa vitesse à chaque fois.

**Défi** : rendre l'œuf de plus en plus vif pendant la partie.

<details>
<summary>Une solution</summary>

Calculer l'élan à chaque image. Il double en dix secondes et triple en vingt :

```python norun
        elan = ELAN * (1 + ticks_diff(ticks_ms(), debut) / 10000)
        vx = (vx + a.y * elan * r) * FREIN
        vy = (vy - a.x * elan * r) * FREIN
```

</details>

**Dossier** : <LienSample id="projets/oeuf-cuillere" />.

**En Arduino** : [La course à l'œuf](/docs/software/arduino/projets/jeux/oeuf-cuillere).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
