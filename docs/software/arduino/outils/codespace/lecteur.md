---
title: 'Envoyer le programme sans Chrome ni Edge'
sidebar_position: 4
description: 'Télécharger le programme compilé, puis le copier sur le lecteur USB de la carte.'
---

# Envoyer le programme sans Chrome ni Edge

Cette méthode convient à tous les navigateurs, à un poste où l'accès à l'USB est bloqué, ou à Linux sans [règle udev](../../../preparer/linux-udev.md). Compiler d'abord le programme : le fichier `firmware.bin` apparaît dans le dossier `.steami`.

1. Dans l'explorateur du Codespace, déplier le dossier `.steami`, faire un clic droit sur `firmware.bin` et choisir **Télécharger…** (**Download…** en anglais).

   ![Menu contextuel du fichier .steami/firmware.bin dans l'explorateur de VS Code, avec l'entrée « Télécharger… » en surbrillance](/img/software/arduino/codespace-11-telecharger-firmware.webp)

2. Brancher la carte : elle apparaît comme un lecteur nommé **STEAMI**, qui contient seulement `STEAMI.HTM` et `DETAILS.TXT`.

   ![Gestionnaire de fichiers montrant le lecteur STEAMI avec les deux fichiers STEAMI.HTM et DETAILS.TXT](/img/software/arduino/codespace-12-lecteur-steami.webp)

3. Glisser `firmware.bin` (dans le dossier des téléchargements du navigateur) sur ce lecteur. Une fois la copie terminée, la carte redémarre toute seule.

   ![Lecteur STEAMI après la copie : le fichier firmware.bin est présent à côté de STEAMI.HTM et DETAILS.TXT](/img/software/arduino/codespace-13-firmware-copie.webp)

Cette méthode n'ouvre pas de console : pour lire ce que le programme écrit avec `Serial.print()`, il faut la [page Téléverser](./televerser.md).
