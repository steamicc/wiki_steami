---
title: Brancher des modules Jacdac
sidebar_label: Modules Jacdac
sidebar_position: 2
description: 'Essayer dans le simulateur de STeaMi Python un programme qui utilise des modules Jacdac : les régler, les débrancher, les rebrancher, et commander un servomoteur.'
---

# Brancher des modules Jacdac

Le simulateur branche les modules Jacdac que le programme utilise : ceux du kit A de KittenBot, et le module Servo du kit B (voir [Jacdac](../../../../parcours/jacdac/index.md)).

## Allumer un anneau avec un curseur

Dans cet exemple, le curseur règle le bleu de l'anneau de LED, et débrancher le curseur éteint l'anneau :

```python file=.external/micropython-steami-sample/examples/communication/jacdac-curseur/main.py

```

**Dossier** : <LienSample id="communication/jacdac-curseur" />.

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**. Sous la carte dessinée, le bloc **Modules Jacdac** montre les deux modules du programme : **Slider** et **RGB Ring**, avec le dessin de ses 8 LED.
2. Faire glisser **Slider : position** : l'anneau passe du noir au bleu. Il reste sombre, car l'anneau démarre vers 10 % de luminosité, comme le vrai module.
3. Cliquer sur **Débrancher**, sous **Slider** : l'anneau s'éteint, car `is_connected()` renvoie `False`. **Brancher** remet le curseur.

![Le bloc Modules Jacdac pendant l'exemple : Slider à 75 % et RGB Ring dont les 8 LED sont bleu sombre ; chaque module a son bouton Débrancher](/img/software/steami-python/simulateur-jacdac.webp)

## Faire tourner un servomoteur

Le module Servo commande un ou deux [servomoteurs](../../../../parcours/jacdac/servo.md). Un servomoteur tourne jusqu'à l'angle demandé, de 0 à 180 degrés, puis y reste. Ici, le curseur choisit l'angle :

```python norun
from time import sleep_ms

from jacdac import Servo, Slider

curseur = Slider()
servo = Servo()

while True:
    servo.set_angle(curseur.position() * 1.8)
    sleep_ms(50)
```

La position va de 0 à 100 : multipliée par 1,8, elle donne un angle de 0 à 180 degrés.

1. Copier ce programme dans STeaMi Python et cliquer sur **Essayer**. Le bloc **Servo** apparaît sous le curseur, avec un cadran pour chacune des deux sorties du module.
2. Faire glisser **Slider : position** : l'aiguille de **Sortie 1** suit. **Sortie 2** reste **au repos**, car le programme ne la commande pas.
3. Arrêter le programme, cliquer sur **Débrancher** à droite de **Module Power**, puis relancer. La console écrit `Servo: plug in the Jacdac Power module (J05)`. Cliquer ensuite sur **Brancher** pour remettre le module.

![Le bloc Modules Jacdac pendant l'exemple : Slider à 75 % ; Servo et Module Power, chacun avec son bouton Débrancher ; le cadran de Sortie 1 à 134,3 degrés, celui de Sortie 2 à 0 degré, au repos](/img/software/steami-python/simulateur-servo.webp)

:::warning[Avec les vrais modules]

Le connecteur de la carte ne donne pas assez de courant pour un servomoteur : brancher le [module Power](../../../../parcours/jacdac/power.md) et son chargeur. Le simulateur fait tourner l'aiguille même sans lui.

:::

## Les modules simulés

Le simulateur branche les modules que le programme crée : deux d'un même type si le programme en crée deux, et les six du kit A s'il ne fait que les lister avec `devices()`.

| Module                                          | Dans le simulateur                                                                                        |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Keycap Button**                               | **Appuyer**, tenu tant que la souris ou le doigt le tient                                                 |
| **Rotary Button**                               | sa position en crans, **Tourner à gauche** et **Tourner à droite** (un cran, 20 par tour), et **Appuyer** |
| **Slider**, **Light Sensor**, **Magnet Sensor** | un curseur de 0 à 100 % ; la lumière part de 50 %                                                         |
| **RGB Ring**                                    | le dessin des 8 LED, à la luminosité réglée par le programme                                              |
| **Servo**                                       | l'angle de ses deux sorties ; le module Power est branché avec lui                                        |

Les autres modules du kit B ne sont pas simulés : le programme tourne, mais ils y sont toujours absents.

Un module débranché répond comme un module absent sur la carte : la console écrit une ligne `J01` (voir [Module absent](../../../../parcours/jacdac/index.md#module-absent)). Au lancement suivant, les modules du kit A sont rebranchés ; **Servo** et **Module Power** restent débranchés jusqu'à un clic sur **Brancher**. Recharger la page rebranche tout. `identify()` fait clignoter la ligne du module dans le bloc.

Pour voir ce que la carte et les modules se disent, ouvrir l'[analyseur logique](../../analyseur/jacdac.md).
