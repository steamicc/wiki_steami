---
title: Le bouton Essayer sur la carte
sidebar_position: 5
description: Ce que fait le bouton Essayer sur la carte des programmes MicroPython du wiki, ce qu'il laisse sur la carte, et que faire quand il ne marche pas.
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore jacdac -->

# Le bouton Essayer sur la carte

Le bouton **Essayer sur la carte** lance un programme du wiki sur la carte, depuis le navigateur. Cette page explique ce qu'il fait et comment le dépanner. Pour s'en servir une première fois, suivre plutôt le [Premier essai pas à pas](../demarrer/premier-essai.md).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Où trouver le bouton

Le bouton apparaît au-dessus des programmes MicroPython complets, qui peuvent tourner seuls :

- les exemples de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) repris dans le wiki, par exemple ceux des pages [Exemples à essayer](../reference/exemples/index.md) ;
- les programmes de [Réaliser un projet](../projets/index.md), qui viennent du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), avec leurs modules d'aide, sauf la démo à menus, trop grosse ;
- les programmes des modules [Jacdac](../parcours/jacdac/index.md), du même dépôt, avec la bibliothèque `jacdac` que le bouton installe ;
- les programmes écrits directement dans une page et marqués comme exécutables par ses auteurs.

Les extraits de code (quelques lignes qui ne tournent pas seules), les sessions du REPL (lignes qui commencent par `>>>`) et les commandes à taper dans un terminal n'ont pas de bouton.

## La connexion à la carte

La carte n'est choisie qu'une fois dans la fenêtre du navigateur. Ensuite, même après un rechargement de la page, la carte déjà autorisée est reprise sans cette fenêtre, tant qu'elle est la seule STeaMi autorisée qui est branchée. Pour essayer une autre carte, débrancher d'abord celle-ci.

La connexion redémarre la carte : le programme qu'elle exécutait, par exemple son `main.py`, repart de zéro, puis le wiki l'interrompt. Le wiki vérifie ensuite l'interface USB de la carte (le DAPLink), puis sa version de MicroPython.

