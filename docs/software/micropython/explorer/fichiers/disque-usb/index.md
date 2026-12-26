---
title: Fichier du disque USB
sidebar_position: 2
description: "Écrire des mesures dans un fichier et l'ouvrir sur l'ordinateur."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Un journal de mesures',
texte: 'Écrire 200 lignes de mesures simulées, les relire et en calculer les statistiques.',
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de l'interface USB de la carte et de son disque",
lien: '/docs/software/micropython/explorer/fichiers/disque-usb/journal',
},
];

# Fichier du disque USB

![Un personnage écrit sur une grande feuille ; la même page apparaît sur l'ordinateur relié par un câble](/img/software/explorer/disque-usb-banniere.webp)

Le DAPLink, le second microcontrôleur de la carte, fait apparaître le lecteur **STEAMI** sur l'ordinateur. Il garde un seul fichier dans la flash externe W25Q64 de 8 Mo. Un programme MicroPython y ajoute des lignes avec la classe `UsbFile` de la couche `steami`, ou avec le pilote [`daplink_flash`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_flash), et l'ordinateur ouvre ensuite ce fichier depuis le lecteur, par exemple dans un tableur. Le pilote passe par le pont [`daplink_bridge`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_bridge), sur le bus I²C interne de la carte, `Steami.i2c()` ; `UsbFile` utilise ces mêmes pilotes, partagés par `Steami.daplink_bridge()` et `Steami.daplink_flash()`. Le protocole entre les deux microcontrôleurs est décrit dans [DAPLink : Protocole I2C](/docs/software/reference/daplink/protocole-i2c).

<AccueilCartes cartes={cartes} />

## Écrire avec `UsbFile`

Cet exemple de la bibliothèque nomme le fichier `TEMP.CSV` et y ajoute une mesure de température toutes les 10 secondes, sans fin. Les lignes s'ajoutent à la suite du contenu existant, au format `secondes,température`, séparées par une virgule : par exemple `20,24.31`. Chaque ligne écrite est aussi affichée dans la console ; `Write failed (flash full?).` signale un échec d'écriture, et `No USB file:` suivi de la cause un pont qui ne répond pas, ce qui arrête le programme.

```python file=.external/micropython-steami-lib/lib/steami/examples/usb_file.py confirm="Renomme le fichier du disque USB en TEMP.CSV et y ajoute une ligne toutes les 10 s sans fin ; avec le bouton A tenu au démarrage, efface d'abord son contenu (jusqu'à 20 s)"

```

### Essayer `UsbFile`

[![Écrire une ligne l'ajoute à la fin du fichier ; renommer garde le contenu ; effacer fait perdre tout le contenu et garde le nom. Débrancher puis rebrancher la carte pour voir le changement](/img/diagrams/fichiers-disque-usb.svg)](pathname:///img/diagrams/fichiers-disque-usb.svg)

1. Si le fichier du lecteur **STEAMI** compte, le copier d'abord sur l'ordinateur. Lancer le programme sans toucher au bouton A : la console écrit une ligne toutes les 10 secondes, par exemple `0,24.31`, puis `10,24.32`. Le fichier s'appelle maintenant `TEMP.CSV`, et ses anciennes lignes restent.
2. Cliquer sur **Arrêter**, puis relancer : les secondes repartent de 0. Les nouvelles lignes vont à la suite des anciennes.
3. Débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher : le lecteur montre `TEMP.CSV` à jour. L'ouvrir dans un tableur.
4. Pour repartir d'un fichier vide, tenir le bouton A enfoncé pendant le lancement, jusqu'au message `Button A held: erasing the file (up to about 20 s).` **Tout le contenu du fichier est effacé**, puis l'en-tête `seconds,temperature_c` est écrit. Si l'effacement échoue, la console écrit `Erase failed: the file keeps its content.`

### Les méthodes de `UsbFile`

`UsbFile` fonctionne sur les trois releases. Sa méthode `is_empty()` renvoie `True` si le fichier est vide, sans rien modifier. Les trois méthodes suivantes **modifient la carte** : elles écrivent dans la flash externe, qui garde le fichier après un redémarrage.

- `set_name(nom, ext)` renomme le fichier, sans toucher à son contenu ; l'extension vaut `"CSV"` par défaut.
- `write_line(texte)` ajoute le texte et un retour à la ligne à la fin du fichier. L'écriture prend environ 6 ms par octet.
- `clear()` efface le contenu du fichier et garde son nom. Il attend la fin de l'effacement, environ 0,4 s pour un petit fichier et jusqu'à 20 s pour un fichier plein (5 min au plus), puis relit le début du fichier : il renvoie `True` seulement si l'effacement est confirmé.

Chacune renvoie `True` une fois faite, `False` si le pont du DAPLink ne répond pas ou si l'écriture a échoué (fichier plein). `UsbFile` ne lit pas le fichier : la lecture passe par le pilote, ci-dessous. Ce qu'il faut savoir sur le fichier, son nom et son effacement est détaillé dans [Écrire dans le fichier](#écrire-dans-le-fichier).

## Lire le fichier

Cet exemple de la bibliothèque ([`read_file.py`](/docs/software/micropython/reference/exemples/daplink-flash#read_file)) affiche le nom du fichier et ses 1024 premiers octets au plus, sans le modifier :

```python file=.external/micropython-steami-lib/lib/daplink_flash/examples/read_file.py

```

### Essayer la lecture

1. Lancer le programme : la console écrit le nom du fichier, par exemple `Reading file: TEMP.CSV`, puis son contenu. La dernière ligne donne le nombre d'octets lus.
2. Si la console écrit `(empty)`, le fichier est vide : lancer d'abord un programme qui écrit, puis relire.
3. Comparer avec le lecteur **STEAMI** : le programme lit le fichier à jour, alors que le lecteur attend un débranchement.

### Ce qu'il faut pour lire

La lecture demande un firmware DAPLink de mars 2026 ou plus récent : avec un firmware plus ancien, le programme s'arrête sur `OSError: DAPLink firmware too old or bridge not answering`. Le [mettre à jour](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) corrige le problème. `read()` lit le fichier par secteurs de 256 octets, avec une pause de 200 ms par secteur : compter environ une seconde par kilo-octet. `read(1000)` ne lit que les 1000 premiers octets.

## Écrire dans le fichier

Ce programme écrit dans le même fichier que celui de [`UsbFile`](#écrire-avec-usbfile), mais avec le pilote `daplink_flash`, et s'arrête au bout de 30 secondes : il ajoute trente mesures de température au fichier, une par seconde, et le nomme `TEMP.CSV` :

```python file=.external/micropython-steami-sample/examples/stockage/fichier-disque-usb/main.py confirm="Renomme le fichier du disque USB en TEMP.CSV et y ajoute 31 lignes"

```

**Dossier** : <LienSample id="stockage/fichier-disque-usb" />.

### Essayer trente mesures

1. Lancer le programme et confirmer. La console reste muette une trentaine de secondes, puis écrit `30 lignes ajoutées à TEMP.CSV`.
2. Lancer le programme de [lecture](#lire-le-fichier) : il montre les 1024 premiers octets du fichier. Dans un fichier vide au départ, ils commencent par l'en-tête `secondes;temperature`, puis `0;24.31` par exemple.
3. Relancer le programme : il ajoute de nouveau l'en-tête et trente mesures, sans rien effacer.
4. Débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher : le lecteur **STEAMI** montre les nouvelles lignes.

### Les règles du fichier

Ce qu'il faut savoir sur ce fichier :

- **Un seul fichier.** `set_filename()` le renomme sans effacer son contenu : un autre programme écrit dans ce même fichier. Le nom compte 8 caractères au plus et l'extension 3 ; les minuscules deviennent des majuscules.
- **Les lignes s'ajoutent.** Chaque lancement du programme ajoute ses lignes après les précédentes, et le compteur repart à 0 : l'en-tête `secondes;temperature` sépare les séries. Le fichier peut atteindre 8 Mo moins 4 Ko (le dernier secteur de 4 Ko garde le nom) ; au-delà, `write()` lève une erreur `OSError`.
- **Voir le fichier à jour.** Le lecteur **STEAMI** montre le fichier tel qu'il était au démarrage du DAPLink, en lecture seule (mais le supprimer le vide, voir plus bas), et ne le montre pas s'il est vide. Pour voir les nouvelles lignes, débrancher le câble USB, et aussi la batterie si elle est branchée (elle garde le DAPLink alimenté), puis rebrancher. Le bouton **Reset** ne suffit pas.
- **Vider le fichier.** `fichier.clear_flash()` efface le contenu et garde le nom. L'appeler volontairement, et pas au début d'un programme qui démarre seul (`main.py`) : le relevé serait effacé à chaque démarrage. L'effacement prend de moins d'une seconde à une vingtaine de secondes selon la taille du fichier ; la commande suivante attend sa fin.

:::warning

Supprimer le fichier sur le lecteur **STEAMI**, ou le mettre à la corbeille, efface aussi son contenu dans la W25Q64 : le DAPLink voit la suppression et lance le même effacement que `clear_flash()`, le nom est gardé (voir `vfs_user_file_change_handler_hook` dans [`steami32.c`](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/board/steami/steami32.c)). L'attribut lecture seule n'empêche pas la suppression : Linux la permet, Windows demande seulement une confirmation. Copier le fichier sur l'ordinateur avant de le supprimer du lecteur.

:::

`clear_flash()` ne touche ni aux fichiers de `/flash`, ni à la zone de configuration.

## Autres exemples du pilote {#autres-exemples-du-driver}

Dans [lib/daplink_flash/examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/daplink_flash/examples), présentés un par un dans [Exemples DAPLINK_FLASH](/docs/software/micropython/reference/exemples/daplink-flash) :

| Exemple                                                                                     | Ce qu'il fait                                                                                                                                                                                     | Modifie la carte                                           |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| [`flash_info.py`](/docs/software/micropython/reference/exemples/daplink-flash#flash_info)   | Affiche l'identifiant du pont, ses registres d'état et le nom du fichier                                                                                                                          | non                                                        |
| [`read_file.py`](/docs/software/micropython/reference/exemples/daplink-flash#read_file)     | Affiche le fichier                                                                                                                                                                                | non                                                        |
| [`write_csv.py`](/docs/software/micropython/reference/exemples/daplink-flash#write_csv)     | Nomme le fichier `DATA.CSV`, l'efface, puis y écrit quatre lignes                                                                                                                                 | **oui** : le fichier précédent est effacé                  |
| [Un journal de mesures](/docs/software/micropython/explorer/fichiers/disque-usb/journal)    | Nomme le fichier `SENSORS.CSV`, l'efface, y écrit 200 lignes simulées et les relit                                                                                                                | **oui** : le fichier précédent est effacé                  |
| [`data_logger.py`](/docs/software/micropython/reference/exemples/daplink-flash#data_logger) | Nomme le fichier `LOG.CSV` s'il n'a pas de nom, affiche son premier kilo-octet, puis y ajoute toutes les 10 secondes une ligne : les secondes écoulées et la tension de la broche P3, de 0 à 1023 | **oui** : des lignes s'ajoutent au fichier, sans l'effacer |
| [`erase_flash.py`](/docs/software/micropython/reference/exemples/daplink-flash#erase_flash) | Efface le fichier                                                                                                                                                                                 | **oui** : le fichier est effacé                            |
