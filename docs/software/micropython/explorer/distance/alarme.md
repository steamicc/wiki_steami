---
title: Une alarme de proximité
sidebar_position: 3
description: "Le buzzer sonne à moins de 20 cm, de plus en plus aigu quand l'objet s'approche."
---

<!-- cspell:ignore activites projets frequence -->

# Une alarme de proximité

![Un personnage approche d'un bocal de biscuits à pas de loup ; un gardien siffle pour l'arrêter](/img/software/explorer/distance-alarme-banniere.webp)

Ce programme transforme la carte en alarme : le buzzer sonne quand un objet est à moins de 20 cm du capteur de distance, et le son devient plus aigu quand l'objet s'approche.

**Matériel** : la carte seule.

```python file=.external/micropython-steami-sample/examples/vl53l1x/proximity-alert/main.py

```

**Dossier** : <LienSample id="vl53l1x/proximity-alert" />.

## Essayer

[![Main au-dessus du capteur : à plus de 20 cm, silence ; à 15 cm, un son grave de 750 Hz ; à 5 cm, un son plus aigu de 1250 Hz](/img/diagrams/distance-alarme.svg)](pathname:///img/diagrams/distance-alarme.svg)

1. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Sans rien à moins de 20 cm, le buzzer se tait et la console écrit les distances mesurées.
2. Placer une main à environ 15 cm : le buzzer sonne en continu, et la console écrit par exemple `Distance : 150 mm`.
3. Descendre la main jusqu'à 5 cm environ : le son devient de plus en plus aigu.
4. Remonter la main au-dessus de 20 cm : le son s'arrête.

## Comment ça marche

Le programme sonne dès que la distance est inférieure à 200 mm (`SEUIL_MM`), et change de fréquence avec la distance. La fréquence vaut `1500 - 5 × mesure` hertz : 1500 Hz contre le capteur, 1000 Hz à 100 mm, 505 Hz à 199 mm. `max(500, min(1500, frequence))` la garde entre 500 et 1500 Hz. `tone(frequence)`, sans durée, fait sonner le buzzer jusqu'au `tone()` ou au `no_tone()` suivant (voir [Buzzer](/docs/software/micropython/explorer/son/buzzer)) : chaque mesure change la fréquence, sans interrompre le son.

Le programme lit avec `read()` de la classe `Distance`, qui ne laisse pas tester `data_ready()` : chaque tour de boucle attend une nouvelle mesure. `Distance.read()` renvoie −1 quand le capteur ne voit rien (mesure de 0) : le test `0 < mesure < SEUIL_MM` laisse alors le buzzer muet. Le programme n'intercepte que `KeyboardInterrupt`, c'est-à-dire le clic sur **Arrêter** : le bloc `finally` coupe alors le buzzer. Si le capteur ne répond pas au démarrage, le programme écrit `VL53L1X absent :` suivi de la cause, puis s'arrête. Une mesure qui échoue ensuite ne l'arrête pas : `read()` renvoie aussi −1, le buzzer se tait et la boucle continue.

Attention aux distances extrêmes : ST ne garantit ses mesures qu'à partir de 4 cm environ.

**Voir aussi** : [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer) et le même programme [en Arduino](/docs/software/arduino/explorer/distance/alarme).
