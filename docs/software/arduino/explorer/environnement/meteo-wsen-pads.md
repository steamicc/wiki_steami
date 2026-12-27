---
title: Suivre le temps qu'il fait (V1a, V1b)
sidebar_position: 4
description: 'La température et la pression du WSEN-PADS, enregistrées toutes les 5 secondes.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Suivre le temps qu'il fait (V1a, V1b)

![Un nuage passe devant le soleil derrière la fenêtre ; un personnage trace une courbe qui descend](/img/software/explorer/environnement-meteo-banniere.webp)

Cet exemple combine le capteur et le fichier du lecteur USB **STEAMI**, présenté sur la page [Exemples DAPLINK_FLASH](/docs/software/arduino/reference/exemples/daplink-flash) : il enregistre la température et la pression toutes les 5 secondes dans un fichier CSV. Il faut une V1a ou une V1b pour le WSEN-PADS. L’enregistrement demande aussi un DAPLink relié au bus I²C interne, dont la compatibilité avec cet exemple reste à vérifier sur ces deux révisions (voir [Exemples DAPLINK_FLASH](/docs/software/arduino/reference/exemples/daplink-flash)).

Sur une V1c, l'exemple s'arrête sur `WSEN-PADS non détecté : vérifier le câblage.` avant de toucher au fichier : rien n'est effacé ni écrit.

Si le DAPLink ne répond pas, la console écrit `Pont DAPLink introuvable.` ; si le nommage ou l'effacement du fichier échoue, `Nommage du fichier impossible.` ou `Effacement du fichier impossible.`. Dans ces trois cas, le programme s'arrête. Si une écriture échoue ensuite, la console écrit `Écriture impossible (flash pleine ?).` et le programme continue.

:::warning Cet exemple efface le fichier du lecteur USB

