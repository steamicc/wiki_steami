---
title: Le simulateur
sidebar_position: 3
description: Essayer un programme MicroPython sans carte dans l'éditeur STeaMi Python, pas à pas - régler un capteur, tracer une courbe, utiliser les boutons, voir leur signal, trouver une erreur, brancher sur le connecteur, garder des mesures dans un fichier, brancher des modules Jacdac, faire communiquer deux cartes par radio, ajouter un thermomètre Bluetooth, connecter un téléphone.
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore onewire -->

# Le simulateur

Le simulateur lance le programme dans la page, sur une carte STeaMi V1c dessinée à l'écran. Quelques petits programmes suffisent pour le prendre en main, sans carte ni câble.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Lancer un premier programme

Ce programme surveille une serre : il affiche la température et allume la LED en rouge au-dessus de 25 °C.

```python run
from time import sleep
from steami import Led, Screen, Temperature

ecran = Screen()
ecran.begin()
led = Led()
capteur = Temperature()
capteur.begin()

while True:
    t = round(capteur.read(), 1)
    print("temp:", t)
    if t > 25:
        led.on(Led.RED)
    else:
        led.off()
    ecran.clear()
    ecran.title("Serre")
    ecran.value(t, unit="C")
    ecran.show()
    sleep(0.2)
```

1. Cliquer sur **Ouvrir dans STeaMi Python**, au-dessus du programme.
2. Dans la barre du haut, vérifier que **Simulateur** est choisi, puis cliquer sur **Essayer**. Le premier lancement demande internet et peut prendre quelques secondes.
3. Sous la carte dessinée, faire glisser le curseur **Température** au-dessus de 25 °C : l'écran change et la LED devient rouge.
4. Redescendre sous 25 °C : la LED s'éteint.
5. Cliquer sur **Arrêter**, le carré, pour finir.

Pour aller plus loin, changer le seuil dans la ligne `if t > 25:`, puis cliquer de nouveau sur **Essayer**.

Pour un programme tout prêt, ouvrir un [exemple](./exemples.md) : son aperçu a aussi le choix **Simulateur / Carte** et le bouton **Essayer**, sans créer de projet.

## Dessiner une courbe avec le curseur

Le programme de la serre écrit aussi la température avec `print()` : l'éditeur peut la tracer.

1. Relancer le programme et ouvrir l'onglet **Courbes**, sous le code.
2. Choisir **10 s**, puis faire monter et descendre lentement le curseur **Température**.

![Le programme de la serre dans le simulateur : la courbe temp monte de 21,5 à 29 °C, descend à 17 °C puis remonte à 26,5 °C, en suivant le curseur ; la carte affiche 26.5 C et sa LED est rouge](/img/software/steami-python/simulateur-courbe.webp)

La courbe montre à quel moment le seuil est franchi. Elle s'enregistre pour un tableur : voir [Les courbes](./courbes.md#lire-et-exporter).

## Utiliser les boutons

Ce programme compte des points : A en ajoute un, B remet le compteur à zéro.

```python run
from time import sleep_ms
from steami import Buttons, Screen

ecran = Screen()
ecran.begin()
boutons = Buttons()
boutons.begin()
points = 0

while True:
    if boutons.was_pressed("A"):
        points = points + 1
    if boutons.was_pressed("B"):
        points = 0
    ecran.clear()
    ecran.title("Points")
    ecran.value(points)
    ecran.show()
    sleep_ms(50)
```

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**.
2. Cliquer trois fois sur le bouton **A** de la carte dessinée : l'écran affiche 3.
3. Cliquer sur **B** : le compteur revient à 0.

Modification à essayer : faire perdre un point avec la croix, vers le bas (`"DOWN"`), sans jamais descendre sous 0.

<details>
<summary>Une solution</summary>

Ajouter ces deux lignes juste avant celle qui efface l'écran :

```python norun
    if boutons.was_pressed("DOWN") and points > 0:
        points = points - 1
```

</details>

## Voir le signal d'un bouton

L'[analyseur logique](./analyseur.md) montre si une broche vaut 0 ou 1 au fil du temps. Dans le simulateur, il observe les boutons **A** (broche P5) et **B** (broche P11). Aucun programme n'est nécessaire : s'il y en a un en cours, **Capturer** l'arrête.

