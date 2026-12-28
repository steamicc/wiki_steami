---
title: 'Ventilation automatique'
sidebar_label: 'Ventilation automatique'
sidebar_position: 21
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : un relais met en marche un ventilateur quand la température dépasse une consigne.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Ventilation automatique

![Un ventilateur à pile rafraîchit un personnage qui a chaud ; un autre surveille un grand thermomètre](/img/software/jacdac/demo-ventilation-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un petit ventilateur démarre quand il fait trop chaud et s'arrête quand la température est redescendue. Au départ, la consigne est 2 degrés au-dessus de la température mesurée. Le bouton A de la carte la baisse d'un demi-degré, le bouton B la monte.

<video src="/img/software/jacdac/ventilation.webm" poster="/img/software/jacdac/ventilation.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la température monte, le relais met le ventilateur en marche, puis l'arrête quand elle est redescendue"></video>

## Matériel

- [capteur de température et d'humidité](../environnement.md) (Env Sensor) ;
- [relais](../relais.md) (Relay) ;
- [module Power](../power.md) avec son chargeur ;
- un ventilateur de 5 V avec sa pile ou son alimentation, dont un fil passe par le contact du relais.

:::danger Jamais le secteur

Le contact du relais accepte 5 V et 1 A au plus, selon KittenBot. Ne jamais y brancher un appareil relié à une prise électrique.

:::

## Montage

:::warning Module Power obligatoire

Le connecteur de la carte ne fournit pas assez de courant pour un relais. Brancher le module Power sur la chaîne Jacdac, et son chargeur sur une prise, avant de lancer le programme (voir [Alimentation](../index.md#alimentation)). Si le module Power manque, le message `J05` s'affiche dans la console.

:::

[![La carte, le capteur de température et d'humidité, le relais et le module Power sont sur un même câble. Un fil du ventilateur passe par le relais, l'autre va directement à la pile. Le ventilateur démarre au-dessus de la consigne et s'arrête un demi-degré plus bas](/img/diagrams/jacdac-ventilation.svg)](pathname:///img/diagrams/jacdac-ventilation.svg)

1. Brancher les trois modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre, et le chargeur sur le module Power.
2. Laisser la pile débranchée. Relier un fil du ventilateur à une vis du bornier vert du relais, et l'autre vis à la pile. Relier le second fil du ventilateur directement à la pile.
3. Vérifier que rien ne touche les pales, puis brancher la pile.

Sans ventilateur, la démo marche aussi : le clic du relais suffit pour suivre ce qui se passe.

## Essayer

1. Lancer le programme. L'écran affiche la température en blanc, la consigne et « Arrêt ».
2. Appuyer plusieurs fois sur le bouton A, jusqu'à ce que la consigne passe sous la température. Le relais fait un clic, le ventilateur tourne, la température passe au vert et l'écran affiche « En marche ».
3. Appuyer plusieurs fois sur le bouton B : la consigne remonte et le ventilateur s'arrête.
4. Régler la consigne juste au-dessus de la température, puis tenir le capteur dans la main. Il se réchauffe et le ventilateur démarre.
5. Lâcher le capteur et attendre. Le ventilateur s'arrête quand la température est redescendue un demi-degré sous la consigne.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-ventilation/main.py

```

**Dossier** : <LienSample id="communication/jacdac-ventilation" />.

## Comment ça marche

- `decider()` met en marche au-dessus de la consigne, et n'arrête qu'un demi-degré plus bas. Cet écart, l'hystérésis, évite que le relais claque sans arrêt autour de la consigne.
- Capteur débranché, `decider()` renvoie `False` : le ventilateur s'arrête.
- Le programme compare l'état voulu à `relais.is_on()`, lu dans le module. Si le relais redémarre et ouvre son contact, il est refermé au tour suivant.
- Le bloc `finally` ouvre le contact quand le programme s'arrête.

## Pour aller plus loin

- Mettre `ECART` à 0 et écouter le relais quand la température est proche de la consigne.
- Inverser la décision : allumer une petite lampe à pile quand il fait trop froid.
