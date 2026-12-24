---
title: Le niveau à bulle
sidebar_position: 9
description: 'Une bulle qui se centre quand la carte est à plat.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le niveau à bulle

Vérifier si une table ou une étagère est bien horizontale, comme avec un niveau de maçon.

**Matériel** : la carte seule.

## Essayer

[![Carte à plat, la bulle est au centre. Carte penchée, la bulle va vers le côté le plus haut](/img/diagrams/projet-niveau.svg)](pathname:///img/diagrams/projet-niveau.svg)

1. Poser la carte à plat, écran vers le haut : la bulle est au centre et « A PLAT » s'affiche en vert.
2. Pencher la carte : la bulle part vers le côté le plus haut, et l'angle s'affiche.
3. La poser sur le meuble à vérifier et lire l'angle.

Le niveau n'est pas à zéro sur une table bien horizontale ? Appuyer sur le **bouton A** sans bouger la carte : cette position devient le nouveau zéro. Le **bouton B** l'annule.

## À l'écran

<video src="/img/software/arduino/projets/spirit-level-video.webm" poster="/img/software/arduino/projets/spirit-level-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la carte s'incline, la bulle part du côté le plus haut et l'angle s'affiche ; à plat, elle revient au centre et devient verte"></video>

Un anneau, une croix et la bulle. En dessous, l'angle en degrés, ou « A PLAT » en vert quand il est de moins de 1 degré.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/ism330dl/spirit-level/spirit-level.ino

```

<EssayerExemple id="ism330dl/spirit-level" source="sample" />

## Comprendre le croquis

- **Comment la carte sent-elle la pente ?** L'accéléromètre mesure la pesanteur, qui tire toujours vers le bas. À plat, elle n'agit que dans un sens, à travers l'écran. Dès que la carte penche, une partie apparaît sur les côtés.
- **Pourquoi la bulle bouge-t-elle doucement ?** Le croquis mélange chaque mesure avec les précédentes : les petites secousses se voient moins. C'est un lissage.
- **Pourquoi deux limites, 1 et 1,5 degré ?** La carte est dite à plat sous 1 degré, et ne l'est plus au-dessus de 1,5. Avec une seule limite, l'affichage hésiterait sans arrêt quand l'angle est juste dessus.
- **Que fait le bouton A ?** Il retient la pente du moment et la retire des mesures suivantes. Ce zéro est oublié quand la carte redémarre.

**En MicroPython** : [Le niveau à bulle](/docs/software/micropython/projets/instruments/spirit-level) fait son zéro tout seul au démarrage, au lieu d'attendre un appui sur A, et juge la carte à plat d'après l'accélération, à moins de 0,05 g sur x et sur y, plutôt que d'après un angle.

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/arduino/explorer/mouvement/acceleration).
