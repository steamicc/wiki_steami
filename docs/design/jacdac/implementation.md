---
title: De la norme au code
sidebar_position: 5
---

import TOCInline from '@theme/TOCInline';

# De la norme au code

Où retrouver chaque notion de la norme dans les bibliothèques de la carte. MicroPython et Arduino suivent le même découpage : lire l'une aide à lire l'autre.

<TOCInline toc={toc} />

## Les couches et les fichiers

| Couche de la norme              | MicroPython                                                       | Arduino                                                          |
| ------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------- |
| Ligne                           | [`jacdac.py`][py] (`Bus._write`), [`jacdac_native.py`][native]    | [`JacdacUartPort.cpp`][port]                                     |
| Trames et paquets               | [`jacdac.py`][py], [`jacdac_native.py`][native]                   | [`JacdacFrame.cpp`][frame]                                       |
| Annonces, registres, événements | [`jacdac.py`][py] (`Bus`)                                         | [`JacdacBus.cpp`][bus]                                           |
| Services et modules             | un fichier par module, par exemple [`jacdac_slider.py`][pyslider] | un fichier par famille, par exemple [`JacdacSlider.cpp`][slider] |

`jacdac_native.py` réunit ce que Python ferait trop lentement : le contrôle, les pauses et l'envoi des octets. Côté Arduino, les valeurs de la norme et les durées sont rassemblées dans [`SteamiJacdac_const.h`][const].

## Notion par notion

### La ligne

Notions expliquées dans [La ligne de données](./ligne.md).

| Notion                               | MicroPython                      | Arduino                                             |
| ------------------------------------ | -------------------------------- | --------------------------------------------------- |
| Attendre une ligne libre             | début de `Bus._write()`          | `JacdacBus::transmit()`, `receiving()`              |
| Impulsion de départ (A)              | `UART.sendbreak()`               | `lowFor(JACDAC_BREAK_US)`                           |
| Pause (B)                            | `pause(35, 0)`                   | `delayMicroseconds(JACDAC_GAP_US)`                  |
| Octets et impulsion de fin (C, D, E) | `send_bytes()`                   | `sendBytes()`, puis `lowFor(JACDAC_FINAL_BREAK_US)` |
| Rendre la ligne                      | `tx.init(Pin.ALT_OPEN_DRAIN, …)` | `GPIOB->OTYPER \|= TX_BIT`                          |

La pause vaut 35 dans le code MicroPython et 67 µs sur la ligne : les appels Python qui l'entourent durent le reste. Changer une ligne de `_write()` change donc la forme de la trame, et demande de la mesurer de nouveau.

### Les messages

Notions expliquées dans [Trames, services et événements](./trames.md).

| Notion                                  | MicroPython                              | Arduino                                     |
| --------------------------------------- | ---------------------------------------- | ------------------------------------------- |
| Contrôle (CRC)                          | `crc16()`                                | `jacdacCrc16()`                             |
| Fabriquer une trame                     | `pack_frame()`                           | `jacdacPackFrame()`                         |
| Trouver une trame parmi les octets      | `Bus._scan()`, `frame_end()`             | `JacdacBus::scan()`, `jacdacFrameEnd()`     |
| Parcourir les paquets d'une trame       | `iter_packets()`                         | `jacdacNextPacket()`                        |
| Trier les paquets reçus                 | `Bus._packet()`                          | `JacdacBus::packet()`                       |
| Annonce reçue, compteur de redémarrages | `Bus._announce()`                        | `JacdacBus::announce()`                     |
| Annonce de la carte                     | `scheduled()` dans `_start_background()` | `packClientAnnounce()`, `announceFromIsr()` |
| Module disparu                          | `Bus._forget()`                          | `JacdacBus::forget()`                       |
| Lire un registre                        | `Bus.get()`                              | `JacdacBus::get()`                          |
| Écrire avec accusé de réception         | `Bus.set()`                              | `JacdacBus::set()`                          |
| Agir                                    | `Bus.command()`                          | `JacdacBus::command()`                      |
| Recevoir des événements                 | `Bus.subscribe()`                        | `JacdacBus::subscribe()`                    |
| Retrouver un service par sa classe      | `Device.index_of()`                      | `JacdacDevice::index()`                     |

## Le trajet d'une lecture

Ce qui se passe quand un programme MicroPython appelle `Slider().position()` :

