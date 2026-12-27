---
title: Une alarme d'humidité
sidebar_position: 6
description: "Le buzzer bipe quand l'humidité dépasse 70 % (V1a, V1b)."
---

<!-- cspell:ignore activites projets bipper -->

# Une alarme d'humidité

![Un personnage prend un bain dans la vapeur ; un autre agite une cloche et ouvre la fenêtre](/img/software/explorer/environnement-alarme-banniere.webp)

Ce programme surveille l'humidité de l'air : au-delà de 70 %, le buzzer sonne et un message s'écrit dans la console.

**Matériel** : une V1a ou une V1b seule. Leur capteur WSEN-HIDS n'est pas sur la V1c.

```python file=.external/micropython-steami-sample/examples/wsen-hids/humidity-alert/main.py

```

**Dossier** : <LienSample id="wsen-hids/humidity-alert" />.

## Essayer

[![Courbe de l'humidité au fil du temps : après un souffle, elle dépasse 70 % et chaque mesure donne deux bips ; quand elle repasse sous 70 %, le buzzer se tait](/img/diagrams/environnement-alarme.svg)](pathname:///img/diagrams/environnement-alarme.svg)

1. Lancer le programme : la console écrit `Alerte d'humidité lancée.`, puis, environ une fois par seconde, la température et l'humidité, par exemple `T = 22.41 C  |  H = 46.3 %`.
2. Souffler de près sur la carte : l'humidité monte. Au-dessus de 70 %, le message `Attention : humidité trop haute (risque de moisissure).` s'ajoute et le buzzer fait deux bips à chaque mesure.
3. Arrêter de souffler : quand l'humidité repasse sous 70 %, le buzzer se tait.
4. Donner à `SEUIL_HUMIDITE` une valeur juste au-dessus de l'humidité affichée, puis relancer : un souffle léger suffit.

## Comment ça marche

La création du pilote est entourée de `try` : si elle échoue, le programme écrit `WSEN-HIDS non détecté : vérifier le câblage et l'adresse I2C.` et s'arrête avec `raise SystemExit`. Le pilote est créé sur le bus I²C interne, `Steami.i2c()`.

Le capteur mesure en continu, une fois par seconde. Dans la boucle, tant que `data_ready()` est faux, le programme attend 10 ms et redemande. Quand une mesure est prête, il la lit avec `read()`, l'affiche, la compare à `SEUIL_HUMIDITE`, puis attend une seconde avec `sleep_ms(1000)` : à son retour, la mesure suivante est prête ou sur le point de l'être, et l'attente par pas de 10 ms ne couvre que ce reste. Le code voit au-dessus de 70 % un risque de moisissures : dans une pièce où l'air reste longtemps aussi humide, l'eau peut se déposer sur les murs froids.

`bipper()` joue deux bips de 200 ms à 1500 Hz avec `tone()` de la couche `steami` (voir [Buzzer](/docs/software/micropython/explorer/son/buzzer)). `tone(1500, 200)` lance un bip qui s'arrête tout seul, sans bloquer le programme : c'est le `sleep_ms(300)` qui sépare les deux bips, avec 100 ms de silence entre eux. Ce délai s'ajoute à la pause de la boucle : pendant l'alerte, une ligne s'affiche toutes les 1,3 s environ.

**En Arduino** : le croquis Arduino de la page [Une alarme d'humidité](/docs/software/arduino/explorer/environnement/alarme) écrit les mêmes messages.

**Voir aussi** : [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer).
