---
title: Pile radio Bluetooth
sidebar_position: 5
---

import TOCInline from '@theme/TOCInline';
import easyflash from '@site/easyflash.json';

export const easyflashTag = `https://github.com/steamicc/DapLink-EasyFlash/releases/tag/${easyflash.release}`;

# Pile radio Bluetooth

Le STM32WB55 a deux cœurs. Le programme (Arduino, MicroPython…) tourne sur le premier. La radio Bluetooth est pilotée par le second, qui exécute une **pile radio** fournie par STMicroelectronics. Cette pile s'installe à part, une seule fois : téléverser un programme ou changer de firmware ne l'efface pas.

Sans pile radio, le Bluetooth ne démarre pas. En Arduino, `BLE.begin()` (bibliothèque STM32duinoBLE) renvoie `0`. Le reste de la carte fonctionne normalement.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Quelle pile choisir

Installer la pile **BLE HCI Layer**. C'est celle que demande la bibliothèque [STM32duinoBLE](https://github.com/stm32duino/STM32duinoBLE), et elle fonctionne aussi avec le Bluetooth de MicroPython.

DapLink-EasyFlash v1.3 propose par défaut **BLE HCI Layer extended** : ne pas la choisir. Elle n'a pas été essayée sur la STeaMi. Les versions v1.4.0 et suivantes présélectionnent **BLE HCI Layer**.

## Vérifier la pile installée

En MicroPython, `stm.rfcore_fw_version()` donne la version du FUS, le programme de ST qui installe les piles, et celle de la pile radio :

```python run
import stm

print(stm.rfcore_fw_version(0))  # FUS, par exemple (1, 2, 0, 0, 0)
print(stm.rfcore_fw_version(1))  # pile radio, par exemple (1, 20, 0, 0, 2)
```

Une pile radio en `(0, 0, 0, 0, 0)` signifie qu'aucune pile n'est installée.

## Depuis le wiki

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

### Condition : le DAPLink du wiki

L'installation exige que la carte ait le DAPLink proposé par le wiki, car une installation interrompue avec un autre DAPLink peut laisser la carte sans pile radio. Sinon, la question ne propose pas **Installer la pile radio** : elle propose **Mettre à jour le DAPLink…**, qui guide la mise à jour pas à pas, puis il suffit de cliquer de nouveau sur **Vérifier la pile radio**. Un DAPLink d'origine, dont la version ne se lit pas, compte comme non conforme. **Plus tard** ferme la question : la vérification a eu lieu, l'installation est reportée, et l'encart qui propose la mise à jour du DAPLink dans les encadrés de la page ne revient plus jusqu'au rechargement.

### Limites

Le bouton n'installe que la pile BLE HCI Layer 1.20.0. Pour une autre pile (Full, extended, Thread, Zigbee…), passer par [DapLink-EasyFlash](#installer-la-pile). Une pile d'un autre type que BLE HCI Layer 1.20.0 est remplacée par celle-ci, mais seulement après confirmation dans la seconde question.

Le bouton ne met **jamais** le FUS à jour : il n'installe la pile qu'avec un FUS 1.2, ou un FUS 1.x plus récent. Pour tout autre FUS, il n'installe rien et n'efface pas la pile radio. Son message dépend du FUS lu, d'après le code de DapLink-EasyFlash v1.4.1 ([`stackfile_config.rs`](https://github.com/steamicc/DapLink-EasyFlash/blob/v1.4.1/src/stackfile_config.rs)) :

