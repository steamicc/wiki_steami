---
title: Une alarme d'humidité
sidebar_position: 6
description: "Le buzzer bipe quand l'humidité dépasse 70 % (V1a, V1b)."
---

<!-- cspell:ignore activites projets bipper -->

# Une alarme d'humidité

Ce programme surveille l'humidité de l'air : au-delà de 70 %, le buzzer sonne et un message s'écrit dans la console.

**Matériel** : une V1a ou une V1b seule. Leur capteur WSEN-HIDS n'est pas sur la V1c.

**Ce qu'on observe** : la console écrit `Alerte d'humidité lancée.`, puis, environ une fois par seconde, la température et l'humidité, par exemple `T = 22.41 C  |  H = 46.3 %`. Quand l'humidité dépasse 70 %, par exemple en soufflant de près sur la carte, la console écrit en plus `Attention : humidité trop haute (risque de moisissure).` et le buzzer fait deux bips ; il recommence à chaque ligne affichée, tant que l'humidité reste au-dessus de 70 %.

```python file=.external/micropython-steami-sample/examples/wsen-hids/humidity-alert/main.py

```

**Dossier** : <LienSample id="wsen-hids/humidity-alert" />.

**Comment ça marche** : la création du pilote est entourée de `try` : si elle échoue, le programme écrit `WSEN-HIDS non détecté : vérifier le câblage et l'adresse I2C.` et s'arrête avec `raise SystemExit`. Le pilote est créé sur le bus I²C interne, `Steami.i2c()`.

Le capteur mesure en continu, une fois par seconde. Dans la boucle, tant que `data_ready()` est faux, le programme attend 10 ms et redemande. Quand une mesure est prête, il la lit avec `read()`, l'affiche, la compare à `SEUIL_HUMIDITE`, puis attend une seconde avec `sleep_ms(1000)` : à son retour, la mesure suivante est prête ou sur le point de l'être, et l'attente par pas de 10 ms ne couvre que ce reste. Le code voit au-dessus de 70 % un risque de moisissures : dans une pièce où l'air reste longtemps aussi humide, l'eau peut se déposer sur les murs froids.

`bipper()` joue deux bips de 200 ms à 1500 Hz avec `tone()` de la couche `steami` (voir [Buzzer](/docs/software/micropython/explorer/son/buzzer)). `tone(1500, 200)` lance un bip qui s'arrête tout seul, sans bloquer le programme : c'est le `sleep_ms(300)` qui sépare les deux bips, avec 100 ms de silence entre eux. Ce délai s'ajoute à la pause de la boucle : pendant l'alerte, une ligne s'affiche toutes les 1,3 s environ.

**En Arduino** : le croquis Arduino de la page [Une alarme d'humidité](/docs/software/arduino/explorer/environnement/alarme) écrit les mêmes messages.

**Voir aussi** : [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer).
