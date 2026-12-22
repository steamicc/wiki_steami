---
title: Premier essai pas à pas
sidebar_label: Premier essai pas à pas
sidebar_position: 2
---

# Premier essai pas à pas

Ce guide montre, écran par écran, comment envoyer un exemple sur la carte depuis le wiki et lire ce qu'il affiche. Il prend pour exemple le premier croquis de la page [Température, humidité, pression](../explorer/environnement.md) : la carte y mesure la température, l'humidité et la pression une fois par seconde. C'est le même exemple que le premier essai [en MicroPython](../../micropython/demarrer/premier-essai.md) et [en blocs](../../blocs/demarrer/premier-essai.md). Le même parcours vaut pour tous les exemples. Compter cinq minutes.

## Ce qu'il faut

- une carte STeaMi ;
- un câble USB qui transporte les données (certains câbles ne servent qu'à la charge) ;
- un ordinateur avec **Chrome** ou **Edge**. Avec un autre navigateur, voir [Sans Chrome ni Edge](#sans-chrome-ni-edge).

Rien à installer : l'exemple est déjà compilé.

## 1. Brancher la carte

Brancher le câble USB sur le connecteur de la carte, en haut de la partie ronde sur la photo, puis sur l'ordinateur. La carte s'allume, et un lecteur nommé **STEAMI** apparaît sur l'ordinateur : il n'y a pas besoin de l'ouvrir.

![Carte STeaMi V1c vue de dessus, partie ronde en haut et connecteur doré en bas, branchée en USB : le câble arrive en haut de la partie ronde ; à droite de l'écran, le petit capteur de température BME280 (U14) est entouré](/img/software/carte-v1c-branchee.jpg)

Le capteur de température de la V1c, le BME280 (repère U14 du schéma), est le petit boîtier carré métallique à droite de l'écran, entre les repères U12 et U15. Il mesure aussi l'humidité et la pression. Sur une V1a ou une V1b, ces mesures viennent d'autres composants (WSEN-HIDS et WSEN-PADS), et le programme marche de la même façon.

## 2. Lancer l'essai

Ouvrir la page [Température, humidité, pression](../explorer/environnement.md). Le premier croquis est celui de la section **Mesurer la température, l'humidité et la pression**. Au-dessus de son code, l'encadré montre le bouton **Essayer sur la carte** et l'état de la carte, « Carte : déconnectée ».

![Encadré du croquis de la température : bouton orange « Essayer sur la carte » et état « Carte : déconnectée » au-dessus du code](/img/software/arduino/essayer-exemple-01-connecter.webp)

Cliquer sur **Essayer sur la carte**. La première fois, le navigateur ouvre une fenêtre qui liste les cartes branchées. Cliquer sur **STeaMi CMSIS-DAP**, puis sur **Connexion**.

![Fenêtre du navigateur « wiki.steami.cc souhaite se connecter » : la liste contient STeaMi CMSIS-DAP, avec les boutons Annuler et Connexion](/img/software/arduino/essayer-exemple-02-choix-carte.webp)

La carte n'est choisie qu'une fois : ensuite, même après un rechargement de la page, la carte déjà autorisée est reprise sans la fenêtre de choix, tant qu'elle est la seule STeaMi autorisée qui est branchée. Pour essayer une autre carte, débrancher d'abord celle-ci : sinon, **Essayer sur la carte** remplacerait le programme de la carte reprise. Une fois la carte connectée, un bouton **Déconnecter** apparaît à côté de **Essayer sur la carte**.

Si le DAPLink de la carte (son firmware d'interface USB) est plus ancien que celui retenu par le wiki, un encart sous la barre de commandes propose de le mettre à jour, avec les mêmes étapes que [dans le Codespace](../outils/codespace.md#mettre-à-jour-le-daplink-depuis-la-page) ; cette mise à jour peut attendre : **Plus tard** masque l'encart jusqu'au rechargement de la page, et le téléversement de l'exemple se lance tout de même.

À droite de la barre de commandes de chaque exemple, une pastille de couleur et son libellé indiquent l'état de la carte : « Carte : déconnectée » (pastille creuse) avant la connexion, « Carte : connexion… » (pastille grise) tant que la fenêtre de choix est ouverte et que la page se connecte, puis « Carte : connectée ». Le voyant « Réception série » s'allume brièvement chaque fois que la carte envoie des données ; son libellé passe de « en attente » à « données reçues » dès les premières données. Ce voyant n'apparaît que dans un seul encadré : celui dont le programme tourne, ou, avant le premier téléversement, celui qui a servi à connecter la carte.

## 3. Téléversement de l'exemple

Une fois la carte connectée, le téléversement démarre aussitôt. Le message « Téléversement en cours… » s'affiche et les boutons restent grisés pendant l'envoi, qui dure moins de dix secondes. Dans chaque encadré, l'état passe à « Carte : téléversement ». Dans l'encadré choisi, une barre de progression apparaît. Pendant les premières secondes, la carte se prépare (téléchargement de l'exemple, effacement de la mémoire) : la barre défile sans valeur, avec le texte « Préparation de la carte… ». Dès que l'écriture du programme commence, un pourcentage la remplace ; la barre disparaît à la fin de l'envoi, qu'il ait réussi ou non.

![Encadré du croquis de la température pendant l'envoi : boutons Essayer sur la carte et Déconnecter grisés, état « Carte : téléversement », barre de progression à 42 % et message « Téléversement en cours… » au-dessus du code](/img/software/arduino/essayer-exemple-03-televersement.webp)

L'exemple remplace le programme qui était sur la carte, MicroPython compris : pour revenir à MicroPython, réinstaller son firmware (voir [Installation du firmware MicroPython](/docs/software/micropython/demarrer/installation)).

## 4. Lire la console

Quand « Programme téléversé. » apparaît, l'exemple tourne sur la carte. L'état devient « Carte : programme en cours » dans cet encadré, et reste « Carte : connectée » dans les autres. La console série s'ouvre sous le code. Cliquer sur **Voir la console** pour y accéder depuis les commandes. Elle affiche ce que le programme écrit : ici, une ligne de mesures chaque seconde. Le voyant « Réception série » clignote à chaque arrivée de données, au plus dix fois par seconde ; si le système demande de réduire les animations, il reste allumé.

![Encadré du croquis de la température après le téléversement : boutons Essayer sur la carte, Déconnecter et lien « Voir la console », état « Carte : programme en cours », voyant « Réception série : données reçues », message « Programme téléversé. », puis le code et la console avec des lignes « Température : 25.46 °C  Humidité : 26.11 %  Pression : 1016.19 hPa  Altitude : -23.79 m »](/img/software/arduino/essayer-exemple-04-console.webp)

La console défile toute seule pour montrer les dernières lignes. Pour relire les précédentes, il suffit de la faire remonter : elle reste alors en place, et reprend le défilement une fois redescendue tout en bas.

L'écran de la carte ne change pas : ce croquis ne s'en sert pas, et il garde l'image laissée par le programme précédent.

## 5. Essayer un autre exemple

Les autres exemples de la page se téléversent directement avec leur bouton **Essayer sur la carte**, sans reconnecter la carte. La console de l'exemple précédent disparaît, et celle du nouvel exemple s'ouvre sous lui.

En quittant les pages d'exemples, la carte est libérée au bout d'une seconde environ. Pour la libérer tout de suite, cliquer sur **Déconnecter**, grisé pendant un téléversement pour ne pas l'interrompre : le bouton **Déconnecter** disparaît et l'état repasse à « Carte : déconnectée ». Une fois la carte libérée, un [Codespace](../outils/codespace.md) ou l'[Arduino IDE](../outils/arduino-ide.md) peut s'en servir, sans fermer l'onglet du wiki. Pour essayer de nouveau un exemple, cliquer sur **Essayer sur la carte** : la carte déjà autorisée est reprise directement si elle est la seule STeaMi autorisée qui est branchée, sinon la fenêtre de l'étape 2 s'ouvre pour la choisir.

## En cas d'erreur

Si la connexion ou l'envoi échoue, un message en rouge s'affiche, le plus souvent avec ce qu'il faut faire, et un lien **Télécharger le .bin** apparaît dessous. Par exemple, après avoir fermé la fenêtre de choix sans sélectionner la carte :

![Encadré de l'exemple après une connexion annulée : message « Aucune carte choisie. », puis le lien « Télécharger le .bin » et la consigne « Glisser ce fichier sur le lecteur STEAMI de la carte. » au-dessus du code](/img/software/arduino/essayer-exemple-05-erreur.webp)

Le fichier téléchargé est le même programme : le glisser sur le lecteur **STEAMI**, comme décrit dans [Glisser le fichier sur le lecteur STEAMI](../outils/codespace.md#autre-méthode--glisser-le-fichier-sur-le-lecteur-steami). C'est la solution quand l'USB est bloqué sur un poste géré, ou sous Linux sans règle `udev` pour la carte (voir [Envoyer le programme sur la carte](../outils/codespace.md#5-envoyer-le-programme-sur-la-carte)).

Quand la connexion ou l'envoi échoue en cours de route sur une erreur de la bibliothèque de téléversement, le message demande de débrancher le câble USB et, s'il y en a une, la batterie, d'attendre quelques secondes, puis de rebrancher et de réessayer. Les autres messages (carte débranchée, carte utilisée par un autre programme) ne parlent pas de la batterie, mais le conseil vaut pour tout échec en cours de route. La batterie compte : tant qu'elle est branchée, l'interface USB de la carte (son DAPLink) reste alimentée, et débrancher le câble seul ne la remet pas à zéro. Le bouton Reset ne suffit pas non plus : il redémarre le microcontrôleur de la carte, pas son interface USB. La même procédure sert à relire le fichier de la page [DAPLINK_FLASH](../reference/exemples/daplink-flash.md).

## Sans Chrome ni Edge

Firefox et Safari ne savent pas parler à la carte par USB. Le bouton est alors remplacé par le lien **Télécharger le .bin** :

![Encadré de l'exemple dans un navigateur sans WebUSB : seulement le lien « Télécharger le .bin » et la consigne « Glisser ce fichier sur le lecteur STEAMI de la carte. » au-dessus du code](/img/software/arduino/essayer-exemple-06-sans-webusb.webp)

Glisser le fichier sur le lecteur **STEAMI** : la carte redémarre et exécute l'exemple. La page ne peut pas afficher la console dans ce cas : pour lire ce qu'écrit l'exemple, ouvrir le moniteur série de l'Arduino IDE à 115200 bauds.

## Voir aussi

- La même page [en MicroPython](../../micropython/demarrer/premier-essai.md) et [en blocs](../../blocs/demarrer/premier-essai.md).
