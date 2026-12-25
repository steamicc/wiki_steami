---
title: 'Chasse au soleil'
sidebar_label: 'Chasse au soleil'
sidebar_position: 25
description: 'Démo Jacdac sur la carte STeaMi en Arduino : trouver la direction la plus lumineuse pour un panneau solaire.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar -->

# Chasse au soleil

Où orienter un panneau solaire ? Tourner lentement le module dans toutes les directions : l'écran montre la lumière reçue et garde le record. La jauge est verte tant que la mesure reste à 3 points ou moins du record, et jaune sinon : après un tour complet, elle ne redevient verte que dans la meilleure direction. Le bouton A efface le record, pour recommencer à une autre heure ou dans une autre pièce.

<video src="/img/software/jacdac/chasse-soleil.webm" poster="/img/software/jacdac/chasse-soleil.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : le module fait un tour complet, puis revient vers le soleil et la jauge redevient verte"></video>

## Matériel

- [capteur solaire](../soleil.md) (Solar Sensor).

:::warning Protéger ses yeux

Ne jamais regarder le soleil en face : c'est l'écran qu'il faut regarder.

:::

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-chasse-soleil/jacdac-chasse-soleil.ino

```

<EssayerExemple id="communication/jacdac-chasse-soleil" source="sample" />

## Comment ça marche

- `loop()` garde la plus grande valeur dans `record`. Une mesure `NAN`, quand le module est débranché, ne change rien : aucune comparaison avec `NAN` n'est vraie.
- `bonneDirection()` accepte 3 points d'écart avec le record : la lumière varie un peu, même sans bouger le module.
- `gauge()` dessine la mesure sous forme d'arc.

## Pour aller plus loin

- Refaire la chasse le matin, à midi et le soir, et comparer les directions trouvées.
- Noter la lumière tous les 30 degrés et tracer la courbe.
