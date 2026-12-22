---
title: Faire clignoter la LED
sidebar_position: 1
description: 'Un premier programme : allumer, attendre, éteindre, recommencer.'
---

<!-- cspell:ignore Novmicro -->

# Faire clignoter la LED

Le voyant d'un chargeur, le point rouge d'un téléviseur en veille, le clignotant d'une trottinette : ces signaux sont le plus souvent des **LED**. La STeaMi en a une sur sa face avant. Elle est **RVB** : elle sait briller en rouge, en vert et en bleu, séparément ou ensemble.

Faire clignoter une LED est souvent le premier programme écrit sur une carte. Il contient déjà l'essentiel : commander un composant, attendre, recommencer.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 15 minutes.

## Le programme

La LED bleue s'allume une demi-seconde, s'éteint une demi-seconde, et ainsi de suite.

```python file=.external/micropython-steami-sample/examples/inovmicro/i01-led/main.py

```

**Dossier** : <LienSample id="inovmicro/i01-led" />.

![La carte STeaMi V1c vue de face, sa LED allumée en bleu](/img/software/fiches/led-bleue.webp)

## Comment ça marche

- **Les imports** vont chercher des outils déjà écrits : `sleep_ms`, qui attend un nombre de millisecondes, et `Led`, qui commande la LED.
- **Le réglage** : `DELAI = 500` fixe la durée de chaque état. Son nom est en majuscules parce que la valeur ne change pas pendant le programme.
- **L'initialisation** : `led = Led()` crée l'objet qui représente la LED.
- **La boucle** : `while True:` répète sans fin les quatre lignes décalées. `led.on(Led.BLUE)` allume, `sleep_ms(DELAI)` attend, `led.off(Led.BLUE)` éteint, puis nouvelle attente.
- **L'arrêt** : quand le programme est interrompu, la partie `finally:` s'exécute et éteint la LED.

## À essayer

1. Changer `DELAI` pour 100, puis pour 2000.
2. Remplacer `Led.BLUE` par `Led.RED` ou `Led.GREEN`, aux deux endroits.
3. Supprimer la seconde attente : la LED semble rester allumée, parce qu'elle s'éteint trop peu de temps pour l'œil.

**Défi** : programmer un feu de circulation, avec le vert et le rouge pendant quelques secondes et l'orange pour la transition. L'orange s'approche en allumant le rouge et le vert ensemble.

<details>
<summary>Une solution</summary>

```python run
from time import sleep_ms

from steami import Led

led = Led()

try:
    while True:
        led.on(Led.GREEN)
        sleep_ms(4000)
        led.on(Led.RED)  # le vert reste allumé : rouge + vert
        sleep_ms(1000)
        led.off(Led.GREEN)
        sleep_ms(4000)
        led.off(Led.RED)
finally:
    led.off()
```

</details>

## Par les broches

Sans la bibliothèque, chaque couleur est une broche de sortie. Ce programme fait passer la LED du rouge au vert puis au bleu, et écrit la couleur dans la console.

```python run
# Fait clignoter la LED RGB en rouge, vert puis bleu.
from machine import Pin
from time import sleep_ms

rouge = Pin("LED_RED", Pin.OUT)
vert = Pin("LED_GREEN", Pin.OUT)
bleu = Pin("LED_BLUE", Pin.OUT)

while True:
    rouge.on()
    print("Rouge")
    sleep_ms(500)
    rouge.off()
    vert.on()
    print("Vert")
    sleep_ms(500)
    vert.off()
    bleu.on()
    print("Bleu")
    sleep_ms(500)
    bleu.off()
```

La page [LEDs](/docs/software/micropython/explorer/led-boutons/leds) présente les deux façons de faire et les sept couleurs.

## Pour comprendre

- [Diode électroluminescente](https://fr.wikipedia.org/wiki/Diode_%C3%A9lectroluminescente) : comment une LED produit de la lumière.
- [Shuji Nakamura](https://fr.wikipedia.org/wiki/Shuji_Nakamura), prix Nobel de physique 2014 : sans sa LED bleue, pas d'ampoule à LED blanche.

_D'après la fiche [Faire clignoter une LED](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i01-led) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
