---
title: Liaisons série (UART)
sidebar_position: 4
description: "Les liaisons série de la carte STeaMi avec les blocs : connecteur Jacdac, console, graphique et son sur l'ordinateur."
---

import TOCInline from '@theme/TOCInline';

![Deux personnages se parlent avec un téléphone à ficelle ; des perles avancent une par une le long du fil](/img/software/explorer/broches-uart-banniere.webp)

<TOCInline toc={toc} />

## Connecteur Jacdac (USART1)

Le connecteur Jacdac n'a pas de bloc : voir [Connecteur Jacdac (USART1)](/docs/software/micropython/explorer/broches/uart#connecteur-jacdac-usart1).

## Console série (LPUART1)

**écrire dans la console** envoie un texte ou une valeur à l'ordinateur, qui l'affiche dans la console du site, sous l'espace de travail. Le bouton **+** du bloc ajoute des valeurs à la même ligne.

**tracer le graphe** envoie des valeurs nommées que le site dessine en courbes, avec le bouton **Graphique** à droite de la console (voir [Utiliser Vittascience](/docs/software/blocs/outils/console#le-graphique)) :

<Blocs sample="communication/console" alt="Programme en blocs : au démarrage, écrire Bonjour ! dans la console ; répéter indéfiniment, tracer le graphe Température avec la température du BME280, attendre 1 seconde" />

### Essayer

[![La carte envoie « Bonjour ! », puis chaque seconde une ligne comme @Graph:Température:25.15| ; le bouton Graphique du site Vittascience ajoute un point à la courbe à chaque ligne](/img/diagrams/broches-console.svg)](pathname:///img/diagrams/broches-console.svg)

1. Lancer le programme : la console du site écrit `Bonjour !`.
2. Cliquer sur **Graphique**, à droite de la console : un point s'ajoute à la courbe chaque seconde environ.
3. Poser la main sur la carte : la courbe monte peu à peu.

### Comment ça marche

Dans la console, chaque valeur du graphe passe sous une forme que le site reconnaît :

```text
Bonjour !
@Graph:Température:25.15|
@Graph:Température:25.16|
```

Les blocs **jouer la note … sur l'ordinateur** et **jouer la fréquence … sur l'ordinateur** font sonner l'ordinateur, par le même chemin : la carte écrit `@music:` dans la console, et le site joue le son.
