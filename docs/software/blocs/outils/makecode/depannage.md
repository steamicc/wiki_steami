---
title: Dépannage de MakeCode
sidebar_label: Dépannage
sidebar_position: 9
description: 'Carte introuvable, programme qui ne démarre pas, projet perdu : les problèmes courants avec MakeCode.'
---

# Dépannage de MakeCode

## La carte

| Symptôme                                                  | Cause probable                                                    | Solution                                                                                 |
| --------------------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| La carte n'est pas proposée dans la fenêtre du navigateur | câble de charge seulement, ou navigateur autre que Chrome et Edge | changer de câble, ou [télécharger un fichier](./telecharger.md#avec-un-autre-navigateur) |
| La connexion échoue alors que la carte est proposée       | la carte est ouverte dans une autre page ou un autre logiciel     | déconnecter Vittascience, le wiki ou Thonny, puis recommencer                            |
| La connexion échoue toujours, sous Linux                  | règle udev absente                                                | [Linux : accès à la carte](../../../preparer/linux-udev.md)                              |
| **Télécharger** enregistre un fichier au lieu d'envoyer   | la carte n'est pas connectée                                      | menu **…**, puis **Connecter l'appareil**                                                |
| Vittascience ou Thonny ne trouve plus MicroPython         | MakeCode l'a remplacé                                             | [Revenir à MicroPython](../../demarrer/makecode.md#revenir-micropython)                  |

## Le programme

| Symptôme                                    | Cause probable                     | Solution                                                                       |
| ------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------ |
| Un bloc est gris et ne fait rien            | il n'est emboîté nulle part        | le glisser dans **au démarrage** ou **répéter indéfiniment**                   |
| L'écran ne change pas                       | la boucle ne contient aucune pause | l'écran se dessine pendant les pauses : ajouter **pause 20 ms** dans la boucle |
| Un bouton semble ne pas répondre            | une longue pause occupe la boucle  | utiliser **quand le bouton …**, qui n'attend pas la boucle                     |
| Rien dans **Afficher données**              | aucun bloc de la catégorie Données | ajouter **envoyer le texte** : voir [Données et graphiques](./donnees.md)      |
| Une mesure ne change pas dans le simulateur | le curseur n'a pas bougé           | déplacer le [curseur du capteur](./simulateur.md#faire-varier-un-capteur)      |

## Le projet

| Symptôme                                  | Cause probable                                         | Solution                                                                                         |
| ----------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Le projet n'est plus dans **Mes projets** | autre ordinateur, autre navigateur ou données effacées | rouvrir le fichier `.hex` avec **Importer**                                                      |
| Le lien partagé ouvre un projet vide      | le lien a été coupé pendant l'envoi                    | le copier en entier, ou envoyer le [fichier du projet](./projets.md#enregistrer-dans-un-fichier) |

## Voir aussi

- [Dépannage](../../../preparer/depannage.md) : l'interface USB, le Bluetooth et l'écran, quel que soit l'éditeur
