---
title: Télécharger sur la carte
sidebar_label: Télécharger
sidebar_position: 5
description: 'Envoyer un programme MakeCode à la carte STeaMi par WebUSB ou comme un fichier, et revenir à MicroPython.'
---

import TOCInline from '@theme/TOCInline';

# Télécharger sur la carte

**Télécharger**, le grand bouton jaune, fabrique le programme et l'envoie à la carte.

:::warning[MicroPython est remplacé]

Le programme prend la place de MicroPython et les fichiers enregistrés sur la carte sont effacés. Les copier d'abord sur l'ordinateur s'ils doivent servir. MicroPython se réinstalle ensuite : voir [Revenir à MicroPython](../../demarrer/makecode.md#revenir-micropython).

:::

<TOCInline toc={toc} />

## Avec Chrome ou Edge

Une seule fois, relier la carte au navigateur :

1. Brancher la carte avec un câble USB qui transporte les données.
2. Ouvrir le menu **…**, à droite de **Télécharger**, et choisir **Connecter l'appareil**.
3. Suivre les étapes, puis cliquer sur **Associer**.
4. Dans la fenêtre du navigateur, choisir la carte STeaMi et cliquer sur **Connexion**.

![Le menu à droite du bouton Télécharger : Connecter l'appareil, Choisir le matériel, Télécharger en tant que fichier, Aide](/img/software/makecode/menu-telecharger.webp)

![La deuxième étape de la connexion : associer la carte au navigateur, avec le bouton Associer](/img/software/makecode/connecter.webp)

Ensuite, **Télécharger** suffit : le programme part et démarre aussitôt. Une seule page à la fois peut se servir de la carte : déconnecter d'abord Vittascience ou le wiki s'ils l'utilisent.

## Avec un autre navigateur

1. Dans le menu **…**, choisir **Télécharger en tant que fichier**.
2. Glisser le fichier `.hex` sur le lecteur **STEAMI**, qui apparaît quand la carte est branchée.
3. Attendre que le lecteur disparaisse puis revienne : la carte a redémarré avec le programme.

Le même fichier contient les blocs : le garder permet de rouvrir le projet plus tard (voir [Les projets](./projets.md)).

## Une fois le programme envoyé

Le programme reste sur la carte. Il repart à chaque mise sous tension, sans ordinateur. Un nouveau téléchargement le remplace.

## Voir aussi

- [Données et graphiques](./donnees.md) : lire ce que la carte mesure
- [Dépannage](./depannage.md) : la carte n'apparaît pas, le programme ne démarre pas
