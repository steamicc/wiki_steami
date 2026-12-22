---
title: Connecteur, modules et fichiers
sidebar_position: 3
description: "Brancher un potentiomètre ou une LED sur le connecteur, ajouter des modules Jacdac et garder des mesures dans un fichier, dans le simulateur de l'éditeur STeaMi Python."
---

import TOCInline from '@theme/TOCInline';

# Connecteur, modules et fichiers

Le simulateur imite aussi ce qui s'ajoute à la carte. Les blocs décrits ici n'apparaissent que si le programme s'en sert.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Brancher sur le connecteur

Le simulateur imite aussi ce qui se branche sur les broches du connecteur. Ce programme fait un variateur : un potentiomètre donne une tension sur P2, qui règle la lumière d'une LED branchée sur P10 ; un interrupteur entre P1 et GND allume ou éteint la LED.

```python run
from time import sleep_ms
from machine import ADC, PWM, Pin

bouton = ADC(Pin("P2"))
interrupteur = Pin("P1", Pin.IN, Pin.PULL_UP)
lampe = PWM(Pin("P10"), freq=1000, duty_u16=0)

while True:
    niveau = bouton.read_u16()
    if interrupteur.value() == 0:
        lampe.duty_u16(niveau)
    else:
        lampe.duty_u16(0)
    print("niveau:", niveau)
    sleep_ms(100)
```

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**. Sous la carte dessinée, le bloc **Broches utilisées par ce programme** apparaît : le curseur **Tension de P2**, réglé à 1,65 V, le bouton **P1 relié à GND** et la ligne **P10 : PWM 1 kHz, 0 %**.
2. Cliquer sur **P1 relié à GND** : le bouton reste enfoncé, comme un interrupteur fermé, et la ligne de P10 passe à 50 %.
3. Faire glisser **Tension de P2** : la ligne de P10 suit, de 0 % à 0 V jusqu'à 100 % à 3,3 V. La console écrit la valeur lue, de 0 à 65535.
4. Cliquer de nouveau sur **P1 relié à GND** : l'interrupteur s'ouvre et la ligne revient à 0 %.

![Le bloc Broches utilisées par ce programme pendant le variateur : le curseur Tension de P2 à 2,48 V, le bouton P1 relié à GND enfoncé et la ligne P10 : PWM 1 kHz, 75 %](/img/software/steami-python/simulateur-broches.webp)

Le bloc n'apparaît que si le programme utilise des broches du connecteur :

- **une broche lue avec `machine.ADC`** a son curseur de tension, de 0 à 3,3 V ;
- **une broche mise en entrée** a son bouton « relié à GND », sauf P5 et P11, qui sont les boutons A et B. Bouton enfoncé, la broche lit 0 ; relâché, avec `Pin.PULL_UP`, elle lit 1 ;
- **une broche pilotée** a une ligne qui dit ce qu'elle reçoit : un signal PWM, ou la commande d'un servomoteur, par exemple « P0 : servo 1,5 ms ». Le simulateur ne dessine ni la LED ni le servomoteur ;
- **les pads P24, P25, P28 et P29**, lus avec la classe `Pad`, ont aussi leur bouton « relié à GND » (voir [Pads](../../../explorer/led-boutons/pads.md)).

Le montage sur la vraie carte, avec le potentiomètre, la LED et sa résistance, est décrit dans [Broches](../../../explorer/broches/connecteur/index.md).

## Brancher des modules Jacdac

Le simulateur branche aussi les modules du kit Jacdac A de KittenBot que le programme utilise (voir [Jacdac](../../../parcours/jacdac/index.md)). Dans cet exemple, le curseur règle le bleu de l'anneau de LED, et débrancher le curseur éteint l'anneau :

```python file=.external/micropython-steami-sample/examples/communication/jacdac-curseur/main.py

```

**Dossier** : <LienSample id="communication/jacdac-curseur" />.

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**. Sous la carte dessinée, le bloc **Modules Jacdac** montre les deux modules du programme : **Slider** et **RGB Ring**, avec le dessin de ses 8 LED.
2. Faire glisser **Slider : position** : l'anneau passe du noir au bleu. Il reste sombre, car l'anneau démarre vers 10 % de luminosité, comme le vrai module.
3. Cliquer sur **Débrancher**, sous **Slider** : l'anneau s'éteint, car `is_connected()` renvoie `False`. **Brancher** remet le curseur.

