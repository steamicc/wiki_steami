---
title: Liaisons série (UART)
sidebar_position: 4
description: "Les liaisons série de la carte STeaMi avec les blocs : connecteur Jacdac, console, graphique et son sur l'ordinateur."
---

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

## Connecteur Jacdac (USART1)

Le connecteur Jacdac n'a pas de bloc : voir [Connecteur Jacdac (USART1)](/docs/software/micropython/explorer/broches/uart#connecteur-jacdac-usart1).

## Console série (LPUART1)

**écrire dans la console** envoie un texte ou une valeur à l'ordinateur, qui l'affiche dans la console du site, sous l'espace de travail. Le bouton **+** du bloc ajoute des valeurs à la même ligne.

**tracer le graphe** envoie des valeurs nommées que le site dessine en courbes, avec le bouton **Graphique** à droite de la console (voir [Utiliser Vittascience](/docs/software/blocs/outils/console#le-graphique)) :

<Blocs sample="communication/console" alt="Programme en blocs : au démarrage, écrire Bonjour ! dans la console ; répéter indéfiniment, tracer le graphe Température avec la température du BME280, attendre 1 seconde" />

Dans la console, chaque valeur du graphe passe sous une forme que le site reconnaît :

```text
Bonjour !
@Graph:Température:25.15|
@Graph:Température:25.16|
```

Les blocs **jouer la note … sur l'ordinateur** et **jouer la fréquence … sur l'ordinateur** font sonner l'ordinateur, par le même chemin : la carte écrit `@music:` dans la console, et le site joue le son.
