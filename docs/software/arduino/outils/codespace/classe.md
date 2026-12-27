---
title: 'Préparer une classe'
sidebar_position: 6
description: 'Comptes, réseau, quota, énoncé du TP et réglage du tuteur : les points à vérifier avant une séance avec Codespace.'
---

# Préparer une classe

## Avant et pendant la séance

![Quatre moments. Quelques jours avant : créer les comptes, demander le statut étudiant et préparer le dépôt modèle. Avant le cours : tester le réseau de l'établissement et ouvrir chaque Codespace une première fois. Pendant : reprendre le Codespace, en une trentaine de secondes. À la fin : sauvegarder avec steami-sauver, puis arrêter le Codespace.](/img/diagrams/accueil-codespace-classe.svg)

- **Préparer avant la séance** : chaque élève crée son dépôt et son compte à l'avance, puis ouvre un Codespace une première fois (2 minutes). La reprise en classe ne prend ensuite qu'une trentaine de secondes.
- **Vérifier le réseau** : l'établissement doit autoriser l'accès à `*.github.dev` (le Codespace et la page Téléverser en dépendent), ainsi qu'à `github.com`. À tester avant le cours.
- **Arrêter le Codespace** en fin de séance : indicateur **Codespaces** en bas à gauche, puis **Stop Current Codespace**. Un Codespace allumé consomme le quota.
- **Sauvegarder** avec `steami-sauver` avant d'arrêter.
- **Faire demander le Student Developer Pack** : les élèves inscrits dans un établissement peuvent faire vérifier leur statut auprès de [GitHub Education](https://education.github.com/pack). Le compte d'un élève vérifié dispose alors de **180 heures-cœur de Codespaces par mois** au lieu de 120, l'équivalent d'un compte GitHub Pro. La vérification demande un justificatif de scolarité et peut prendre quelques jours : la lancer bien avant la première séance. Une fois le Pack validé, l'élève peut aussi activer Copilot Student : voir [Accéder à Copilot](./tuteur.md#accéder-à-copilot).
- **Préparer un TP avec Classroom 50** : partir du modèle [arduino-steami-starter](https://github.com/steamicc/arduino-steami-starter) pour créer le dépôt modèle du TP, avec l'énoncé dans le `README.md` et le programme de départ dans `src/`. Classroom 50 crée ensuite le dépôt de chaque élève à partir de ce modèle. L'image du Codespace est publiée et commune à toutes les copies, donc le Codespace de chaque élève démarre aussi vite que celui du modèle, sans prebuild. Dans l'organisation de classe (**Settings → Codespaces**), régler **Codespace ownership** sur **User ownership** : chaque Codespace est alors décompté du quota personnel de l'élève, et un budget Codespaces de l'organisation à 0 $ ne bloque pas leur création.
- **Mises à jour des drivers** : quand une nouvelle version des drivers STeaMi sort, l'image du Codespace et le modèle [arduino-steami-starter](https://github.com/steamicc/arduino-steami-starter) sont mis à jour par des pull requests automatiques. Les dépôts d'élèves déjà créés gardent la version de leur création : les drivers ne changent pas en cours de TP.

## Régler le tuteur IA

Le tuteur se règle avec des fichiers du dépôt modèle, créé à partir de [arduino-steami-starter](https://github.com/steamicc/arduino-steami-starter) et distribué avec Classroom 50.

- **L'énoncé du TP** se met dans le `README.md` du dépôt modèle.
- **Le contexte du TP** (thème, notions déjà vues, exercices dans l'ordre, ce que le tuteur ne doit pas donner) se complète dans la section « Contexte du TP » de `AGENTS.md`. Il ne faut **pas** y écrire les solutions : élèves et tuteur lisent ce fichier.
- **Les instructions du tuteur** sont dans `AGENTS.md` et `.github/copilot-instructions.md`. Le bloc de tutorat est commun aux deux fichiers et doit rester **identique** (un test du modèle le vérifie).
