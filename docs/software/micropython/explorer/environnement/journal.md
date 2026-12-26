---
title: Un journal d'humidité et de température
sidebar_position: 5
description: 'Une mesure toutes les 5 secondes dans un fichier du disque USB (V1a, V1b).'
---

<!-- cspell:ignore activites projets humidite -->

# Un journal d'humidité et de température

![Un personnage note la température et l'humidité dans un grand cahier ; un autre tient un chronomètre](/img/software/explorer/environnement-journal-banniere.webp)

Ce programme note l'humidité et la température toutes les 5 secondes dans un fichier du disque USB, à ouvrir ensuite avec un tableur.

**Matériel** : une V1a ou une V1b seule. Leur capteur WSEN-HIDS n'est pas sur la V1c.

Le WSEN-HIDS équipe les V1a et V1b. L’écriture du CSV exige aussi un [pont DAPLink opérationnel](/docs/software/micropython/reference/exemples/daplink-flash). Le fonctionnement de cet exemple reste à vérifier sur ces deux révisions. Si le DAPLink ne répond pas, le programme s'arrête sur une erreur `OSError` avant d'écrire l'en-tête. Sur une V1c, il s'arrête avant, faute de WSEN-HIDS, sans toucher au fichier.

```python file=.external/micropython-steami-sample/examples/wsen-hids/data-logger/main.py confirm="Renomme DATA.CSV le fichier du disque USB de la carte, puis y ajoute un en-tête et une ligne toutes les 5 secondes dans la mémoire flash externe, jusqu'à l'arrêt du programme ; les lignes déjà écrites restent"

```

**Dossier** : <LienSample id="wsen-hids/data-logger" />.

## Essayer

[![Toutes les 5 secondes, la carte ajoute au fichier une ligne : secondes, humidité, température. Un nouveau lancement continue à la suite, depuis 0. Débrancher puis rebrancher pour lire le fichier sur l'ordinateur](/img/diagrams/environnement-journal.svg)](pathname:///img/diagrams/environnement-journal.svg)

1. Lancer le programme : la console écrit l'en-tête `secondes,humidite,temperature`, puis une ligne toutes les 5 secondes environ, par exemple `0,45.12,23.48` puis `5,45.20,23.47` : les secondes depuis le démarrage, l'humidité en % et la température en °C. Les mêmes lignes s'ajoutent au fichier **DATA.CSV**.
2. Souffler de près sur la carte : l'humidité monte dans les lignes suivantes.
3. Cliquer sur **Arrêter**, puis relancer : les secondes repartent de 0, après un nouvel en-tête. Les anciennes lignes restent dans le fichier.
4. Débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher : le lecteur **STEAMI** montre alors les nouvelles lignes de **DATA.CSV**. Le bouton **Reset** ne suffit pas (voir [Écrire dans le fichier](/docs/software/micropython/explorer/fichiers/disque-usb#écrire-dans-le-fichier)).
5. Ouvrir le fichier avec un éditeur de texte ou un tableur.

## Comment ça marche

Le fichier est celui que le DAPLink garde dans sa mémoire flash externe et montre sur le lecteur **STEAMI** (voir [Fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb)). L'exemple le pilote avec les pilotes `daplink_bridge` et `daplink_flash`, créés sur le même bus I²C que le capteur, `Steami.i2c()`.

`set_filename("DATA", "CSV")` nomme le fichier **DATA.CSV** à chaque lancement, même s'il avait déjà un autre nom. Changer le nom n'efface pas le contenu : si un autre programme a déjà écrit dans le fichier, ses lignes restent au début, sous le nouveau nom. Le programme écrit ensuite l'en-tête `secondes,humidite,temperature`, les noms des trois colonnes, sur la console et dans le fichier, à chaque lancement : contrairement au croquis Arduino, il ne vérifie pas que le fichier est vide. Chaque lancement ajoute donc ses lignes à la suite des précédentes, après un nouvel en-tête.

Dans la boucle, `read_one_shot()` fait une mesure, `ticks_diff()` calcule les millisecondes écoulées depuis le départ, divisées par 1000 sans reste pour donner des secondes entières, et la même ligne est écrite sur la console et ajoutée au fichier avec `write_line()`, qui ajoute le retour à la ligne. Puis `sleep_ms(5000)` attend 5 secondes : avec le temps de la mesure et de l'écriture, l'intervalle entre deux lignes est un peu plus long, et le compteur saute parfois d'une seconde de plus. Si le DAPLink signale une erreur d'écriture, `write_line()` lève une `OSError` qui arrête le programme.

La constante `EFFACER_AU_DEMARRAGE` vaut `False` : l'exemple n'efface jamais le fichier. Mise à `True`, elle fait appeler `clear_flash()` au démarrage, qui efface **tout** le contenu du fichier, puis écrire `Flash effacée.` : copier d'abord sur l'ordinateur ce qui doit être gardé.

**En Arduino** : le croquis Arduino de la page [Un journal d'humidité et de température](/docs/software/arduino/explorer/environnement/journal) écrit le même fichier.

**Voir aussi** : [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer).
