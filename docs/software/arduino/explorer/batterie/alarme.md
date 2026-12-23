---
title: Une alarme de batterie faible
sidebar_position: 4
description: 'La LED rouge clignote à 20 % de charge, le buzzer sonne à 5 %.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une alarme de batterie faible

Ce croquis prévient quand la batterie se vide : la LED rouge s'allume à 20 % de charge ou moins, et le buzzer sonne en plus à 5 % ou moins.

**Matériel** : la carte et sa batterie.

**Ce qu'on observe** : le programme n'écrit pas de message d'accueil. Dès le démarrage, puis chaque seconde, la console écrit l'état de charge, par exemple `Charge : 100 %` avec une batterie pleine et l'USB branché. Tant qu'il est au-dessus de 20 %, rien d'autre ne se passe : tant que la charge ne bouge pas, la même ligne revient chaque seconde. À 20 % ou moins, la ligne se termine par `- faible` et le canal rouge de la LED RGB s'allume une demi-seconde à chaque vérification. À 5 % ou moins, elle se termine par `- CRITIQUE` : après l'éclair rouge, le buzzer émet deux bips à 1500 Hz. Sans batterie, l'exemple écrit `BQ27441 absent : vérifier le câblage.` et s'arrête, sans allumer la LED ni le buzzer ; une console absente ou vide après le téléversement indique le plus souvent une batterie manquante.

Avec une batterie chargée, l'alerte ne se déclenche donc pas. Pour la voir, il faut laisser la batterie se décharger, la carte débranchée de l'USB (branchée, la batterie se recharge) : la LED et le buzzer signalent alors l'alerte sans console. On peut aussi relever les seuils dans le code, par exemple `LOW_BATTERY_PERCENT = 90`, et compiler l'exemple modifié.

```cpp file=.external/arduino-steami-sample/examples/bq27441/low-battery-alert/low-battery-alert.ino

```

**Comment ça marche** : le programme ne reçoit pas d'alerte de la jauge, il vient lui demander l'état de charge à chaque tour de `loop()`, avec `stateOfCharge()`. Comme la charge évolue lentement, une lecture par seconde suffit largement. Il compare ensuite la valeur à deux seuils, du plus grave au moins grave : d'abord `CRITICAL_BATTERY_PERCENT` (5 %), puis `LOW_BATTERY_PERCENT` (20 %). L'ordre compte : une charge de 3 % est aussi sous 20 %, et c'est le premier test qui la classe en critique. Comme l'indique le commentaire du code, la LED prévient tôt, et le buzzer seulement quand la carte est sur le point de s'éteindre.

`blinkLed()` allume `LED_RED`, le canal rouge de la LED RGB (voir [Noms des broches](/docs/software/arduino/explorer/led-boutons#noms-des-broches)), pendant 500 ms puis l'éteint ; il ne faut pas la confondre avec la LED de charge de la batterie, rouge elle aussi, que le programme ne commande pas. `beepTwice()` appelle deux fois `tone(SPEAKER, 1500, 200)`, un bip de 200 ms qui s'arrête tout seul, suivi d'un `delay()` de 300 ms qui laisse 100 ms de silence entre les bips (voir [Jouer un son](/docs/software/arduino/apprendre/premiers-programmes/son)). Ces pauses s'ajoutent au `delay(1000)` de la fin de `loop()` : un tour dure environ 1 s sans alerte, 1,5 s en batterie faible et 2,1 s en batterie critique.

Si la jauge cesse de répondre en cours de route, par exemple quand la batterie est débranchée alors que l'USB alimente toujours la carte, `stateOfCharge()` devrait renvoyer `0`, comme toute lecture sans réponse : le programme afficherait alors `0 %` et déclencherait l'alerte critique.

<EssayerExemple id="bq27441/low-battery-alert" source="sample" />

**Voir aussi** : [Batterie](/docs/software/arduino/explorer/batterie).
