---
title: Écouteur radio
sidebar_position: 2
description: 'Observer en direct dans le navigateur les messages radio échangés entre cartes STeaMi, tous groupes confondus, avec une carte sonde USB.'
---

<!-- cspell:ignore labaixbidouille inovmicro exao cybersecurite rssi précompilée Ecouteur -->

# Écouteur radio

Les [messages radio](./messages-radio.md) échangés entre cartes STeaMi voyagent dans des annonces Bluetooth publiques. L'écouteur radio ci-dessous observe en direct tout ce qui circule dans l'air, **tous groupes confondus**, sans rien émettre, sans rien interpréter et sans rien déchiffrer. Les autres appareils Bluetooth présents dans la salle (téléphones, montres, casques) sont ignorés.

C'est un outil de mise au point (vérifier qu'un programme émet bien le message attendu) et de démonstration en classe (comprendre qu'un numéro de groupe filtre l'affichage mais ne protège pas la confidentialité).

![Deux cartes émettent, l’une dans le groupe 1, l’autre dans le groupe 7. Une troisième carte, la sonde, reçoit les deux messages sans rien émettre et les transmet par USB au navigateur, où l’écouteur les affiche tous les deux.](/img/diagrams/pratique-ecouteur-radio.svg)

## Mode d'emploi

- **Avec une carte STeaMi sonde en USB** : brancher une carte dédiée à l'écoute dans Chrome ou Edge, puis cliquer sur **Écouter**. Si la carte exécute MicroPython v0.72.0 ou plus récent, la sonde se lance directement en mémoire vive sans rien effacer sur la carte. Sinon, l'écouteur propose d'installer la sonde Arduino précompilée (qui remplace le programme de la carte) ou de [mettre à jour MicroPython](/docs/software/micropython/demarrer/installation).
- **Filtrer par groupe** : choisir **tous** (utile au vidéoprojecteur avec **Grand écran**) ou un numéro de groupe précis pour suivre une équipe. Le compteur de messages masqués rappelle que les autres groupes circulent tout de même dans l'air.
- **Menu Plus** : mettre l'affichage en pause, effacer l'historique, télécharger les messages en CSV ou JSON (avec les trames hexadécimales et le RSSI) ou passer en mode grand écran.
- **Déplier une ligne** : cliquer sur un message pour voir ses trames brutes (marqueur `0x03`, groupe, expéditeur, numéro, découpage, genre et octets du corps).
- **Sans carte sonde** : une application d'analyse Bluetooth sur téléphone, comme nRF Connect, permet aussi d'observer les annonces brutes.

<EcouteurRadio />

:::info[Cadre d'utilisation]
L'écoute se pratique uniquement sur les cartes de la séance, dans un cadre pédagogique. Aucune donnée n'est envoyée hors de cette page : l'historique reste uniquement en mémoire vive jusqu'à sa fermeture ou son téléchargement explicite.
:::

## Comment fonctionne la sonde en MicroPython

La sonde repose sur le mode d'écoute brute de `steami.Radio` : `radio.sniff(True)` place la radio en réception continue sur tous les groupes, sans rien émettre, et `radio.receive_frame()` renvoie chaque trame brute du protocole des messages radio `(donnees, rssi)`. Le navigateur reçoit ces trames sur la liaison série USB et réassemble les messages.

Le programme de sonde est disponible dans le dépôt d'exemples : <LienSample id="kit-cyber/ecouteur" />. Pour les détails de l'API `sniff()` et `receive_frame()`, voir [Bluetooth LE avancé](./ble-avance.md#ecoute-brute-des-trames-radio).

## Voir aussi

- [Messages radio](./messages-radio.md) : envoyer et recevoir des messages par groupe.
- [Kit cybersécurité avec la STeaMi](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/c00-kit-cybersecurite) : activités complètes autour de l'écoute, du chiffrement César et de RSA.
- La même page [en Blocs](/docs/software/blocs/explorer/radio/ecouteur-radio) et [en Arduino](/docs/software/arduino/explorer/radio/ecouteur-radio).
