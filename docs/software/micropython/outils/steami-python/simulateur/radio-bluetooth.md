---
title: Radio et Bluetooth
sidebar_position: 4
description: "Faire communiquer la carte STeaMi simulée avec une autre carte, un thermomètre Bluetooth, un téléphone ou une extension, dans l'éditeur STeaMi Python."
---

import TOCInline from '@theme/TOCInline';

# Radio et Bluetooth

Un programme de radio a besoin de quelqu'un à qui parler. Le bloc **Appareils voisins**, sous la carte dessinée, en fournit : une autre carte, un thermomètre, un téléphone, ou l'appareil préparé par un enseignant. Aucune [pile radio](../../../../preparer/pile-radio.md) n'est à installer.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={3} />

## Faire communiquer deux cartes

Il faut être deux pour essayer la radio. Dans le simulateur, l'autre carte est soit une **carte radio** ajoutée d'un clic, pour échanger des messages, soit un deuxième onglet de l'éditeur, qui lance son propre programme.

### Avec une carte radio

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

1. Ouvrir le programme dans STeaMi Python. Le bloc **Appareils voisins** apparaît sous la carte, car le programme utilise la radio.
2. Cliquer sur **+ Ajouter**, puis sur **Carte radio**. Elle prend d'elle-même le groupe du programme.
3. Cliquer sur **Essayer**.
4. Dans **Envoyer un message**, écrire `Salut`, puis cliquer sur **Envoyer** : le texte arrive sur l'écran et dans la console au bout d'une seconde environ.
5. Appuyer sur le bouton **A** de la carte : « Bonjour ! » s'ajoute sous **Messages**, avec le nom de la carte.
6. Changer le **Groupe** de la carte radio, puis appuyer de nouveau sur **A** : le message n'arrive plus, et une ligne dit dans quel groupe il est parti.

![Le bloc Appareils voisins avec une carte radio à 1 m : le champ Envoyer un message et le bouton Envoyer, Envoyer une valeur replié, puis les messages Envoyé Salut, STeaMi-47A4 Bonjour ! et Envoyé temperature = 21, et le groupe 1](/img/software/steami-python/simulateur-carte-radio.webp)

**Envoyer une valeur** ajoute un nom au message : avec le nom `temperature`, le message `21` arrive comme `radio.send_value('temperature', 21)` l'enverrait. La croix retire la carte radio.

Les programmes de la page [Messages radio](../../../communication/radio-bluetooth/messages-radio.md) s'essaient de la même façon.

