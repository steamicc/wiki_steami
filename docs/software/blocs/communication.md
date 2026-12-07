---
title: Communication
sidebar_position: 8
description: Écrire dans la console, tracer un graphique, jouer un son sur l'ordinateur et envoyer des données en Bluetooth avec les blocs de la carte STeaMi.
---

# Communication : console, graphique et Bluetooth

## Les liaisons de la carte

| Liaison                     | Blocs (Communication) | Page MicroPython                                                          |
| --------------------------- | --------------------- | ------------------------------------------------------------------------- |
| Câble USB : console du site | Connexion série       | [Console série](../micropython/communication#console-série-lpuart1)       |
| Bluetooth Low Energy        | Bluetooth             | [Bluetooth Low Energy](../micropython/communication#bluetooth-low-energy) |

Les bus I2C et SPI et la liaison Jacdac n'ont pas de bloc : ils se programment en MicroPython.

## Console série

**écrire dans la console** envoie un texte ou une valeur à l'ordinateur, qui l'affiche dans la console du site, sous l'espace de travail. Le bouton **+** du bloc ajoute des valeurs à la même ligne.

**tracer le graphe** envoie des valeurs nommées que le site dessine en courbes, avec le bouton **Graphique** à droite de la console (voir [Outils du site](./outils/#le-graphique)) :

![Programme en blocs : au démarrage, écrire Bonjour ! dans la console ; répéter indéfiniment, tracer le graphe Température avec la valeur température (°C), attendre 1 seconde](/img/software/blocs/communication-console.png)

Dans la console, chaque valeur du graphe passe sous une forme que le site reconnaît :

```text
Bonjour !
@Graph:Température:25.15|
@Graph:Température:25.16|
```

```python run
import machine
from steami import Temperature
import utime

steami_temperature = Temperature()

print('Bonjour !')

while True:
  print('@Graph:Température:' + str(steami_temperature.read()) + '|')
  utime.sleep_ms(50)
  utime.sleep(1)
```

Les blocs **jouer la note … sur l'ordinateur** et **jouer la fréquence … sur l'ordinateur** font sonner l'ordinateur, par le même chemin : la carte écrit `@music:` dans la console, et le site joue le son.

## Bluetooth Low Energy

**[Bluetooth] envoyer des données** envoie un texte à un téléphone ou un ordinateur connecté à la carte en Bluetooth, comme une liaison série. **[Bluetooth] si message reçu** exécute ses blocs quand un message arrive, rangé dans la variable `bluetoothData`.

![Programme en blocs : répéter indéfiniment, [Bluetooth] envoyer des données température (°C)](/img/software/blocs/communication-ble.png)

Au téléversement, le site envoie aussi le module `stm32_ble_uart`, puis redémarre la carte. La console écrit l'adresse de la carte :

```text
Adresse MAC : 0203622237de
```

Le bloc d'envoi attend une seconde avant chaque message. Pour lire les messages, une application de terminal Bluetooth se connecte à la carte depuis un téléphone.

```python norun
import machine
import utime
import bluetooth
from stm32_ble_uart import UART_BLE
from steami import Temperature

ble = bluetooth.BLE()
uart = UART_BLE(ble)
steami_temperature = Temperature()

while True:
  utime.sleep_ms(1000)
  uart.write(str(steami_temperature.read()) + '\n')
```

## Voir aussi

- La même page [en MicroPython](../micropython/communication) et [en Arduino](../arduino/communication).
- [Communication en MicroPython](../micropython/communication) : la pile radio, les bus I2C et SPI, les liaisons série.
- [Activités Bluetooth en MicroPython](../micropython/activites/bluetooth).
