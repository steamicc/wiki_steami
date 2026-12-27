---
title: Une alarme de batterie faible
sidebar_position: 4
description: 'La LED rouge clignote à 20 % de charge, le buzzer sonne à 5 %.'
---

<!-- cspell:ignore activites projets bipper -->

# Une alarme de batterie faible

![Une grande batterie est presque vide ; un personnage agite une cloche, un autre bâille](/img/software/explorer/batterie-alarme-banniere.webp)

Ce programme prévient quand la batterie se vide : la LED rouge s'allume à 20 % de charge ou moins, et le buzzer sonne en plus à 5 % ou moins.

**Matériel** : la carte et sa batterie.

Sans batterie, l'exemple écrit `BQ27441 absent : vérifier le câblage.` et s'arrête, sans allumer la LED ni le buzzer.

```python file=.external/micropython-steami-sample/examples/bq27441/low-battery-alert/main.py

```

**Dossier** : <LienSample id="bq27441/low-battery-alert" />.

## Essayer

[![Plus de 20 % de charge : pas d'alerte. 20 % ou moins : un éclair rouge. 5 % ou moins : un éclair rouge et deux bips](/img/diagrams/batterie-alarme.svg)](pathname:///img/diagrams/batterie-alarme.svg)

1. Batterie et câble USB branchés, lancer le programme : il n'écrit pas de message d'accueil. Dès le démarrage, puis chaque seconde, la console écrit l'état de charge, par exemple `Charge : 100 %`. Au-dessus de 20 %, rien d'autre ne se passe.
2. Pour voir l'alerte sans décharger la batterie, lancer le programme dans le [simulateur de STeaMi Python](/docs/software/micropython/outils/steami-python/simulateur/capteurs-boutons#tous-les-curseurs-et-les-gestes) et baisser le curseur **Batterie** à 20 % ou moins : la ligne se termine par `- faible`, et la LED fait un éclair rouge d'une demi-seconde à chaque vérification.
3. Activer le son du simulateur, puis baisser le curseur à 5 % ou moins : la ligne se termine par `- CRITIQUE` ; après l'éclair rouge, le buzzer émet deux bips.
4. Pour la voir sur la carte, relever le seuil dans une copie du programme, `SEUIL_FAIBLE_POURCENT = 100`, et la lancer avec Thonny ou mpremote : la LED fait un éclair par vérification. Elle est très lumineuse : ne pas la regarder de près. Arrêter avec Ctrl-C, qui l'éteint.

## Comment ça marche

En usage réel, la carte est débranchée de l'USB (branchée, la batterie se recharge) et le programme est enregistré en `main.py` : la LED et le buzzer signalent alors l'alerte sans console.

Le programme ne reçoit pas d'alerte de la jauge, il vient lui demander l'état de charge à chaque tour de la boucle, avec `state_of_charge()`. Comme la charge évolue lentement, une lecture par seconde suffit largement. Il compare ensuite la valeur à deux seuils, du plus grave au moins grave : d'abord `SEUIL_CRITIQUE_POURCENT` (5 %), puis `SEUIL_FAIBLE_POURCENT` (20 %). L'ordre compte : une charge de 3 % est aussi sous 20 %, et c'est le premier test qui la classe en critique. Comme l'indique le commentaire du code, la LED prévient tôt, et le buzzer seulement quand la carte est sur le point de s'éteindre.

`clignoter()` allume le canal rouge de la LED RGB, avec la classe `Led` de la couche `steami` (voir [LEDs](/docs/software/micropython/explorer/led-boutons/leds)), pendant 500 ms puis l'éteint ; il ne faut pas la confondre avec la LED de charge de la batterie, rouge elle aussi, que le programme ne commande pas. `bipper_deux_fois()` appelle deux fois `tone(1500, 200)` de la couche `steami`, un bip de 200 ms qui s'arrête tout seul sans bloquer le programme, suivi d'une attente de 300 ms qui laisse 100 ms de silence entre les bips (voir [Buzzer](/docs/software/micropython/explorer/son/buzzer)). Ces pauses s'ajoutent au `sleep_ms(1000)` de la fin de la boucle : un tour dure environ 1 s sans alerte, 1,5 s en batterie faible et 2,1 s en batterie critique.

Si la jauge cesse de répondre en cours de route, par exemple quand la batterie est débranchée alors que l'USB alimente toujours la carte, `state_of_charge()` lève une erreur `OSError` : le programme écrit `Lecture du BQ27441 impossible.`, attend une seconde et réessaie, sans déclencher d'alerte. La boucle est placée dans un bloc `try` … `finally` : quand le programme est interrompu (Ctrl-C ou **Arrêter**), `no_tone()` coupe le buzzer et la LED s'éteint.

Le croquis Arduino équivalent est sur la page [Une alarme de batterie faible](/docs/software/arduino/explorer/batterie/alarme).

**Voir aussi** : [Batterie](/docs/software/micropython/explorer/batterie).
