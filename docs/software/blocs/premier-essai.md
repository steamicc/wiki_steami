---
title: Premier essai pas à pas
sidebar_position: 2
description: Assembler un premier programme en blocs, le téléverser sur la carte STeaMi et lire la console.
---

# Premier essai pas à pas

Ce premier programme affiche la température sur l'écran de la carte et l'écrit dans la console, une fois par seconde.

## Ce qu'il faut

- Chrome ou Edge sur ordinateur, et la page [vittascience.steami.cc](https://vittascience.steami.cc/steami/).
- Une carte STeaMi et un câble USB de données.

## 1. Brancher la carte

Brancher la carte sur l'ordinateur. Elle s'allume et un lecteur nommé **STEAMI** apparaît, comme une clé USB.

## 2. Assembler le programme

L'espace de travail contient déjà deux blocs verts : **Au démarrage**, exécuté une fois, et **Répéter indéfiniment**, exécuté en boucle. Les blocs se prennent dans la boîte à outils, à gauche, et se glissent dans ces deux blocs.

![L'espace de travail du site : la boîte à outils à gauche avec ses catégories, le programme au centre, la console en bas](/img/software/blocs/ui-espace.png)

Le programme, bloc par bloc :

![Programme en blocs : répéter indéfiniment effacer l'écran, dessiner le titre Bonjour, dessiner la valeur arrondie de la température avec 1 décimale en °C, actualiser l'écran, écrire la température dans la console, attendre 1 seconde](/img/software/blocs/premier-programme.png)

- **effacer l'écran** (Affichage › STeaMi) : repart d'un écran noir à chaque tour, sinon les chiffres se superposent ;
- **dessiner le titre** et **dessiner la valeur** (Affichage › STeaMi) : le titre en haut, la valeur au centre avec son unité ;
- **température (°C)** (Capteurs › STeaMi) et **arrondir … avec 1 décimale(s)** (Math › Arrondis) ;
- **actualiser l'écran** : montre ce qui vient d'être dessiné ;
- **écrire dans la console** (Communication › Connexion série) ;
- **attendre 1 seconde(s)** (Entrées/Sorties › Temps).

## 3. Téléverser

Cliquer sur **Téléverser**, en haut. Au premier essai, le navigateur demande quel appareil utiliser : choisir la carte STeaMi. Si la carte n'a pas encore MicroPython, le site propose de l'installer : voir [Installation](./installation).

La console affiche « Programme python envoyé avec succès dans la carte ! », puis l'écran de la carte montre la température :

![Photo de l'écran rond d'une V1c : Bonjour en haut, 25.2 °C au centre](/img/software/blocs/premier-programme-v1c.png)

## 4. Lire la console

La console, sous l'espace de travail, montre ce que le programme écrit :

```text
25.23
25.23
25.22
```

Le programme envoyé à la carte est du MicroPython. Le voici, tel que le site le produit à partir des blocs :

```python run
import machine
from steami import Screen
from steami import Temperature
import utime

steami_screen = Screen()
steami_screen.begin()
steami_temperature = Temperature()

while True:
  steami_screen.clear()
  steami_screen.title(str('Bonjour'))
  steami_screen.value(round(steami_temperature.read(), 1), unit='°C')
  steami_screen.show()
  print(str(steami_temperature.read()))
  utime.sleep(1)
```

Les boutons de mode, en haut à droite, affichent ce texte à côté des blocs : voir [Outils du site](./outils/#les-modes-blocs-mixte-et-code).

## 5. Arrêter le programme

Le site enregistre le programme dans la carte, dans le fichier `main.py`. Il continue donc après la fermeture de la page, et reprend à chaque mise sous tension. Pour l'arrêter, téléverser un autre programme, par exemple les deux blocs verts laissés vides.

## Quand le programme s'arrête sur une erreur

Une erreur arrête le programme et la console l'explique en anglais, sur quelques lignes qui finissent par le nom de l'erreur, par exemple :

```text
Traceback (most recent call last):
  File "<stdin>", line 4, in <module>
ImportError: no module named 'stm32_ble_uart'
```

La ligne indiquée est celle du code MicroPython, visible en mode code.

## En cas de problème

- **Le navigateur ne propose aucun appareil** : vérifier le câble (certains ne font que charger) et le navigateur (Chrome ou Edge). Sous Linux, voir [Linux : règles udev](../linux-udev).
- **La console dit que la carte ne répond pas** : un autre logiciel (Thonny, mpremote, un autre onglet) utilise peut-être déjà la carte. Le fermer, appuyer sur le bouton Reset de la carte et recommencer.
- **Rien ne change sur l'écran** : vérifier que le programme contient **actualiser l'écran** après les blocs qui dessinent.

## Voir aussi

- [Premier essai en MicroPython](../micropython/premier-essai) et [en Arduino](../arduino/premier-essai).
- [Écran](./ecran) : tous les blocs d'affichage.
