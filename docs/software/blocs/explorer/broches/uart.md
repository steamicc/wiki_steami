---
title: Liaisons série (UART)
sidebar_position: 4
description: 'Les liaisons série de la carte STeaMi avec les blocs : connecteur Jacdac, console et graphique.'
---

import TOCInline from '@theme/TOCInline';

![Deux personnages se parlent avec un téléphone à ficelle ; des perles avancent une par une le long du fil](/img/software/explorer/broches-uart-banniere.webp)

<TOCInline toc={toc} />

## Connecteur Jacdac (USART1)

<Vittascience>

Le connecteur Jacdac n'a pas de bloc : voir [Connecteur Jacdac (USART1)](/docs/software/micropython/explorer/broches/uart#connecteur-jacdac-usart1).

</Vittascience>

<MakeCode>

Les modules Jacdac se programment avec des extensions, une par sorte de module, à ajouter depuis la catégorie **Extensions** : voir [Extensions](/docs/software/blocs/outils/makecode/extensions). Le connecteur lui-même est décrit dans [Connecteur Jacdac (USART1)](/docs/software/micropython/explorer/broches/uart#connecteur-jacdac-usart1).

</MakeCode>

## Console série (LPUART1)

<Vittascience>

**écrire dans la console** envoie un texte ou une valeur à l'ordinateur, qui l'affiche dans la console du site, sous l'espace de travail. Le bouton **+** du bloc ajoute des valeurs à la même ligne.

**tracer le graphe** envoie des valeurs nommées que le site dessine en courbes, avec le bouton **Graphique** à droite de la console (voir [Utiliser Vittascience](/docs/software/blocs/outils/vittascience/console#le-graphique)) :

</Vittascience>

<MakeCode>

Les blocs sont dans **Données**. **envoyer le texte …** envoie un texte ou une valeur à l'ordinateur, sur une ligne. Avec **envoyer le texte … sans aller à la ligne**, l'envoi suivant continue la même ligne.

**envoyer au graphique … = …** envoie une valeur avec un nom. Le bouton **Afficher données**, sous la carte simulée, trace une courbe par nom (voir [Données](/docs/software/blocs/outils/makecode/donnees)) :

</MakeCode>

<Blocs sample="communication/console" alt="Programme en blocs : au démarrage, écrire Bonjour ! dans la console ; répéter indéfiniment, envoyer au graphique la mesure de température, sous le nom Température, attendre 1 seconde" />

### Essayer

<Vittascience>

[![La carte envoie « Bonjour ! », puis chaque seconde une ligne comme @Graph:Température:25.15| ; le bouton Graphique du site Vittascience ajoute un point à la courbe à chaque ligne](/img/diagrams/broches-console.svg)](pathname:///img/diagrams/broches-console.svg)

1. Lancer le programme : la console du site écrit `Bonjour !`.
2. Cliquer sur **Graphique**, à droite de la console : un point s'ajoute à la courbe chaque seconde environ.
3. Poser la main sur la carte : la courbe monte peu à peu.

</Vittascience>

<MakeCode>

1. Cliquer sur **Ouvrir dans MakeCode** : la carte simulée lance le programme.
2. Cliquer sur **Afficher données**, sous la carte simulée : le texte `Bonjour !` est arrivé, et un point s'ajoute à la courbe chaque seconde environ.
3. Déplacer le curseur du thermomètre : la courbe suit.
4. Brancher la carte et cliquer sur **Télécharger**, puis afficher les données de la carte et poser la main dessus : la courbe monte peu à peu.

</MakeCode>

### Comment ça marche

<Vittascience>

Dans la console, chaque valeur du graphe passe sous une forme que le site reconnaît :

```text
Bonjour !
@Graph:Température:25.15|
@Graph:Température:25.16|
```

Les blocs **jouer la note … sur l'ordinateur** et **jouer la fréquence … sur l'ordinateur** font sonner l'ordinateur, par le même chemin : la carte écrit `@music:` dans la console, et le site joue le son.

</Vittascience>

<MakeCode>

Chaque valeur du graphique part sur une ligne, avec son nom. L'éditeur reconnaît cette forme et place les valeurs du même nom sur la même courbe :

```text
Bonjour !
Température:25.15
Température:25.16
```

Aucun bloc ne fait sonner l'ordinateur : ceux de la catégorie **Son** jouent sur le buzzer de la carte.

</MakeCode>
