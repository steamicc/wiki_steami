---
title: Préparer une série de cartes
sidebar_position: 2
description: Mettre à niveau plusieurs cartes STeaMi à la suite depuis l'éditeur python.steami.cc (DAPLink, pile radio, MicroPython, code de révision, pilotes des V1a et V1b), avec un récapitulatif de la série.
---

import TOCInline from '@theme/TOCInline';

# Préparer une série de cartes

L'éditeur en ligne [STeaMi Python](../micropython/outils/steami-python/index.md) a un écran **Préparer les cartes** pour remettre à niveau les cartes d'une classe, l'une après l'autre, avant une séance. Pour chaque carte branchée, il vérifie puis met à jour, dans cet ordre :

1. le **DAPLink**, l'interface USB de la carte (voir [Mettre à jour l'interface USB](./mettre-a-jour-daplink.md)) ;
2. la **pile radio** Bluetooth du STM32WB55 (voir [Pile radio Bluetooth](./pile-radio/index.md)) ;
3. **MicroPython**, le firmware qui exécute les programmes Python ;
4. le **code de révision** des cartes V1c, qui permet aux programmes de reconnaître la carte sans interroger ses capteurs (voir [Codes de révision usine](../../hardware/revisions.md#codes-de-révision-usine)) ;
5. les **pilotes** des capteurs propres aux cartes V1a et V1b, que MicroPython ne contient pas (voir [Pilotes V1a et V1b](#pilotes-v1a-et-v1b)).

Les versions installées sont celles que suit l'éditeur. Un récapitulatif garde, pour chaque carte, son numéro de série, ses versions avant et après, et le résultat.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Avant de commencer

- Utiliser **Chrome** ou **Edge** : l'écran parle à la carte par WebUSB, que les autres navigateurs n'ont pas. Sous Linux, la [règle udev](./linux-udev.md) doit être installée.
- La préparation **efface le programme et les fichiers** de chaque carte dont la pile radio ou MicroPython doit être installé. Copier avant les fichiers à garder.
- Le nom de la carte et ses étalonnages sont conservés (voir [Code de révision](#code-de-révision)).
- Le DAPLink ne peut pas se mettre à jour depuis le navigateur : quand il est trop ancien, l'écran donne des étapes à faire à la main, avec le bouton **Reset** de la carte.

## Ouvrir l'écran

L'écran est à l'adresse [python.steami.cc/#preparer](https://python.steami.cc/#preparer). L'éditeur y mène aussi : quand le DAPLink de la carte connectée est à mettre à jour, ou que sa pile radio est à installer, une ligne sous le code le signale, avec le lien **Préparer la carte**. Le DAPLink est lu dès la connexion ; la pile radio, au premier programme lancé sur la carte. Cette ligne ne bloque rien : le programme peut toujours être essayé.

![Éditeur STeaMi Python, carte connectée : sous le code, la ligne « Le DAPLink de cette carte est à mettre à jour. » suivie du lien « Préparer la carte » et du bouton « Fermer le message »](/img/software/preparer-cartes-00-editeur-avertissement.webp)

Le projet ouvert dans l'éditeur n'est pas touché : le lien **Retour à l'éditeur**, en haut à droite, le retrouve tel qu'il était.

## Préparer les cartes une par une

1. Cliquer sur **Commencer la série**. C'est la seule confirmation avant les installations : les cartes suivantes sont préparées sans autre question.

   ![Écran « Préparer les cartes » avant la série : texte qui rappelle l'ordre DAPLink, pile radio, MicroPython, code de révision, pilotes V1a et V1b, avertissement sur l'effacement du programme et des fichiers, bouton « Commencer la série »](/img/software/preparer-cartes-01-depart.webp)

2. Choisir la carte dans la fenêtre du navigateur. L'écran lit les versions de la carte, puis installe ce qui manque. Pendant une installation, un bandeau le rappelle : **ne pas débrancher la carte, ne pas appuyer sur Reset, ne pas fermer la page**. Fermer l'onglet à ce moment demande une confirmation.

   ![Carte en cours de préparation : DAPLink et pile radio à jour, MicroPython « installation en cours… », révision et pilotes V1a/V1b « à vérifier », bandeau « Installation en cours : ne pas débrancher la carte, ne pas appuyer sur Reset, ne pas fermer la page. », et récapitulatif avec la carte « en cours »](/img/software/preparer-cartes-02-installation-micropython.webp)

3. Quand la carte est prête, l'écran l'écrit en vert et l'ajoute au récapitulatif. Une carte déjà à jour est prête sans être effacée.

   ![Carte prête : DAPLink et pile radio à jour, MicroPython installé, révision « écrite (131) », pilotes V1a/V1b « sans objet », boutons « Connecter une carte » et « Déconnecter », message « Carte prête. » puis « Débrancher la carte, brancher la suivante, puis cliquer sur « Connecter une carte ». », et récapitulatif avec la carte « prête »](/img/software/preparer-cartes-03-prete.webp)

4. Débrancher la carte, brancher la suivante, puis cliquer sur **Connecter une carte**. Le navigateur demande de choisir chaque nouvelle carte.

Entre deux cartes, le bouton **Déconnecter** libère la carte sans la débrancher, par exemple pour l'utiliser avec mpremote ou dans un autre onglet. Son résultat reste dans le récapitulatif, et **Connecter une carte** continue la série. Le bouton n'apparaît que si une carte est connectée et qu'aucune préparation n'est en cours.

Le compteur du récapitulatif donne le nombre de cartes et de cartes prêtes. Une carte qui demande une intervention est marquée dans la colonne **Résultat** (voir [Cas particuliers](#cas-particuliers)), et la série continue avec la suivante.

![Récapitulatif d'une série de trois cartes : une « prête », dont MicroPython et le code de révision ont été installés, une « prête (carte V1a ou V1b sans code de révision) », dont les pilotes ont été installés, et une « à mettre de côté : DapLink-EasyFlash (FUS 1.1.0 trop ancien) » ; compteur « 3 cartes · 2 prêtes »](/img/software/preparer-cartes-04-serie.webp)

## Le récapitulatif

Le récapitulatif a une ligne par carte : numéro de série, versions du DAPLink, de la pile radio et de MicroPython, code de révision et pilotes V1a/V1b (avant → après, ou « inchangée »), et résultat. Il reste dans le navigateur, même si la page est rechargée, jusqu'à **Nouvelle série**, qui l'efface après confirmation.

- **Copier** le place dans le presse-papiers, une carte par ligne.
- **Télécharger en CSV** l'enregistre dans le fichier `preparation-cartes.csv`, pour un tableur.

## Cas particuliers

### DAPLink à mettre à jour

Quand le DAPLink de la carte n'est pas celui que suit l'éditeur, rien d'autre n'est fait sur la carte, ni pile radio, ni MicroPython, ni code de révision, ni pilotes, tant qu'il n'est pas mis à jour : il n'y a pas de bouton pour passer cette étape. L'écran affiche les étapes de la mise à jour, les mêmes que sur la page [Mettre à jour l'interface USB](./mettre-a-jour-daplink.md) : télécharger le firmware, redémarrer la carte sur le lecteur **MAINTENANCE**, y copier le fichier. Une fois le lecteur de la carte revenu, cliquer sur **Reconnecter la carte** et choisir la même carte : la préparation reprend.

![Carte au DAPLink ancien : ligne DAPLink « à mettre à jour », pile radio, MicroPython, révision et pilotes V1a/V1b « en attente du DAPLink », étapes numérotées de la mise à jour avec le lien « Télécharger le firmware », recours START_BL.ACT, bouton « Reconnecter la carte » ; en haut, « Retour à l'éditeur » grisé et « Finir la carte en cours avant de revenir à l'éditeur. »](/img/software/preparer-cartes-06-daplink.webp)

Brancher une autre carte à la place laisse la première « inachevée : DAPLink » dans le récapitulatif. La rebrancher plus tard reprend sa préparation là où elle s'était arrêtée.

### Pile radio à installer

Quand la pile radio manque, ou n'est pas la pile **BLE HCI Layer** que suit l'éditeur, l'écran l'installe : il écrit sur la carte un programme qui pilote l'installation, efface l'ancienne pile, écrit la nouvelle, puis attend que le FUS, le programme de STMicroelectronics qui installe les piles, ait fini. Sur une V1c, elle a duré un peu moins de deux minutes, dont une minute d'attente du FUS, décomptée à l'écran. Une pile plus récente que celle que suit l'éditeur est aussi remplacée, sans question. MicroPython est ensuite réinstallé, car l'installation de la pile efface le programme de la carte. La page [Pile radio Bluetooth](./pile-radio/index.md) détaille ce déroulement et ses messages.

![Installation de la pile radio sur une V1c : en haut, « Installation de la pile radio… » ; DAPLink à jour, pile radio « installation en cours… (1.20.0) », MicroPython « à jour », révision et pilotes V1a/V1b « à vérifier », bandeau « Installation en cours : ne pas débrancher la carte, ne pas appuyer sur Reset, ne pas fermer la page. Encore 55 s avant la relecture de la pile radio. », récapitulatif avec la carte « en cours »](/img/software/preparer-cartes-07-pile-radio.webp)

### Carte à mettre de côté

L'écran n'installe pas la pile radio quand le FUS de la carte est trop ancien ou d'une version qu'il ne sait pas traiter. La carte est alors marquée « à mettre de côté » dans le récapitulatif, sans que la pile radio ait été effacée :

- FUS trop ancien (0.5, 1.0 ou 1.1) : « à mettre de côté : DapLink-EasyFlash ». Installer la pile avec DapLink-EasyFlash, qui met d'abord le FUS à jour (voir [Pile radio Bluetooth](./pile-radio/easyflash.md)), puis repasser la carte dans l'écran.
- FUS d'une autre version, ou illisible : « à mettre de côté : FUS … non pris en charge », son traitement reste à définir (voir les [limites de la vérification](./pile-radio/bouton-du-wiki.md#limites)).

### Code de révision

L'écran écrit le code `131` dans la [zone de configuration](../micropython/explorer/fichiers/configuration.md) d'une **V1c** qui n'en a pas. Il la reconnaît à son capteur BME280. Les autres réglages de la zone, comme le nom de la carte et les étalonnages, sont conservés.

Dans les autres cas, rien n'est écrit. Une note à côté du résultat dit pourquoi, et la carte reste **prête** :

| Note                                                                      | Explication                                                                                                            |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| « carte V1a ou V1b sans code de révision »                                | les capteurs ne permettent pas de distinguer ces deux versions                                                         |
| « code de révision … contraire aux capteurs »                             | le code enregistré ne correspond pas aux capteurs trouvés                                                              |
| « code de révision … inconnu »                                            | le code ne figure pas dans la liste des [codes de révision usine](../../hardware/revisions.md#codes-de-révision-usine) |
| « … aucun capteur ne répond »                                             | la version de la carte ne peut pas être vérifiée                                                                       |
| « zone de configuration illisible », « pleine », « non lue »              | le code ne peut pas être ajouté sans risque pour les réglages de la carte                                              |
| « DAPLink sans zone de configuration »                                    | le DAPLink de la carte n'a pas d'emplacement pour ce code                                                              |
| « … ce navigateur ne peut pas garder une copie des réglages de la carte » | quitter la navigation privée ou libérer de la place, puis choisir **Recommencer**                                      |

Pendant l'écriture, une copie des réglages est gardée dans le navigateur. Si la carte est débranchée à ce moment, elle est marquée « inachevée : code de révision » : la rebrancher sur **le même ordinateur**, dans le même navigateur, et reprendre sa préparation. Ses réglages sont alors remis en place, même après **Nouvelle série**.

### Pilotes V1a et V1b

Les capteurs WSEN-HIDS, WSEN-PADS et APDS-9960 n'existent que sur les V1a et V1b. Leurs pilotes (`wsen_hids`, `wsen_pads` et `apds9960`) ne sont pas dans le firmware MicroPython : l'écran les télécharge et les copie dans `/flash/lib` quand il reconnaît une V1a ou une V1b.

- « installés » : les pilotes viennent d'être copiés ; « à jour » : ils étaient déjà sur la carte.
- « sans objet » : la carte est une V1c, qui n'en a pas besoin.
- « échec » : la copie n'a pas abouti, par exemple faute de connexion à Internet. Le résultat de la carte est alors « échec : pilotes V1a/V1b non installés », suivi de la raison. Cliquer sur **Connecter une carte** et choisir la même carte pour reprendre sa préparation.

### Carte déjà préparée

Une carte déjà **prête** dans le récapitulatif, reconnue à son numéro de série, est signalée : ses lignes donnent l'état noté lors de sa préparation, sans relire la carte. **Laisser telle quelle** la garde comme elle est ; **Recommencer** la relit et refait sa préparation. Une carte qui y figure avec un autre résultat (inachevée, à mettre de côté, échec) n'est pas signalée : sa préparation reprend directement, avec la mention « Cette carte est déjà dans le récapitulatif ».

![Carte déjà dans le récapitulatif : les cinq lignes « à jour lors de la préparation », message « La carte … est déjà préparée : recommencer sa préparation ? » avec les boutons « Recommencer » et « Laisser telle quelle »](/img/software/preparer-cartes-05-deja-preparee.webp)

### Carte qui n'est pas une STeaMi

Une carte qui n'est pas une STeaMi, reconnue à son numéro de série, est refusée : rien n'est fait sur elle, et elle n'entre pas dans le récapitulatif.

![Carte refusée : « Carte non STeaMi : rien n'a été fait, et elle n'entre pas dans la série. », récapitulatif vide](/img/software/preparer-cartes-08-non-steami.webp)

### Quitter l'écran pendant une préparation

Tant qu'une carte est en cours de préparation, **Retour à l'éditeur** est grisé, avec la mention « Finir la carte en cours avant de revenir à l'éditeur. ». En dehors d'une installation, par exemple pendant les étapes du DAPLink, quitter quand même l'écran (par l'historique du navigateur) demande une confirmation, et la carte devient « inachevée » dans le récapitulatif (« inachevée : DAPLink » pendant les étapes du DAPLink). Pendant une installation de la pile radio, de MicroPython ou des pilotes, ou l'écriture du code de révision, l'écran ne se quitte pas.

## Voir aussi

- [Calibrer une série de cartes](./calibrer-cartes.md) : l'étape suivante, quand la classe compare ses mesures
