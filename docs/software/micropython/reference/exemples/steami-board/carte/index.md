---
title: 'Exemples de la couche steami : carte, radio et stockage'
sidebar_position: 6
sidebar_label: 'Carte, radio et stockage'
---

import DocCardList from '@theme/DocCardList';

# Exemples de la couche steami : carte, radio et stockage

Les exemples de ce groupe montrent la reconnaissance de la carte, le fichier du disque USB et la radio, avec les classes `Steami`, `UsbFile`, `Radio`. Chaque exemple tourne sur toutes les cartes : la classe choisit le composant de la carte (voir [Un programme, toutes les cartes, tous les langages](../../../../../un-programme/index.md)). Plusieurs exemples existent aussi [en Arduino](../../../../../arduino/reference/exemples/steami-board/carte/index.md).

Les [messages radio](./radio-messages.md) s'essaient sur deux cartes ou plus. On peut associer une carte MicroPython et une carte Arduino dans le même groupe.

![Trois sujets. Reconnaître la carte : le programme sait s'il tourne sur une V1a, une V1b ou une V1c. Écrire un fichier : l'ordinateur le lit ensuite sur le lecteur STEAMI. Échanger des messages : entre cartes du même groupe, sans fil.](/img/diagrams/accueil-carte.svg)

<DocCardList />

La [station météo](/docs/software/micropython/projets/instruments/weather-station), plus complète, est parmi les projets.