Le wiki affiche le code d'une version précise de la bibliothèque MicroPython STeaMi, celle du firmware qu'il propose d'installer. Une carte qui a cette version, ou une plus récente, lance le programme tout de suite. Sinon, un encart propose d'installer MicroPython (voir [Installer MicroPython, si la carte le demande](../demarrer/premier-essai.md#3-installer-micropython-si-la-carte-le-demande)). Cette installation efface toute la mémoire flash de la carte. Seule la [pile radio Bluetooth](../../preparer/pile-radio/index.md) reste en place.

Lancer un autre programme de la page arrête celui qui tourne. Le bouton **Déconnecter** libère la carte, pour que STeaMi Python, Thonny ou `mpremote` puisse s'en servir.

## Taper une commande

Une fois le programme terminé ou arrêté, la ligne `>>>` sous la console envoie des commandes à la carte, qui répond aussitôt. C'est le **REPL**, la console interactive de MicroPython.

![Encadré d'un programme terminé : le code, la console avec sa sortie et, dessous, la ligne >>> « Taper une commande, par exemple 20 + 22, puis Entrée »](/img/software/micropython/essayer-micropython-09-commande.webp)

```text
>>> 20 + 22
42
>>> prenom = 'Camille'
>>> len(prenom)
7
```

- **Entrée** envoie la commande. **↑** et **↓** retrouvent les précédentes.
- Une ligne finie par `:` ouvre un bloc : écrire la suite, puis une ligne vide pour l'envoyer.
- Au début d'une ligne, **Retour arrière** recule d'un niveau de décalage, par exemple pour écrire `else:`.
- **Interrompre**, ou Ctrl+C, arrête une commande trop longue.

Quand le programme s'est terminé seul ou sur une erreur, ses variables sont encore là : taper leur nom donne leur valeur. **Arrêter** et **Interrompre** remettent la mémoire de la carte à zéro.

## Voir les courbes et télécharger les mesures {#courbes}

Quand un programme affiche des nombres, **Courbes** apparaît sous la console dès la deuxième mesure. Cliquer dessus pour voir un graphique par grandeur. **Télécharger (CSV)** enregistre toutes ces mesures dans un fichier qu'un tableur en français ouvre directement.

![Encadré du programme du ressort, avec des mesures simulées : la console remplie de lignes comme 4000;309, la ligne >>>, puis Courbes, déplié : le graphique distance_mm, une oscillation qui s'amortit, et le bouton Télécharger (CSV)](/img/software/micropython/essayer-micropython-10-courbes.webp)

La page [Les courbes](./steami-python/courbes.md#ce-que-le-programme-doit-afficher) dit quelles lignes sont tracées. Les commandes tapées dans la ligne `>>>` ne le sont pas.

La carte simulée du bouton **Simuler** a les mêmes courbes, sous le texte du programme.

Lancer un autre programme, ou quitter la page, efface les mesures : les télécharger avant.

## Un programme lancé sans être enregistré

Le programme tourne dans la mémoire vive (RAM) de la carte, sans être enregistré : il disparaît quand la carte redémarre. Le `main.py` de la carte et les fichiers qu'elle contient ne sont pas touchés : au prochain démarrage, la carte exécute de nouveau son propre `main.py`.

Certains programmes ont besoin de fichiers annexes, par exemple un module d'aide (`servo.py`, `show_lines.py`…) placé à côté de leur `main.py`. Ces fichiers sont écrits dans un disque en RAM (`/ram`), jamais dans la mémoire flash de la carte : ils disparaissent avec le programme.

Les bibliothèques absentes du firmware font exception. Le bouton les installe la première fois dans le dossier `/flash/lib` de la carte, où elles restent pour les essais suivants :

- **les pilotes `jacdac_…`**, pour les programmes Jacdac (voir [Installer les pilotes des modules](../parcours/jacdac/index.md#installer)) ;
- **les pilotes des V1a et V1b** (`apds9960`, `wsen_hids`, `wsen_pads`), sur ces cartes seulement.

**Arrêter** interrompt le programme et redémarre MicroPython sans exécuter le `main.py` de la carte : l'essai suivant part de zéro. Le premier programme lancé après une connexion part aussi de zéro, même si la carte exécutait autre chose avant. Si la carte ne répond plus, appuyer sur le bouton **Reset** de la carte, puis réessayer.

Pour qu'un programme reste sur la carte et démarre seul à chaque mise sous tension, l'ouvrir dans STeaMi Python et cliquer sur [Envoyer](./steami-python/carte.md#envoyer-sur-la-carte), ou l'enregistrer sur la carte sous le nom `main.py`, avec [Thonny](./thonny/premiers-pas.md#6-installer-le-programme-pour-quil-démarre-seul) ou [mpremote](./mpremote/commandes.md#copier).

## Programmes qui modifient la carte

Quelques exemples modifient la carte de façon durable, par exemple en écrivant dans sa zone de configuration (voir [Exemples qui modifient la carte](../reference/exemples/index.md#exemples-qui-modifient-la-carte)). Pour eux, le clic ouvre d'abord un encart qui dit ce qui sera modifié. Le programme n'est lancé qu'après **Lancer quand même**. **Annuler** l'abandonne sans rien envoyer à la carte.

![Encadré avec encart de confirmation au-dessus du code : « Ce programme modifie la carte de façon durable. », « Ajoute dix lignes au fichier /flash/mesures.csv », puis les boutons « Lancer quand même » et « Annuler »](/img/software/micropython/essayer-micropython-07-confirmation.webp)

## Quand le programme s'arrête sur une erreur

Une erreur Python arrête le programme. Le message « Le programme s'est arrêté sur une erreur : lire le message dans la console. » s'affiche, et la console montre le message d'erreur (_traceback_) en rouge, sous les lignes écrites par le programme avant l'erreur.

![Encadré d'un programme d'essai qui affiche temperatur au lieu de temperature : message d'erreur au-dessus du code, puis sous le code la console affiche « avant l'erreur », suivie en rouge du traceback et de « NameError: name 'temperatur' isn't defined » ; dessous, la ligne >>>, puis l'explication « Ligne 3 : Nom inconnu : temperatur » avec un conseil](/img/software/micropython/essayer-micropython-08-erreur.webp)

Sous la ligne `>>>`, un encadré explique l'erreur en français : la ligne du programme où elle s'est produite, ce qui ne va pas et ce qu'il faut vérifier. Dans le message d'origine, `File "<stdin>", line 3` donne ce même numéro de ligne. Une commande tapée dans la ligne `>>>` est expliquée de la même façon.

## Sans Chrome ni Edge

Avec un navigateur qui ne sait pas parler à la carte par USB (Firefox, Safari), le bouton **Essayer sur la carte** est remplacé par un renvoi vers [Thonny](./thonny/index.md) et [mpremote](./mpremote/index.md) : copier le programme dans Thonny, ou l'enregistrer dans un fichier et le lancer avec `mpremote run`. Le lien **Ouvrir dans Vittascience** reste disponible, sauf sous les programmes Jacdac (voir [Ouvrir dans Vittascience](./vittascience/ouvrir-du-wiki.md)).

Le lien **Ouvrir dans STeaMi Python** ouvre le programme dans un nouvel onglet, dans [cet éditeur en ligne](./steami-python/exemples.md), avec ou sans WebUSB.

## Dépannage

### La carte n'apparaît pas dans la fenêtre de connexion

Vérifier que le câble USB transporte les données (certains câbles ne servent qu'à la charge), puis débrancher et rebrancher la carte, au besoin sur un autre port. Le lecteur **STEAMI** doit apparaître sur l'ordinateur.

### Accès à la carte refusé

Le message « Accès à la carte refusé par le système » apparaît après le choix de la carte :

- sous Linux, il manque sans doute la règle `udev` qui donne au navigateur l'accès à l'interface du DAPLink : la procédure est décrite sur la page [Linux : accès à la carte](../../preparer/linux-udev.md) ;
- sinon, un autre onglet ou un autre programme utilise la carte (un autre onglet du wiki, un Codespace) : le fermer, puis réessayer.

### La carte ne répond pas

Si un autre outil utilise déjà la carte (Thonny, `mpremote`) ou si un programme en cours ignore l'interruption (Ctrl-C), MicroPython ne répond pas au wiki. Le wiki redémarre alors la carte une fois (à la connexion, c'est déjà fait) et lui laisse quelques secondes pour démarrer, en renvoyant l'interruption :

- si MicroPython répond, le programme est lancé ;
- si MicroPython démarre sans répondre, le wiki signale que la carte est occupée, sans proposer d'installation ;
- avec un DAPLink trop ancien, ce redémarrage n'est pas possible : l'encart d'installation peut alors apparaître même si MicroPython est installé, et il le rappelle (« Si MicroPython est déjà installé… »).

Quand la carte est signalée occupée, ou quand l'encart d'installation apparaît alors que MicroPython est déjà installé, ne pas installer : fermer l'outil, ou appuyer sur **Reset**, puis réessayer.

### La carte est déjà utilisée par un autre onglet

Une seule page à la fois peut se connecter à la carte. Cliquer sur **Déconnecter** dans l'autre onglet, ou le fermer, puis réessayer.

### La carte a été déconnectée

La carte a été débranchée, ou elle a redémarré sur son lecteur **MAINTENANCE** (mise à jour du DAPLink). La rebrancher si besoin, puis cliquer de nouveau sur **Essayer sur la carte** : si la fenêtre de connexion s'ouvre, choisir la carte une nouvelle fois.

### Mise à jour du DAPLink

Si le DAPLink de la carte (son interface USB) est plus ancien que la version retenue par le wiki, un encart propose de le mettre à jour. Cette mise à jour n'est pas obligatoire : dans cet encart, **Plus tard** le masque jusqu'au rechargement de la page, et le programme est lancé.

Le DAPLink ne peut pas se mettre à jour lui-même : **Mettre à jour…** affiche les étapes à suivre à la main, celles de la page [Interface USB (DAPLink)](../../preparer/mettre-a-jour-daplink.md#mise-à-jour-du-firmware). Dès le débranchement de la carte, la page indique que la carte a été déconnectée : c'est normal, les étapes restent affichées. Une fois la carte revenue, cliquer de nouveau sur **Essayer sur la carte**. Le bouton **Plus tard** sous les étapes les masque jusqu'au rechargement de la page, sans lancer le programme.

### En dernier recours

Si le bouton ne fonctionne toujours pas, lancer le programme avec [Thonny](./thonny/index.md) ou [mpremote](./mpremote/index.md) : ils passent par le port série de la carte, sans WebUSB.

## Voir aussi

- La même page [en Arduino](../../arduino/outils/essayer-sur-la-carte.md).
- [Éditeurs et outils](./index.md) : écrire ses propres programmes et les enregistrer sur la carte.
- [Dépannage](../../preparer/depannage.md) : les autres problèmes, classés par symptôme.
