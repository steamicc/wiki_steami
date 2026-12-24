---
title: Une alarme de proximité
sidebar_position: 3
description: "Le buzzer sonne à moins de 20 cm, de plus en plus aigu quand l'objet s'approche."
---

<!-- cspell:ignore activites projets frequence -->

# Une alarme de proximité

Ce programme transforme la carte en alarme : le buzzer sonne quand un objet est à moins de 20 cm du capteur de distance, et le son devient plus aigu quand l'objet s'approche.

**Matériel** : la carte seule.

**Ce qu'on observe** : la console affiche les distances mesurées, par exemple `Distance : 182 mm`. Quand la main s'approche à moins de 20 cm du capteur, le buzzer sonne en continu, et le son devient plus aigu à mesure que la main se rapproche. Il se tait dès qu'elle repasse au-delà de 20 cm.

```python file=.external/micropython-steami-sample/examples/vl53l1x/proximity-alert/main.py

```

**Dossier** : <LienSample id="vl53l1x/proximity-alert" />.

**Comment ça marche** : le programme sonne dès que la distance est inférieure à 200 mm (`SEUIL_MM`), et change de fréquence avec la distance. La fréquence vaut `1500 - 5 × mesure` hertz : 1500 Hz contre le capteur, 1000 Hz à 100 mm, 505 Hz à 199 mm. `max(500, min(1500, frequence))` la garde entre 500 et 1500 Hz. `tone(frequence)`, sans durée, fait sonner le buzzer jusqu'au `tone()` ou au `no_tone()` suivant (voir [Buzzer](/docs/software/micropython/explorer/son/buzzer)) : chaque mesure change la fréquence, sans interrompre le son.

Le programme lit avec `read()` de la classe `Distance`, qui ne laisse pas tester `data_ready()` : chaque tour de boucle attend une nouvelle mesure. `Distance.read()` renvoie −1 quand le capteur ne voit rien (mesure de 0) : le test `0 < mesure < SEUIL_MM` laisse alors le buzzer muet. Le programme n'intercepte que `KeyboardInterrupt`, c'est-à-dire le clic sur **Arrêter** : le bloc `finally` coupe alors le buzzer. Si le capteur ne répond pas au démarrage, le programme écrit `VL53L1X absent :` suivi de la cause, puis s'arrête. Une mesure qui échoue ensuite ne l'arrête pas : `read()` renvoie aussi −1, le buzzer se tait et la boucle continue.

Attention aux distances extrêmes : ST ne garantit ses mesures qu'à partir de 4 cm environ.

**Voir aussi** : [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer) et le même programme [en Arduino](/docs/software/arduino/explorer/distance/alarme).
