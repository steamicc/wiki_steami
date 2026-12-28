---
title: De la norme au code
sidebar_position: 5
---

import TOCInline from '@theme/TOCInline';

# De la norme au code

Où retrouver chaque notion de la norme dans les bibliothèques de la carte. MicroPython et Arduino suivent le même découpage : lire l'une aide à lire l'autre.

<TOCInline toc={toc} />

## Les couches et les fichiers

| Couche de la norme              | MicroPython                                                            | Arduino                                                          |
| ------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Ligne                           | [`jacdac_port_stm32wb.py`][pyport], [`jacdac_native.py`][native]       | [`JacdacUartPort.cpp`][port]                                     |
| Trames et paquets               | [`jacdac_byteport.py`][byteport] (trames), [`jacdac.py`][py] (paquets) | [`JacdacFrame.cpp`][frame]                                       |
| Annonces, registres, événements | [`jacdac.py`][py] (`Bus`)                                              | [`JacdacBus.cpp`][bus]                                           |
| Services et modules             | un fichier par module, par exemple [`jacdac_slider.py`][pyslider]      | un fichier par famille, par exemple [`JacdacSlider.cpp`][slider] |

`jacdac_native.py` réunit ce que Python ferait trop lentement : le contrôle, la recherche de la fin d'une trame, les pauses et l'envoi des octets. Tous ces fichiers sont dans le firmware MicroPython de la carte, sauf ceux des modules, qui s'installent à part.

Côté Arduino, les valeurs de la norme et les durées sont rassemblées dans [`SteamiJacdac_const.h`][const].

### Le port, seul fichier qui connaît la carte {#port}

Dans les deux bibliothèques, le bus ne touche ni aux broches ni à l'USART. Il passe par un **port** : `Port` en MicroPython, [`JacdacPort`][ardport] en Arduino. En MicroPython, il reçoit et envoie des trames entières :

| Méthode de `Port` | Rôle                                                                                |
| ----------------- | ----------------------------------------------------------------------------------- |
| `start()`         | Ouvrir la ligne                                                                     |
| `send()`          | Envoyer une trame, avec ses impulsions et ses pauses                                |
| `poll()`          | Donner la prochaine trame reçue dont le contrôle est juste                          |
| `busy()`          | Dire si des octets viennent d'arriver                                               |
| `device_id()`     | Donner l'identifiant de la carte sur le bus                                         |
| `background()`    | Appeler une fonction à intervalle régulier, pour lire la ligne et annoncer la carte |

`jacdac.py` choisit le port au chargement, d'après `sys.platform`. Le seul port écrit à ce jour est celui de la STeaMi. Le [document de conception][contrat] (en anglais) détaille ce que chaque méthode garantit.

## Notion par notion

### La ligne

Notions expliquées dans [La ligne de données](./ligne.md).

| Notion                               | MicroPython                            | Arduino                                             |
| ------------------------------------ | -------------------------------------- | --------------------------------------------------- |
| Attendre une ligne libre             | début de `Bus._write()`, `Port.busy()` | `JacdacBus::transmit()`, `receiving()`              |
| Impulsion de départ (A)              | `UART.sendbreak()`, dans `Port.send()` | `lowFor(JACDAC_BREAK_US)`                           |
| Pause (B)                            | `pause(35, 0)`                         | `delayMicroseconds(JACDAC_GAP_US)`                  |
| Octets et impulsion de fin (C, D, E) | `send_bytes()`                         | `sendBytes()`, puis `lowFor(JACDAC_FINAL_BREAK_US)` |
| Rendre la ligne                      | `tx.init(Pin.ALT_OPEN_DRAIN, …)`       | `GPIOB->OTYPER \|= TX_BIT`                          |

La pause vaut 35 dans le code MicroPython et environ 70 µs sur la ligne : les appels Python qui l'entourent durent le reste. Changer une ligne de `Port.send()` change donc la forme de la trame, et demande de la mesurer de nouveau.

### Les messages

Notions expliquées dans [Trames, services et événements](./trames.md).

