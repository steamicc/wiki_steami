---
title: Le bouton Essayer sur la carte
sidebar_position: 4
description: Ce que fait le bouton Essayer sur la carte des programmes Arduino du wiki, ce que disent ses voyants, et que faire quand il ne marche pas.
---

import TOCInline from '@theme/TOCInline';

# Le bouton Essayer sur la carte

Le bouton **Essayer sur la carte** envoie un programme du wiki sur la carte, depuis le navigateur. Cette page explique ce qu'il fait et comment le dépanner. Pour s'en servir une première fois, suivre plutôt le [Premier essai pas à pas](../demarrer/premier-essai.md).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Où trouver le bouton

Le bouton apparaît au-dessus des croquis complets : ceux de la bibliothèque STeaMi, présentés dans [Exemples à essayer](../reference/exemples/index.md), et ceux du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample). Ces croquis sont déjà compilés : il n'y a rien à installer. Les extraits de code, qui ne tournent pas seuls, n'ont pas de bouton.

## Ce qui change sur la carte

L'exemple **remplace** le programme qui était sur la carte, MicroPython compris. Il reste sur la carte après la fermeture de la page et redémarre à chaque mise sous tension. Pour revenir à MicroPython, réinstaller son firmware (voir [Installation du firmware MicroPython](/docs/software/micropython/demarrer/installation)).

## Programmes qui modifient la carte

Quelques exemples modifient la carte de façon durable, par exemple en écrivant dans sa zone de configuration. Pour eux, le clic ouvre d'abord un encart qui dit ce qui sera modifié. Le programme n'est envoyé qu'après **Lancer quand même**. **Annuler** l'abandonne sans rien changer à la carte.

## La connexion à la carte

La carte n'est choisie qu'une fois dans la fenêtre du navigateur. Ensuite, même après un rechargement de la page, la carte déjà autorisée est reprise sans cette fenêtre, tant qu'elle est la seule STeaMi autorisée qui est branchée. Pour essayer une autre carte, débrancher d'abord celle-ci : sinon, **Essayer sur la carte** remplacerait le programme de la carte reprise.

Une fois la carte connectée, un bouton **Déconnecter** apparaît. Il libère la carte tout de suite, pour qu'un [Codespace](./codespace.md) ou l'[Arduino IDE](./arduino-ide.md) puisse s'en servir sans fermer l'onglet du wiki. Il est grisé pendant un téléversement, pour ne pas l'interrompre. En quittant les pages d'exemples, la carte est aussi libérée, au bout d'une seconde environ.

## Ce que disent les voyants

Une pastille de couleur et son texte indiquent l'état de la carte :

| État affiché                   | Ce qui se passe                                         |
| ------------------------------ | ------------------------------------------------------- |
| « Carte : déconnectée »        | la page ne parle pas à la carte                         |
| « Carte : connexion… »         | la fenêtre de choix est ouverte, ou la page se connecte |
| « Carte : connectée »          | la carte est prête à recevoir un exemple                |
| « Carte : téléversement »      | l'exemple est envoyé sur la carte                       |
| « Carte : programme en cours » | l'exemple de cet encadré tourne sur la carte            |

Pendant les premières secondes de l'envoi, la barre défile avec le texte « Préparation de la carte… » : l'exemple est téléchargé et la mémoire effacée. Un pourcentage la remplace dès que l'écriture commence.

Le voyant « Réception série » clignote quand la carte envoie des données. Son texte passe de « en attente » à « données reçues » dès les premières. Il n'apparaît que dans un encadré : celui dont le programme tourne, ou, avant le premier téléversement, celui qui a servi à connecter la carte.

## Sans Chrome ni Edge

Firefox et Safari ne savent pas parler à la carte par USB. Le bouton est alors remplacé par le lien **Télécharger le .bin** :

![Encadré de l'exemple dans un navigateur sans WebUSB : seulement le lien « Télécharger le .bin » et la consigne « Glisser ce fichier sur le lecteur STEAMI de la carte. » au-dessus du code](/img/software/arduino/essayer-exemple-06-sans-webusb.webp)

Glisser le fichier sur le lecteur **STEAMI** : la carte redémarre et exécute l'exemple. La page ne peut pas afficher la console dans ce cas : pour lire ce qu'écrit l'exemple, ouvrir le moniteur série de l'Arduino IDE à 115200 bauds.

## Dépannage

### La connexion ou l'envoi échoue {#en-cas-derreur}

Si la connexion ou l'envoi échoue, un message en rouge s'affiche, le plus souvent avec ce qu'il faut faire, et un lien **Télécharger le .bin** apparaît dessous. Par exemple, après avoir fermé la fenêtre de choix sans sélectionner la carte :

![Encadré de l'exemple après une connexion annulée : message « Aucune carte choisie. », puis le lien « Télécharger le .bin » et la consigne « Glisser ce fichier sur le lecteur STEAMI de la carte. » au-dessus du code](/img/software/arduino/essayer-exemple-05-erreur.webp)

Le fichier téléchargé est le même programme : le glisser sur le lecteur **STEAMI**, comme décrit dans [Glisser le fichier sur le lecteur STEAMI](./codespace.md#autre-méthode--glisser-le-fichier-sur-le-lecteur-steami). C'est la solution quand l'USB est bloqué sur un poste géré, ou sous Linux sans règle `udev` pour la carte (voir [Envoyer le programme sur la carte](./codespace.md#5-envoyer-le-programme-sur-la-carte)).

### L'envoi s'arrête en cours de route

Débrancher le câble USB et, s'il y en a une, la batterie. Attendre quelques secondes, rebrancher, puis réessayer.

La batterie compte : tant qu'elle est branchée, l'interface USB de la carte (son DAPLink) reste alimentée, et débrancher le câble seul ne la remet pas à zéro. Le bouton **Reset** ne suffit pas non plus : il redémarre le microcontrôleur de la carte, pas son interface USB. La même procédure sert à relire le fichier de la page [DAPLINK_FLASH](../reference/exemples/daplink-flash.md).

### Mise à jour du DAPLink

Si le DAPLink de la carte (le programme de son interface USB) est plus ancien que celui retenu par le wiki, un encart propose de le mettre à jour, avec les mêmes étapes que [dans le Codespace](./codespace.md#mettre-à-jour-le-daplink-depuis-la-page). Cette mise à jour peut attendre : **Plus tard** masque l'encart jusqu'au rechargement de la page, et l'exemple est envoyé tout de même.

## Voir aussi

- La même page [en MicroPython](../../micropython/outils/essayer-sur-la-carte.md).
- [Éditeurs et outils](./index.md) : écrire ses propres croquis et les envoyer sur la carte.
- [Dépannage](../../preparer/depannage.md) : les autres problèmes, classés par symptôme.