![Le bloc Modules Jacdac pendant l'exemple : Slider à 75 % et RGB Ring dont les 8 LED sont bleu sombre ; chaque module a son bouton Débrancher](/img/software/steami-python/simulateur-jacdac.webp)

Le simulateur branche les modules que le programme crée : deux d'un même type si le programme en crée deux, et les six du kit A s'il ne fait que les lister avec `devices()`.

| Module                                          | Dans le simulateur                                                                                        |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Keycap Button**                               | **Appuyer**, tenu tant que la souris ou le doigt le tient                                                 |
| **Rotary Button**                               | sa position en crans, **Tourner à gauche** et **Tourner à droite** (un cran, 20 par tour), et **Appuyer** |
| **Slider**, **Light Sensor**, **Magnet Sensor** | un curseur de 0 à 100 % ; la lumière part de 50 %                                                         |
| **RGB Ring**                                    | le dessin des 8 LED, à la luminosité réglée par le programme                                              |

Un module débranché répond comme un module absent sur la carte : la console écrit une ligne `J01` (voir [Module absent](../../../parcours/jacdac/index.md#module-absent)). Il est rebranché au lancement suivant. `identify()` fait clignoter la ligne du module dans le bloc.

## Garder des mesures dans un fichier

Sur la carte, un programme peut écrire ses mesures dans le fichier du disque USB, que l'ordinateur ouvre ensuite dans un tableur (voir [Fichier du disque USB](../../../explorer/fichiers/disque-usb/index.md)). Le simulateur garde lui aussi ce fichier. Ce programme y écrit dix températures, une par seconde :

```python run confirm="Renomme le fichier du disque USB en SERRE.CSV et y ajoute 11 lignes"
from time import sleep
from steami import Temperature, UsbFile

fichier = UsbFile()
fichier.begin()
fichier.set_name("SERRE")
capteur = Temperature()
capteur.begin()

fichier.write_line("secondes;temperature")
for seconde in range(10):
    ligne = "{};{:.1f}".format(seconde, capteur.read())
    fichier.write_line(ligne)
    print(ligne)
    sleep(1)
print("fini")
```

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**. L'onglet **Stockage** apparaît sous la carte dessinée. L'ouvrir : le bloc **Fichier du disque USB** donne le nom du fichier, `SERRE.CSV`, sa taille et ses dernières lignes.
2. Pendant le relevé, dans l'onglet **Capteurs**, monter le curseur **Température** : les lignes suivantes changent.
3. Quand la console affiche `fini`, revenir à **Stockage** et cliquer sur **Télécharger** pour enregistrer le fichier sur l'ordinateur, puis l'ouvrir dans un tableur.
4. Relancer le programme : les nouvelles lignes s'ajoutent après les premières, comme sur la carte. **Effacer** vide le fichier.

![L'onglet Stockage, avec les blocs Fichier du disque USB et Zone de configuration après le relevé : SERRE.CSV, 91 octets, ses dernières lignes de 3;21.5 à 9;24.5, les boutons Télécharger et Effacer, puis la zone de configuration, qui contient le code de révision 131](/img/software/steami-python/simulateur-stockage.webp)

L'onglet **Stockage** apparaît dès qu'un programme a écrit dans le fichier ou dans la zone de configuration. **Télécharger** et **Effacer** restent grisés tant que le fichier est vide.

Le bloc **Zone de configuration** montre le contenu de la zone, en lecture seule. Au départ, elle contient `{"rev":131}`, comme une carte V1c préparée (voir [Zone de configuration](../../../explorer/fichiers/configuration.md)). Un programme qui y enregistre une calibration, par exemple, le modifie.

Le fichier, la zone et leur onglet restent d'un programme à l'autre, jusqu'au rechargement de la page. Sur la carte, ils restent même après un redémarrage, et le lecteur **STEAMI** ne montre les nouvelles lignes qu'une fois la carte débranchée et rebranchée.
