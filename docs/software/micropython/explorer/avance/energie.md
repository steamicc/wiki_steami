---
title: Économie d'énergie
sidebar_position: 4
description: 'Mettre la carte en veille pour économiser la batterie.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore lightsleep deepsleep powerctrl -->

# Économie d'énergie

![Un personnage court et sa batterie se vide ; un autre dort dans un hamac près d'un réveil, et la sienne reste pleine](/img/software/explorer/energie-banniere.webp)

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Le firmware offre trois niveaux d'attente, du plus léger au plus profond :

| Fonction                 | Ce qui s'arrête                                  | Ce qui réveille                                                               | Après le réveil                           |
| ------------------------ | ------------------------------------------------ | ----------------------------------------------------------------------------- | ----------------------------------------- |
| `machine.idle()`         | Le processeur, jusqu'à la prochaine interruption | N'importe quelle interruption, dont celle de 1 ms du système                  | Le programme continue                     |
| `machine.lightsleep(ms)` | Les horloges du microcontrôleur (mode Stop)      | La fin du délai `ms` (horloge RTC), ou une interruption de broche (`Pin.irq`) | Le programme continue, RAM conservée      |
| `machine.deepsleep(ms)`  | Presque tout le microcontrôleur (mode Standby)   | La fin du délai `ms` (horloge RTC), ou le bouton Reset                        | La carte redémarre : `boot.py`, `main.py` |

Sans argument, `lightsleep()` et `deepsleep()` n'ont pas de délai : sans autre réglage de l'horloge RTC, seule une interruption de broche réveille `lightsleep()`, et seul le bouton Reset réveille `deepsleep()`.

Seul le microcontrôleur STM32WB55 s'endort : l'écran, les capteurs et le DAPLink restent alimentés. Pour économiser vraiment, éteindre aussi ce qui peut l'être, par exemple avec la méthode `power_off()` des pilotes de capteurs (voir les [conventions des pilotes](../../reference/conventions.md)). Le wiki ne donne pas de consommation mesurée dans ces modes.

## `idle` : attendre sans travailler

Ce programme compte deux fois pendant une seconde. La première fois, `idle()` arrête le processeur jusqu'à la prochaine interruption, au plus tard celle de 1 ms qui compte le temps du système. La seconde fois, le processeur tourne sans arrêt, pour rien. `sleep_ms()` attend comme `idle()` : une boucle qui se termine par un `sleep_ms()` ménage donc déjà la batterie.

```python file=.external/micropython-steami-sample/examples/avance/attente/main.py

```

### Essayer `idle`

[![En dormant, le processeur s'arrête entre deux interruptions de 1 ms, environ 1 000 tours par seconde ; en tournant, il travaille sans arrêt pour la même attente](/img/diagrams/avance-energie.svg)](pathname:///img/diagrams/avance-energie.svg)

1. Lancer le programme : la console écrit `Une seconde avec idle(), puis une seconde sans`.
2. Attendre deux secondes : la ligne `Réveils avec idle() :` donne un millier de tours environ, un par milliseconde.
3. Comparer avec la ligne `Tours sans idle() :` : le nombre est beaucoup plus grand, pour la même seconde d'attente. Le programme est alors terminé.

## `lightsleep` : veille légère

Pendant `lightsleep()`, la RAM est conservée et le programme reprend à la ligne suivante. Le code du firmware ([powerctrl.c](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/powerctrl.c)) entraîne ces effets :

- l'interruption système de 1 ms est coupée : les `machine.Timer` ne se déclenchent pas, et `time.ticks_ms()` n'avance pas pendant la veille. Pour mesurer la durée de la veille, lire l'horloge RTC avant et après ;
- la liaison série de la console ne réveille pas la carte : un Ctrl-C, ou **Arrêter** sur le wiki, n'agit qu'au réveil. Toujours donner un délai à `lightsleep()` pendant la mise au point ;
- une interruption de broche réveille la carte : le bouton Menu (PA0, ligne EXTI 0) a été câblé pour cela. L'exemple [sleep_on_button.py](../../reference/exemples/mcp23009e.md#sleep_on_button) du pilote mcp23009e réveille de même la carte par les flèches, à travers l'interruption de l'expandeur.

```python run
from machine import RTC, Pin, lightsleep

menu = Pin("MENU_BUTTON", Pin.IN, Pin.PULL_UP)
reveil = [False]  # créé à l'avance : le callback matériel n'alloue rien


def appui(pin):
    reveil[0] = True


def secondes(dt):
    # dt = (année, mois, jour, jour de la semaine, h, min, s, µs)
    return dt[4] * 3600 + dt[5] * 60 + dt[6] + dt[7] / 1_000_000


menu.irq(appui, Pin.IRQ_FALLING, hard=True)
rtc = RTC()
print("Veille de 10 s, ou jusqu'à un appui sur Menu")
avant = rtc.datetime()
lightsleep(10_000)
apres = rtc.datetime()
menu.irq(None)

print("Réveil par", "le bouton Menu" if reveil[0] else "la fin du délai")
print("Durée de la veille : {:.1f} s".format(secondes(apres) - secondes(avant)))
```

### Essayer la veille légère

[![Sans appui, la carte dort 10 s et se réveille à la fin du délai ; avec un appui sur Menu, elle se réveille tout de suite ; dans les deux cas, le programme continue](/img/diagrams/avance-energie-legere.svg)](pathname:///img/diagrams/avance-energie-legere.svg)

1. Lancer le programme et ne toucher à rien. Au bout de 10 secondes, la console écrit `Réveil par la fin du délai`, puis la durée de la veille, environ 10 s.
2. Relancer le programme et appuyer sur le bouton Menu avant la fin des 10 secondes : la console écrit aussitôt `Réveil par le bouton Menu`, avec une durée plus courte.
3. Relancer et cliquer sur **Arrêter** pendant la veille : rien ne se passe tout de suite. La carte n'entend la console qu'à son réveil, au plus tard à la fin des 10 secondes.

## `deepsleep` : veille profonde

`deepsleep()` coupe presque tout le microcontrôleur et vide la RAM : au réveil, la carte **redémarre** comme après un appui sur Reset, et exécute de nouveau `boot.py` puis `main.py`. Avant de s'endormir, le firmware arrête le Bluetooth. `machine.reset_cause()` vaut alors `machine.DEEPSLEEP_RESET`, ce qui permet au programme de savoir qu'il sort de veille.

Deux limites du firmware actuel :

- seule l'horloge RTC (le délai `ms`) et le bouton Reset réveillent la carte. Le bouton Menu est relié à la broche de réveil PA0 du microcontrôleur, mais le firmware n'active pas cette broche avant la veille profonde (point noté « TODO » dans `powerctrl_enter_standby_mode()` de [powerctrl.c](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/powerctrl.c)) : pour un réveil par le bouton Menu, utiliser `lightsleep()` ;
- les variables sont perdues. Pour garder quelques nombres d'un réveil à l'autre, `machine.mem_backup()` donne les registres de sauvegarde de l'horloge RTC, des mots de 32 bits conservés pendant la veille (leur nombre est `len(machine.mem_backup())`) ; pour davantage, écrire un fichier.

Ce programme est fait pour être enregistré sous le nom `main.py` : il allume la LED bleue une seconde, compte ses réveils, puis dort 10 secondes, sans fin. Il n'a pas de bouton **Essayer** : la carte redémarre à chaque réveil, et le wiki perd le programme.

```python norun
from time import sleep

import machine
from machine import Pin

sauvegarde = machine.mem_backup()
if machine.reset_cause() == machine.DEEPSLEEP_RESET:
    sauvegarde[0] += 1
else:
    sauvegarde[0] = 0  # mise sous tension ou Reset : compteur remis à zéro
print("Réveils :", sauvegarde[0])

led = Pin("LED_BLUE", Pin.OUT)
led.on()
sleep(1)
led.off()

# Bouton B tenu pendant que la LED est allumée : pas de veille,
# la console reste disponible.
if Pin("B_BUTTON", Pin.IN, Pin.PULL_UP).value() == 0:
    print("B appuyé : pas de veille")
else:
    machine.deepsleep(10_000)
```

### Essayer la veille profonde

[![main.py démarre, la LED bleue s'allume 1 s, la carte dort 10 s puis redémarre ; avec B tenu, le programme s'arrête et la console reste disponible](/img/diagrams/avance-energie-profonde.svg)](pathname:///img/diagrams/avance-energie-profonde.svg)

1. Enregistrer le programme sur la carte sous le nom `main.py`, par exemple avec [Thonny](../../outils/thonny/fichiers/sauvegarder.md). Il remplace le `main.py` déjà présent : en garder une copie avant.
2. Appuyer sur Reset : la console écrit `Réveils : 0`, la LED bleue s'allume une seconde, puis la carte s'endort.
3. Attendre 10 secondes : la carte redémarre seule et écrit `Réveils : 1`, puis `Réveils : 2` au tour suivant. Un nouvel appui sur Reset remet le compteur à 0.
4. Pour reprendre la main, tenir le bouton B (et non A) dès que la LED s'allume, jusqu'à la ligne `B appuyé : pas de veille`.
5. L'essai fini, supprimer `main.py` de la carte, ou remettre l'ancien : sinon, elle se rendort au démarrage suivant.

### Garder une échappatoire

Un `main.py` qui se rendort aussitôt laisse peu de temps pour reprendre la main : garder une échappatoire comme le bouton B ci-dessus. Un `sys.exit()` dans `main.py` ne suffit pas : le firmware le traite comme un redémarrage logiciel, qui relance `main.py`.

:::warning Le bouton A au démarrage

Ne pas utiliser le bouton A comme échappatoire : le firmware le lit dès le démarrage, avant `boot.py`. Tenu pendant un démarrage (mise sous tension, bouton Reset, réveil de `deepsleep`), il fait entrer la carte dans le choix du mode de démarrage, la fonction `update_reset_mode()` de [boardctrl.c](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boardctrl.c) : le mode change toutes les 0,6 s environ, et relâcher le bouton choisit le mode en cours : démarrage normal, puis mode sans échec (sans `boot.py` ni `main.py`), puis **réinitialisation du système de fichiers, qui efface tous les fichiers de la carte**.

:::