| FUS lu par le bouton                     | Message du bouton                                                                                                                                                                                                                     |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.5, 1.0 ou 1.1                          | Le FUS est trop ancien pour le bouton : installer la pile avec [DapLink-EasyFlash](#installer-la-pile), qui met d'abord le FUS à jour vers la version 1.2.0                                                                           |
| 2.x                                      | Le FUS est plus récent que celui que le bouton sait traiter. DapLink-EasyFlash v1.4.1 le refuse aussi, et renvoie vers STM32CubeProgrammer par USB, que le wiki ne décrit pas : mettre la carte de côté, son traitement est à définir |
| Autre (0.0.0, autre 0.x, 3.x et au-delà) | Le FUS n'est pas reconnu, et DapLink-EasyFlash v1.4.1 le refuse aussi : mettre la carte de côté, son traitement est à définir                                                                                                         |

Mettre la carte de côté est aussi ce que demande l'étape [Mise à jour du FUS](/docs/manufacturing/preparation/fus#résultat-attendu) pour un FUS 2.x.

Le bouton n'installe rien non plus, et renvoie vers DapLink-EasyFlash, quand la pile radio est arrêtée et ne redémarre pas.

Si l'installation échoue, ou si la pile relue n'est pas celle attendue ou manque, le bouton le signale et renvoie aussi vers DapLink-EasyFlash. Si cela survient après l'effacement de l'ancienne pile, la carte peut se retrouver sans pile radio.

Si le FUS ne répond pas à la commande d'installation, le bouton attend quand même la minute prévue, puis relit la pile : la pile relue dit si l'installation a réussi.

Si le programme de lecture ne répond plus pendant cette relecture, la pile radio peut rester arrêtée : cliquer de nouveau sur **Vérifier la pile radio** pour la relancer.

Si la carte est débranchée avant l'effacement de l'ancienne pile, rien n'est installé : la rebrancher, puis cliquer de nouveau sur **Vérifier la pile radio**.

Dans tous les cas, le programme de la carte a été remplacé : téléverser l'exemple pour l'essayer.

## Installer la pile

Ce chemin reste valable pour une autre pile, pour un FUS 0.5, 1.0 ou 1.1, pour les cas où le bouton renvoie vers DapLink-EasyFlash, et pour une carte qui n'est pas branchée à un ordinateur avec Chrome ou Edge. Il ne l'est pas pour un FUS que la v1.4.1 refuse (voir [Limites](#limites) et la fin de cette section). La pile s'installe avec [DapLink-EasyFlash](https://github.com/steamicc/DapLink-EasyFlash), sous Linux ou Windows. Il suffit du câble USB : l'outil passe par le DAPLink de la carte, sans sonde externe.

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

D'après le code de la v1.4.1, la relecture par `VERSION` dure au plus une minute. Si le FUS indique alors la nouvelle pile installée mais pas démarrée, l'outil envoie de lui-même la commande `START` (ligne `the FUS reports the new stack but has not started it: sending START.`) et relit la version 30 s de plus. Sinon, le journal se termine par un message d'erreur qui indique que faire, en général recommencer l'installation.

Avec la v1.4.0 et les versions antérieures, la dernière ligne, `Wireless stack is now flashed !` (sans numéro de version), s'affiche dès que le FUS a accepté la commande d'installation, avant la fin de l'installation. Attendre alors encore une minute avant de débrancher la carte ou de lui envoyer un nouveau programme.

L'outil installe d'abord son programme d'installation sur le premier cœur. Il met à jour vers la version 1.2.0 un FUS 0.5, 1.0 ou 1.1, puis efface l'ancienne pile et installe la nouvelle. Une mise à jour du FUS ne peut pas être annulée. Un FUS 2.x est refusé : d'après le code de l'outil, la v1.4.1 s'arrête alors avant d'effacer la pile radio (le programme du premier cœur a déjà été remplacé par celui de l'outil), indique que la pile de la carte n'a pas été touchée et renvoie vers STM32CubeProgrammer par USB. Un FUS 1.2 passe directement à la pile. Tout autre FUS (0.0.0, autre 0.x, 1.3 et plus, 3.x et au-delà) est refusé aussi, avec le message `Unknown FUS version v… (0x…). Abort.` (voir [Mise à jour du FUS](/docs/manufacturing/preparation/fus#déroulement)).

La procédure a été vérifiée sur une V1c avec DapLink-EasyFlash v1.3 : pile BLE HCI Layer v1.20.0, FUS 1.2.0. Ensuite, `BLE.begin()` renvoie `1`, et un scan Bluetooth en MicroPython voit les appareils voisins. Avec la v1.4.1, sur trois installations, le Bluetooth a marché juste après `Wireless stack v1.20.0 is now flashed !`, sans autre action, en MicroPython comme en Arduino, et encore après un reset.

## Autres outils

L'outil WebUSB [webusb-wireless-stack](https://github.com/steamicc/steami-tools/tree/main/webusb-wireless-stack) du dépôt steami-tools installe aussi le FUS et une pile radio depuis Chrome ou Edge. Il propose d'autres piles (BLE Stack full ou light, Thread, Zigbee, piles combinées), qui n'ont pas été essayées avec les bibliothèques Arduino et MicroPython de la STeaMi : pour le Bluetooth, préférer BLE HCI Layer, avec le bouton du wiki ou avec DapLink-EasyFlash.
