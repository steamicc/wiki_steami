---
title: Premiers programmes
sidebar_position: 2.5
description: Faire clignoter la LED RGB, lire les boutons A, B et MENU et jouer un son avec les blocs de la carte STeaMi.
---

# Premiers programmes

La LED RGB, les boutons A, B et MENU et le buzzer ont leurs propres blocs, dans les palettes de la carte. Les trois programmes de cette page s'assemblent avec une dizaine de blocs, sans capteur.

Les programmes de cette page fonctionnent à l'identique sur les V1a, V1b et V1c. Ils supposent le site [vittascience.steami.cc](https://vittascience.steami.cc/steami/) ouvert et la carte branchée, comme dans le [Premier essai pas à pas](./premier-essai). Sous chaque programme, le MicroPython que le site produit : le bouton **Essayer sur la carte** le lance sans passer par le site.

## Les blocs de la carte

| Élément de la carte | Bloc                                    | Palette                         |
| ------------------- | --------------------------------------- | ------------------------------- |
| LED RGB             | **allumer la LED**, **éteindre la LED** | Affichage › STeaMi              |
| boutons A, B, MENU  | **bouton … appuyé ?**                   | Entrées/Sorties › STeaMi        |
| buzzer              | **jouer un son de … Hz pendant … ms**   | Entrées/Sorties › STeaMi        |
| console             | **écrire dans la console**              | Communication › Connexion série |

Les blocs **si … alors** viennent de la palette Logique, **attendre** de Entrées/Sorties › Temps. Les quatre flèches du D-PAD se choisissent dans le même menu que A, B et MENU (voir [Entrées et sorties](./io#boutons)).

## Faire clignoter la LED RGB

Le programme allume successivement les trois couleurs et écrit la couleur courante dans la console.

![Programme en blocs : répéter indéfiniment allumer la LED rouge, écrire Rouge dans la console, attendre 500 millisecondes, éteindre la LED rouge, puis la même chose en vert avec Vert, puis en bleu avec Bleu](/img/software/blocs/premiers-clignoter-led.png)

```python run
import machine
from steami import Led
import utime

steami_led = Led()

while True:
  steami_led.on(Led.RED)
  print('Rouge')
  utime.sleep_ms(500)
  steami_led.off(Led.RED)
  steami_led.on(Led.GREEN)
  print('Vert')
  utime.sleep_ms(500)
  steami_led.off(Led.GREEN)
  steami_led.on(Led.BLUE)
  print('Bleu')
  utime.sleep_ms(500)
  steami_led.off(Led.BLUE)
```

En allumant deux couleurs en même temps, on obtient du jaune (rouge + vert), du cyan (vert + bleu) ou du magenta (rouge + bleu).

## Lire les boutons

**bouton … appuyé ?** est vrai tant que le bouton est enfoncé. Chaque bouton allume sa couleur quand il est appuyé, et l'éteint quand il est relâché.

![Programme en blocs : répéter indéfiniment, si bouton A appuyé alors allumer la LED rouge sinon éteindre la LED rouge ; la même chose avec le bouton B et la LED verte, puis avec le bouton Menu et la LED bleue](/img/software/blocs/premiers-lire-boutons.png)

```python run
import machine
from steami import Buttons
from steami import Led

steami_buttons = Buttons()
steami_led = Led()

while True:
  if steami_buttons.is_pressed("A"):
    steami_led.on(Led.RED)
  else:
    steami_led.off(Led.RED)
  if steami_buttons.is_pressed("B"):
    steami_led.on(Led.GREEN)
  else:
    steami_led.off(Led.GREEN)
  if steami_buttons.is_pressed("MENU"):
    steami_led.on(Led.BLUE)
  else:
    steami_led.off(Led.BLUE)
```

## Jouer un son

**jouer un son de … Hz pendant … ms** lance le son et passe aussitôt au bloc suivant ; le son s'arrête seul à la fin de sa durée. Tant que A est appuyé, le programme relance une note de 100 ms toutes les 100 ms : le son paraît continu, et il s'arrête au plus 100 ms après le relâchement.

![Programme en blocs : répéter indéfiniment, si bouton A appuyé alors jouer un son de 440 Hz pendant 100 ms, attendre 100 millisecondes](/img/software/blocs/premiers-jouer-son.png)

```python run
import machine
from steami import Buttons
from steami import tone
import utime

steami_buttons = Buttons()

while True:
  if steami_buttons.is_pressed("A"):
    tone(int(440), int(100))
    utime.sleep_ms(100)
```

Pour jouer une mélodie, enchaîner des blocs **jouer un son**, chacun suivi d'un bloc **attendre** de la même durée (voir [Buzzer](./io#buzzer)).

## Étapes suivantes

- [Capteurs](./capteurs/) : lire les capteurs de la carte.
- [Écran](./ecran) : dessiner et afficher des mesures sur l'écran rond.
- [Utiliser Vittascience](./outils/) : la console, le simulateur et les autres outils du site.