| Notion                                  | MicroPython                                                   | Arduino                                     |
| --------------------------------------- | ------------------------------------------------------------- | ------------------------------------------- |
| Contrôle (CRC)                          | `crc16()`                                                     | `jacdacCrc16()`                             |
| Fabriquer une trame                     | `pack_frame()`                                                | `jacdacPackFrame()`                         |
| Trouver une trame parmi les octets      | `BytePort.poll()`, `frame_end()`                              | `JacdacBus::scan()`, `jacdacFrameEnd()`     |
| Parcourir les paquets d'une trame       | `iter_packets()`                                              | `jacdacNextPacket()`                        |
| Trier les paquets reçus                 | `Bus._packet()`                                               | `JacdacBus::packet()`                       |
| Annonce reçue, compteur de redémarrages | `Bus._announce()`                                             | `JacdacBus::announce()`                     |
| Annonce de la carte                     | `scheduled()` dans `_start_background()`, `Port.background()` | `packClientAnnounce()`, `announceFromIsr()` |
| Module disparu                          | `Bus._forget()`                                               | `JacdacBus::forget()`                       |
| Lire un registre                        | `Bus.get()`                                                   | `JacdacBus::get()`                          |
| Écrire avec accusé de réception         | `Bus.set()`                                                   | `JacdacBus::set()`                          |
| Agir                                    | `Bus.command()`                                               | `JacdacBus::command()`                      |
| Recevoir des événements                 | `Bus.subscribe()`                                             | `JacdacBus::subscribe()`                    |
| Retrouver un service par sa classe      | `Device.index_of()`                                           | `JacdacDevice::index()`                     |

## Le trajet d'une lecture

[![La question descend : le programme demande curseur.position(), le module trouve le Slider sur la ligne, le service demande le registre 0x101, le bus fabrique la trame et attend, le port envoie les impulsions, les pauses et les octets. Le Slider répond 00 80. La réponse remonte : le port cherche une trame juste, le bus trie les paquets, le service convertit 0x8000 en 50 %, et le programme reçoit 50 %. Seul le port connaît la carte.](/img/diagrams/jacdac-trajet-lecture.svg)](pathname:///img/diagrams/jacdac-trajet-lecture.svg)

Ce qui se passe quand un programme MicroPython appelle `Slider().position()` :

```text
Slider.position()
  Module._bind()                 trouver le module dans la table des annonces
    get_bus()                    au premier appel : ouvrir l'USART1, écouter 600 ms
  PotentiometerService.position()
    Bus.get(…, 0x101)            30 ms d'attente, 2 nouveaux essais
      pack_frame()               65 11 04 01 C0 A4 … 01 11
      Bus._write()               attendre une ligne libre
        Port.send()              impulsions, pauses, octets

  Bus.poll()                     pendant l'attente
    Port.poll()                  chercher une trame dont le contrôle est juste
    iter_packets()               parcourir les paquets de cette trame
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

- MicroPython : [trames](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_frames_mock.py), [port](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_port_contract_mock.py), [bus](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_bus_mock.py), [Slider](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_slider_mock.py)
- Arduino : [trames](https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_frames/test_main.cpp), [bus](https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_bus/test_main.cpp), [Slider](https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_slider/test_main.cpp)

Une seconde STeaMi peut aussi jouer le rôle des modules : l'[émulateur](./emulateur.md) répond comme le kit A et contrôle les durées des trames reçues.

## Voir aussi

- [Émettre et recevoir avec la STeaMi](./steami.md) : les raisons de ces choix et les durées mesurées.
- [Les modules du kit A](./kit-a.md) : les registres que lisent ces classes.

[py]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac.py
[native]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_native.py
[pyport]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_port_stm32wb.py
[byteport]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_byteport.py
[contrat]: https://github.com/steamicc/micropython-steami-lib/blob/main/docs/superpowers/specs/2026-12-26-jacdac-port-design.md
[pyslider]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_slider.py
[port]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacUartPort.cpp
[ardport]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacPort.h
[frame]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacFrame.cpp
[bus]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacBus.cpp
[slider]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacSlider.cpp
[const]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/SteamiJacdac_const.h