### Avec un deuxième onglet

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

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**. L'écran affiche « Personne », et le bloc **Appareils voisins** indique qu'il n'y en a aucun.
2. Ouvrir [python.steami.cc](https://python.steami.cc) dans une deuxième fenêtre du même navigateur, à côté de la première. Le même projet s'y ouvre, en lecture seule : cela suffit pour l'essayer. Cliquer sur **Essayer**.
3. Dans la deuxième fenêtre, faire glisser **Température** : le nombre change sur l'écran de la première.
4. Dans le bloc **Appareils voisins**, faire glisser **Distance de STeaMi-…** : plus la carte est loin, plus la force du signal, en dBm, diminue. La distance est la même dans les deux fenêtres.
5. Arrêter le programme de la deuxième fenêtre : au bout de quelques secondes, la première affiche de nouveau « Personne ».

![Les simulateurs de deux onglets côte à côte, à 0,5 m l'un de l'autre : l'écran de gauche affiche 28 C, la température réglée à droite, et celui de droite 22 C, celle de gauche ; chacun affiche le nom de l'autre carte et −63 dBm](/img/software/steami-python/simulateur-voisines.webp)

La distance se règle de 0,1 à 10 m ; elle est de 1 m au départ. La force du signal est une estimation : environ −75 dBm à 1 m, sans obstacle ni message perdu. Sur de vraies cartes, elle varie sans cesse, et un seuil réglé dans le simulateur est à ajuster.

Pour essayer deux programmes différents, un émetteur et un récepteur par exemple, ouvrir un projet dans chaque fenêtre. Les programmes de la page [Annonces et proximité](../../../communication/radio-bluetooth/annonces-radio.md) s'essaient de la même façon.

Deux onglets peuvent aussi ouvrir une **connexion Bluetooth**, comme les exemples <LienSample id="activites/ble-steami-talk-central" /> et <LienSample id="activites/ble-steami-talk-peripheral" />. Le bloc écrit alors « connectée » sous le nom de l'autre carte.

## Ajouter un thermomètre Bluetooth

Certains programmes écoutent un appareil du commerce. Le simulateur a un thermomètre Xiaomi virtuel, qui annonce ses mesures en Bluetooth comme le vrai.

1. Ouvrir l'exemple [Relevé de thermomètres Xiaomi](https://python.steami.cc/?exemple=activites/ble-thermometer-scanner) : son aperçu suffit, sans créer de projet.
2. Dans le bloc **Appareils voisins**, cliquer sur **+ Ajouter**, puis sur **Thermomètre Xiaomi**. Le menu met en premier l'appareil utile au programme.
3. Cliquer sur **Essayer**. Au bout de quelques secondes, l'écran affiche la température du thermomètre.
4. Faire glisser **Température** dans le bloc du thermomètre : la courbe suit. Le thermomètre annonce ses mesures toutes les 2,5 secondes : le changement n'est pas immédiat.
5. Ajouter un second thermomètre. Le **Nom** de chacun, `ATC_` et la fin de son adresse, dit lequel on règle.

![Le simulateur : l'écran de la carte trace la température du thermomètre ATC_, montée de 21 à 30 °C ; dessous, le bloc Appareils voisins montre le Thermomètre Xiaomi avec sa distance, son nom et les curseurs Température, Humidité et Pile](/img/software/steami-python/simulateur-xiaomi.webp)

Le vrai thermomètre demande une préparation avant de parler à la carte : voir [Relevé de thermomètres Xiaomi](../../../activites/bluetooth.md#ble-thermometer-scanner).

## Connecter un téléphone

Un programme peut transformer la carte en appareil Bluetooth, auquel un téléphone se connecte. Le simulateur a un téléphone virtuel pour l'essayer.

1. Ouvrir l'exemple [Thermomètre Bluetooth](https://python.steami.cc/?exemple=communication/ble-temperature) et cliquer sur **Essayer** : la carte s'annonce sous le nom `STeaMi-temp`.
2. Dans le bloc **Appareils voisins**, cliquer sur **+ Ajouter**, puis sur **Téléphone**.
3. Cliquer sur **Chercher**. `STeaMi-temp` apparaît sous **Appareils trouvés** : cliquer sur **Se connecter**.
4. Le téléphone affiche la température de la carte. Faire glisser le curseur **Température** de la carte : la valeur suit sur le téléphone.
5. Cliquer sur **Se déconnecter**, ou arrêter le programme de la carte : la connexion se ferme.

![Deux états du téléphone virtuel. À gauche, connecté à STeaMi-temp, il affiche Température : 30 °C. À droite, connecté à WB55-UART, il affiche sous Textes les températures reçues et le texte envoyé Bonjour, au-dessus du champ Envoyer un texte](/img/software/steami-python/simulateur-telephone.webp)

Le téléphone ne montre que ce que la carte propose. Avec l'exemple [Liaison avec un téléphone](https://python.steami.cc/?exemple=communication/ble-telephone), il reçoit des textes et peut en envoyer, à droite sur l'image.

Avec un vrai téléphone, il faut une application de test Bluetooth : voir [Communiquer avec un téléphone](../../../communication/radio-bluetooth/telephone.md).

## Ajouter l'appareil d'un enseignant

Un appareil virtuel est une **extension** : un fichier `extension.mjs`, que chacun peut écrire en JavaScript et partager. Pour en ajouter une :

1. Dans le bloc **Appareils voisins**, cliquer sur **+ Ajouter**, puis sur **Ajouter par une adresse…**
2. Coller l'adresse du dépôt donnée par l'enseignant, puis cliquer sur **Ajouter**. Les dépôts publics de GitHub, GitLab, Codeberg et de la forge des communs numériques éducatifs (`forge.apps.education.fr`) sont acceptés.
3. L'appareil apparaît avec la mention **Extension personnelle** et l'adresse d'où il vient. **Mettre à jour** charge sa dernière version.

L'extension reste ensuite dans le menu, sous **Mes extensions**. Elle s'exécute à part, sans accès aux projets ni à Internet.

Pour écrire la sienne, suivre le tutoriel [Créer une extension](https://github.com/steamicc/steami-simulator-extensions/blob/main/docs/creer-une-extension.md), qui part d'un [modèle](https://github.com/steamicc/steami-simulator-extensions/tree/main/modele) prêt à modifier. Le [guide des auteurs](https://github.com/steamicc/steami-simulator-extensions/blob/main/docs/interface.md) décrit ensuite tout ce qu'une extension peut utiliser. Pendant l'écriture, **Ouvrir un fichier…** charge l'extension depuis l'ordinateur, et **Recharger** relit le fichier après une modification.
