---
title: Ce que l'écran installe
sidebar_position: 2
description: "Les cinq vérifications de l'écran Préparer les cartes : DAPLink, pile radio, MicroPython, code de révision et pilotes des V1a et V1b."
---

# Ce que l'écran installe

Pour chaque carte branchée, l'écran **Préparer les cartes** vérifie puis met à jour, dans cet ordre :

1. le **DAPLink**, l'interface USB de la carte (voir [Mettre à jour l'interface USB](../mettre-a-jour-daplink.md)) ;
2. la **pile radio** Bluetooth du STM32WB55 (voir [Pile radio Bluetooth](../pile-radio/index.md)) ;
3. **MicroPython**, le firmware qui exécute les programmes Python ;
4. le **code de révision** des cartes V1c, qui permet aux programmes de reconnaître la carte sans interroger ses capteurs (voir [Codes de révision usine](../../../hardware/revisions.md#codes-de-révision-usine)) ;
5. les **pilotes** des capteurs propres aux cartes V1a et V1b, que MicroPython ne contient pas (voir [Pilotes V1a et V1b](#pilotes-v1a-et-v1b)).

Les versions installées sont celles que suit l'éditeur.

## Depuis l'éditeur

Quand le DAPLink de la carte connectée est à mettre à jour, ou que sa pile radio est à installer, une ligne sous le code le signale, avec le lien **Préparer la carte**. Le DAPLink est lu dès la connexion ; la pile radio, au premier programme lancé sur la carte. Cette ligne ne bloque rien : le programme peut toujours être essayé.

![Éditeur STeaMi Python, carte connectée : sous le code, la ligne « Le DAPLink de cette carte est à mettre à jour. » suivie du lien « Préparer la carte » et du bouton « Fermer le message »](/img/software/preparer-cartes-00-editeur-avertissement.webp)

Le projet ouvert dans l'éditeur n'est pas touché : le lien **Retour à l'éditeur**, en haut à droite, le retrouve tel qu'il était.

## Pile radio à installer

Quand la pile radio manque, ou n'est pas la pile **BLE HCI Layer** que suit l'éditeur, l'écran l'installe : il écrit sur la carte un programme qui pilote l'installation, efface l'ancienne pile, écrit la nouvelle, puis attend que le FUS, le programme de STMicroelectronics qui installe les piles, ait fini. Sur une V1c, elle a duré un peu moins de deux minutes, dont une minute d'attente du FUS, décomptée à l'écran. Une pile plus récente que celle que suit l'éditeur est aussi remplacée, sans question. MicroPython est ensuite réinstallé, car l'installation de la pile efface le programme de la carte. La page [Avec le bouton du wiki](../pile-radio/bouton-du-wiki.md) détaille ce déroulement et ses messages.

![Installation de la pile radio sur une V1c : en haut, « Installation de la pile radio… » ; DAPLink à jour, pile radio « installation en cours… (1.20.0) », MicroPython « à jour », révision et pilotes V1a/V1b « à vérifier », bandeau « Installation en cours : ne pas débrancher la carte, ne pas appuyer sur Reset, ne pas fermer la page. Encore 55 s avant la relecture de la pile radio. », récapitulatif avec la carte « en cours »](/img/software/preparer-cartes-07-pile-radio.webp)

## Code de révision

L'écran écrit le code `131` dans la [zone de configuration](../../micropython/explorer/fichiers/configuration.md) d'une **V1c** qui n'en a pas. Il la reconnaît à son capteur BME280. Les autres réglages de la zone, comme le nom de la carte et les étalonnages, sont conservés.

Dans les autres cas, rien n'est écrit. Une note à côté du résultat dit pourquoi, et la carte reste **prête** :

| Note                                                                      | Explication                                                                                                               |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| « carte V1a ou V1b sans code de révision »                                | les capteurs ne permettent pas de distinguer ces deux versions                                                            |
| « code de révision … contraire aux capteurs »                             | le code enregistré ne correspond pas aux capteurs trouvés                                                                 |
| « code de révision … inconnu »                                            | le code ne figure pas dans la liste des [codes de révision usine](../../../hardware/revisions.md#codes-de-révision-usine) |
| « … aucun capteur ne répond »                                             | la version de la carte ne peut pas être vérifiée                                                                          |
| « zone de configuration illisible », « pleine », « non lue »              | le code ne peut pas être ajouté sans risque pour les réglages de la carte                                                 |
| « DAPLink sans zone de configuration »                                    | le DAPLink de la carte n'a pas d'emplacement pour ce code                                                                 |
| « … ce navigateur ne peut pas garder une copie des réglages de la carte » | quitter la navigation privée ou libérer de la place, puis choisir **Recommencer**                                         |

Pendant l'écriture, une copie des réglages est gardée dans le navigateur. Si la carte est débranchée à ce moment, elle est marquée « inachevée : code de révision » : la rebrancher sur **le même ordinateur**, dans le même navigateur, et reprendre sa préparation. Ses réglages sont alors remis en place, même après **Nouvelle série**.

## Pilotes V1a et V1b

Les capteurs WSEN-HIDS, WSEN-PADS et APDS-9960 n'existent que sur les V1a et V1b. Leurs pilotes (`wsen_hids`, `wsen_pads` et `apds9960`) ne sont pas dans le firmware MicroPython : l'écran les télécharge et les copie dans `/flash/lib` quand il reconnaît une V1a ou une V1b.

- « installés » : les pilotes viennent d'être copiés ; « à jour » : ils étaient déjà sur la carte.
- « sans objet » : la carte est une V1c, qui n'en a pas besoin.
- « échec » : la copie n'a pas abouti, par exemple faute de connexion à Internet. Le résultat de la carte est alors « échec : pilotes V1a/V1b non installés », suivi de la raison. Cliquer sur **Connecter une carte** et choisir la même carte pour reprendre sa préparation.
