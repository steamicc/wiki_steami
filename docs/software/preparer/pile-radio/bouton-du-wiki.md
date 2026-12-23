---
title: Avec le bouton du wiki
sidebar_position: 1
description: Vérifier la pile radio Bluetooth de la carte STeaMi et l'installer depuis le navigateur, avec le bouton des exemples Bluetooth en Arduino.
---

# Installer la pile radio avec le bouton du wiki

Au-dessus du code de chaque [exemple BLE Arduino](/docs/software/arduino/reference/exemples/ble), le bouton **Vérifier la pile radio** lit la pile installée sur la carte et, si besoin, installe la pile BLE HCI Layer 1.20.0, sans autre outil que le navigateur. Il apparaît sous la barre de commandes du bouton **Essayer sur la carte** (complété par **Déconnecter** une fois la carte connectée), dans un navigateur compatible WebUSB (Chrome ou Edge). Si la carte n'est pas encore connectée, le bouton la connecte à la volée après la première confirmation.

![Encadré d'un exemple BLE, carte déconnectée : bouton orange « Essayer sur la carte », état « Carte : déconnectée » et bouton « Vérifier la pile radio » au-dessus du code](/img/software/pile-radio-wiki-01-bouton.webp)

1. Cliquer sur **Vérifier la pile radio**. Une première question prévient que la vérification remplace le programme de la carte par un programme de lecture, et qu'elle efface toute la mémoire du programme : MicroPython et ses fichiers compris. La pile radio, elle, n'est pas touchée. Cliquer sur **Continuer**, ou sur **Annuler** pour ne rien changer.

   ![Première question au-dessus du code : la vérification remplace le programme de la carte par un programme de lecture et efface toute la mémoire du programme, la pile radio n'est pas touchée ; boutons « Continuer » et « Annuler »](/img/software/pile-radio-wiki-02-confirmation.webp)

2. Le bouton écrit le programme de lecture sur la carte, puis lit les versions du FUS et de la pile radio : une vingtaine de secondes en tout. Si la pile installée est celle du wiki, le message « La pile radio est à jour » s'affiche, et il reste à téléverser l'exemple. La console, sous le code, montre les réponses du programme de lecture (le lien **Voir la console** y mène depuis les commandes). Ces lignes servent au dépannage : seul le message au-dessus du code donne le résultat, même si une ligne contient le mot `error`.

   ![Fin de la vérification : lien « Voir la console » et message « La pile radio est à jour (BLE HCI Layer 1.20.0). Téléverser l'exemple pour l'essayer. » au-dessus du code, puis les réponses du programme de lecture dans la console sous le code](/img/software/pile-radio-wiki-03-a-jour.webp)

3. Si la pile manque, est plus ancienne ou est d'un autre type, une seconde question indique la pile trouvée et celle qui sera installée, en effaçant l'ancienne, s'il y en a une. Cliquer sur **Installer la pile radio** pour lancer l'installation, ou sur **Annuler**. **Annuler** n'installe rien et ne change pas la pile radio, mais le programme de lecture occupe encore la carte : téléverser l'exemple pour l'essayer.

   ![Seconde question au-dessus du code : la pile BLE HCI Layer 1.20.0 sera installée à la place de l'ancienne, qui sera effacée ; l'installation dure environ une minute et demie ; consigne de ne pas débrancher la carte, de ne pas appuyer sur Reset et de ne pas fermer la page ; boutons « Installer la pile radio » et « Annuler »](/img/software/pile-radio-wiki-04-proposition.webp)

   L'installation dure une minute et demie (94 secondes sur une V1c). Le bouton télécharge d'abord la nouvelle pile depuis le wiki et vérifie son empreinte : si elle ne correspond pas, rien n'est effacé. Il efface ensuite l'ancienne pile, écrit la nouvelle sur la carte (une barre de progression suit l'écriture), puis le FUS l'installe. Pendant tout ce temps, ne pas débrancher la carte, ne pas appuyer sur Reset et ne pas fermer la page.

   ![Écriture de la nouvelle pile : état « Carte : téléversement », barre de progression à 42 % et message « Écriture de la nouvelle pile radio sur la carte… » au-dessus du code](/img/software/pile-radio-wiki-05-ecriture.webp)

   Pendant que le FUS installe la pile, un décompte d'une minute indique le temps restant.

   ![Attente de la fin de l'installation : « Le FUS installe la pile radio. Pendant l'installation, ne pas débrancher la carte, ne pas appuyer sur Reset et ne pas fermer la page. », puis « Temps restant : 60 s » au-dessus du code, et réponse Upgrade dans la console sous le code](/img/software/pile-radio-wiki-06-attente.webp)

4. Une fois la pile relue, le bouton affiche qu'elle est installée. Cliquer ensuite sur **Essayer sur la carte** dans l’encadré de l’exemple : le programme de lecture occupe encore la carte, et l'exemple le remplace.

   ![Fin de l'installation : lien « Voir la console » et message « Pile radio BLE HCI Layer 1.20.0 installée. Téléverser l'exemple pour l'essayer. » au-dessus du code, puis les réponses du programme de lecture dans la console sous le code](/img/software/pile-radio-wiki-07-fin.webp)

Si la carte a déjà une pile plus récente que celle du wiki, la seconde question le signale et met en avant **Annuler** : le FUS peut refuser de revenir à une version plus ancienne.

## Condition : le DAPLink du wiki

L'installation exige que la carte ait le DAPLink proposé par le wiki, car une installation interrompue avec un autre DAPLink peut laisser la carte sans pile radio. Sinon, la question ne propose pas **Installer la pile radio** : elle propose **Mettre à jour le DAPLink…**, qui guide la mise à jour pas à pas, puis il suffit de cliquer de nouveau sur **Vérifier la pile radio**. Un DAPLink d'origine, dont la version ne se lit pas, compte comme non conforme. **Plus tard** ferme la question : la vérification a eu lieu, l'installation est reportée, et l'encart qui propose la mise à jour du DAPLink dans les encadrés de la page ne revient plus jusqu'au rechargement.

## Limites

Le bouton n'installe que la pile BLE HCI Layer 1.20.0. Pour une autre pile (Full, extended, Thread, Zigbee…), passer par [DapLink-EasyFlash](./easyflash.md). Une pile d'un autre type que BLE HCI Layer 1.20.0 est remplacée par celle-ci, mais seulement après confirmation dans la seconde question.

Le bouton ne met **jamais** le FUS à jour : il n'installe la pile qu'avec un FUS 1.2, ou un FUS 1.x plus récent. Pour tout autre FUS, il n'installe rien et n'efface pas la pile radio. Son message dépend du FUS lu, d'après le code de DapLink-EasyFlash v1.4.1 ([`stackfile_config.rs`](https://github.com/steamicc/DapLink-EasyFlash/blob/v1.4.1/src/stackfile_config.rs)) :

| FUS lu par le bouton                     | Message du bouton                                                                                                                                                                                                                     |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.5, 1.0 ou 1.1                          | Le FUS est trop ancien pour le bouton : installer la pile avec [DapLink-EasyFlash](./easyflash.md), qui met d'abord le FUS à jour vers la version 1.2.0                                                                               |
| 2.x                                      | Le FUS est plus récent que celui que le bouton sait traiter. DapLink-EasyFlash v1.4.1 le refuse aussi, et renvoie vers STM32CubeProgrammer par USB, que le wiki ne décrit pas : mettre la carte de côté, son traitement est à définir |
| Autre (0.0.0, autre 0.x, 3.x et au-delà) | Le FUS n'est pas reconnu, et DapLink-EasyFlash v1.4.1 le refuse aussi : mettre la carte de côté, son traitement est à définir                                                                                                         |

Mettre la carte de côté est aussi ce que demande l'étape [Mise à jour du FUS](/docs/manufacturing/preparation/fus#résultat-attendu) pour un FUS 2.x.

Le bouton n'installe rien non plus, et renvoie vers DapLink-EasyFlash, quand la pile radio est arrêtée et ne redémarre pas.

## En cas d'échec

Si l'installation échoue, ou si la pile relue n'est pas celle attendue ou manque, le bouton le signale et renvoie aussi vers DapLink-EasyFlash. Si cela survient après l'effacement de l'ancienne pile, la carte peut se retrouver sans pile radio.

Si le FUS ne répond pas à la commande d'installation, le bouton attend quand même la minute prévue, puis relit la pile : la pile relue dit si l'installation a réussi.

Si le programme de lecture ne répond plus pendant cette relecture, la pile radio peut rester arrêtée : cliquer de nouveau sur **Vérifier la pile radio** pour la relancer.

Si la carte est débranchée avant l'effacement de l'ancienne pile, rien n'est installé : la rebrancher, puis cliquer de nouveau sur **Vérifier la pile radio**.

Dans tous les cas, le programme de la carte a été remplacé : téléverser l'exemple pour l'essayer.

## Voir aussi

- [Avec DapLink-EasyFlash](./easyflash.md) : l'autre méthode, quand le bouton ne convient pas
- [Mettre à jour l'interface USB](../mettre-a-jour-daplink.md) : quand le DAPLink n'est pas à jour
