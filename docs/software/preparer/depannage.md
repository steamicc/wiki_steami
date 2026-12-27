---
title: Dépannage
sidebar_position: 1
description: Les problèmes courants avec la carte STeaMi, classés par symptôme, avec leur cause probable et la page qui donne la solution.
---

import TOCInline from '@theme/TOCInline';

# Dépannage

Cette page part de ce qui s'affiche ou de ce qui ne se passe pas, et renvoie vers la page qui explique la solution. Les messages entre guillemets sont ceux que montrent le wiki, la page **Téléverser** du Codespace ou les outils.

![Cinq questions, dans l'ordre, avec la partie de la page à lire. Le lecteur STEAMI n'apparaît pas : Brancher la carte. Le navigateur ne se connecte pas : Se connecter depuis le navigateur. Une mise à jour bloque : Mettre à jour l'interface USB. L'écran ou la radio se tait : Bluetooth et écran. Le programme s'arrête : Le programme.](/img/diagrams/accueil-depannage.svg)

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Brancher la carte

| Symptôme                                                                                | Cause probable                                            | Solution                                                                                                                                                  |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Le lecteur **STEAMI** n'apparaît pas sur l'ordinateur                                   | Câble qui ne transporte que la charge, ou mauvais contact | Changer de câble ou de port USB, puis rebrancher la carte                                                                                                 |
| La carte n'est pas proposée dans la fenêtre de connexion du navigateur                  | Même cause, ou navigateur sans WebUSB (ni Chrome ni Edge) | [La carte n'apparaît pas dans la fenêtre de connexion](../micropython/outils/essayer-sur-la-carte.md#la-carte-napparaît-pas-dans-la-fenêtre-de-connexion) |
| Un fichier `FAIL.TXT` apparaît sur le lecteur après la copie d'un fichier `.hex`/`.bin` | La copie a échoué ; le fichier en donne la cause          | Recommencer la copie (voir [Firmware MicroPython](/docs/manufacturing/preparation/micropython#résultat-attendu))                                          |

## Se connecter depuis le navigateur

| Symptôme                                                                 | Cause probable                                                                   | Solution                                                                                                         |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| « Accès à la carte refusé par le système »                               | Sous Linux : règle udev absente. Ailleurs : carte ouverte par un autre programme | [Linux : accès à la carte](./linux-udev.md), sinon fermer l'autre programme                                      |
| « La carte est déjà utilisée par un autre onglet »                       | Une seule page à la fois peut se connecter à la carte                            | Cliquer sur **Déconnecter** dans l'autre onglet, ou le fermer                                                    |
| La carte ne répond pas, ou est signalée occupée                          | Thonny ou `mpremote` utilise la carte, ou le programme ignore Ctrl-C             | [La carte ne répond pas](../micropython/outils/essayer-sur-la-carte.md#la-carte-ne-répond-pas)                   |
| L'envoi d'un croquis Arduino s'arrête en cours de route                  | Interface USB bloquée                                                            | [L'envoi s'arrête en cours de route](../arduino/outils/essayer-sur-la-carte.md#lenvoi-sarrête-en-cours-de-route) |
| La page **Téléverser** reste blanche, ou affiche « WebUSB indisponible » | Navigateur sans WebUSB                                                           | [Dépannage du Codespace](../arduino/outils/codespace/depannage.md)                                               |
| `Error: unable to find CMSIS-DAP device` (PlatformIO, Linux)             | Règle udev absente                                                               | [Linux : accès à la carte](./linux-udev.md)                                                                      |

## Mettre à jour l'interface USB

| Symptôme                                                                             | Cause probable                                                      | Solution                                                                                                                                        |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Un encart propose de mettre à jour le DAPLink                                        | Le DAPLink de la carte est plus ancien que celui retenu par le wiki | [Mettre à jour l'interface USB](./mettre-a-jour-daplink.md#mise-à-jour-du-firmware)                                                             |
| « Cette carte ne sait pas redémarrer depuis la page : son DAPLink est trop ancien. » | DAPLink antérieur à la release 2026-11-25                           | [Mettre à jour l'interface USB](./mettre-a-jour-daplink.md#mise-à-jour-du-firmware)                                                             |
| Le lecteur **MAINTENANCE** n'apparaît pas                                            | Batterie branchée, qui garde la carte alimentée                     | Débrancher la batterie, ou créer le fichier `START_BL.ACT` (voir [Mise à jour du firmware](./mettre-a-jour-daplink.md#mise-à-jour-du-firmware)) |
| `START_BL.ACT` ne fait rien sous Windows                                             | Le fichier s'appelle en réalité `START_BL.ACT.txt`                  | Afficher les extensions et renommer le fichier (voir [Mise à jour du firmware](./mettre-a-jour-daplink.md#mise-à-jour-du-firmware))             |

## Bluetooth et écran

| Symptôme                                                            | Cause probable                                    | Solution                                                                                         |
| ------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Le Bluetooth ne démarre pas ; en Arduino, `BLE.begin()` renvoie `0` | Aucune pile radio sur le second cœur du STM32WB55 | [Vérifier la pile installée](./pile-radio/index.md#vérifier-la-pile-installée), puis l'installer |
| L'écran reste noir, la console affiche un code comme `E30`          | Release de la carte non reconnue                  | [Si l'écran ne démarre pas](../micropython/explorer/ecran/index.md#si-lécran-ne-démarre-pas)     |

## Le programme

| Symptôme                                     | Cause probable                  | Solution                                                                                                                              |
| -------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| « Le programme s'est arrêté sur une erreur » | Erreur Python dans le programme | [Quand le programme s'arrête sur une erreur](../micropython/outils/essayer-sur-la-carte.md#quand-le-programme-sarrête-sur-une-erreur) |
