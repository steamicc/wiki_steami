---
title: Les échantillons
sidebar_position: 5
description: "Le son brut, pour le tracer ou l'enregistrer."
---

<!-- cspell:ignore activites projets readinto -->

# Les échantillons

![Un personnage siffle ; une onde faite de petits points arrive jusqu'à un autre](/img/software/explorer/microphone-echantillons-banniere.webp)

Le microphone transforme le son en une suite de nombres, les échantillons, qui suivent la pression de l'air. Le premier programme en lit 100 ms, puis écrit leur nombre, le plus petit et le plus grand.

`readinto(tampon)` remplit un tableau `array('h')` d'échantillons neufs, des entiers de −32 768 à 32 767, à 16 000 par seconde. Elle jette d'abord les échantillons en attente, puis bloque le temps de remplir le tableau, `len(tampon) / 16` millisecondes, et renvoie le nombre d'échantillons copiés, 0 sans microphone. Un autre type de tableau lève une erreur `TypeError`.

```python file=.external/micropython-steami-sample/examples/microphone/echantillons/main.py

```

**Dossier** : <LienSample id="microphone/echantillons" />.

## Essayer

[![Une milliseconde de son devient 16 nombres. Dans une pièce calme, ils restent près de zéro, par exemple de -120 à 150 ; avec une voix tout près, ils s'en éloignent, par exemple de -3000 à 3200](/img/diagrams/son-echantillons.svg)](pathname:///img/diagrams/son-echantillons.svg)

1. Lancer le programme sans faire de bruit : la console écrit une seule ligne, par exemple `1600 échantillons, de -120 à 150`, puis le programme se termine.
2. Dire un long « aaa » près de la carte et relancer le programme pendant ce temps : les deux nombres s'éloignent de zéro. L'un est négatif, l'autre positif.
3. Recommencer avec un « aaa » plus doux : les deux nombres se rapprochent de zéro.
4. Remplacer `1600` par `3200` dans la ligne `tampon = …` et relancer : la console compte `3200 échantillons`, soit 200 ms de son.

## Comment ça marche

`array("h", bytes(2 * n))` crée un tableau de `n` échantillons à zéro, chacun sur deux octets. Une seconde de son prend 32 000 octets.

**Enregistrer en mémoire, puis écrire le fichier.** Les échantillons attendent leur lecture dans un anneau de 1024 échantillons, soit 64 ms. Pendant l'écriture d'un fichier, l'effacement d'une page de la flash peut retenir le programme Python plus longtemps : l'anneau déborde et des échantillons se perdent. Enregistrer d'abord le son dans la mémoire vive avec `readinto()`, puis écrire le fichier :

```python run confirm="Écrit le fichier /flash/son.raw (16 000 octets, 0,5 s de son)"
from array import array

from steami import Microphone

micro = Microphone()
son = array("h", bytes(2 * 8000))  # 0,5 s de son, 16 000 octets

micro.readinto(son)  # l'enregistrement d'abord, sans rien écrire
with open("/flash/son.raw", "wb") as fichier:  # puis le fichier
    fichier.write(son)
print("Enregistré dans /flash/son.raw")
```

Ce programme écrit dans la flash de la carte : le bouton **Essayer sur la carte** demande d'abord une confirmation. Le fichier contient les échantillons bruts, 16 bits signés, petit-boutiste, à 16 kHz, sur une voie : un logiciel comme Audacity l'ouvre par **Fichier → Importer → Données brutes**. Les précautions d'écriture dans `/flash` sont données dans [Écrire un fichier](/docs/software/micropython/explorer/fichiers/flash#écrire-un-fichier).
