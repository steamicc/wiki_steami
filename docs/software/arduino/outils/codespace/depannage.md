---
title: 'Dépannage du Codespace'
sidebar_position: 7
description: 'Page Téléverser blanche, carte introuvable, sauvegarde refusée, DAPLink trop ancien : les causes et les solutions.'
---

# Dépannage du Codespace

Partir du message affiché. Pour un problème de carte qui ne vient pas du Codespace, voir le [Dépannage](../../../preparer/depannage.md) général.

## La page Téléverser reste blanche, ou affiche « WebUSB indisponible »

Ouvrir l'adresse dans un onglet de **Chrome ou d'Edge**. Dans un autre navigateur, ou si WebUSB est désactivé sur le poste, passer à la [méthode du lecteur](./lecteur.md).

## « Commit impossible » avec `gpg: signing failed`

L'option **GPG verification** de GitHub Codespaces est activée sur le compte. Soit ajouter le dépôt aux dépôts de confiance (**Settings → Codespaces → GPG verification**), soit désactiver l'option, puis relancer `steami-sauver`.

## « Le push a échoué »

Le Codespace est probablement ouvert sur le modèle `steamicc/arduino-steami-starter` au lieu de **son propre** dépôt. Créer son dépôt avec **Use this template → Create a new repository** (voir [l'étape 1](./creer.md#créer-son-dépôt)), puis ouvrir un Codespace sur ce dépôt.

Si `git` écrit « rejected » ou « fetch first », le dépôt sur GitHub contient des changements que le Codespace n'a pas : lancer `git pull`, puis relancer `steami-sauver`. Dans tous les cas, le travail reste enregistré dans le Codespace.

## La carte n'est pas proposée dans la fenêtre de Chrome

Vérifier le câble (beaucoup de câbles ne transportent que la charge) et que la carte est bien branchée. Si le problème persiste, utiliser la méthode du lecteur.

## Le bouton Redémarrer la carte ne fonctionne pas

La page affiche « Cette carte ne sait pas redémarrer depuis la page : son DAPLink est trop ancien. » Le redémarrage depuis la page demande un DAPLink de la [release 2026-11-25](https://github.com/steamicc/DAPLink/releases/tag/2026-11-25) ou plus récent. En attendant, débrancher puis rebrancher la carte relance le programme.

La page Téléverser propose elle-même la mise à jour : voir [Mettre à jour le DAPLink depuis la page](./depannage.md#mettre-à-jour-le-daplink-depuis-la-page). Dans un Codespace plus ancien, qui ne la propose pas, la faire à la main :

1. Télécharger [stm32f103xb_steami32_if_crc.bin](https://github.com/steamicc/DAPLink/releases/latest/download/stm32f103xb_steami32_if_crc.bin) (dernière release du DAPLink).
2. Débrancher le câble USB de la carte, puis le rebrancher en maintenant le bouton **Reset** enfoncé : un lecteur **MAINTENANCE** apparaît à la place du lecteur de la carte (**STEAMI**). Relâcher alors le bouton. Si une batterie est branchée, la débrancher aussi : sinon la carte reste alimentée et le lecteur **MAINTENANCE** n'apparaît pas.
3. Copier le fichier téléchargé sur le lecteur **MAINTENANCE**, puis attendre que le lecteur de la carte revienne.

**Si le lecteur MAINTENANCE n'apparaît pas**, ou pour ne pas débrancher la batterie, créer un fichier vide nommé `START_BL.ACT` sur le lecteur de la carte (**STEAMI**) : la carte redémarre sur le lecteur **MAINTENANCE**. Vérifier le nom exact du fichier : quand Windows masque les extensions, un fichier créé avec **Nouveau → Document texte** s'appelle en réalité `START_BL.ACT.txt` et la carte l'ignore. Afficher les extensions (dans l'Explorateur de fichiers, menu **Affichage**, option **Extensions de noms de fichiers**), puis renommer le fichier en `START_BL.ACT`.

## Mettre à jour le DAPLink depuis la page

La page Téléverser vérifie à la connexion le DAPLink de la carte (son firmware d'interface USB). S'il est plus ancien que la release que connaît le Codespace, un encart l'annonce, par exemple « Une mise à jour du DAPLink de cette carte est disponible (release 2026-11-29.5). ». Cette mise à jour apporte entre autres le bouton **Redémarrer la carte**. Elle n'est jamais obligatoire : **Plus tard** masque l'encart jusqu'au rechargement de la page, et le téléversement reste possible.

Cliquer sur **Mettre à jour…** affiche les étapes :

1. Cliquer sur **Télécharger le firmware** : le fichier `stm32f103xb_steami32_if_crc.bin` arrive dans le dossier des téléchargements.
2. Débrancher le câble USB de la carte, puis le rebrancher en maintenant le bouton **Reset** enfoncé : un lecteur **MAINTENANCE** apparaît à la place du lecteur de la carte (**STEAMI**). Relâcher alors le bouton. Si une batterie est branchée, la débrancher aussi : sinon la carte reste alimentée et le lecteur **MAINTENANCE** n'apparaît pas. Dès le débranchement, la page indique que la carte a été débranchée ; l'encart reste affiché.
3. Copier le fichier téléchargé sur le lecteur **MAINTENANCE**, puis attendre que le lecteur de la carte revienne.
4. Cliquer sur **Connecter la carte** : si la mise à jour a réussi, l'encart disparaît.

Dans un Codespace plus ancien, la page propose plutôt à l'étape 2 de créer un fichier vide `START_BL.ACT` : cette méthode fonctionne aussi.

![Page Téléverser pendant la mise à jour, carte connectée : encart « Une mise à jour du DAPLink de cette carte est disponible » avec le bouton Plus tard, les quatre étapes (Télécharger le firmware, rebrancher le câble en maintenant le bouton Reset et débrancher aussi une batterie, copie sur MAINTENANCE, reconnexion) et le secours START_BL.ACT, aussi pour ne pas débrancher la batterie, suivi du lien « Plus d'aide sur le wiki »](/img/software/arduino/codespace-15-mise-a-jour-daplink.webp)

Cette mise à jour n'efface pas le programme de la carte. Si le lecteur **MAINTENANCE** n'apparaît pas, ou pour ne pas débrancher la batterie, créer un fichier vide nommé `START_BL.ACT` sur le lecteur de la carte (**STEAMI**) : la carte redémarre sur le lecteur **MAINTENANCE**. Voir aussi [le dépannage](./depannage.md#le-bouton-redémarrer-la-carte-ne-fonctionne-pas).
