---
title: Faire communiquer deux cartes
sidebar_label: Deux cartes
sidebar_position: 1
description: 'Essayer un programme de radio sans deuxième carte STeaMi, dans le simulateur de STeaMi Python : ajouter une carte radio virtuelle ou ouvrir un deuxième onglet.'
---

import TOCInline from '@theme/TOCInline';

# Faire communiquer deux cartes

Il faut être deux pour essayer la radio. Dans le simulateur, l'autre carte est soit une **carte radio** ajoutée d'un clic, pour échanger des messages, soit un deuxième onglet de l'éditeur, qui lance son propre programme.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Avec une carte radio

Ce programme affiche les messages reçus dans le groupe 1, et envoie « Bonjour ! » quand on appuie sur A :

```python run
from time import sleep_ms
from steami import Buttons, Radio, Screen

ecran = Screen()
ecran.begin()
boutons = Buttons()
radio = Radio()
radio.set_group(1)

ecran.clear()
ecran.title("Radio")
ecran.show()

while True:
    if boutons.was_pressed("A"):
        radio.send("Bonjour !")
    message = radio.receive()
    if message:
        genre, nom, valeur, expediteur = message
        print(expediteur, nom, valeur)
        ecran.clear()
        ecran.title("Radio")
        ecran.text(str(valeur))
        ecran.subtitle("de " + expediteur)
        ecran.show()
    sleep_ms(50)
```

1. Ouvrir le programme dans STeaMi Python. L'onglet **Voisins** apparaît sous la carte, car le programme utilise la radio.
2. Cliquer sur **+ Ajouter**, puis sur **Carte radio**. Elle prend d'elle-même le groupe du programme.
3. Cliquer sur **Essayer**.
4. Dans **Envoyer un message**, écrire `Salut`, puis cliquer sur **Envoyer** : le texte arrive sur l'écran et dans la console au bout d'une seconde environ.
5. Appuyer sur le bouton **A** de la carte : « Bonjour ! » s'ajoute sous **Messages**, avec le nom de la carte.
6. Changer le **Groupe** de la carte radio, puis appuyer de nouveau sur **A** : le message n'arrive plus, et une ligne dit dans quel groupe il est parti.

![L'onglet Voisins avec une carte radio à 1 m : le champ Envoyer un message et le bouton Envoyer, Envoyer une valeur replié, puis les messages Envoyé Salut, STeaMi-B7C1 Bonjour ! et Envoyé temperature = 21, et le groupe 1](/img/software/steami-python/simulateur-carte-radio.webp)

**Envoyer une valeur** ajoute un nom au message : avec le nom `temperature`, le message `21` arrive comme `radio.send_value('temperature', 21)` l'enverrait. La croix retire la carte radio.

Les programmes de la page [Messages radio](../../../../explorer/radio/messages-radio.md) s'essaient de la même façon.

## Avec un deuxième onglet

Chaque onglet de l'éditeur est une carte, et les cartes des onglets d'un même navigateur s'entendent. Avec ce programme, chaque carte annonce sa température et affiche celle de la carte la plus proche :

```python run
from time import sleep_ms
from steami import Radio, Screen, Temperature

ecran = Screen()
ecran.begin()
capteur = Temperature()
capteur.begin()
radio = Radio()
radio.listen()

while True:
    radio.advertise(value=round(capteur.read()))
    ecran.clear()
    ecran.title("Voisine")
    voisines = radio.devices("STeaMi-")
    if voisines:
        nom = voisines[0]
        signal = radio.rssi(nom)
        print("signal:", signal)
        ecran.value(radio.value(nom), unit="C")
        ecran.subtitle(nom, str(signal) + " dBm")
    else:
        ecran.subtitle("Personne")
    ecran.show()
    sleep_ms(300)
```

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**. L'écran affiche « Personne », et l'onglet **Voisins**, sous la carte, indique qu'il n'y en a aucune.
2. Ouvrir [python.steami.cc](https://python.steami.cc) dans une deuxième fenêtre du même navigateur, à côté de la première. Le même projet s'y ouvre, en lecture seule : cela suffit pour l'essayer. Cliquer sur **Essayer**.
3. Dans la deuxième fenêtre, onglet **Capteurs**, faire glisser **Température** : le nombre change sur l'écran de la première.
4. Dans la première fenêtre, onglet **Voisins**, faire glisser **Distance de STeaMi-…** : plus la carte est loin, plus la force du signal, en dBm, diminue. La distance est la même dans les deux fenêtres.
5. Arrêter le programme de la deuxième fenêtre : au bout de quelques secondes, la première affiche de nouveau « Personne ».

![Les simulateurs de deux onglets côte à côte, à 0,5 m l'un de l'autre : l'écran de gauche affiche 28 C, la température réglée à droite, et celui de droite 22 C, celle de gauche. Sous la carte de gauche, l'onglet Voisins et le curseur de distance ; sous celle de droite, l'onglet Capteurs et le curseur Température à 28 °C. Chacun affiche le nom de l'autre carte et −55 dBm](/img/software/steami-python/simulateur-voisines.webp)

La distance se règle de 0,1 à 10 m ; elle est de 1 m au départ. La force du signal suit une mesure faite entre deux cartes V1c dans une pièce : environ −64 dBm à 1 m, sans obstacle ni message perdu. Sur de vraies cartes, elle varie sans cesse et change d'un lieu à l'autre : un seuil réglé dans le simulateur est à ajuster.

Pour essayer deux programmes différents, un émetteur et un récepteur par exemple, ouvrir un projet dans chaque fenêtre. Les programmes de la page [Annonces et proximité](../../../../explorer/radio/annonces-radio.md) s'essaient de la même façon.

Deux onglets peuvent aussi ouvrir une **connexion Bluetooth**, comme les exemples <LienSample id="activites/ble-steami-talk-central" /> et <LienSample id="activites/ble-steami-talk-peripheral" />. L'onglet **Voisins** écrit alors « connectée » sous le nom de l'autre carte.