1. Vérifier que **Simulateur** est choisi, puis ouvrir l'onglet **Analyseur logique**, sous le code. P5 est déjà cochée : cocher aussi **P11**.
2. Cliquer sur **Capturer**. La capture attend un appui sur A pendant 10 secondes au plus, puis dure 2 secondes.
3. Sur la carte dessinée, tenir **A** environ une demi-seconde, le relâcher, puis appuyer brièvement sur **B**.
4. Mesurer l'appui sur A : cliquer sur la ligne de P5 au début de l'appui, puis Maj+clic à la fin. La durée s'affiche en dessous.

![L'onglet Analyseur logique dans le simulateur : la ligne de P5, le bouton A, reste en bas pendant 625 ms entre les repères A et B, puis remonte ; celle de P11, le bouton B, descend un peu plus tard pendant environ 300 ms](/img/software/steami-python/simulateur-analyseur.webp)

La ligne est en bas pendant l'appui : la broche vaut 1 au repos et 0 quand le bouton est appuyé.

Deux mesures à essayer, en gardant les mêmes réglages :

- la durée de l'appui le plus court possible sur A ;
- le temps qui sépare le début de deux appuis rapides sur A.

Sur la vraie carte, l'analyseur observe aussi d'autres broches, et la même capture permet de chercher d'éventuels **rebonds** du bouton : voir [Première capture](./analyseur.md#première-capture--le-bouton-a).

## Trouver une erreur avec les curseurs

Les curseurs donnent en quelques secondes des températures difficiles à obtenir dans une classe. Ils aident à vérifier chaque cas d'un programme. Celui-ci devrait allumer la LED en rouge quand il fait chaud, en bleu quand il fait froid, et l'éteindre entre les deux. Il contient une erreur :

```python run
from time import sleep
from steami import Led, Temperature

led = Led()
capteur = Temperature()
capteur.begin()

while True:
    t = capteur.read()
    print("temp:", t)
    if t > 25:
        led.on(Led.RED)
    elif t < 18:
        led.on(Led.BLUE)
    sleep(0.2)
```

Le lancer, puis suivre ce tableau dans l'ordre :

| Curseur | LED attendue | LED obtenue |
| ------- | ------------ | ----------- |
| 30 °C   | rouge        | rouge       |
| 21 °C   | éteinte      | **rouge**   |
| 10 °C   | bleue        | **magenta** |

Chercher ce qui manque avant d'ouvrir la solution.

<details>
<summary>La solution</summary>

Le programme allume des couleurs, mais n'en éteint jamais. Le rouge reste donc allumé à 21 °C, et se mélange au bleu à 10 °C. Il faut tout éteindre avant de choisir la couleur, en ajoutant une ligne avant `if t > 25:` :

```python norun
    led.off()
```

Relancer, puis refaire les trois essais du tableau.

</details>

Pour un autre programme, essayer de la même façon une valeur de chaque côté d'un seuil, le seuil lui-même, puis les deux bouts du curseur.

## Essayer d'autres capteurs

Chaque capteur de la carte V1c a son curseur : distance, bruit, direction, inclinaison, aimant, batterie. Ce programme fait une alarme : la LED devient rouge quand un objet passe à moins de 20 cm, et bleue quand le bruit dépasse 70 dB, le seuil de `is_loud()`.

```python run
from time import sleep
from steami import Distance, Led, Microphone

led = Led()
distance = Distance()
distance.begin()
micro = Microphone()
micro.begin()

while True:
    d = distance.read()
    print("distance:", d)
    led.off()
    if micro.is_loud():
        led.on(Led.BLUE)
    elif 0 <= d < 200:
        led.on(Led.RED)
    sleep(0.2)
```

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**. Les curseurs **Distance**, **Bruit** et **Fréquence du son** apparaissent en tête.
2. Faire glisser **Distance** sous 200 mm : la LED devient rouge.
3. Monter **Bruit** au-dessus de 70 dB : la LED devient bleue, car le bruit passe en premier dans le programme. Le redescendre : elle redevient rouge.
4. Cliquer sur **Taper dans les mains** : la LED passe un court instant en bleu.

![Le programme d'alarme dans le simulateur : la console affiche distance: 150 à chaque tour, la LED de la carte dessinée est rouge, et les curseurs Distance à 150 mm, Bruit à 40 dB et Fréquence du son à 440 Hz sont en tête, au-dessus du bouton Taper dans les mains](/img/software/steami-python/simulateur-capteurs.webp)

Au bout du curseur, à 2000 mm, il n'y a « rien devant » : `distance.read()` renvoie −1. C'est pourquoi le programme vérifie `0 <= d`.

Le micro du simulateur entend aussi le buzzer : une note jouée par le programme fait monter le bruit mesuré.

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
- **les pads P24, P25, P28 et P29**, lus avec la classe `Pad`, ont aussi leur bouton « relié à GND » (voir [Pads](../../io/pads.md)).

Le montage sur la vraie carte, avec le potentiomètre, la LED et sa résistance, est décrit dans [Broches](../../io/broches.md).

## Garder des mesures dans un fichier

Sur la carte, un programme peut écrire ses mesures dans le fichier du disque USB, que l'ordinateur ouvre ensuite dans un tableur (voir [Fichier du disque USB](../../stockage/disque-usb.md)). Le simulateur garde lui aussi ce fichier. Ce programme y écrit dix températures, une par seconde :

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

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**. Sous la carte dessinée, le bloc **Fichier du disque USB** donne le nom du fichier, `SERRE.CSV`, sa taille et ses dernières lignes.
2. Pendant le relevé, monter le curseur **Température** : les lignes suivantes changent.
3. Quand la console affiche `fini`, cliquer sur **Télécharger** pour enregistrer le fichier sur l'ordinateur, puis l'ouvrir dans un tableur.
4. Relancer le programme : les nouvelles lignes s'ajoutent après les premières, comme sur la carte. **Effacer** vide le fichier.

![Les blocs Fichier du disque USB et Zone de configuration après le relevé : SERRE.CSV, 91 octets, ses dernières lignes de 3;21.5 à 9;24.5, les boutons Télécharger et Effacer, puis la zone de configuration, qui contient le code de révision 131](/img/software/steami-python/simulateur-stockage.webp)

Ces blocs apparaissent dès que le programme utilise le fichier ou la zone de configuration. **Télécharger** et **Effacer** restent grisés tant que le fichier est vide.

Le bloc **Zone de configuration** montre le contenu de la zone, en lecture seule. Au départ, elle contient `{"rev":131}`, comme une carte V1c préparée (voir [Zone de configuration](../../stockage/configuration.md)). Un programme qui y enregistre une calibration, par exemple, le modifie.

Le fichier et la zone restent d'un programme à l'autre, jusqu'au rechargement de la page. Sur la carte, ils restent même après un redémarrage, et le lecteur **STEAMI** ne montre les nouvelles lignes qu'une fois la carte débranchée et rebranchée.

## Brancher des modules Jacdac

Le simulateur branche aussi les modules du kit Jacdac A de KittenBot que le programme utilise (voir [Jacdac](../../communication/jacdac/index.md)). Dans cet exemple, le curseur règle le bleu de l'anneau de LED, et débrancher le curseur éteint l'anneau :

```python file=.external/micropython-steami-sample/examples/communication/jacdac-curseur/main.py

```

**Dossier** : <LienSample id="communication/jacdac-curseur" />.

1. Ouvrir le programme dans STeaMi Python et cliquer sur **Essayer**. En tête du panneau, le bloc **Modules Jacdac** montre les deux modules du programme : **Slider** et **RGB Ring**, avec le dessin de ses 8 LED.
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

Un module débranché répond comme un module absent sur la carte : la console écrit une ligne `J01` (voir [Module absent](../../communication/jacdac/index.md#module-absent)). Il est rebranché au lancement suivant. `identify()` fait clignoter la ligne du module dans le bloc.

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

Les programmes de la page [Messages radio](../../communication/radio-bluetooth/messages-radio.md) s'essaient de la même façon.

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

Pour essayer deux programmes différents, un émetteur et un récepteur par exemple, ouvrir un projet dans chaque fenêtre. Les programmes de la page [Annonces et proximité](../../communication/radio-bluetooth/annonces-radio.md) s'essaient de la même façon.

Deux onglets peuvent aussi ouvrir une **connexion Bluetooth**, comme les exemples <LienSample id="activites/ble-steami-talk-central" /> et <LienSample id="activites/ble-steami-talk-peripheral" />. Le bloc écrit alors « connectée » sous le nom de l'autre carte.

## Ajouter un thermomètre Bluetooth

Certains programmes écoutent un appareil du commerce. Le simulateur a un thermomètre Xiaomi virtuel, qui annonce ses mesures en Bluetooth comme le vrai.

1. Ouvrir l'exemple [Relevé de thermomètres Xiaomi](https://python.steami.cc/?exemple=activites/ble-thermometer-scanner) : son aperçu suffit, sans créer de projet.
2. Dans le bloc **Appareils voisins**, cliquer sur **+ Ajouter**, puis sur **Thermomètre Xiaomi**. Le menu met en premier l'appareil utile au programme.
3. Cliquer sur **Essayer**. Au bout de quelques secondes, l'écran affiche la température du thermomètre.
4. Faire glisser **Température** dans le bloc du thermomètre : la courbe suit. Le thermomètre annonce ses mesures toutes les 2,5 secondes : le changement n'est pas immédiat.
5. Ajouter un second thermomètre. Le **Nom** de chacun, `ATC_` et la fin de son adresse, dit lequel on règle.

![Le simulateur : l'écran de la carte trace la température du thermomètre ATC_, montée de 21 à 30 °C ; dessous, le bloc Appareils voisins montre le Thermomètre Xiaomi avec sa distance, son nom et les curseurs Température, Humidité et Pile](/img/software/steami-python/simulateur-xiaomi.webp)

Le vrai thermomètre demande une préparation avant de parler à la carte : voir [Relevé de thermomètres Xiaomi](../../activites/bluetooth.md#ble-thermometer-scanner).

## Connecter un téléphone

Un programme peut transformer la carte en appareil Bluetooth, auquel un téléphone se connecte. Le simulateur a un téléphone virtuel pour l'essayer.

1. Ouvrir l'exemple [Thermomètre Bluetooth](https://python.steami.cc/?exemple=communication/ble-temperature) et cliquer sur **Essayer** : la carte s'annonce sous le nom `STeaMi-temp`.
2. Dans le bloc **Appareils voisins**, cliquer sur **+ Ajouter**, puis sur **Téléphone**.
3. Cliquer sur **Chercher**. `STeaMi-temp` apparaît sous **Appareils trouvés** : cliquer sur **Se connecter**.
4. Le téléphone affiche la température de la carte. Faire glisser le curseur **Température** de la carte : la valeur suit sur le téléphone.
5. Cliquer sur **Se déconnecter**, ou arrêter le programme de la carte : la connexion se ferme.

![Deux états du téléphone virtuel. À gauche, connecté à STeaMi-temp, il affiche Température : 30 °C. À droite, connecté à WB55-UART, il affiche sous Textes les températures reçues et le texte envoyé Bonjour, au-dessus du champ Envoyer un texte](/img/software/steami-python/simulateur-telephone.webp)

Le téléphone ne montre que ce que la carte propose. Avec l'exemple [Liaison avec un téléphone](https://python.steami.cc/?exemple=communication/ble-telephone), il reçoit des textes et peut en envoyer, à droite sur l'image.

Avec un vrai téléphone, il faut une application de test Bluetooth : voir [Communiquer avec un téléphone](../../communication/radio-bluetooth/telephone.md).

## Ajouter l'appareil d'un enseignant

Un appareil virtuel est une **extension** : un fichier `extension.mjs`, que chacun peut écrire en JavaScript et partager. Pour en ajouter une :

1. Dans le bloc **Appareils voisins**, cliquer sur **+ Ajouter**, puis sur **Ajouter par une adresse…**
2. Coller l'adresse du dépôt donnée par l'enseignant, puis cliquer sur **Ajouter**. Les dépôts publics de GitHub, GitLab, Codeberg et de la forge des communs numériques éducatifs (`forge.apps.education.fr`) sont acceptés.
3. L'appareil apparaît avec la mention **Extension personnelle** et l'adresse d'où il vient. **Mettre à jour** charge sa dernière version.

L'extension reste ensuite dans le menu, sous **Mes extensions**. Elle s'exécute à part, sans accès aux projets ni à Internet.

Pour écrire la sienne, suivre le [guide des auteurs](https://github.com/steamicc/steami-simulator-extensions/blob/main/docs/interface.md). Pendant l'écriture, **Ouvrir un fichier…** charge l'extension depuis l'ordinateur, et **Recharger** relit le fichier après une modification.

## Passer sur la carte

Le même programme tourne sur la carte, sans rien changer :

1. Arrêter la simulation, puis brancher et [connecter la carte](./carte.md#connecter-la-carte). Le choix passe seul sur **Carte**.
2. Cliquer sur **Essayer**.
3. Refaire les mêmes essais. La carte chauffe un peu : elle mesure quelques degrés de plus que l'air de la pièce, et un seuil réglé dans le simulateur peut être à ajuster.
4. Quand tout marche, cliquer sur **Envoyer** pour que la carte garde le programme.

Un programme qui marche dans le simulateur reste à essayer sur la carte :

- **les mesures** réelles varient sans cesse ;
- **la mémoire** de la carte est plus petite que celle d'un ordinateur ;
- **la vitesse** n'est pas la même : mettre à jour l'écran avec `show()` prend environ 75 ms sur la carte, presque rien dans le simulateur. Une animation sans `sleep()` y va donc beaucoup trop vite.

## Simulateur ou carte

Le choix **Simulateur / Carte**, à gauche d'**Essayer**, dit où le programme va tourner :

- sans carte connectée, **Simulateur** est choisi ;
- dès qu'une carte est connectée, le choix passe sur **Carte**. Il y reste quand elle est débranchée ou déconnectée : **Essayer** la reconnecte, en ouvrant au besoin la fenêtre de choix de la carte. Pour revenir au simulateur, cliquer sur **Simulateur** ;
- un clic change de choix à tout moment.

La console et les courbes montrent la sortie du choix en cours. Celles du simulateur et de la carte ne se mélangent pas.

L'[analyseur logique](./analyseur.md) suit lui aussi ce choix : le simulateur et la carte ont chacun leurs réglages et leur capture.

**Envoyer**, la ligne de commande `>>>` et les fichiers de la carte concernent toujours la vraie carte.

En [mode Présentation](./index.md#montrer-la-carte-sur-lécran), le simulateur suit aussi la carte : le programme lancé sur la carte tourne en même temps dans le simulateur, pour que la classe le voie à l'écran.

## Ce qui n'est pas simulé

| Fonction                                                                          | Dans le simulateur                                                                              |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Appairage Bluetooth                                                               | pas encore simulé ; les annonces, les connexions, le téléphone et le thermomètre Xiaomi le sont |
| Analyseur logique                                                                 | boutons A et B seulement, sans rebonds                                                          |
| Composants branchés en I2C ou en SPI sur le connecteur                            | aucun ne répond, comme sur une carte où rien n'est branché                                      |
| UART du connecteur, hors ligne Jacdac                                             | pas encore simulé                                                                               |
| Modules `stm`, `dht`, `onewire`                                                   | pas simulés                                                                                     |
| `RTC`, `WDT` et `I2S` de `machine` ; `Switch`, `UART`, `I2C` et `ExtInt` de `pyb` | pas simulés                                                                                     |
| Code `native` ou `viper`                                                          | tourne en Python ordinaire ; la console le signale                                              |
| Son                                                                               | le programme continue, sans bruit ; la console le signale une fois ; le micro l'entend          |
| Lumière, couleur, geste                                                           | absents, comme sur la carte V1c (voir [Révisions](../../../../hardware/revisions.md))           |
| Fichiers écrits par le programme                                                  | gardés jusqu'à la fin de l'essai ; le suivant repart des seuls fichiers du projet               |

Quand le programme utilise une fonction qui n'est pas simulée, il s'arrête, et la console indique la ligne :

![Un programme qui utilise le module dht, arrêté dans le simulateur : le message « Ligne 1 : le module dht n'existe pas dans le simulateur. Le programme est juste, mais il lui faut une vraie carte », avec les boutons Voir la ligne 1 de main.py et Essayer sur la carte](/img/software/steami-python/simulateur-absent.webp)

**Essayer sur la carte** lance alors le même programme sur la carte branchée.

## Repères sur la carte simulée

<img src="/img/software/steami-python/simulateur.webp" alt="Le panneau Simulateur avec 7 pastilles : la carte STeaMi dont l'écran (1) affiche Serre et 27.3 C, la LED (2) rouge, la croix (3), le bouton MENU (4), les boutons A et B (5), le curseur Température à 27,3 °C (6) et la section Autres capteurs dépliée (7), avec tous les autres curseurs et les boutons Retourner, Brancher l'USB, Tourner dans tous les sens, Secouer, Faire tomber et Taper dans les mains" width="373" />

| N°  | Élément             | À quoi il sert                                                                    |
| --- | ------------------- | --------------------------------------------------------------------------------- |
| 1   | **Écran**           | montre ce que dessine le programme                                                |
| 2   | **LED**             | s'allume dans la couleur demandée ; deux couleurs allumées ensemble se mélangent  |
| 3   | **Croix**           | les quatre directions : haut, bas, gauche, droite                                 |
| 4   | **MENU**            | le bouton MENU                                                                    |
| 5   | **A** et **B**      | les deux boutons                                                                  |
| 6   | **Curseurs**        | donnent la valeur que lit un capteur ; ceux que le programme utilise sont en tête |
| 7   | **Autres capteurs** | déplie les curseurs que le programme n'utilise pas                                |

Un bouton reste appuyé tant que la souris ou le doigt le tient. Au clavier, l'atteindre avec Tab, puis tenir Espace ou Entrée. Sur un écran tactile, plusieurs doigts tiennent plusieurs boutons à la fois.

Les curseurs se règlent à tout moment, même pendant que le programme tourne :

| Curseur                         | De              | À                         |
| ------------------------------- | --------------- | ------------------------- |
| **Température**                 | −10 °C          | 50 °C                     |
| **Humidité**                    | 0 %             | 100 %                     |
| **Pression**                    | 950 hPa         | 1050 hPa                  |
| **Direction**                   | 0° (nord)       | 359°                      |
| **Inclinaison avant / arrière** | −180°           | 180° (écran vers le bas)  |
| **Inclinaison gauche / droite** | −90°            | 90°                       |
| **Aimant**                      | 0 µT (« loin ») | 120 µT                    |
| **Distance**                    | 0 mm            | 2000 mm (« rien devant ») |
| **Batterie**                    | 0 %             | 100 %                     |
| **Bruit**                       | 30 dB           | 110 dB                    |
| **Fréquence du son**            | 50 Hz           | 4000 Hz                   |

Les boutons sous les curseurs jouent un geste complet :

| Bouton                         | Ce que la carte simulée ressent                        |
| ------------------------------ | ------------------------------------------------------ |
| **Retourner**                  | l'écran passe vers le bas, ou revient vers le haut     |
| **Brancher l'USB**             | le câble est branché ou débranché : la batterie charge |
| **Tourner dans tous les sens** | 25 secondes de rotations, pour étalonner la boussole   |
| **Secouer**                    | une secousse                                           |
| **Faire tomber**               | une chute libre                                        |
| **Taper dans les mains**       | un claquement bref et fort, entendu par le micro       |

Le courant consommé, que lit la jauge de batterie, suit la LED, l'écran et le buzzer. Ce courant, comme le niveau sonore du buzzer et du claquement, est une estimation du simulateur, pas une mesure de la carte.

Dans une fenêtre large, le simulateur est à droite du code, et le dernier bouton de la barre du haut le masque. Dans une fenêtre étroite, il devient le premier onglet du bas.

## Voir aussi

- [Essayer et envoyer sur la carte](./carte.md) : passer du simulateur à la carte.
- [Les courbes](./courbes.md) : tracer une mesure pendant que le curseur bouge.
- [Dépannage](./depannage.md#le-simulateur-ne-démarre-pas) : quand le simulateur ne démarre pas.
- [Le simulateur des blocs](../../../blocs/outils/simulateur.md) : celui de Vittascience.
