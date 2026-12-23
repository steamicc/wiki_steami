---
title: Brancher sur le connecteur
sidebar_label: Connecteur
sidebar_position: 1
description: "Essayer dans le simulateur de STeaMi Python un programme qui utilise les broches : régler la tension d'un potentiomètre, fermer un interrupteur et suivre le signal envoyé à une LED."
---

# Brancher sur le connecteur

Le simulateur imite ce qui se branche sur les broches du connecteur. Ce programme fait un variateur : un potentiomètre donne une tension sur P2, qui règle la lumière d'une LED branchée sur P10 ; un interrupteur entre P1 et GND allume ou éteint la LED.

```python run
from time import sleep_ms
from machine import ADC, PWM, Pin

bouton = ADC(Pin("P2"))
interrupteur = Pin("P1", Pin.IN, Pin.PULL_UP)
lampe = PWM(Pin("P10"), freq=1000, duty_u16=0)

while True:
    niveau = bouton.read_u16()
    if interrupteur.value() == 0:
        lampe.duty_u16(niveau)
    else:
        lampe.duty_u16(0)
    print("niveau:", niveau)
    sleep_ms(100)
```

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**. Sous la carte dessinée, le bloc **Broches utilisées par ce programme** apparaît : le curseur **Tension de P2**, réglé à 1,65 V, le bouton **P1 relié à GND** et la ligne **P10 : PWM 1 kHz, 0 %**.
2. Cliquer sur **P1 relié à GND** : le bouton reste enfoncé, comme un interrupteur fermé, et la ligne de P10 passe à 50 %.
3. Faire glisser **Tension de P2** : la ligne de P10 suit, de 0 % à 0 V jusqu'à 100 % à 3,3 V. La console écrit la valeur lue, de 0 à 65535.
4. Cliquer de nouveau sur **P1 relié à GND** : l'interrupteur s'ouvre et la ligne revient à 0 %.

![Le bloc Broches utilisées par ce programme pendant le variateur : le curseur Tension de P2 à 2,48 V, le bouton P1 relié à GND enfoncé et la ligne P10 : PWM 1 kHz, 75 %](/img/software/steami-python/simulateur-broches.webp)

Le bloc n'apparaît que si le programme utilise des broches du connecteur :

- **une broche lue avec `machine.ADC`** a son curseur de tension, de 0 à 3,3 V ;
- **une broche mise en entrée** a son bouton « relié à GND », sauf P5 et P11, qui sont les boutons A et B. Bouton enfoncé, la broche lit 0 ; relâché, avec `Pin.PULL_UP`, elle lit 1 ;
- **une broche pilotée** a une ligne qui dit ce qu'elle reçoit : un signal PWM, ou la commande d'un servomoteur, par exemple « P0 : servo 1,5 ms ». Le simulateur ne dessine ni la LED ni le servomoteur ;
- **les pads P24, P25, P28 et P29**, lus avec la classe `Pad`, ont aussi leur bouton « relié à GND » (voir [Pads](../../../../explorer/led-boutons/pads.md)).

Le montage sur la vraie carte, avec le potentiomètre, la LED et sa résistance, est décrit dans [Broches](../../../../explorer/broches/connecteur/index.md).
