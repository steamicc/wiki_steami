---
title: Lire la charge, la tension et le courant
sidebar_position: 1
description: "Ce qu'il reste et ce que la carte consomme."
---

<!-- cspell:ignore activites projets -->

# Lire la charge, la tension et le courant

![Un personnage perché sur un escabeau regarde le niveau d'une grande batterie ; un autre le note](/img/software/explorer/batterie-charge-banniere.webp)

Ce programme écrit dans la console, toutes les 2 secondes, la charge, la tension et le courant de la batterie, avec `(en charge)` quand elle se recharge.

```python file=.external/micropython-steami-sample/examples/batterie/niveau/main.py

```

**Dossier** : <LienSample id="batterie/niveau" />.

## Essayer

[![Batterie en charge, le courant y entre : +120 mA. Batterie pleine, câble branché : environ 0 mA. Câble débranché, le courant sort vers la carte : −48 mA](/img/diagrams/batterie-charge.svg)](pathname:///img/diagrams/batterie-charge.svg)

1. Batterie et câble USB branchés, lancer le programme : une ligne s'écrit toutes les 2 secondes, par exemple `82 %  3.99 V  120 mA  (en charge)`.
2. Laisser la batterie se recharger : la charge monte lentement. Une fois la batterie pleine, le courant est proche de 0.
3. Pour voir un courant négatif, il faut débrancher le câble USB, et la console s'arrête avec lui. Le [simulateur de STeaMi Python](/docs/software/micropython/outils/steami-python/simulateur/capteurs-boutons#tous-les-curseurs-et-les-gestes) le montre sans carte : la carte y démarre sur sa batterie, le courant est négatif. Cliquer sur **Brancher l'USB** : il devient positif et `(en charge)` s'ajoute.
4. Débrancher le câble, retirer la batterie, rebrancher le câble et relancer : le message `E10` s'écrit, puis `Pas de jauge : no answer`, et le programme s'arrête.

## Comment ça marche

`percent()` donne la charge en %, `voltage()` la tension en volts et `current()` le courant moyen en mA, positif pendant la charge et négatif pendant la décharge. `is_charging()` vaut `True` quand le courant est positif.

La jauge BQ27441 est alimentée par la batterie : sans batterie (carte alimentée par l'USB seul), elle ne répond pas, `begin()` renvoie `False` et le message `E10` demande de brancher une batterie. Les lectures renvoient alors `0`, `nan`, `0` et `False`. Brancher la batterie, puis relancer le programme.
