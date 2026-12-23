---
title: Garder des mesures dans un fichier
sidebar_label: Fichiers
sidebar_position: 3
description: 'Écrire des mesures dans le fichier du disque USB avec le simulateur de STeaMi Python, puis les télécharger pour un tableur.'
---

# Garder des mesures dans un fichier

Sur la carte, un programme peut écrire ses mesures dans le fichier du disque USB, que l'ordinateur ouvre ensuite dans un tableur (voir [Fichier du disque USB](../../../../explorer/fichiers/disque-usb/index.md)). Le simulateur garde lui aussi ce fichier. Ce programme y écrit dix températures, une par seconde :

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

Le bloc **Zone de configuration** montre le contenu de la zone, en lecture seule. Au départ, elle contient `{"rev":131}`, comme une carte V1c préparée (voir [Zone de configuration](../../../../explorer/fichiers/configuration.md)). Un programme qui y enregistre une calibration, par exemple, le modifie.

Le fichier, la zone et leur onglet restent d'un programme à l'autre, jusqu'au rechargement de la page. Sur la carte, ils restent même après un redémarrage, et le lecteur **STEAMI** ne montre les nouvelles lignes qu'une fois la carte débranchée et rebranchée.
