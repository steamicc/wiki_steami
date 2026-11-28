---
title: Premier essai pas à pas
sidebar_label: Premier essai pas à pas
sidebar_position: 1
---

# Premier essai pas à pas

Ce guide montre, écran par écran, comment envoyer un exemple sur la carte depuis le wiki et lire ce qu'il affiche. Il prend pour exemple **BasicDistance**, le premier exemple de la page [VL53L1X](./exemples/vl53l1x) : la carte y mesure la distance de ce qui se trouve devant son capteur. Le même parcours vaut pour tous les exemples. Compter cinq minutes.

:::note

Les captures d'écran de cette page datent d'avant l'ajout des indicateurs d'activité (état de la carte, barre de progression, voyant de réception série) et du bouton **Déconnecter** : ils n'y figurent pas.

:::

## Ce qu'il faut

- une carte STeaMi ;
- un câble USB qui transporte les données (certains câbles ne servent qu'à la charge) ;
- un ordinateur avec **Chrome** ou **Edge**. Avec un autre navigateur, voir [Sans Chrome ni Edge](#sans-chrome-ni-edge).

Rien à installer : l'exemple est déjà compilé.

## 1. Brancher la carte

Brancher le câble USB sur le connecteur de la carte, à gauche de l'écran sur la photo, puis sur l'ordinateur. La carte s'allume, et un lecteur nommé **STEAMI** apparaît sur l'ordinateur : il n'y a pas besoin de l'ouvrir.

![Carte STeaMi V1c vue de dessus, branchée en USB : le câble arrive sur la gauche de la partie ronde ; en haut de la partie ronde, le petit capteur VL53L1X marqué U11 laisse voir une lueur rouge, son émetteur infrarouge vu par l'appareil photo](/img/software/arduino/essayer-exemple-00-carte.jpg)

Le capteur de distance VL53L1X est le petit boîtier noir à deux fenêtres marqué **U11**, sur le bord de la partie ronde. C'est devant lui qu'il faudra approcher la main. Sur la photo, prise avec une webcam, son émetteur infrarouge brille en rouge ; à l'œil nu, il reste invisible.

## 2. Connecter la carte

Ouvrir la page [Exemples VL53L1X](./exemples/vl53l1x) et descendre jusqu'à l'exemple **BasicDistance**. Sous son code, cliquer sur **Connecter la carte**.

![Encadré sous le code de l'exemple, avec le bouton orange « Connecter la carte »](/img/software/arduino/essayer-exemple-01-connecter.png)

Le navigateur ouvre une fenêtre qui liste les cartes branchées. Cliquer sur **STeaMi CMSIS-DAP**, puis sur **Connexion**.

![Fenêtre du navigateur « … souhaite se connecter » (ici pendant un essai en local) : la liste contient STeaMi CMSIS-DAP, avec les boutons Annuler et Connexion](/img/software/arduino/essayer-exemple-02-choix-carte.png)

Une fois la carte connectée, chaque bouton **Connecter la carte** de la page devient **Téléverser**, à côté d'un bouton **Déconnecter**. La carte n'est choisie qu'une fois : ensuite, même après un rechargement de la page, la carte déjà autorisée est reprise sans la fenêtre de choix, tant qu'elle est la seule STeaMi autorisée qui est branchée. Pour essayer une autre carte, débrancher d'abord celle-ci : sinon, **Téléverser** remplacerait le programme de la carte reprise.

Si le DAPLink de la carte (son firmware d'interface USB) est plus ancien que celui retenu par le wiki, un encart sous les boutons propose de le mettre à jour, avec les mêmes étapes que [dans le Codespace](./outils/codespace#mettre-à-jour-le-daplink-depuis-la-page) ; cette mise à jour peut attendre : **Plus tard** masque l'encart jusqu'au rechargement de la page, et **Téléverser** reste possible.

Sous les boutons de chaque exemple, une pastille de couleur et son libellé indiquent l'état de la carte : « Carte : déconnectée » (pastille creuse) avant la connexion, « Carte : connexion… » (pastille grise) tant que la fenêtre de choix est ouverte et que la page se connecte, puis « Carte : connectée ». Sous l'exemple qui a servi à connecter la carte, le message « Carte connectée. » s'affiche, et le voyant « Réception série » s'allume brièvement chaque fois que la carte envoie des données ; son libellé passe de « en attente » à « données reçues » dès les premières données. Ce voyant n'apparaît que sous un seul exemple : celui dont le programme tourne, ou, avant le premier téléversement, celui qui a servi à connecter la carte.

## 3. Téléverser l'exemple

Cliquer sur **Téléverser**. Le message « Téléversement en cours… » s'affiche et les boutons restent grisés pendant l'envoi, qui dure moins de dix secondes. Sous chaque exemple, l'état passe à « Carte : téléversement ». Sous l'exemple choisi, une barre de progression apparaît. Pendant les premières secondes, la carte se prépare (téléchargement de l'exemple, effacement de la mémoire) : la barre défile sans valeur, avec le texte « Préparation de la carte… ». Dès que l'écriture du programme commence, un pourcentage la remplace ; la barre disparaît à la fin de l'envoi, qu'il ait réussi ou non.

![Encadré de l'exemple pendant l'envoi : bouton Téléverser grisé et message « Téléversement en cours… »](/img/software/arduino/essayer-exemple-03-televersement.png)

L'exemple remplace le programme qui était sur la carte, MicroPython compris : pour revenir à MicroPython, réinstaller son firmware (voir [Installation du firmware MicroPython](/docs/software/micropython/installation)).

## 4. Lire la console

Quand « Programme téléversé. » apparaît, l'exemple tourne sur la carte. L'état devient « Carte : programme en cours » sous cet exemple, et reste « Carte : connectée » sous les autres. La console série s'ouvre sous le bouton et affiche ce que le programme écrit : ici, une distance environ cinq fois par seconde. Le voyant « Réception série » clignote à chaque arrivée de données, au plus dix fois par seconde ; si le système demande de réduire les animations, il reste allumé.

![Console sous l'exemple BasicDistance après le message « Programme téléversé. » : une suite de lignes « Distance: 104 mm », « Distance: 105 mm », « Distance: 106 mm »…](/img/software/arduino/essayer-exemple-04-console.png)

Approcher la main du capteur, puis l'éloigner : la distance suit. La console défile toute seule pour montrer les dernières lignes. Pour relire les précédentes, il suffit de la faire remonter : elle reste alors en place, et reprend le défilement une fois redescendue tout en bas.

L'écran de la carte ne change pas : les exemples VL53L1X ne s'en servent pas, et il garde l'image laissée par le programme précédent.

## 5. Essayer un autre exemple

Les autres exemples de la page se téléversent directement avec leur bouton **Téléverser**, sans reconnecter la carte. La console de l'exemple précédent disparaît, et celle du nouvel exemple s'ouvre sous lui.

En quittant les pages d'exemples, la carte est libérée au bout d'une seconde environ. Pour la libérer tout de suite, cliquer sur **Déconnecter**, grisé pendant un téléversement pour ne pas l'interrompre : chaque bouton de la page redevient **Connecter la carte**, et l'état « Carte : déconnectée ». Une fois la carte libérée, un [Codespace](./outils/codespace) ou l'[Arduino IDE](./outils/arduino-ide) peut s'en servir, sans fermer l'onglet du wiki. Pour essayer de nouveau un exemple, cliquer sur **Connecter la carte** : la carte déjà autorisée est reprise directement si elle est la seule STeaMi autorisée qui est branchée, sinon la fenêtre de l'étape 2 s'ouvre pour la choisir.

## En cas d'erreur

Si la connexion ou l'envoi échoue, un message en rouge s'affiche, le plus souvent avec ce qu'il faut faire, et un lien **Télécharger le .bin** apparaît dessous. Par exemple, après avoir fermé la fenêtre de choix sans sélectionner la carte :

![Encadré de l'exemple après une connexion annulée : message « Aucune carte choisie. », puis le lien « Télécharger le .bin » et la consigne « Glisser ce fichier sur le lecteur STEAMI de la carte. »](/img/software/arduino/essayer-exemple-05-erreur.png)

Le fichier téléchargé est le même programme : le glisser sur le lecteur **STEAMI**, comme décrit dans [Glisser le fichier sur le lecteur STEAMI](./outils/codespace#autre-méthode--glisser-le-fichier-sur-le-lecteur-steami). C'est la solution quand l'USB est bloqué sur un poste géré, ou sous Linux sans règle `udev` pour la carte (voir [Envoyer le programme sur la carte](./outils/codespace#5-envoyer-le-programme-sur-la-carte)).

Quand la connexion ou l'envoi échoue en cours de route sur une erreur de la bibliothèque de téléversement, le message demande de débrancher le câble USB et, s'il y en a une, la batterie, d'attendre quelques secondes, puis de rebrancher et de réessayer. Les autres messages (carte débranchée, carte utilisée par un autre programme) ne parlent pas de la batterie, mais le conseil vaut pour tout échec en cours de route. La batterie compte : tant qu'elle est branchée, l'interface USB de la carte (son DAPLink) reste alimentée, et débrancher le câble seul ne la remet pas à zéro. Le bouton Reset ne suffit pas non plus : il redémarre le microcontrôleur de la carte, pas son interface USB. La même procédure sert à relire le fichier de la page [DAPLINK_FLASH](./exemples/daplink-flash).

## Sans Chrome ni Edge

Firefox et Safari ne savent pas parler à la carte par USB. Le bouton est alors remplacé par le lien **Télécharger le .bin** :

![Encadré de l'exemple dans un navigateur sans WebUSB : seulement le lien « Télécharger le .bin » et la consigne « Glisser ce fichier sur le lecteur STEAMI de la carte. »](/img/software/arduino/essayer-exemple-06-sans-webusb.png)

Glisser le fichier sur le lecteur **STEAMI** : la carte redémarre et exécute l'exemple. La page ne peut pas afficher la console dans ce cas : pour lire ce qu'écrit l'exemple, ouvrir le moniteur série de l'Arduino IDE à 115200 bauds.
