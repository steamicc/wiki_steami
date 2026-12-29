---
title: De la norme au code
sidebar_position: 6
description: 'Où retrouver chaque notion de la norme Jacdac dans les bibliothèques MicroPython et Arduino de la carte, comment installer la bibliothèque et comment ajouter un module.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Haptic jacdac Keycap KittenBot mpremote Rotary Vittascience -->

# De la norme au code

Où retrouver chaque notion de la norme dans les bibliothèques de la carte. MicroPython et Arduino suivent le même découpage : lire l'une aide à lire l'autre. Le détail de chacune est dans [La bibliothèque MicroPython en détail](./micropython.md) et [La bibliothèque Arduino en détail](./arduino.md). MakeCode et CODAL ont leur propre code, décrit dans [Jacdac sous MakeCode et CODAL](./makecode-codal.md).

<TOCInline toc={toc} />

## Les couches et les fichiers

| Couche de la norme              | MicroPython                                                            | Arduino                                                          |
| ------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Ligne                           | [`jacdac_port_stm32wb.py`][pyport], [`jacdac_native.py`][native]       | [`JacdacUartPort.cpp`][port]                                     |
| Trames et paquets               | [`jacdac_byteport.py`][byteport] (trames), [`jacdac.py`][py] (paquets) | [`JacdacFrame.cpp`][frame]                                       |
| Annonces, registres, événements | [`jacdac.py`][py] (`Bus`)                                              | [`JacdacBus.cpp`][bus]                                           |
| Services et modules             | un fichier par module, par exemple [`jacdac_slider.py`][pyslider]      | un fichier par famille, par exemple [`JacdacSlider.cpp`][slider] |

