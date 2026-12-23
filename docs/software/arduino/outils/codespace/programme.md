---
title: 'Compiler et modifier un programme'
sidebar_position: 2
description: 'Lister les exemples, en compiler un, le modifier et sauvegarder son travail avec les commandes steami.'
---

# Compiler et modifier un programme

Tout se fait avec cinq commandes, tapées dans le **terminal**, en bas de la fenêtre :

| Commande                              | Rôle                                                              |
| ------------------------------------- | ----------------------------------------------------------------- |
| `steami-exemples [filtre]`            | liste les exemples des drivers, sous la forme `COMPOSANT/Exemple` |
| `steami-compiler [COMPOSANT/Exemple]` | compile le programme du dossier `src/`, ou un exemple tel quel    |
| `steami-copier COMPOSANT/Exemple`     | copie un exemple dans `src/` pour le modifier                     |
| `steami-televerser`                   | prépare l'envoi du programme compilé vers la carte                |
| `steami-sauver ["message"]`           | sauvegarde le travail sur GitHub                                  |

La flèche vers le haut rappelle les commandes précédentes, même après l'arrêt et la reprise du Codespace.

## Compiler un exemple

:::tip Même bibliothèque que l'Arduino IDE
Le Codespace utilise **la même bibliothèque STeaMi et les mêmes exemples que l'Arduino IDE** (voir [Installation](../../demarrer/installation.md)). Un programme écrit dans le Codespace se compile donc tel quel dans l'IDE, et inversement.
:::

Les exemples viennent des drivers du paquet Arduino `steamicc/arduino-steami` ([arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib)). Ce sont les mêmes que dans le menu **Fichier → Exemples → STeaMi** de l'Arduino IDE, avec les mêmes noms `COMPOSANT/Exemple`. Pour ne voir que ceux du magnétomètre :

```bash
steami-exemples lis2mdl
```

```text
LIS2MDL/BasicReader
LIS2MDL/DoorSensor
LIS2MDL/FieldMap
LIS2MDL/LowPowerOneShot
LIS2MDL/MagnetCompass
LIS2MDL/MagneticCalibration
LIS2MDL/TiltCompensatedHeading
```

Le filtre ignore la casse : `lis2mdl` et `LIS2MDL` donnent le même résultat. Tous ces exemples compilent, y compris `LIS2MDL/MagnetCompass`, la boussole.

Pour compiler l'exemple `LIS2MDL/BasicReader` tel quel, sans toucher à ses fichiers :

```bash
steami-compiler LIS2MDL/BasicReader
```

Une vingtaine de secondes plus tard, la compilation se termine par :

```text
✅ LIS2MDL/BasicReader compilé : firmware.bin prêt (steami-televerser pour l'envoyer sur la carte)
```

La capture montre les deux commandes : la liste des exemples du magnétomètre, puis la compilation, avec la bibliothèque `STeaMi` dans le graphe des dépendances, la taille occupée, `[SUCCESS]` et le message final. Le dossier `.steami/` apparaît alors dans l'explorateur ; il contient `firmware.bin`, le programme prêt à être envoyé.

![Terminal zsh : steami-exemples lis2mdl liste les sept exemples du magnétomètre, de LIS2MDL/BasicReader à LIS2MDL/TiltCompensatedHeading, puis steami-compiler LIS2MDL/BasicReader affiche la dépendance STeaMi, la ligne [SUCCESS] et le message « LIS2MDL/BasicReader compilé : firmware.bin prêt »](/img/software/arduino/codespace-07-compilation.webp)

Sans argument, `steami-compiler` compile le programme du dossier `src/`. Au départ, c'est le programme du modèle : il fait clignoter la LED verte et écrit `Bonjour STeaMi !`, puis un compteur, sur la liaison série.

## Modifier un exemple

Pour partir d'un exemple et le changer, le copier d'abord dans `src/` :

```bash
steami-copier LIS2MDL/BasicReader
```

```text
→ git status --porcelain -- src
✅ LIS2MDL/BasicReader copié dans src/
```

Ouvrir ensuite les fichiers de `src/` dans l'explorateur, les modifier, puis compiler le dossier `src/`, sans argument :

```bash
steami-compiler
```

:::note Une copie ne se fait pas par-dessus un travail non sauvegardé
Si `src/` contient des modifications pas encore sauvegardées, `steami-copier` s'arrête pour ne rien écraser. Lancer d'abord `steami-sauver`, ou ajouter l'option `--remplacer` pour les écraser volontairement.
:::

## Sauvegarder son travail

Un Codespace inutilisé finit par être supprimé. Pour garder son travail, l'enregistrer dans son dépôt GitHub :

```bash
steami-sauver "essai : exemple BasicReader"
```

```text
→ git add -A
→ git commit -m "essai : exemple BasicReader"
→ git push
✅ Travail sauvegardé sur GitHub, branche main.
```

Entre ces lignes, `git` affiche ses propres messages. Sans message, la sauvegarde est nommée « sauvegarde ». Le résultat apparaît dans l'historique du dépôt sur github.com.

**La suite** : [Envoyer le programme avec la page Téléverser](./televerser.md)
