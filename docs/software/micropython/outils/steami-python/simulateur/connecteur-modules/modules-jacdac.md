---
title: Brancher des modules Jacdac
sidebar_label: Modules Jacdac
sidebar_position: 2
description: 'Essayer dans le simulateur de STeaMi Python un programme qui utilise des modules Jacdac : les régler, les débrancher, les rebrancher, commander un servomoteur et essayer un arrosage automatique.'
---

# Brancher des modules Jacdac

Le simulateur branche les modules Jacdac que le programme utilise : ceux des kits A et B de KittenBot, ceux du Climate Action Kit et le capteur de pH (voir [Jacdac](../../../../parcours/jacdac/index.md)). Un programme se prépare ainsi sans avoir les modules.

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
3. Arrêter le programme, cliquer sur **Débrancher** sous **Module Power**, puis relancer. La console écrit `Servo: plug in the Jacdac Power module (J05)`. Cliquer ensuite sur **Brancher** pour remettre le module.

![Le bloc Modules Jacdac pendant l'exemple : Slider à 75 %, Module Power et Servo, chacun avec son bouton Débrancher ; le cadran de Sortie 1 à 134,3 degrés, celui de Sortie 2 à 0 degré, au repos](/img/software/steami-python/simulateur-servo.webp)

:::warning[Avec les vrais modules]

Le connecteur de la carte ne donne pas assez de courant pour un servomoteur : brancher le [module Power](../../../../parcours/jacdac/power.md) et son chargeur. Le simulateur fait tourner l'aiguille même sans lui.

:::

## Essayer un arrosage automatique

Une plante a soif quand la terre est sèche. Ce programme lit l'[humidité du sol](../../../../parcours/jacdac/humidite-sol.md) et ferme un [relais](../../../../parcours/jacdac/relais.md), qui mettrait une petite pompe en marche :

```python norun
from time import sleep_ms

from jacdac import MoistureSensor, Relay

sol = MoistureSensor()
pompe = Relay()

while True:
    humidite = sol.moisture()
    if humidite < 30:
        pompe.on()
    elif humidite > 45:
        pompe.off()
    sleep_ms(200)
```

1. Copier ce programme dans STeaMi Python et cliquer sur **Essayer**. Trois modules apparaissent : **Relay**, **Moisture Sensor** et **Module Power**, qui vient toujours avec le relais.
2. Faire glisser **Humidité du sol** jusqu'à 20 % : la terre est sèche, et le relais affiche **Contact fermé : le courant passe**. La pompe arroserait.
3. Remonter à 40 % : le contact reste fermé. Il ne s'ouvre qu'au-dessus de 45 %.
4. Redescendre de 60 % à 40 % : cette fois, le contact reste ouvert.

À 40 %, le relais garde donc son dernier état. Avec un seul seuil, il s'ouvrirait et se fermerait sans arrêt dès que la mesure tremble autour de ce nombre. Pour le voir, remplacer 45 par 30, puis bouger le curseur autour de 30 %.

![Le bloc Modules Jacdac pendant l'exemple : Relay, contact fermé, le courant passe ; Moisture Sensor à 20 % d'humidité du sol ; Module Power avec la ligne Essayer une surcharge, repliée](/img/software/steami-python/simulateur-arrosage.webp)

La démo [Arrosage automatique](../../../../parcours/jacdac/demos/arrosage.md) ajoute l'écran et les sécurités qu'il faut avec une vraie pompe.

## Les modules simulés

Le simulateur branche les modules que le programme crée : deux d'un même type si le programme en crée deux, et les six du kit A s'il ne fait que les lister avec `devices()`.

### Kit A

| Module                                          | Dans le simulateur                                                                                        |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Keycap Button**                               | **Appuyer**, tenu tant que la souris ou le doigt le tient                                                 |
| **Rotary Button**                               | sa position en crans, **Tourner à gauche** et **Tourner à droite** (un cran, 20 par tour), et **Appuyer** |
| **Slider**, **Light Sensor**, **Magnet Sensor** | un curseur de 0 à 100 % ; la lumière part de 50 %                                                         |
| **RGB Ring**                                    | le dessin des 8 LED, à la luminosité réglée par le programme                                              |

### Kit B

| Module                | Dans le simulateur                                                                                                         |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Accelerometer**     | deux curseurs pour le pencher, la position reconnue (« Penché à gauche »), et **Secouer**, **Faire tomber**, **Retourner** |
| **Env Sensor**        | la température et l'humidité de l'air                                                                                      |
| **Ultrasonic Sensor** | la distance de l'obstacle, de 2 à 400 cm                                                                                   |
| **Relay**             | le contact, ouvert ou fermé                                                                                                |
| **Haptic**            | la force de la vibration, puis la durée et la force de la dernière ; rien ne vibre ni ne sonne sur l'ordinateur            |
| **Servo**             | l'angle de ses deux sorties                                                                                                |
| **RGB Strip**         | le dessin des LED : 15, ou le nombre donné par `RgbStrip(length=30)`                                                       |
| **Module Power**      | vient seul avec Servo, Relay ou RGB Strip, un pour tous ; **Essayer une surcharge** choisit l'état que lit `PowerModule`   |

### Climate Action Kit

| Module              | Dans le simulateur                                                                             |
| ------------------- | ---------------------------------------------------------------------------------------------- |
| **Moisture Sensor** | l'humidité du sol, de 0 % (sec) à 100 % (très humide)                                          |
| **Solar Sensor**    | la lumière, de 0 à 100 %                                                                       |
| **Sonar Sensor**    | la distance de l'obstacle, de 2 à 400 cm                                                       |
| **Line Sensor**     | la clarté sous chacun des trois points ; au départ, une ligne noire passe sous celui du milieu |

### Hors des kits

| Module        | Dans le simulateur                                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------------------------------- |
| **pH Sensor** | le [pH du liquide](../../../../parcours/jacdac/ph.md), de 0 (très acide) à 14 (très basique) ; il part de 7, neutre |

:::note[Et les vrais modules ?]

Les modules simulés suivent la norme Jacdac. Ceux du kit B et du Climate Action Kit, et le capteur de pH, n'ont pas encore été comparés aux vrais : essayer le programme avec les modules et ajuster ses seuils. Le vrai module Ultrasonic Sensor cesse de répondre au bout d'un moment (voir [le kit B](../../../../../../design/jacdac/kit-b.md)).

:::

Un module débranché répond comme un module absent sur la carte : la console écrit une ligne `J01` (voir [Module absent](../../../../parcours/jacdac/index.md#module-absent)). Il reste débranché aux lancements suivants, jusqu'à un clic sur **Brancher**. Il revient aussi après un programme qui ne l'utilise pas, ou quand la page est rechargée. `identify()` fait clignoter la ligne du module dans le bloc.

Pour voir ce que la carte et les modules se disent, ouvrir l'[analyseur logique](../../analyseur/jacdac.md).
