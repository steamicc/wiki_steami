---
title: Installation
sidebar_position: 1
description: Le site vittascience.steami.cc installe et met à jour MicroPython sur la carte STeaMi, sans autre logiciel.
---

# Installation

Rien n'est à installer sur l'ordinateur : le site fonctionne dans le navigateur. La carte, elle, doit avoir MicroPython, le programme qui exécute le code produit par les blocs. Le site s'en charge lui-même au premier téléversement.

Cette page concerne Vittascience. MakeCode n'a pas besoin de MicroPython : voir [Premier essai avec MakeCode](./makecode.md).

## Prérequis

- Chrome ou Edge sur ordinateur (Windows, macOS, Linux ou ChromeOS).
- Une carte STeaMi et un câble USB de données.
- Sous Linux, l'accès au port USB de la carte : voir [Linux : règles udev](../../preparer/linux-udev.md).

## Le premier téléversement

1. Ouvrir [vittascience.steami.cc](https://vittascience.steami.cc/steami/) et brancher la carte.
2. Cliquer sur **Téléverser**. Le navigateur demande quel appareil utiliser : choisir la carte STeaMi.
3. Si la carte n'a pas MicroPython, une fenêtre le propose :

   ![Fenêtre « Firmware MicroPython STeaMi » : cette carte ne semble pas avoir MicroPython installé, installer MicroPython v0.64.2 pour téléverser le programme, avec les boutons Installer MicroPython v0.64.2 et Annuler](/img/software/blocs/firmware-absent.webp)

4. Cliquer sur **Installer MicroPython**. Une barre de progression avance de 0 à 100 % pendant une trentaine de secondes : ne pas débrancher la carte ni fermer la page.
5. La carte redémarre, le site s'y reconnecte et envoie le programme. La console affiche « Programme python envoyé avec succès dans la carte ! ».

L'installation efface les fichiers enregistrés sur la carte. Le fichier du disque USB et la [zone de configuration](../explorer/fichiers/index.md) ne sont pas touchés : ils sont dans une autre mémoire.

## Mettre à jour MicroPython

À chaque connexion, le site lit la version de MicroPython de la carte. Si elle est plus ancienne que celle qu'il recommande, il le dit avant le téléversement :

![Fenêtre « Firmware MicroPython STeaMi » : cette carte utilise MicroPython v0.64.1, alors que la version v0.64.2 est recommandée, avec les boutons Installer MicroPython v0.64.2, Plus tard et Annuler](/img/software/blocs/firmware-obsolete.webp)

- **Installer MicroPython** met la carte à jour, puis envoie le programme.
- **Plus tard** envoie le programme sans mettre à jour. La question revient après un rechargement de la page.
- **Annuler** n'envoie rien.

La même installation est possible sans le site, par glisser-déposer d'un fichier sur le lecteur STEAMI : voir [Installation du firmware MicroPython](../../micropython/demarrer/installation.md).

## Vérifier l'installation

Après le téléversement, la console du site montre ce que la carte écrit. Au démarrage, MicroPython écrit sa version :

```text
MicroPython v0.64.2 on 2026-12-09; STEAM32-WB55 with STM32WB55RGV6
```

## Voir aussi

- La même page [en MicroPython](../../micropython/demarrer/installation.md) et [en Arduino](../../arduino/demarrer/installation.md).
- [Premier essai pas à pas](./premier-essai.md) : le premier programme en blocs.
- [Dépannage](../../preparer/depannage.md) : les problèmes courants de branchement, de connexion et de mise à jour, classés par symptôme
