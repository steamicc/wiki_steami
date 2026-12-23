---
title: Une carte n'est pas prête
sidebar_position: 1
description: "Que faire quand l'écran Préparer les cartes demande une intervention : DAPLink ancien, carte à mettre de côté, déjà préparée ou refusée."
---

# Une carte n'est pas prête

Chercher dans ce tableau ce qu'affiche l'écran **Préparer les cartes**, ou la colonne **Résultat** du récapitulatif.

| Ce qui s'affiche                                        | Que faire                                                                                                        |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| DAPLink « à mettre à jour », ou « inachevée : DAPLink » | [Suivre les étapes de la mise à jour](#daplink-à-mettre-à-jour)                                                  |
| « à mettre de côté »                                    | [Installer la pile radio autrement](#carte-à-mettre-de-côté)                                                     |
| « inachevée : code de révision »                        | Rebrancher la carte sur le même ordinateur : [Le code de révision](./installations.md#code-de-révision)          |
| « échec : pilotes V1a/V1b non installés »               | Vérifier la connexion à Internet, puis reprendre la carte : [Les pilotes](./installations.md#pilotes-v1a-et-v1b) |
| « La carte … est déjà préparée »                        | [La laisser ou recommencer](#carte-déjà-préparée)                                                                |
| « Carte non STeaMi »                                    | [Brancher une autre carte](#carte-qui-nest-pas-une-steami)                                                       |
| **Retour à l'éditeur** est grisé                        | [Finir la carte en cours](#quitter-lécran-pendant-une-préparation)                                               |

## DAPLink à mettre à jour

Quand le DAPLink de la carte n'est pas celui que suit l'éditeur, rien d'autre n'est fait sur la carte, ni pile radio, ni MicroPython, ni code de révision, ni pilotes, tant qu'il n'est pas mis à jour : il n'y a pas de bouton pour passer cette étape. L'écran affiche les étapes de la mise à jour, les mêmes que sur la page [Mettre à jour l'interface USB](../mettre-a-jour-daplink.md) : télécharger le firmware, redémarrer la carte sur le lecteur **MAINTENANCE**, y copier le fichier. Une fois le lecteur de la carte revenu, cliquer sur **Reconnecter la carte** et choisir la même carte : la préparation reprend.

![Carte au DAPLink ancien : ligne DAPLink « à mettre à jour », pile radio, MicroPython, révision et pilotes V1a/V1b « en attente du DAPLink », étapes numérotées de la mise à jour avec le lien « Télécharger le firmware », recours START_BL.ACT, bouton « Reconnecter la carte » ; en haut, « Retour à l'éditeur » grisé et « Finir la carte en cours avant de revenir à l'éditeur. »](/img/software/preparer-cartes-06-daplink.webp)

Brancher une autre carte à la place laisse la première « inachevée : DAPLink » dans le récapitulatif. La rebrancher plus tard reprend sa préparation là où elle s'était arrêtée.

## Carte à mettre de côté

L'écran n'installe pas la pile radio quand le FUS de la carte est trop ancien ou d'une version qu'il ne sait pas traiter. La carte est alors marquée « à mettre de côté » dans le récapitulatif, sans que la pile radio ait été effacée :

- FUS trop ancien (0.5, 1.0 ou 1.1) : « à mettre de côté : DapLink-EasyFlash ». Installer la pile avec DapLink-EasyFlash, qui met d'abord le FUS à jour (voir [Pile radio Bluetooth](../pile-radio/easyflash.md)), puis repasser la carte dans l'écran.
- FUS d'une autre version, ou illisible : « à mettre de côté : FUS … non pris en charge », son traitement reste à définir (voir les [limites de la vérification](../pile-radio/bouton-du-wiki.md#limites)).

## Carte déjà préparée

Une carte déjà **prête** dans le récapitulatif, reconnue à son numéro de série, est signalée : ses lignes donnent l'état noté lors de sa préparation, sans relire la carte. **Laisser telle quelle** la garde comme elle est ; **Recommencer** la relit et refait sa préparation. Une carte qui y figure avec un autre résultat (inachevée, à mettre de côté, échec) n'est pas signalée : sa préparation reprend directement, avec la mention « Cette carte est déjà dans le récapitulatif ».

![Carte déjà dans le récapitulatif : les cinq lignes « à jour lors de la préparation », message « La carte … est déjà préparée : recommencer sa préparation ? » avec les boutons « Recommencer » et « Laisser telle quelle »](/img/software/preparer-cartes-05-deja-preparee.webp)

## Carte qui n'est pas une STeaMi

Une carte qui n'est pas une STeaMi, reconnue à son numéro de série, est refusée : rien n'est fait sur elle, et elle n'entre pas dans le récapitulatif.

![Carte refusée : « Carte non STeaMi : rien n'a été fait, et elle n'entre pas dans la série. », récapitulatif vide](/img/software/preparer-cartes-08-non-steami.webp)

## Quitter l'écran pendant une préparation

Tant qu'une carte est en cours de préparation, **Retour à l'éditeur** est grisé, avec la mention « Finir la carte en cours avant de revenir à l'éditeur. ». En dehors d'une installation, par exemple pendant les étapes du DAPLink, quitter quand même l'écran (par l'historique du navigateur) demande une confirmation, et la carte devient « inachevée » dans le récapitulatif (« inachevée : DAPLink » pendant les étapes du DAPLink). Pendant une installation de la pile radio, de MicroPython ou des pilotes, ou l'écriture du code de révision, l'écran ne se quitte pas.