`jacdac_native.py` réunit ce que Python ferait trop lentement : le contrôle, la recherche de la fin d'une trame, les pauses et l'envoi d'une trame entière. Tous ces fichiers sont dans le firmware MicroPython de la carte, sauf ceux des modules, qui [s'installent à part](#installer).

Côté Arduino, les valeurs de la norme et les durées sont rassemblées dans [`SteamiJacdac_const.h`][const].

### Le port, seul fichier qui connaît la carte {#port}

Dans les deux bibliothèques, le bus ne touche ni aux broches ni à l'USART. Il passe par un port : `Port` en MicroPython, [`JacdacPort`][ardport] en Arduino. En MicroPython, il reçoit et envoie des trames entières :

| Méthode de `Port`                            | Rôle                                                                                                                              |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `start()`                                    | Ouvrir la ligne                                                                                                                   |
| `send(frame, background=False, force=False)` | Envoyer une trame, avec ses impulsions et ses pauses ; rendre `False` si la ligne n'était pas silencieuse et que rien n'est parti |
| `poll(buf)`                                  | Copier dans `buf` la prochaine trame reçue dont le contrôle est juste                                                             |
| `busy()`                                     | Dire si des octets arrivés attendent d'être lus                                                                                   |
| `device_id()`                                | Donner l'identifiant de la carte sur le bus                                                                                       |
| `background(callback, period_ms)`            | Appeler une fonction à intervalle régulier, pour lire la ligne et annoncer la carte                                               |

Le fichier du port fournit aussi la fonction `crc16()`. `jacdac.py` choisit le port au chargement, d'après `sys.platform`. Le seul port livré est celui de la STeaMi. Ce que chaque méthode garantit est détaillé dans [Le contrat du port](./micropython.md#port) et dans le [document de conception][contrat] (en anglais).

En Arduino, `JacdacPort` travaille sur des octets : `begin()`, `read()`, `send()`, `sendFromIsr()`, `stretched()`, `boardId()`, `receiving()` et `heard()`. `JacdacUartPort` est le seul fichier qui touche à l'USART1, au DMA et aux broches. Les tests sur ordinateur branchent une fausse ligne à sa place par `Jacdac.attach()`.

## Notion par notion

### La ligne

Notions expliquées dans [La ligne de données](./ligne.md).

| Notion                                         | MicroPython                                           | Arduino                                                                   |
| ---------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------- |
| Attendre une ligne libre                       | `Bus._write()`, `Port.busy()`                         | `JacdacBus::transmit()`, `JacdacUartPort::receiving()`                    |
| Regarder la ligne 100 µs juste avant d'émettre | début de `start()` (`QUIET_US`)                       | `jacdacLineQuiet()` (`JACDAC_QUIET_US`)                                   |
| 1 ms entre deux trames de la carte             | `_APART_US` dans `Bus._write()`                       | `JACDAC_APART_US` dans `JacdacBus::transmit()`                            |
| Impulsion de départ (A)                        | demande `SBKRQ` à l'USART1, dans `start()`            | `lowFor(JACDAC_BREAK_US)`                                                 |
| Pause (B)                                      | `pause(53, 0)`, dans `start()`                        | `delayMicroseconds(JACDAC_GAP_US)`                                        |
| Octets, sans vide entre eux (C)                | `send_bytes()`                                        | DMA1, canal 3, vers `USART1->TDR`                                         |
| Impulsion de fin, sans vide avant (D, E)       | `pause(12, 0x3000)`, à la fin de `send_bytes()`       | `armBreak()` : l'USART envoie lui-même l'impulsion après le dernier octet |
| Rendre la ligne                                | bit de PB6 remis dans `OTYPER`, à la fin de `start()` | `GPIOB->OTYPER \|= TX_BIT`                                                |

En MicroPython, `start()` est une seule fonction en code natif de `jacdac_native.py` : elle regarde la ligne, puis envoie toute la trame sans repasser par Python. Quand une trame est forcée, ou sans code natif, `Port._frame()` prend un chemin de repli en Python : `UART.sendbreak()`, `pause(45, 0)`, `send_bytes()`, puis `tx.init(Pin.ALT_OPEN_DRAIN, …)`. Les deux valeurs de pause visent la même durée sur la ligne, parce que les appels Python du repli durent le reste. Changer une ligne de ces fonctions change donc la forme de la trame, et demande de la mesurer de nouveau.

En Arduino, `lowFor(JACDAC_FINAL_BREAK_US)` ne sert que de repli, quand le transfert DMA ne se termine pas dans le délai prévu.

Les durées relevées sur la ligne sont dans [Émettre et recevoir avec la STeaMi](./steami.md), les seuils des modules dans [Ce que tolèrent les vrais modules](./tolerances.md).

### Les messages

Notions expliquées dans [Trames, services et événements](./trames.md).

| Notion                                   | MicroPython                                                   | Arduino                                     |
| ---------------------------------------- | ------------------------------------------------------------- | ------------------------------------------- |
| Contrôle (CRC)                           | `crc16()`                                                     | `jacdacCrc16()`                             |
| Fabriquer une trame                      | `pack_frame()`                                                | `jacdacPackFrame()`                         |
| Trouver une trame parmi les octets       | `BytePort.poll()`, `frame_end()`                              | `JacdacBus::scan()`, `jacdacFrameEnd()`     |
| Parcourir les paquets d'une trame        | `iter_packets()`                                              | `jacdacNextPacket()`                        |
| Trier les paquets reçus                  | `Bus._packet()`                                               | `JacdacBus::packet()`                       |
| Annonce reçue, compteur de redémarrages  | `Bus._announce()`                                             | `JacdacBus::announce()`                     |
| Annonce de la carte                      | `scheduled()` dans `_start_background()`, `Port.background()` | `packClientAnnounce()`, `announceFromIsr()` |
| Module disparu                           | `Bus._forget()`                                               | `JacdacBus::forget()`                       |
| Réécrire après un redémarrage            | `Service._AGAIN`, `Bus._replay()`                             | `JacdacBus::keepState()`, `replayOne()`     |
| Lire un registre                         | `Bus.get()`                                                   | `JacdacBus::get()`                          |
| Réutiliser une réponse de moins de 50 ms | `_kept`, `_FRESH_MS`                                          | `kept()`, `keep()`, `JACDAC_KEEP_MS`        |
| Écrire avec accusé de réception          | `Bus.set()`                                                   | `JacdacBus::set()`                          |
| Agir                                     | `Bus.command()`                                               | `JacdacBus::command()`                      |
| Recevoir des événements                  | `Bus.subscribe()`                                             | `JacdacBus::subscribe()`                    |
| Retrouver un service par sa classe       | `Device.index_of()`                                           | `JacdacDevice::index()`                     |
| Attribuer un module à un objet           | `Bus.claim()`                                                 | `JacdacBus::claim()`                        |
| Rendre un module                         | `Module.release()`                                            | `JacdacBus::release()`                      |
| Écarter les copies d'un événement        | `_COPIES_MS` dans `Bus._packet()`                             | `JACDAC_COPIES_MS`                          |

## Le trajet d'une lecture

[![La question descend : le programme demande curseur.position(), le module trouve le Slider sur la ligne, le service demande le registre 0x101, le bus fabrique la trame et attend, le port envoie les impulsions, les pauses et les octets. Le Slider répond 00 80. La réponse remonte : le port cherche une trame juste, le bus trie les paquets, le service convertit 0x8000 en 50 %, et le programme reçoit 50 %. Seul le port connaît la carte.](/img/diagrams/jacdac-trajet-lecture.svg)](pathname:///img/diagrams/jacdac-trajet-lecture.svg)

Ce qui se passe quand un programme MicroPython appelle `Slider().position()` :

```text
Slider.position()
  Module._bind()                 trouver le module dans la table des annonces
    get_bus()                    au premier appel : ouvrir l'USART1, écouter 600 ms
  PotentiometerService.position()
    Bus.get(…, 0x101)            réponse de moins de 50 ms : la rendre, sans rien émettre
                                 sinon 30 ms d'attente, 2 nouveaux essais
      pack_frame()               65 11 04 01 C0 A4 … 01 11
      Bus._write()               attendre une ligne libre, et 1 ms depuis la dernière trame de la carte
        Port.send()              regarder la ligne 100 µs, puis impulsions, pause, octets
                                 False : la ligne a bougé, rien n'est parti, _write() recommence

  Bus.poll()                     pendant l'attente
    Port.poll()                  chercher une trame dont le contrôle est juste
    iter_packets()               parcourir les paquets de cette trame
      Bus._packet()              c'est la réponse attendue : la garder

  00 80  →  0x8000  →  50 %      conversion par le service
```

PB6 et PB7 sont reliées sur la carte, mais les deux bibliothèques ne voient pas leurs propres trames de la même façon :

- en MicroPython, la carte n'entend pas sa commande : les interruptions sont coupées pendant l'envoi, donc l'USART ne range pas ces octets ;
- en Arduino, la réception par DMA les reçoit, et `JacdacBus::packet()` les écarte.

Dans les deux cas, toute commande lue est ignorée d'après le drapeau `0x01` : elle vient de la carte ou d'un autre client.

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

Un module tient en deux classes : un service, qui traduit les octets, et un module, qui le cherche sur la ligne. Le Slider, simplifié :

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
- `_configure()`, si la classe la définit, est rappelée après chaque redémarrage du module : c'est la place des réglages et des abonnements aux événements. Elle rend `False` tant que toutes ses réponses ne sont pas arrivées, et sera alors reprise à l'appel suivant.
- En MicroPython, `Service._AGAIN`, si la classe de service la définit, liste les commandes que le bus réécrit de lui-même en arrière-plan après un redémarrage, sans attendre l'appel suivant : voir [Réécrire après un redémarrage](./micropython.md#rejeu). En Arduino, le pilote confie ces écritures au bus par `JacdacBus::keepState()`, dans un `JacdacState` par service : voir [Réécriture en arrière-plan](./arduino.md#reecriture-arriere-plan).
- `_unbound()`, si la classe la définit, est appelée quand l'objet perd son module ou le rend : c'est la place où oublier ce que le module a dit (appuis, gestes).
- `_EXCLUDES` liste les classes qui écartent un module. Le Keycap Button s'en sert pour ne pas prendre un Rotary Button.
- `_HUNGRY = True` marque un module qui demande le module Power du kit B : sans lui sur le bus, le message `J05` est imprimé, sauf pour un module à quatre services ou plus, comme la [Breakout Board](./kit-climat.md#breakout), qui a sa propre alimentation.
- `release()` est héritée de `Module` : tout objet peut rendre son module.
- `choose()` s'ajoute par une méthode de classe de trois lignes qui appelle `jacdac_choose.choose()`, comme dans [`jacdac_slider.py`][pyslider]. Elle ne reconnaît que trois gestes : l'appui d'un bouton, un clic de l'encodeur, 10 % de course du curseur.

Dans le dépôt, la classe de service d'un capteur à une seule lecture n'est pas écrite à la main. [`scripts/jacdac_services.py`][services] la génère depuis un extrait épinglé du catalogue Jacdac, entre deux commentaires de marquage, et `--check` échoue si elle n'est plus à jour. `--new PhSensor --product <identifiant>` écrit un pilote de départ ; les unités, le sommeil et les événements restent à écrire à la main et à essayer. Un pilote compilé ne doit pas dépasser 1 536 octets.

Un capteur qui peut dormir hérite de `SensorModule` (`jacdac_sensor.py`), qui le réveille avant sa première lecture : voir [Les modules du kit B](./kit-b.md#sommeil).

En Arduino, `JacdacService` et `JacdacModule` jouent les mêmes rôles, avec `bind()`, `configure()` et `unbound()`. Un objet rend son module quand il est détruit. Le dépôt arduino-steami-lib a le script jumeau, qui génère les mêmes classes depuis une copie du même extrait du catalogue.

Ordre conseillé pour un nouveau pilote : l'ajouter d'abord à l'[émulateur](./emulateur.md), essayer le pilote dessus, puis sur le vrai module. Voir [Essayer la bibliothèque](./essais.md).

## Installer la bibliothèque {#installer}

En MicroPython, la bibliothèque est en deux parties :

| Partie  | Contenu                                                                                                        | Où                                                 |
| ------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Base    | `jacdac.py`, le port, le code natif, `choose()`, `devices()`, la base des capteurs, le module `_jacdac_bridge` | Gelée dans le firmware ([`manifest.py`][manifest]) |
| Pilotes | Un fichier `jacdac_<module>.mpy` par module                                                                    | `/flash/lib`, installés à part                     |

Trois façons d'installer les pilotes, décrites pour l'utilisateur dans [Installer les pilotes des modules](../../software/micropython/parcours/jacdac/index.md#installer) :

- le bouton « Essayer sur la carte » du wiki et l'éditeur STeaMi Python les installent quand un programme importe `jacdac`. Seuls les fichiers absents ou différents sont envoyés, et chaque fichier téléchargé est contrôlé par son empreinte `sha256` : un fichier tronqué est refusé ;
- `mpremote mip install github:steamicc/micropython-steami-lib/lib/jacdac` suit le fichier [`package.json`][package] de la bibliothèque ;
- copier à la main les fichiers `.mpy` joints à une release.

Pièges :

- `package.json` donne pour chaque pilote une adresse `releases/latest` : `mip` installe les pilotes de la dernière release, pas ceux de la version du firmware de la carte. Les pilotes demandent le firmware de la même release. **Supposé** : sur une carte au firmware plus ancien, base et pilotes peuvent donc ne pas aller ensemble ; l'effet d'un tel écart n'a pas été essayé. Mettre le firmware à jour avant d'installer ;
- une copie de la base laissée dans `/flash/lib` est ignorée, mais une copie à la racine de `/flash` prend la place de celle du firmware : la supprimer ;
- installer un firmware efface `/flash`, donc les pilotes ;
- un fichier `.mpy` compilé pour un autre firmware ne charge pas son code natif : la bibliothèque fonctionne plus lentement et imprime `J03`.

L'éditeur Vittascience copie lui aussi les pilotes quand un programme les utilise. La version qu'il embarque et ce que montre son simulateur sont décrits dans [Analyseur, tableau de bord, simulateurs](./outils-navigateur.md).

En Arduino, il n'y a rien à installer à part : les classes Jacdac font partie de la bibliothèque (`#include <SteamiJacdac.h>`).

## Ce qui n'est pas repris de la norme

Ce tableau vaut pour les bibliothèques MicroPython et Arduino. MakeCode et CODAL font d'autres choix, par exemple un délai aléatoire avant d'émettre : voir [Jacdac sous MakeCode et CODAL](./makecode-codal.md).

| Notion                                    | Choix des bibliothèques                                                                                   |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Délai aléatoire avant d'émettre           | Absent : la carte attend une ligne silencieuse pendant 100 µs et 1 ms depuis sa dernière trame, puis émet |
| Détection des collisions                  | Absente : une trame abîmée est rattrapée par les nouveaux essais de `get()` et de `set()`                 |
| Attendre un événement manquant            | Absent : un événement en avance est accepté, les copies plus anciennes sont ignorées                      |
| Compteur d'événements commun à l'appareil | Suivi séparément pour chaque service écouté                                                               |
| Envoi automatique (_streaming_)           | Pas utilisé : les valeurs sont lues à la demande                                                          |
| Tubes (_pipes_)                           | Absents : aucun module du kit A n'en a besoin                                                             |
| `reset_in`                                | Pas envoyé                                                                                                |

Un module qui dépend d'une de ces notions demande donc plus qu'une nouvelle classe.

## Des tests comme mode d'emploi

Les tests des deux bibliothèques fonctionnent sur un ordinateur, sans carte ni module, et montrent chaque règle sur un exemple court. Les premiers à lire :

- MicroPython : [trames](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_frames_mock.py), [port](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_port_contract_mock.py), [bus](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_bus_mock.py), [Slider](https://github.com/steamicc/micropython-steami-lib/blob/main/tests/test_jacdac_slider_mock.py)
- Arduino : [trames](https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_frames/test_main.cpp), [bus](https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_bus/test_main.cpp), [Slider](https://github.com/steamicc/arduino-steami-lib/blob/main/tests/native/test_jacdac_slider/test_main.cpp)

La liste complète des suites, ce que chacune prouve et les essais sur vrais modules sont dans [Essayer la bibliothèque](./essais.md).

## Voir aussi

- [Émettre et recevoir avec la STeaMi](./steami.md) : les raisons de ces choix et les durées mesurées.
- [La bibliothèque MicroPython en détail](./micropython.md) et [La bibliothèque Arduino en détail](./arduino.md) : le fonctionnement interne de chacune.
- [Les modules du kit A](./kit-a.md) : les registres que lisent ces classes.

[py]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac.py
[native]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_native.py
[pyport]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_port_stm32wb.py
[byteport]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_byteport.py
[contrat]: https://github.com/steamicc/micropython-steami-lib/blob/main/docs/superpowers/specs/2026-12-26-jacdac-port-design.md
[pyslider]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_slider.py
[manifest]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/manifest.py
[package]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/package.json
[services]: https://github.com/steamicc/micropython-steami-lib/blob/main/scripts/jacdac_services.py
[port]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacUartPort.cpp
[ardport]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacPort.h
[frame]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacFrame.cpp
[bus]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacBus.cpp
[slider]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacSlider.cpp
[const]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/SteamiJacdac_const.h
