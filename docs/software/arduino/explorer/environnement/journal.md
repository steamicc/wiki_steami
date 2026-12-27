---
title: Un journal d'humidité et de température
sidebar_position: 5
description: 'Une mesure toutes les 5 secondes dans un fichier du disque USB (V1a, V1b).'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets humidite -->

# Un journal d'humidité et de température

![Un personnage note la température et l'humidité dans un grand cahier ; un autre tient un chronomètre](/img/software/explorer/environnement-journal-banniere.webp)

Ce croquis note l'humidité et la température toutes les 5 secondes dans un fichier du disque USB, à ouvrir ensuite avec un tableur.

**Matériel** : une V1a ou une V1b seule. Leur capteur WSEN-HIDS n'est pas sur la V1c.

Le WSEN-HIDS équipe les V1a et V1b. L’écriture du CSV exige aussi un [pont DAPLink opérationnel](/docs/software/arduino/reference/exemples/daplink-flash). Le fonctionnement de cet exemple reste à vérifier sur ces deux révisions. Si le DAPLink ne répond pas, la console écrit `Pont DAPLink introuvable.` et l'exemple ne fait plus rien. Sur une V1c, l'exemple s'arrête avant, faute de WSEN-HIDS, sans toucher au fichier.

```cpp file=.external/arduino-steami-sample/examples/wsen-hids/data-logger/data-logger.ino

```

<EssayerExemple
  id="wsen-hids/data-logger"
  source="sample"
  confirmation="Renomme le fichier du disque USB de la carte en DATA.CSV, puis y ajoute une ligne toutes les 5 secondes dans la mémoire flash externe, à chaque démarrage du programme. Les lignes déjà écrites restent."
/>

## Essayer

[![Toutes les 5 secondes, la carte ajoute au fichier une ligne : secondes, humidité, température. Un nouveau lancement continue à la suite, depuis 0. Débrancher puis rebrancher pour lire le fichier sur l'ordinateur](/img/diagrams/environnement-journal.svg)](pathname:///img/diagrams/environnement-journal.svg)

1. Ouvrir le moniteur série : il écrit l'en-tête `secondes,humidite,temperature`, puis une ligne toutes les 5 secondes environ, par exemple `0,45.12,23.48` puis `5,45.20,23.47` : les secondes depuis le démarrage, l'humidité en % et la température en °C. Les mêmes lignes de mesure s'ajoutent au fichier **DATA.CSV**.
2. Souffler de près sur la carte : l'humidité monte dans les lignes suivantes.
3. Appuyer sur le bouton **Reset** : les secondes repartent de 0. Les anciennes lignes restent dans le fichier.
4. Débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher : le lecteur **STEAMI** montre alors les nouvelles lignes de **DATA.CSV**. Le bouton **Reset** ne suffit pas (voir l'encadré de [data_logger](/docs/software/arduino/reference/exemples/daplink-flash#data_logger)).
5. Ouvrir le fichier avec un éditeur de texte ou un tableur.

## Comment ça marche

Le fichier est celui que le DAPLink garde dans sa mémoire flash externe et montre sur le lecteur **STEAMI**. L'exemple le pilote avec les pilotes `SteamiDaplinkBridge` et `SteamiDaplinkFlash`, décrits sur la page [Exemples DAPLINK_FLASH](/docs/software/arduino/reference/exemples/daplink-flash#le-driver-en-bref). `setup()` prépare le fichier :

1. **Le nom.** `setFilename("DATA", "CSV")` nomme le fichier **DATA.CSV** à chaque démarrage, même s'il avait déjà un autre nom. Changer le nom n'efface pas le contenu : si un autre programme a déjà écrit dans le fichier, par exemple [data_logger](/docs/software/arduino/reference/exemples/daplink-flash#data_logger), ses lignes restent au début, sous le nouveau nom. Si le nommage échoue, l'exemple écrit `Nommage du fichier impossible.` et ne fait plus rien.
2. **L'en-tête.** Le fichier s'arrête au premier octet `0xFF` d'une flash effacée : `read(&first, 1)` lit un seul octet, et 0 octet lu signifie que le fichier est vide. Dans ce cas seulement, l'exemple y écrit l'en-tête `secondes,humidite,temperature`, les noms des trois colonnes. Il l'écrit toujours sur la console.

Ensuite, `loop()` fait une mesure avec `readOneShot()`, calcule les secondes écoulées depuis la fin de `setup()` et fabrique la ligne avec `snprintf()`. La bibliothèque C utilisée par défaut (Newlib Nano) ne sait pas écrire un nombre à virgule avec `snprintf()` : `dtostrf()` transforme d'abord chaque valeur en texte, avec deux chiffres après la virgule. `writeLine()` ajoute la ligne au fichier ; l'exemple compare le nombre d'octets écrits à la longueur de la ligne plus un (le retour à la ligne) pour détecter un échec, et écrit alors `Écriture impossible (flash pleine ?).`. Puis `delay(5000)` attend 5 secondes : avec le temps de la mesure et de l'écriture, l'intervalle entre deux lignes est un peu plus long.

La constante `ERASE_ON_START` vaut `false` : l'exemple n'efface jamais le fichier. Mise à `true`, elle fait appeler `clearFlash()` au démarrage, qui efface **toute** la mémoire du fichier (environ 20 secondes pour une mémoire pleine, d'après le commentaire de l'exemple) : copier d'abord sur l'ordinateur ce qui doit être gardé. Sans effacement, chaque démarrage ajoute ses lignes à la suite des précédentes, sans nouvel en-tête : une nouvelle série se reconnaît au compteur de secondes qui repart de 0. Avec un ancien firmware DAPLink qui ne sait pas relire le fichier, `read()` renvoie toujours 0 et l'en-tête est réécrit à chaque démarrage (voir [data_logger](/docs/software/arduino/reference/exemples/daplink-flash#data_logger)).

**Voir aussi** : [Mesurer la température, l'humidité et la pression](/docs/software/arduino/explorer/environnement/mesurer).
