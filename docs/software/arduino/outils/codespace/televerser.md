---
title: 'Envoyer le programme avec la page Téléverser'
sidebar_position: 3
description: 'Téléverser le programme compilé depuis Chrome ou Edge, lire la console série et voir les modules Jacdac branchés.'
---

# Envoyer le programme avec la page Téléverser

<!-- cspell:ignore jacdac -->

La page **Téléverser** envoie le programme à la carte par USB et affiche ce qu'il écrit. Elle demande **Chrome** ou **Edge**. Avec un autre navigateur, ou si l'établissement bloque l'accès à l'USB, [copier le fichier sur la carte](./lecteur.md). Sous Linux, installer d'abord la [règle udev](../../../preparer/linux-udev.md).

1. Dans le terminal, lancer :

   ```bash
   steami-televerser
   ```

   La commande démarre un petit serveur et affiche les deux méthodes, avec l'adresse de la page Téléverser :

   ```text
   Deux façons d'envoyer le programme sur la carte :

     Méthode 1 : la page Téléverser
       Ouvrez cette adresse dans un onglet de Chrome ou d'Edge :
       https://<nom-du-codespace>-8080.app.github.dev/

     Méthode 2 : le glisser-déposer
       Clic droit sur .steami/firmware.bin → Download,
       puis glissez le fichier sur le lecteur STEAMI.
   ```

   On peut aussi ouvrir l'onglet **Ports** du panneau du bas, repérer la ligne du port **8080** (processus `steami_serveur.py`) et cliquer sur l'icône en forme de globe, **Ouvrir dans un navigateur**.

   ![Onglet Ports de VS Code : la ligne du port 8080 avec le processus steami_serveur.py et l'icône « Ouvrir dans un navigateur »](/img/software/arduino/codespace-06-onglet-ports.webp)

2. La page Téléverser doit s'ouvrir **dans un onglet de Chrome ou d'Edge**. Son bandeau indique le dernier programme compilé, sa taille et l'heure de compilation.

   ![Page Téléverser avant la connexion : « Programme prêt : src, 17 Ko », état « Carte non connectée », bouton jaune Connecter la carte, boutons Téléverser, Redémarrer la carte et Déconnecter grisés, console série vide avec son bouton Effacer la console, et section Modules Jacdac repliée](/img/software/arduino/codespace-14-page-prete.webp)

3. Brancher la carte en USB, puis cliquer sur **Connecter la carte**. Chrome ouvre une fenêtre : choisir **STeaMi CMSIS-DAP** et cliquer sur **Connexion**. Si un encart propose une mise à jour du DAPLink, voir [Mettre à jour le DAPLink depuis la page](./depannage.md#mettre-à-jour-le-daplink-depuis-la-page) ; on peut aussi cliquer sur **Plus tard** et continuer.

   ![Fenêtre de Chrome « … souhaite se connecter » (adresse floutée) avec le périphérique STeaMi CMSIS-DAP dans la liste et les boutons Annuler et Connexion](/img/software/arduino/codespace-08-connecter-carte.webp)

4. Cliquer sur **Téléverser**. Une barre de progression avance, avec le message « Téléversement en cours… ».

   ![Page Téléverser pendant l'envoi : état « Carte connectée », boutons grisés, barre de progression jaune à environ 40 % et message « Téléversement en cours… »](/img/software/arduino/codespace-09-televersement-en-cours.webp)

5. Quand le message « Programme téléversé. » apparaît, la carte redémarre toute seule et exécute le nouveau programme. La **console série** affiche ce que le programme écrit avec `Serial.print()`. Avec `LIS2MDL/BasicReader`, ce sont les mesures du magnétomètre ; sur la capture ci-dessous, c'est le programme du modèle (`steami-compiler` sans argument), qui écrit `Bonjour STeaMi !`, puis un compteur.

   ![Page Téléverser à la fin de l'envoi : barre de progression pleine, message « Programme téléversé. » et console série affichant « Bonjour STeaMi ! » puis un compteur de 0 à 6](/img/software/arduino/codespace-10-programme-televerse.webp)

6. Pour relancer le programme depuis le début sans débrancher la carte, par exemple pour revoir ses premières lignes dans la console, cliquer sur **Redémarrer la carte**. Si la page répond que le DAPLink est trop ancien, voir [le dépannage](./depannage.md#le-bouton-redémarrer-la-carte-ne-fonctionne-pas).

## Voir les modules Jacdac branchés {#modules-jacdac}

Un croquis utilise des [modules Jacdac](../../parcours/jacdac/index.md) ? La page montre leurs valeurs en direct, pendant que le programme tourne : pratique pour vérifier un branchement sans rien ajouter au code.

1. Brancher les modules, puis téléverser un programme qui en utilise. `steami-exemples jacdac` liste des exemples à compiler.
2. En bas de la page, ouvrir la section **Modules Jacdac**.
3. Bouger un curseur, couvrir un capteur : son dessin suit, et sa valeur change. **Courbes** montre les trente dernières secondes.

   ![Section Modules Jacdac ouverte sur la vue Dessins : l'accéléromètre et le capteur de température affichent leurs valeurs en couleur ; capteur d'humidité, modules d'alimentation, vibreur, ruban de LED, servomoteurs et relais sont grisés, avec la mention « non utilisé par le programme »](/img/software/arduino/codespace-16-modules-jacdac.webp)

Le tableau ne montre que les valeurs que le programme lit. Avec un programme sans Jacdac, il l'indique, et il n'y a rien à voir. La page [Tableau de bord Jacdac](../../../preparer/tableau-de-bord-jacdac.md#fiches) explique chaque message.

:::tip[Refermer la section après usage]

Le tableau et la console se partagent le câble USB. Refermer la section laisse toute la place à la console.

:::

## La console série {#console}

La vitesse de la console est de 115200 bauds, comme dans tous les exemples STeaMi.

**Un problème ?** Voir le [Dépannage](./depannage.md).
