---
title: Fichier du disque USB
sidebar_position: 2
---

# Fichier du disque USB

Quand la carte est branchée, l'ordinateur voit un lecteur **STEAMI**. Un programme peut y écrire un fichier de mesures, à ouvrir ensuite dans un tableur. Les blocs sont dans **Communication › Enregistrement de données** :

| Bloc                                               | Ce qu'il fait                                                                                              |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **nommer le fichier USB … extension …**            | choisit le nom du fichier : 8 caractères au plus, extension de 3 caractères (par exemple `MESURES`, `CSV`) |
| **ajouter une ligne au fichier USB**               | écrit un texte à la fin du fichier, suivi d'un retour à la ligne                                           |
| **effacer le fichier USB**                         | vide le fichier                                                                                            |
| **effacer le fichier USB et vérifier le résultat** | vide le fichier et renvoie vrai si l'effacement a réussi                                                   |

## Écrire avec `UsbFile`

Ce programme vide le fichier, puis y ajoute la température toutes les deux secondes :

<Blocs sample="stockage/usb" confirmation="Efface puis écrit le fichier du disque USB" alt="Programme en blocs : au démarrage, nommer le fichier USB MESURES extension CSV, effacer le fichier USB ; répéter indéfiniment, ajouter une ligne au fichier USB température (°C), écrire la température dans la console, attendre 2 secondes" />

## Lire le fichier

Le lecteur STEAMI ne montre le nouveau contenu, et le nom choisi par **nommer le fichier USB**, qu'après un redémarrage de la carte : débrancher puis rebrancher le câble. Éjecter puis remonter le lecteur ne suffit pas : il garde l'ancien nom et l'ancienne taille, et le fichier lu est coupé.

Après le redémarrage, le fichier `MESURES.CSV` contient une température par ligne :

```text
25.11
25.12
25.13
```

Pour écrire plusieurs valeurs par ligne, au format CSV d'un tableur, assembler un texte avec **créer le texte** (Texte › Créer), les valeurs séparées par des virgules.
