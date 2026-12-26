---
title: Le détecteur de métaux
sidebar_position: 10
description: 'Le magnétomètre repère un aimant ou un objet en fer.'
---

<!-- cspell:ignore activites projets -->

# Le détecteur de métaux

Chercher des objets en fer cachés. Plus la carte s'en approche, plus le bip est aigu.

**Matériel** : la carte et un objet en fer ou en acier (ciseaux, tournevis, clé de serrage) ou un aimant.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le détecteur dans la page.

## Essayer

[![Sans objet, le champ magnétique garde sa valeur de repos. Près d'un objet en fer, il s'en écarte. La carte bipe quand l'écart dépasse 8 microteslas](/img/diagrams/projet-metaux.svg)](pathname:///img/diagrams/projet-metaux.svg)

1. Poser la carte loin de tout métal, puis démarrer le programme. Ne pas la bouger pendant 3 secondes : elle mesure le champ normal.
2. Approcher l'objet tout près de la carte, à quelques centimètres : elle bipe.
3. Essayer d'autres objets. Lesquels sont détectés ?

Garder la carte dans le même sens : la pencher peut suffire à la faire biper.

## Dans la console

`CALME` ou `ALERTE`, puis l'intensité du champ, l'écart avec le champ normal et une barre qui se remplit : `[######--------------]`. Tout est en microteslas (µT), l'unité du champ magnétique.

## Le programme

```python file=.external/micropython-steami-sample/examples/lis2mdl/metal-detector/main.py simuler consigne="Attendre trois secondes, puis monter Aimant : l'alerte se déclenche."

```

## Comprendre le programme

- **La carte sent-elle le métal ?** Non, elle mesure le **champ magnétique**. La Terre en crée un partout. Un aimant ajoute le sien, et un objet en fer déforme celui de la Terre autour de lui.
- **Pourquoi l'aluminium et le cuivre ne sont-ils pas détectés ?** Ils ne changent presque pas le champ magnétique. C'est aussi le cas de l'inox de certains couverts.
- **Quand la carte bipe-t-elle ?** Quand le champ s'écarte de sa valeur normale d'au moins 8 microteslas. Plus l'écart est grand, plus le bip est aigu.
- **Pourquoi ne pas pencher la carte ?** L'électronique de la carte a son propre petit champ. En la penchant, il s'ajoute autrement à celui de la Terre, et le total change sans aucun objet.

**Dossier** : <LienSample id="lis2mdl/metal-detector" />.

**En Arduino** : [Le détecteur de métaux](/docs/software/arduino/projets/instruments/metal-detector).

**Pour comprendre** : [Le champ magnétique](/docs/software/micropython/explorer/mouvement/boussole/champ-magnetique).
