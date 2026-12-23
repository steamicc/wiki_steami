---
title: Brancher des modules Jacdac
sidebar_label: Modules Jacdac
sidebar_position: 2
description: 'Essayer dans le simulateur de STeaMi Python un programme qui utilise les modules du kit Jacdac A : les régler, les débrancher et les rebrancher.'
---

# Brancher des modules Jacdac

Le simulateur branche les modules du kit Jacdac A de KittenBot que le programme utilise (voir [Jacdac](../../../../parcours/jacdac/index.md)). Dans cet exemple, le curseur règle le bleu de l'anneau de LED, et débrancher le curseur éteint l'anneau :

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

Un module débranché répond comme un module absent sur la carte : la console écrit une ligne `J01` (voir [Module absent](../../../../parcours/jacdac/index.md#module-absent)). Il est rebranché au lancement suivant. `identify()` fait clignoter la ligne du module dans le bloc.
