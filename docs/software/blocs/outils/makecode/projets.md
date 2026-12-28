---
title: Les projets
sidebar_position: 3
description: "Retrouver, enregistrer, importer et partager un projet MakeCode, et ouvrir les exemples de l'accueil."
---

import TOCInline from '@theme/TOCInline';

# Les projets

<TOCInline toc={toc} />

## Retrouver un projet

MakeCode enregistre le projet à chaque modification, **dans le navigateur**. La page d'accueil (la maison, en haut) le montre sous **Mes projets** :

![Mes projets : le bouton Nouveau projet, puis trois projets avec leur date](/img/software/makecode/mes-projets.webp)

Ces projets restent sur cet ordinateur et dans ce navigateur. Ils disparaissent quand les données du navigateur sont effacées, ou à la fin d'une séance en navigation privée.

:::warning[En fin de séance]

Sur un ordinateur partagé, enregistrer le projet dans un fichier, puis le ranger ailleurs.

:::

## Enregistrer dans un fichier

1. Donner un nom au projet, en bas.
2. Cliquer sur la disquette : un fichier `.hex` se télécharge. Il contient le programme **et** ses blocs.

Ce fichier sert à deux choses : le rouvrir dans MakeCode, ou le copier sur la carte (voir [Télécharger](./telecharger.md#avec-un-autre-navigateur)).

## Ouvrir un fichier

Sur la page d'accueil, cliquer sur **Importer**, puis **Importer un fichier…** Glisser le fichier `.hex` dans la fenêtre de l'éditeur fait la même chose.

![La fenêtre Importer : un fichier, une URL ou un dépôt GitHub](/img/software/makecode/importer.webp)

## Partager un projet {#partager}

1. Cliquer sur **Partager**, en haut.
2. Vérifier le nom, puis cliquer sur **Partager le projet**.
3. **Copier** le lien et l'envoyer.

![La fenêtre Partager le projet : le lien du projet et le bouton Copier](/img/software/makecode/partager.webp)

Celui qui ouvre le lien reçoit **sa propre copie** : ses modifications ne changent pas l'original. Après une modification, partager de nouveau pour obtenir un lien à jour.

Le lien contient tout le projet, et rien n'est enregistré sur un serveur. Il est donc long : l'envoyer par message ou par l'ENT, plutôt que l'écrire au tableau. Une messagerie qui le coupe le rend inutilisable ; envoyer alors le fichier `.hex`.

## Revenir à une version précédente

La roue dentée, en haut, puis **Historique des versions**, montre les états enregistrés du projet et permet d'en rouvrir un.

## Partir d'un exemple

Sous **Mes projets**, la page d'accueil range les programmes de ce wiki par thème. Un clic sur un exemple affiche sa description ; **Ouvrir un exemple** en fait un nouveau projet.

![Les exemples de l'accueil, rangés par thème : Premiers programmes, Bases de la programmation, Mesurer avec les capteurs](/img/software/makecode/exemples.webp)

## Voir aussi

- [Les programmes du wiki](./index.md#les-programmes-du-wiki) : ouvrir dans MakeCode le programme d'une page
