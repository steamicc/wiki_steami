---
title: Enregistrer le champ magnétique
sidebar_position: 5
description: 'Une mesure par seconde, pendant une minute, dans le fichier du disque USB.'
---

<!-- cspell:ignore activites projets -->

# Enregistrer le champ magnétique

Ce programme mesure le champ magnétique chaque seconde pendant une minute et note les mesures dans un fichier du disque USB, à ouvrir ensuite avec un tableur.

**Matériel** : la carte seule.

**Ce qu'on observe** : sans message de départ, la console écrit la ligne de titres `secondes,x_ut,y_ut,z_ut,norme_ut,temperature_c`, puis une ligne par seconde environ avec six nombres séparés par des virgules : les secondes depuis le début de l'enregistrement, le champ sur x, y et z en µT, son intensité en µT et la température du capteur en °C. Chaque ligne est aussi ajoutée au fichier **LIS2MDL.CSV** du lecteur **STEAMI**. Au bout d'une minute environ, après la première ligne qui compte 60 secondes ou plus, la console écrit `Enregistrement terminé.` et `Le fichier CSV est disponible sur le disque USB du DAPLink.`, et le programme s'arrête.

```python file=.external/micropython-steami-sample/examples/lis2mdl/field-logger/main.py confirm="Renomme le fichier du disque USB de la carte en LIS2MDL.CSV, puis y ajoute une ligne de titres et une ligne par seconde pendant 60 secondes : les lignes déjà écrites restent"

```

**Dossier** : <LienSample id="lis2mdl/field-logger" />.

**Comment ça marche** : le programme crée trois objets sur le bus I²C interne, `Steami.i2c()` : le pilote du LIS2MDL, le pont vers le DAPLink, `DaplinkBridge`, et le pilote du fichier, `DaplinkFlash`, qui passe par ce pont (voir [Fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb)).

`set_filename("LIS2MDL", "CSV")` nomme le fichier **LIS2MDL.CSV**, à chaque lancement. Le disque USB n'a qu'un fichier : cet exemple le renomme, sans effacer les lignes qu'il contient. Le programme écrit ensuite la ligne de titres sur la console et l'ajoute au fichier, elle aussi à chaque lancement : dans le fichier, chaque série commence par elle.

Dans la boucle, le programme compte les secondes entières écoulées, lit le champ, calcule son intensité à partir des trois composantes lues (la racine carrée de la somme de leurs carrés), lit la température, puis assemble la ligne avec `format()`. Il l'écrit sur la console et l'ajoute à la fin du fichier avec `write_line()`. Dès que la ligne écrite compte 60 secondes (`DUREE_S`) ou plus, il quitte la boucle ; sinon, il attend une seconde. Comme chaque écriture attend que le DAPLink soit prêt, l'intervalle entre deux lignes est un peu plus long qu'une seconde, et la première colonne peut sauter une valeur de temps en temps.

Le programme ne vérifie rien : si le DAPLink ne répond pas, `set_filename()` l'arrête sur une `OSError`, avant toute écriture, et une écriture qui échoue, par exemple dans un fichier plein, l'arrête de la même façon. Les valeurs ne sont pas calibrées, comme dans [`basic_read.py`](/docs/software/micropython/reference/exemples/lis2mdl#basicreader).

Le lecteur **STEAMI** montre le fichier tel qu'il était au démarrage du DAPLink. Pour voir les nouvelles lignes, débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher ; le bouton **Reset** ne suffit pas. Lancé depuis le wiki, le programme n'est pas enregistré sur la carte : le rebranchement ne le relance pas. Le fichier s'ouvre ensuite avec un tableur, où chaque série commence par sa ligne de titres et repart de 0 seconde.

La constante `EFFACER_AU_DEMARRAGE` vaut `False`. En la passant à `True` dans une copie du programme, celui-ci efface tout le fichier avec `clear_flash()` à chaque lancement, avant de le nommer, et écrit `Flash effacée.` : l'effacement prend jusqu'à une vingtaine de secondes selon la taille du fichier, et les mesures précédentes sont perdues. La page [Fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb) donne les règles de ce fichier.

**En Arduino** : le croquis Arduino de la page [Enregistrer le champ magnétique](/docs/software/arduino/explorer/mouvement/boussole/journal) écrit les mêmes titres et les mêmes messages.

**Voir aussi** : [Boussole](/docs/software/micropython/explorer/mouvement/boussole).