Avec `ERASE_ON_START` à `true`, son réglage d'origine, l'exemple **efface tout le fichier** du lecteur **STEAMI** à chaque démarrage (téléversement, bouton Reset, rebranchement), quel que soit son nom : un relevé enregistré par un autre programme, comme [data_logger](/docs/software/arduino/reference/exemples/daplink-flash#data_logger), est perdu. Copier d'abord le fichier sur l'ordinateur s'il compte.

:::

```cpp file=.external/arduino-steami-sample/examples/wsen-pads/weather-station/weather-station.ino

```

<EssayerExemple
  id="wsen-pads/weather-station"
  source="sample"
  confirmation="Renomme le fichier du disque USB de la carte WSTATION.CSV, efface tout son contenu à chaque démarrage du programme, quel que soit son nom, puis y ajoute une ligne toutes les 5 secondes dans la mémoire flash externe. Un relevé déjà enregistré, même par un autre programme, est perdu. Sur une V1c, sans capteur WSEN-PADS, le programme s'arrête avant de toucher au fichier."
/>

## Essayer

[![Le fichier WSTATION.CSV après un premier relevé, puis après un nouveau démarrage : il ne reste que les titres et les nouvelles lignes](/img/diagrams/environnement-meteo-wsen-pads-efface.svg)](pathname:///img/diagrams/environnement-meteo-wsen-pads-efface.svg)

1. Copier d'abord sur l'ordinateur le fichier du lecteur **STEAMI**, s'il compte.
2. Téléverser le croquis et ouvrir le moniteur série : il écrit `Flash effacée.`, puis, toutes les 5 secondes environ, une ligne comme `P : 1008.42 hPa  T : 24.31 °C`. La mesure s'ajoute aussi au fichier **WSTATION.CSV**, sous la forme `24.3;1008.4`.
3. Monter un étage avec la carte : la pression baisse d'environ 0,4 hPa.
4. Appuyer sur le bouton **Reset** : `Flash effacée.` s'écrit de nouveau, et les mesures d'avant sont perdues. Pour les conserver, voir **Garder les mesures**, plus bas.

## Comment ça marche

`setup()` prépare le capteur, puis le fichier, en cinq temps.

1. **Le capteur.** `sensor.begin()` vérifie le WSEN-PADS ; sur une V1c, l'exemple s'arrête là. Après `flash.begin()`, qui vérifie que le DAPLink répond sur le bus I²C interne, `setContinuous(ODR_10_HZ)` met le capteur en mesure continue.
2. **Le nom.** `setFilename("WSTATION", "CSV")` nomme le fichier **WSTATION.CSV**, sans effacer son contenu. Contrairement à data_logger, qui garde le nom existant, l'exemple renomme le fichier à chaque démarrage.
3. **L'effacement.** Si `ERASE_ON_START` vaut `true`, `clearFlash()` efface le fichier et garde son nom, puis l'exemple écrit `Flash effacée.`. Le DAPLink efface la mémoire par blocs de 64 Ko et ne fait rien d'autre pendant ce temps : environ 0,4 s pour un petit fichier, une vingtaine de secondes pour une mémoire pleine, d'après la documentation du pilote. Le pilote relit ensuite le début du fichier pour vérifier qu'il est vide.
4. **L'en-tête.** L'exemple lit un seul octet du fichier : comme le fichier s'arrête au premier octet `0xFF`, 0 octet lu signifie qu'il est vide. Dans ce cas, il écrit la ligne d'en-tête `temperature;pression`, les noms des deux colonnes.
5. **La première mesure.** Le programme attend que `dataReady()` la signale.

Ensuite, `loop()` lit la pression avec `pressureHpa()` et la température avec `temperature()`, les écrit sur la console avec deux décimales, puis fabrique la ligne du fichier : `dtostrf()` met chaque valeur en forme avec une décimale, parce qu'avec la bibliothèque C par défaut (Newlib Nano) `snprintf()` n'écrit pas les nombres à virgule, et `snprintf()` les assemble, séparées par un point-virgule. `writeLine()` ajoute la ligne à la fin du fichier, et l'exemple compare le nombre d'octets écrits à la longueur de la ligne plus un (le retour à la ligne). Puis `delay(5000)` attend 5 secondes (`LOG_PERIOD_MS`) ; comme chaque écriture attend le DAPLink, deux lignes sont séparées d'un peu plus de 5 secondes.

**Garder les mesures** : le lecteur **STEAMI** montre le fichier tel qu'il était au démarrage du DAPLink. Pour voir les nouvelles lignes, il faut débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher ; le bouton Reset ne suffit pas (voir [data_logger](/docs/software/arduino/reference/exemples/daplink-flash#data_logger)). Mais ce rebranchement redémarre aussi l'exemple, qui efface aussitôt le fichier : avec `ERASE_ON_START` à `true`, ce que l'ordinateur trouve ensuite dans le fichier n'est pas garanti. Pour un relevé à récupérer, passer `ERASE_ON_START` à `false` avant de téléverser l'exemple, en le recompilant, par exemple dans un [Codespace](/docs/software/arduino/outils/codespace) : chaque démarrage ajoute alors ses lignes à la suite des précédentes, et l'en-tête n'est écrit que si le fichier est vide. S'il contenait déjà le relevé d'un autre programme, les mesures s'ajoutent après ce relevé.

Le fichier s'ouvre avec un éditeur de texte ou un tableur. Il contient une mesure par ligne, la température en °C puis la pression en hPa, séparées par un point-virgule :

```text
temperature;pression
24.3;1008.4
24.3;1008.5
24.4;1008.4
```

Les valeurs de cet extrait sont données pour l'exemple. Le fichier n'a pas de colonne de temps : les lignes sont espacées d'un peu plus de 5 secondes, et avec `ERASE_ON_START` à `false`, rien ne marque le début d'une nouvelle série. Les nombres utilisent le point comme séparateur décimal : selon les réglages régionaux, le tableur peut demander de le préciser. À une douzaine d'octets toutes les 5 secondes, il faudrait plus d'un mois de fonctionnement continu pour remplir la mémoire.

**Avec un ancien firmware DAPLink** : le pilote vérifie l'effacement en relisant le début du fichier, une lecture que les anciens firmwares refusent (voir [data_logger](/docs/software/arduino/reference/exemples/daplink-flash#data_logger)). D'après le code du pilote, `clearFlash()` renvoie alors `false` : l'exemple écrit `Effacement du fichier impossible.` et s'arrête, même si l'effacement a eu lieu. Avec `ERASE_ON_START` à `false`, la lecture de l'octet d'en-tête renvoie aussi 0 : l'en-tête est alors réécrit à chaque démarrage. La page [Interface USB (DAPLink)](/docs/software/preparer/mettre-a-jour-daplink#mise-à-jour-du-firmware) explique comment mettre le firmware à jour.
