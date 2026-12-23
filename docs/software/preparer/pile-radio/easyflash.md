---
title: Avec DapLink-EasyFlash
sidebar_position: 2
description: Installer la pile radio Bluetooth de la carte STeaMi avec DapLink-EasyFlash, sous Linux ou Windows, et mettre à jour un FUS trop ancien.
---

import easyflash from '@site/easyflash.json';

export const easyflashTag = `https://github.com/steamicc/DapLink-EasyFlash/releases/tag/${easyflash.release}`;

# Installer la pile radio avec DapLink-EasyFlash

Ce chemin reste valable pour une autre pile, pour un FUS 0.5, 1.0 ou 1.1, pour les cas où le bouton renvoie vers DapLink-EasyFlash, et pour une carte qui n'est pas branchée à un ordinateur avec Chrome ou Edge. Il ne l'est pas pour un FUS que la v1.4.1 refuse (voir [Limites](./bouton-du-wiki.md#limites) et [Ce que fait l’outil](#ce-que-fait-loutil)). La pile s'installe avec [DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash), sous Linux ou Windows. Il suffit du câble USB : l'outil passe par le DAPLink de la carte, sans sonde externe.

1. Télécharger l'archive `xpack` de l'outil pour son système depuis les [releases](https://github.com/steamicc/DapLink-EasyFlash/releases). Prendre la dernière version, <a href={easyflashTag}>{easyflash.release}</a> : c'est la version recommandée. Les versions antérieures à la v1.3 n'installent pas de pile radio. L'archive contient OpenOCD. La v1.4.2 est la première dont l'archive Linux utilise son propre OpenOCD ([DapLink-EasyFlash#71](https://github.com/steamicc/DapLink-EasyFlash/pull/71)).

   Cette section décrit la v1.4.1 : les étapes, le journal et les durées ont été relevés avec elle.

2. Brancher la carte, puis lancer l'outil et ouvrir l'onglet **Wireless Stack**.
3. Choisir le port série de la carte : `/dev/ttyACM0` sous Linux, `COM…` sous Windows. Le bouton **Refresh** met la liste à jour.
4. Dans la liste **Wireless Stack**, vérifier que **BLE HCI Layer** est choisie. Les versions v1.4.0 et suivantes la présélectionnent. La v1.3 présélectionne la version extended : choisir alors **BLE HCI Layer**, juste en dessous.

   ![Onglet Wireless Stack de DapLink-EasyFlash v1.3, liste des piles ouverte : BLE HCI Layer extended est affichée par défaut, et la ligne BLE HCI Layer, juste en dessous, est surlignée](/img/software/pile-radio-01-choix-pile.webp)

   Avant de lancer l'installation, l'onglet doit afficher **BLE HCI Layer** et le port série de la carte :

   ![Onglet Wireless Stack prêt : Wireless Stack sur BLE HCI Layer, Serial port sur /dev/ttyACM0 - STeaMi CMSIS-DAP, avec les boutons Refresh et Start](/img/software/pile-radio-02-pret.webp)

5. Appuyer sur **Start**. Le journal s'affiche sous le bouton. Après `Send UPGRADE command`, l'outil attend environ 5 s, puis relit la version de la pile radio par la commande `VERSION`, qui n'arrête pas la pile. La ligne `[version] 5s  |  wireless stack v1.20.0 running` montre la pile en marche, et le journal se termine par `Wireless stack v1.20.0 is now flashed !` : l'installation est finie et la pile tourne, il n'y a plus rien à attendre ni à envoyer. Sur une V1c, de 36 à 43 s se sont écoulées entre le clic sur **Start** et cette ligne (trois installations), soit environ 40 s. Pendant ce temps, ne pas débrancher la carte et ne pas appuyer sur Reset.

   ![Fin du journal de DapLink-EasyFlash v1.4.1 : écriture de la pile vérifiée (Verified OK), commande UPGRADE envoyée, état FUS_STATE_IDLE sans erreur, vérification par VERSION au bout de 5 s, ligne « wireless stack v1.20.0 running », puis « Wireless stack v1.20.0 is now flashed ! »](/img/software/pile-radio-03-fin.webp)

   Plus haut dans le journal, sous `Delete current wireless stack`, un ou deux avertissements orange peuvent apparaître : `Delete attempt #1 failed. … Operation timed out`, parfois suivi du même avec `#2`. Ils n'empêchent pas l'installation : sur une V1c, ils sont apparus à chaque installation réussie (deux sur deux installations, un seul sur la troisième).

6. Téléverser ensuite un programme ou le firmware MicroPython : l'outil laisse sur la carte son propre programme d'installation.

## Ce que fait l'outil

D'après le code de la v1.4.1, la relecture par `VERSION` dure au plus une minute. Si le FUS indique alors la nouvelle pile installée mais pas démarrée, l'outil envoie de lui-même la commande `START` (ligne `the FUS reports the new stack but has not started it: sending START.`) et relit la version 30 s de plus. Sinon, le journal se termine par un message d'erreur qui indique que faire, en général recommencer l'installation.

Avec la v1.4.0 et les versions antérieures, la dernière ligne, `Wireless stack is now flashed !` (sans numéro de version), s'affiche dès que le FUS a accepté la commande d'installation, avant la fin de l'installation. Attendre alors encore une minute avant de débrancher la carte ou de lui envoyer un nouveau programme.

L'outil installe d'abord son programme d'installation sur le premier cœur. Il met à jour vers la version 1.2.0 un FUS 0.5, 1.0 ou 1.1, puis efface l'ancienne pile et installe la nouvelle. Une mise à jour du FUS ne peut pas être annulée. Un FUS 2.x est refusé : d'après le code de l'outil, la v1.4.1 s'arrête alors avant d'effacer la pile radio (le programme du premier cœur a déjà été remplacé par celui de l'outil), indique que la pile de la carte n'a pas été touchée et renvoie vers STM32CubeProgrammer par USB. Un FUS 1.2 passe directement à la pile. Tout autre FUS (0.0.0, autre 0.x, 1.3 et plus, 3.x et au-delà) est refusé aussi, avec le message `Unknown FUS version v… (0x…). Abort.` (voir [Mise à jour du FUS](/docs/manufacturing/preparation/fus#déroulement)).

La procédure a été vérifiée sur une V1c avec DapLink-EasyFlash v1.3 : pile BLE HCI Layer v1.20.0, FUS 1.2.0. Ensuite, `BLE.begin()` renvoie `1`, et un scan Bluetooth en MicroPython voit les appareils voisins. Avec la v1.4.1, sur trois installations, le Bluetooth a marché juste après `Wireless stack v1.20.0 is now flashed !`, sans autre action, en MicroPython comme en Arduino, et encore après un reset.

## Voir aussi

- [Avec le bouton du wiki](./bouton-du-wiki.md) : sans rien installer, avec Chrome ou Edge
- [Vérifier la pile installée](./index.md#vérifier-la-pile-installée)
