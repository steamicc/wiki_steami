---
title: 'Créer son Codespace'
sidebar_position: 1
description: 'Copier le modèle STeaMi dans son compte GitHub, puis ouvrir le Codespace.'
---

# Créer son Codespace

Cette étape ne se fait qu'une fois. Compter cinq minutes, avec un compte GitHub déjà créé.

## Créer son dépôt

Le Codespace s'ouvre sur un dépôt GitHub personnel, copie du modèle `arduino-steami-starter`. C'est là que le travail est sauvegardé.

1. Ouvrir le modèle : [github.com/steamicc/arduino-steami-starter](https://github.com/steamicc/arduino-steami-starter).
2. Cliquer sur **Use this template**, puis sur **Create a new repository**.

   ![Page du modèle arduino-steami-starter sur GitHub, avec le bouton « Use this template » déplié : les choix « Create a new repository » et « Open in a codespace »](/img/software/arduino/codespace-01-use-this-template.webp)

3. Choisir un nom pour le dépôt, laisser le propriétaire (son propre compte), puis cliquer sur **Create repository**.

   ![Formulaire « Create a new repository » prérempli avec le modèle steamicc/arduino-steami-starter, un propriétaire, un nom de dépôt et la visibilité Public](/img/software/arduino/codespace-02-nouveau-depot.webp)

:::warning Ne pas choisir « Open in a codespace » ici
Cette entrée du même menu ouvre un Codespace sur le modèle lui-même : il appartient à STeaMi, et le travail ne pourrait pas y être sauvegardé. Toujours passer par **Create a new repository**.
:::

## Ouvrir le Codespace

1. Dans le **nouveau** dépôt, cliquer sur **Code**, ouvrir l'onglet **Codespaces**, puis cliquer sur **Create codespace on main**.

   ![Menu « Code » d'un dépôt GitHub, onglet Codespaces, avec le bouton « Create codespace on main »](/img/software/arduino/codespace-03-creer-codespace.webp)

2. Attendre. La création prend environ **2 minutes** (114 à 127 secondes mesurées sur 2 cœurs). Les fois suivantes, la reprise d'un Codespace arrêté prend environ 30 secondes.
3. Si VS Code demande « Faites-vous confiance aux auteurs des fichiers de ce dossier ? », cliquer sur **Approuver le dossier et continuer** : c'est son propre dépôt.

   ![Boîte de dialogue de VS Code « Faites-vous confiance aux auteurs des fichiers de ce dossier ? » avec le bouton vert « Approuver le dossier et continuer »](/img/software/arduino/codespace-04-confiance-auteurs.webp)

Le Codespace affiche VS Code dans le navigateur : l'explorateur de fichiers à gauche, le `README.md` au centre et un **terminal** en bas. Le terminal affiche un message de bienvenue qui rappelle les commandes `steami-*`.

![Codespace ouvert : explorateur de fichiers, aperçu du README et terminal avec le message de bienvenue qui liste les commandes steami-exemples, steami-compiler, steami-copier, steami-televerser et steami-sauver](/img/software/arduino/codespace-05-codespace-ouvert.webp)

Les fois suivantes, retrouver son Codespace dans le même menu : **Code**, puis l'onglet **Codespaces** de son dépôt.

**La suite** : [Compiler et modifier un programme](./programme.md)
