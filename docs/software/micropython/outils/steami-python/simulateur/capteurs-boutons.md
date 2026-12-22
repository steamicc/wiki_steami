---
title: Capteurs et boutons
sidebar_position: 1
description: "Régler les capteurs et appuyer sur les boutons de la carte STeaMi simulée, dans l'éditeur STeaMi Python : curseurs, gestes, boutons A et B, croix, son du buzzer."
---

import TOCInline from '@theme/TOCInline';

# Capteurs et boutons

Sous la carte dessinée, chaque capteur a son curseur, et chaque geste son bouton. Les boutons de la carte se pressent à la souris, au doigt ou au clavier.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Utiliser les boutons

Ce programme compte des points : A en ajoute un, B remet le compteur à zéro.

```python run
from time import sleep_ms
from steami import Buttons, Screen

ecran = Screen()
ecran.begin()
boutons = Buttons()
boutons.begin()
points = 0

while True:
    if boutons.was_pressed("A"):
        points = points + 1
    if boutons.was_pressed("B"):
        points = 0
    ecran.clear()
    ecran.title("Points")
    ecran.value(points)
    ecran.show()
    sleep_ms(50)
```

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**.
2. Cliquer trois fois sur le bouton **A** de la carte dessinée : l'écran affiche 3.
3. Cliquer sur **B** : le compteur revient à 0.

Modification à essayer : faire perdre un point avec la croix, vers le bas (`"DOWN"`), sans jamais descendre sous 0.

<details>
<summary>Une solution</summary>

Ajouter ces deux lignes juste avant celle qui efface l'écran :

```python norun
    if boutons.was_pressed("DOWN") and points > 0:
        points = points - 1
```

</details>

## Essayer d'autres capteurs

Chaque capteur de la carte V1c a son curseur : distance, bruit, direction, inclinaison, aimant, batterie. Ce programme fait une alarme : la LED devient rouge quand un objet passe à moins de 20 cm, et bleue quand le bruit dépasse 70 dB, le seuil de `is_loud()`.

```python run
from time import sleep
from steami import Distance, Led, Microphone

led = Led()
distance = Distance()
distance.begin()
micro = Microphone()
micro.begin()

while True:
    d = distance.read()
    print("distance:", d)
    led.off()
    if micro.is_loud():
        led.on(Led.BLUE)
    elif 0 <= d < 200:
        led.on(Led.RED)
    sleep(0.2)
```

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**. Les curseurs **Distance**, **Bruit** et **Fréquence du son** apparaissent en tête.
2. Faire glisser **Distance** sous 200 mm : la LED devient rouge.
3. Monter **Bruit** au-dessus de 70 dB : la LED devient bleue, car le bruit passe en premier dans le programme. Le redescendre : elle redevient rouge.
4. Cliquer sur **Taper dans les mains** : la LED passe un court instant en bleu.

![Le programme d'alarme dans le simulateur : la console affiche distance: 150 à chaque tour, la LED de la carte dessinée est rouge, et les curseurs Distance à 150 mm, Bruit à 40 dB et Fréquence du son à 440 Hz sont en tête, au-dessus du bouton Taper dans les mains](/img/software/steami-python/simulateur-capteurs.webp)

Au bout du curseur, à 2000 mm, il n'y a « rien devant » : `distance.read()` renvoie −1. C'est pourquoi le programme vérifie `0 <= d`.

## Écouter le buzzer

Ce programme joue une gamme :

```python run
from time import sleep_ms
from steami import tone

gamme = [262, 294, 330, 349, 392, 440, 494, 523]

for note in gamme:
    print("note:", note)
    tone(note, 250)
    sleep_ms(300)
```

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer** : les notes défilent dans la console, mais rien ne s'entend. Le son est coupé à chaque ouverture de la page, pour ne pas surprendre une classe, et la console le signale.
2. Cliquer sur **Activer le son**, le haut-parleur à droite du titre **Simulateur** ([repère 8](./index.md#repères-sur-la-carte-simulée)).
3. Cliquer de nouveau sur **Essayer** : la gamme se joue. Le même bouton coupe le son.

Le micro du simulateur entend le buzzer, même quand le son est coupé : une note jouée par le programme fait monter le bruit mesuré.

Pour des mélodies complètes, voir [Buzzer](../../../explorer/son/buzzer.md).

## Tous les curseurs et les gestes

Les curseurs se règlent à tout moment, même pendant que le programme tourne :

| Curseur                         | De              | À                         |
| ------------------------------- | --------------- | ------------------------- |
| **Température**                 | −10 °C          | 50 °C                     |
| **Humidité**                    | 0 %             | 100 %                     |
| **Pression**                    | 950 hPa         | 1050 hPa                  |
| **Direction**                   | 0° (nord)       | 359°                      |
| **Inclinaison avant / arrière** | −180°           | 180° (écran vers le bas)  |
| **Inclinaison gauche / droite** | −90°            | 90°                       |
| **Aimant**                      | 0 µT (« loin ») | 120 µT                    |
| **Distance**                    | 0 mm            | 2000 mm (« rien devant ») |
| **Batterie**                    | 0 %             | 100 %                     |
| **Bruit**                       | 30 dB           | 110 dB                    |
| **Fréquence du son**            | 50 Hz           | 4000 Hz                   |

Les boutons sous les curseurs jouent un geste complet :

| Bouton                                           | Ce que la carte simulée ressent                                                                                        |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| **Retourner**                                    | l'écran passe vers le bas, ou revient vers le haut                                                                     |
| **Brancher l'USB**                               | le câble est branché ou débranché : la batterie charge                                                                 |
| **Tourner dans tous les sens**                   | 25 secondes de rotations, pour étalonner la boussole                                                                   |
| **Secouer**                                      | une secousse                                                                                                           |
| **Faire tomber**                                 | une chute libre                                                                                                        |
| **Taper dans les mains**                         | un claquement bref et fort, entendu par le micro                                                                       |
| **P24**, **P25**, **P28** ou **P29 relié à GND** | un doigt ou un fil relie le pad à la masse, jusqu'au clic suivant (voir [Pads](../../../explorer/led-boutons/pads.md)) |

Le courant consommé, que lit la jauge de batterie, suit la LED, l'écran et le buzzer. Ce courant, comme le niveau sonore du buzzer et du claquement, est une estimation du simulateur, pas une mesure de la carte.
