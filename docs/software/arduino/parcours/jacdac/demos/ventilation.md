---
title: 'Ventilation automatique'
sidebar_label: 'Ventilation automatique'
sidebar_position: 21
description: 'Démo Jacdac sur la carte STeaMi en Arduino : un relais met en marche un ventilateur quand la température dépasse une consigne.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Ventilation automatique

Un petit ventilateur démarre quand il fait trop chaud et s'arrête quand la température est redescendue. Au départ, la consigne est 2 degrés au-dessus de la température mesurée. Le bouton A de la carte la baisse d'un demi-degré, le bouton B la monte.

<video src="/img/software/jacdac/ventilation.webm" poster="/img/software/jacdac/ventilation.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la température monte, le relais met le ventilateur en marche, puis l'arrête quand elle est redescendue"></video>

## Matériel

- [capteur de température et d'humidité](../environnement.md) (Env Sensor) ;
- [relais](../relais.md) (Relay) ;
- [module Power](../power.md) avec son chargeur ;
- un ventilateur de 5 V avec sa pile ou son alimentation, dont un fil passe par le contact du relais.

Sans ventilateur, écouter le clic du relais. Pour essayer sans attendre, baisser la consigne avec A ou réchauffer le capteur dans la main.

:::danger Jamais le secteur

Le contact du relais accepte 5 V et 1 A au plus, selon KittenBot. Ne jamais y brancher un appareil relié à une prise électrique.

:::

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-ventilation/jacdac-ventilation.ino

```

<EssayerExemple id="communication/jacdac-ventilation" source="sample" />

## Comment ça marche

- `decider()` met en marche au-dessus de la consigne, et n'arrête qu'un demi-degré plus bas. Cet écart, l'hystérésis, évite que le relais claque sans arrêt autour de la consigne.
- Capteur débranché, `decider()` renvoie `false` : le ventilateur s'arrête.
- Le croquis compare l'état voulu à `relais.isOn()`, lu dans le module. Si le relais redémarre et ouvre son contact, il est refermé au tour suivant.
- `afficher()` ne redessine l'écran que si son contenu change.

## Pour aller plus loin

- Mettre `ECART` à 0 et écouter le relais quand la température est proche de la consigne.
- Inverser la décision : allumer une petite lampe à pile quand il fait trop froid.
