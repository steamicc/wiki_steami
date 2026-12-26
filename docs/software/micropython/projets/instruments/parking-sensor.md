---
title: Le radar de recul
sidebar_position: 11
description: "Des bips de plus en plus rapides à l'approche d'un obstacle."
---

<!-- cspell:ignore activites projets -->

# Le radar de recul

Entendre un obstacle approcher, comme avec le radar de recul d'une voiture : les bips se rapprochent en même temps que lui.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le radar dans la page.

## Essayer

[![Au-delà de 20 cm, silence. À 15 cm, des bips espacés. À 5 cm, des bips très rapprochés](/img/diagrams/projet-radar-recul.svg)](pathname:///img/diagrams/projet-radar-recul.svg)

1. Poser la carte écran vers le haut, sans rien au-dessus.
2. Descendre lentement la main vers la carte.
3. À 20 cm, les bips commencent. Ils accélèrent quand la main s'approche.
4. Remonter la main : ils ralentissent, puis s'arrêtent.

## Dans la console

La distance mesurée, par exemple `Distance : 87 mm`.

## Le programme

```python file=.external/micropython-steami-sample/examples/vl53l1x/parking-sensor/main.py simuler consigne="Activer le son, puis baisser Distance sous 200 mm : les bips s'accélèrent."

```

## Comprendre le programme

- **Comment la distance devient-elle un rythme ?** Le programme calcule une pause entre deux bips : 700 millisecondes à 20 cm, la moitié à mi-chemin, et presque rien tout près.
- **Pourquoi ne pas simplement attendre avec `sleep_ms()` ?** Pendant une attente, la carte ne mesurerait plus rien et réagirait en retard. Le programme note plutôt l'heure du dernier bip et regarde, à chaque mesure, si la pause est écoulée.
- **Pourquoi les bips n'accélèrent-ils plus en dessous de 6 cm ?** Le capteur donne cinq mesures par seconde. Il ne peut pas y avoir plus d'un bip par mesure.

**Dossier** : <LienSample id="vl53l1x/parking-sensor" />.

**En Arduino** : [Le radar de recul](/docs/software/arduino/projets/instruments/parking-sensor).

**Pour comprendre** : [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer).
