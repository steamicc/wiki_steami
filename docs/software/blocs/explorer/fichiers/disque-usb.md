---
title: Fichier du disque USB
sidebar_position: 2
description: "Écrire des mesures dans un fichier et l'ouvrir sur l'ordinateur."
---

# Fichier du disque USB

![Un personnage écrit sur une grande feuille ; la même page apparaît sur l'ordinateur relié par un câble](/img/software/explorer/disque-usb-banniere.webp)

Quand la carte est branchée, l'ordinateur voit un lecteur **STEAMI**. Un programme peut y écrire un fichier de mesures, à ouvrir ensuite dans un tableur. Les blocs de ce fichier sont dans <Selon vittascience="Communication › Log" makecode="Avancé › Fichier USB" /> :

<Vittascience>

| Bloc                                              | Ce qu'il fait                                                                                                                |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **[Fichier USB] nommer le fichier … extension …** | choisit le nom du fichier : 8 caractères au plus, extension de 3 caractères (par exemple `MESURES`, `CSV`)                   |
| **[Fichier USB] écrire la ligne …**               | écrit un texte à la fin du fichier, suivi d'un retour à la ligne                                                             |
| **[Fichier USB] effacer le fichier**              | vide le fichier                                                                                                              |
| **[Fichier USB] le fichier est vide**             | vrai si le fichier est vide                                                                                                  |
| **[Fichier USB] effacer le fichier : réussi**     | vide le fichier et renvoie vrai s'il est bien vide ; **[Fichier USB] nommer le fichier … : réussi** fait de même pour le nom |

</Vittascience>

<MakeCode>

| Bloc                                               | Ce qu'il fait                                                                                                               |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **nommer le fichier USB … . …**                    | choisit le nom du fichier : 8 caractères au plus, puis une extension de 3 caractères au plus (par exemple `MESURES`, `CSV`) |
| **ajouter la ligne … au fichier USB**              | écrit un texte à la fin du fichier, suivi d'un retour à la ligne                                                            |
| **effacer le contenu du fichier USB**              | vide le fichier                                                                                                             |
| **le fichier USB est vide**                        | vrai si le fichier est vide                                                                                                 |
| **la dernière action sur le fichier USB a réussi** | vrai si le dernier bloc qui nomme, écrit ou efface a réussi ; faux, par exemple, quand le fichier est plein                 |

**ajouter la ligne …** attend un texte : pour une mesure, y glisser **convertir … en texte**.

</MakeCode>

## Écrire avec `UsbFile`

Ce programme vide le fichier, puis y ajoute la température toutes les deux secondes :

<Blocs sample="stockage/usb" confirmation="Efface puis écrit le fichier du disque USB" alt="Programme en blocs : au démarrage, nommer le fichier MESURES extension CSV, effacer le fichier ; répéter indéfiniment, écrire la température sur une nouvelle ligne du fichier, écrire la température dans la console, attendre 2 secondes" />

### Essayer

[![Écrire une ligne l'ajoute à la fin du fichier ; renommer garde le contenu ; effacer fait perdre tout le contenu et garde le nom. Débrancher puis rebrancher la carte pour voir le changement](/img/diagrams/fichiers-disque-usb.svg)](pathname:///img/diagrams/fichiers-disque-usb.svg)

<Vittascience>

1. Copier d'abord le fichier du lecteur **STEAMI** sur l'ordinateur s'il compte : ce programme **efface tout son contenu**. Lancer le programme et confirmer : la console écrit une température toutes les 2 secondes, par exemple `25.11`.
2. Arrêter le programme, puis le relancer : le fichier est vidé de nouveau, et les mesures recommencent.
3. Si le programme a été téléversé dans la carte, en téléverser un autre, qui n'écrit pas dans le fichier. Sinon, le rebranchement relance ce programme, qui efface le relevé.
4. Débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher : le lecteur montre `MESURES.CSV`. L'ouvrir avec un éditeur de texte ou un tableur.

</Vittascience>

<MakeCode>

1. Copier d'abord le fichier du lecteur **STEAMI** sur l'ordinateur s'il compte : ce programme **efface tout son contenu**. Envoyer le programme à la carte : la console écrit une température toutes les 2 secondes, par exemple `25.11`.
2. Appuyer sur RESET : le programme repart, le fichier est vidé de nouveau, et les mesures recommencent.
3. Envoyer à la carte un autre programme, qui n'écrit pas dans le fichier. Sinon, le rebranchement relance celui-ci, qui efface le relevé.
4. Débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher : le lecteur montre `MESURES.CSV`. L'ouvrir avec un éditeur de texte ou un tableur.

Pour garder les mesures d'un démarrage à l'autre, retirer le bloc **effacer le contenu du fichier USB** : les nouvelles lignes s'ajoutent alors à la suite.

</MakeCode>

## Lire le fichier

Le lecteur STEAMI ne montre le nouveau contenu, et le nom choisi dans le programme, qu'après un redémarrage de la carte : débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher. Éjecter puis remonter le lecteur ne suffit pas : il garde l'ancien nom et l'ancienne taille, et le fichier lu est coupé.

Après le redémarrage, le fichier `MESURES.CSV` contient une température par ligne :

```text
25.11
25.12
25.13
```

Pour écrire plusieurs valeurs par ligne, au format CSV d'un tableur, assembler un texte avec <Selon vittascience="créer le texte (Texte › Créer)" makecode="concaténation (Avancé › Texte)" />, les valeurs séparées par des virgules.
