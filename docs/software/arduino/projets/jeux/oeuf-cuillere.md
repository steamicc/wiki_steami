---
title: La course à l'œuf
sidebar_position: 7
description: "Avancer sans faire tomber l'œuf, la carte tenue à plat."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# La course à l'œuf

Marcher avec un œuf dans une cuillère, sans le faire tomber. La cuillère, c'est la carte ; l'œuf roule du côté où elle penche.

**Matériel** : la carte, alimentée par sa batterie.

## Essayer

[![Pencher la carte à droite change la vitesse de l'œuf : il accélère vers la droite. Sa vitesse change sa position : il avance vers la droite. Le programme refait ces trois étapes à chaque image](/img/diagrams/projet-oeuf.svg)](pathname:///img/diagrams/projet-oeuf.svg)

1. Tenir la carte à plat, écran vers le haut.
2. Appuyer sur le **bouton A** : l'œuf part du centre.
3. Marcher en gardant l'œuf dans le cercle. S'il roule à droite, pencher un peu la carte à gauche.
4. Si l'œuf sort du cercle, c'est perdu : « Splash ! ».
5. Appuyer de nouveau sur le **bouton A** et essayer de battre son record.

## À l'écran

<video src="/img/software/micropython/projets/oeuf-cuillere-video.webm" poster="/img/software/micropython/projets/oeuf-cuillere-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : l'œuf glisse dans son cercle selon l'inclinaison de la carte, le temps passe, puis l'œuf sort du cercle et l'écran Splash ! donne 12 secondes"></video>

L'œuf dans son cercle et, en bas, le temps tenu en secondes. Avant une partie, l'écran rappelle le record.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/oeuf-cuillere/oeuf-cuillere.ino

```

<EssayerExemple id="projets/oeuf-cuillere" source="sample" />

## Comprendre le croquis

- **Pourquoi l'œuf ne s'arrête-t-il pas tout de suite ?** Pencher la carte ne change pas directement sa place, mais sa **vitesse**. Quand la carte redevient plate, l'œuf garde son élan.
- **À quoi sert `FREIN` ?** À imiter le frottement : à chaque image, l'œuf perd 3 % de sa vitesse. Sans frein, il ne ralentirait jamais.
- **Trop difficile ?** Diminuer `ELAN` : l'œuf réagit moins vite.

**Défi** : rendre l'œuf de plus en plus vif pendant la partie.

<details>
<summary>Une solution</summary>

Calculer l'élan à chaque image. Il double en dix secondes et triple en vingt :

```cpp norun
    float elan = ELAN * (1 + (millis() - debut) / 10000.0f);
    vx = (vx + a.y * elan * r) * FREIN;
    vy = (vy - a.x * elan * r) * FREIN;
```

</details>

**En MicroPython** : [La course à l'œuf](/docs/software/micropython/projets/jeux/oeuf-cuillere).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/arduino/explorer/mouvement/acceleration).