```text
Slider.position()
  Module._bind()                 trouver le module dans la table des annonces
    get_bus()                    au premier appel : ouvrir l'USART1, écouter 600 ms
  PotentiometerService.position()
    Bus.get(…, 0x101)            30 ms d'attente, 2 nouveaux essais
      pack_frame()               65 11 04 01 C0 A4 … 01 11
      Bus._write()               impulsions, pauses, octets

  Bus.poll()                     pendant l'attente
    Bus._scan()                  chercher une trame dont le contrôle est juste
      Bus._packet()              c'est la réponse attendue : la garder

  00 80  →  0x8000  →  50 %      conversion par le service
```

La carte reçoit d'abord sa propre commande, puisque la ligne est partagée. `_packet()` l'écarte dès sa première ligne, d'après le drapeau `0x01`.

`JacdacSlider::position()` suit le même chemin en Arduino : `bind()`, `JacdacPotentiometerService::position()`, `JacdacBus::get()`.

## Lire un module inconnu

Le bus suffit pour explorer un module que la bibliothèque ne connaît pas. Ce programme MicroPython affiche les services de chaque module branché et demande leur registre `0x101` :

```python norun
import jacdac

bus = jacdac.get_bus()
for module in bus.devices():
    print(module.id.hex())
    for i, classe in enumerate(module.services):
        numero = i + 1  # le service 0 est celui de contrôle
        valeur = bus.get(module, numero, 0x101)
        print("  service", numero, hex(classe), "valeur", valeur)
```

`None` veut dire que le module n'a pas répondu : tous les services n'ont pas ce registre. Le numéro de classe se cherche ensuite dans le [catalogue des services](https://jacdac.github.io/jacdac-docs/services/), qui donne le sens et le format de chaque registre.

## Ajouter un module

Un module tient en deux classes : un **service**, qui traduit les octets, et un **module**, qui le cherche sur la ligne. Le Slider, simplifié :

```python norun
from jacdac import NAN, Module, Service


class PotentiometerService(Service):
    CLASS = 0x1F274746  # numéro lu dans le catalogue

    def position(self):
        reponse = self.get(0x101)
        if reponse is None or len(reponse) < 2:
            return NAN
        return (reponse[0] | reponse[1] << 8) * 100 / 65535


class Slider(Module):
    _SERVICES = (PotentiometerService,)
    _NAME = "Slider"

    def position(self):
        return self._services[0].position() if self._bind() else NAN
```

- `_bind()` commence chaque méthode publique. Il gère à lui seul le module absent, débranché, remplacé ou redémarré.
- `_configure()`, si la classe la définit, est rappelée après chaque redémarrage du module : c'est la place des réglages et des abonnements aux événements.
- `_EXCLUDES` liste les classes qui écartent un module. Le Keycap Button s'en sert pour ne pas prendre un Rotary Button.

En Arduino, `JacdacService` et `JacdacModule` jouent les mêmes rôles, avec `bind()` et `configure()`.

## Ce qui n'est pas repris de la norme

| Notion                                    | Choix des bibliothèques                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------ |
| Délai aléatoire avant d'émettre           | Absent : la carte attend la fin d'une trame en cours, puis émet                      |
| Attendre un événement manquant            | Absent : un événement en avance est accepté, les copies plus anciennes sont ignorées |
| Compteur d'événements commun à l'appareil | Suivi séparément pour chaque service écouté                                          |
| Envoi automatique (_streaming_)           | Pas utilisé : les valeurs sont lues à la demande                                     |
| Tubes (_pipes_)                           | Absents : aucun module du kit A n'en a besoin                                        |
| `reset_in`                                | Pas envoyé                                                                           |

Un module qui dépend d'une de ces notions demande donc plus qu'une nouvelle classe.

## Des tests comme mode d'emploi

Les tests fonctionnent sur un ordinateur, sans carte ni module, et montrent chaque règle sur un exemple court :

- MicroPython : [trames](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_frames_mock.py), [bus](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_bus_mock.py), [Slider](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_slider_mock.py)
- Arduino : [trames](https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_frames/test_main.cpp), [bus](https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_bus/test_main.cpp), [Slider](https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_slider/test_main.cpp)

Une seconde STeaMi peut aussi jouer le rôle des modules : l'[émulateur](https://github.com/steamicc/arduino-steami-lib/tree/main/tests/jacdac_emulator) répond comme le kit A et contrôle les durées des trames reçues.

## Voir aussi

- [Émettre et recevoir avec la STeaMi](./steami.md) : les raisons de ces choix et les durées mesurées.
- [Les modules du kit A](./kit-a.md) : les registres que lisent ces classes.

[py]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac.py
[native]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_native.py
[pyslider]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_slider.py
[port]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacUartPort.cpp
[frame]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacFrame.cpp
[bus]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacBus.cpp
[slider]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacSlider.cpp
[const]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/SteamiJacdac_const.h
