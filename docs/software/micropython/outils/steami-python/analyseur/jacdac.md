---
title: Observer le fil Jacdac
sidebar_label: Le fil Jacdac
sidebar_position: 2
description: "Voir la carte STeaMi interroger un module Jacdac, la réponse du module et le trafic de fond, dans l'analyseur logique de STeaMi Python."
---

<!-- cspell:ignore Jacdac jacdac KittenBot -->

# Observer le fil Jacdac

Les modules **Jacdac** se branchent les uns aux autres et partagent un seul fil de données, **DATA**. La carte et les modules y parlent chacun à leur tour. Un message s'appelle une **trame** : il porte l'identifiant du module, ce qui est demandé et, parfois, une valeur. L'éditeur écrit les octets de la trame en **hexadécimal**, comme 0x80 : voir [Les bits et les octets](./index.md#les-bits-et-les-octets).

## Voir une question et sa réponse

Ce programme lit le module Light Sensor deux fois par seconde :

```python file=.external/micropython-steami-sample/examples/communication/jacdac-lumiere/main.py

```

**Dossier** : <LienSample id="communication/jacdac-lumiere" />.

1. Ouvrir le programme dans STeaMi Python, puis cliquer sur **Ouvrir dans un nouveau projet**. Vérifier que **Simulateur** est choisi.
2. Ouvrir l'onglet **Analyseur logique**, puis le sous-onglet **Jacdac**.
3. Dans le code, cliquer sur la ligne `print('Lumière :', capteur.light_level(), '%')`, puis sur **Essayer et observer la ligne 28**. Dans l'éditeur, le programme commence par un long commentaire : cette ligne y porte donc le numéro 28. Un échange s'ajoute à chaque mesure.
4. Sous la carte dessinée, amener le curseur **Light Sensor : lumière** à 100 % : les nouveaux échanges affichent **100 %**.
5. Cliquer sur **Arrêter**, le carré, pour lire tranquillement.
6. Dans la liste, cliquer sur un échange à **50 %**, puis, à droite, sur la case **valeur** de la réponse. Les cases défilent vers la droite.

[![Le sous-onglet Jacdac : la liste des échanges avec le capteur de lumière, l'un d'eux montré par une phrase, les cases de la question et celles de la réponse, le schéma de la ligne DATA, puis les bits de la valeur 50 %, soit 0x00 0x80 ; sous la liste, le bouton Trafic de fond](/img/software/steami-python/analyseur-jacdac.webp)](pathname:///img/software/steami-python/analyseur-jacdac.webp)

## Lire un échange

- **La phrase** dit qui parle : « La carte demande sa mesure au capteur de lumière (module 82f3). Le module répond 50 %. » **82f3** est le début de l'identifiant du module simulé ; chaque vrai module a le sien.
- **Les cases** sont sur deux rangs, la **Question** puis la **Réponse**. Un clic sur une case dit à quoi elle sert. Le **contrôle (CRC)**, par exemple, permet de repérer une trame abîmée.
- **Les bits** se lisent comme sur la [voie série](./serie.md) : un départ, huit bits, un arrêt.
- **Le signal** n'a qu'une ligne. Un long niveau bas ouvre et ferme chaque trame. Dans le simulateur, le signal est **dessiné** à partir des octets : ce n'est pas une mesure.

Sous la liste, **Trafic de fond** rassemble les autres trames du fil. L'ouvrir montre par exemple un module qui « annonce sa présence et ses services ». C'est ainsi que la carte trouve les modules sans réglage.

<details>
<summary>Question : 50 % part comme 0x00 0x80, et 100 % comme 0xFF 0xFF. Quel octet part en premier ?</summary>

L'octet de poids faible, celui qui compte le moins. Les deux octets 0x00 puis 0x80 forment le nombre 0x8000, soit 32 768. C'est environ la moitié de 0xFFFF, soit 65 535, qui veut dire 100 %.

</details>

## Sur la carte

1. Brancher le module Light Sensor sur le connecteur Jacdac (voir [Jacdac](../../../parcours/jacdac/index.md)), puis [connecter la carte](../carte.md#connecter-la-carte).
2. Observer la même ligne, avec **Carte** choisi. L'éditeur installe la bibliothèque `jacdac` si elle manque.

Le signal est alors **mesuré** sur la ligne DATA. L'éditeur donne aussi le délai avant la réponse du module. Seuls les deux premiers passages par la ligne sont capturés : le premier prépare souvent le module, le deuxième est souvent plus complet.

Si aucun échange ne s'affiche et que la console dit « not on the Jacdac bus », vérifier le branchement du module.

## Voir aussi

- [Brancher des modules Jacdac](../simulateur/connecteur-modules/modules-jacdac.md) dans le simulateur.
