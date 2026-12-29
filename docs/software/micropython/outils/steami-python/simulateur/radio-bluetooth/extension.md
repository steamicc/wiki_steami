---
title: Ajouter l'appareil d'un enseignant
sidebar_label: Appareil d'un enseignant
sidebar_position: 4
description: "Ajouter au simulateur de STeaMi Python un appareil virtuel écrit par un enseignant, à partir de l'adresse de son dépôt, et trouver le tutoriel pour écrire le sien."
---

<!-- cspell:ignore Codeberg -->

# Ajouter l'appareil d'un enseignant

Un appareil virtuel est une **extension** : un fichier `extension.mjs`, que chacun peut écrire en JavaScript et partager. Pour en ajouter une :

1. Ouvrir un programme qui utilise la radio, puis l'onglet **Voisins**, sous la carte dessinée. Cliquer sur **+ Ajouter**, puis sur **Ajouter par une adresse…**
2. Coller l'adresse du dépôt donnée par l'enseignant, puis cliquer sur **Ajouter**. Les dépôts publics de GitHub, GitLab, Codeberg et de la forge des communs numériques éducatifs (`forge.apps.education.fr`) sont acceptés.
3. L'appareil apparaît avec la mention **Extension personnelle** et l'adresse d'où il vient. **Mettre à jour** charge sa dernière version.

![L'onglet Voisins après le choix Ajouter par une adresse… : le champ Adresse du dépôt de l'extension, rempli avec l'adresse d'un dépôt GitHub nommé station-meteo, et les boutons Ajouter et Annuler](/img/software/steami-python/simulateur-extension.webp)

L'extension reste ensuite dans le menu, sous **Mes extensions**. Elle s'exécute à part, sans accès aux projets ni à Internet.

## Écrire la sienne

Suivre le tutoriel [Créer une extension](https://github.com/steamicc/steami-simulator-extensions/blob/main/docs/creer-une-extension.md), qui part d'un [modèle](https://github.com/steamicc/steami-simulator-extensions/tree/main/modele) prêt à modifier. Le [guide des auteurs](https://github.com/steamicc/steami-simulator-extensions/blob/main/docs/interface.md) décrit ensuite tout ce qu'une extension peut utiliser. Pendant l'écriture, **Ouvrir un fichier…** charge l'extension depuis l'ordinateur, et **Recharger** relit le fichier après une modification.
