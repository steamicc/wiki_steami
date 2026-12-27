---
title: Les messages
sidebar_position: 5
description: 'Ce que veulent dire les lignes [STeaMi] de la console.'
---

<!-- cspell:ignore activites projets -->

# Les messages

Les blocs écrivent dans la console les mêmes messages que les programmes MicroPython, en anglais, une fois chacun : une ligne qui commence par `[STeaMi]` et finit par un code, comme `E10` quand un composant ne répond pas ou `E20` quand la fonction n'existe pas sur cette révision (voir [Quand une fonction manque](/docs/software/blocs/explorer/avance/carte/toutes-les-cartes#quand-une-fonction-manque)). La liste des codes, leur cause et ce qu'il faut faire sont dans [Les messages en MicroPython](/docs/software/micropython/explorer/avance/carte/messages).

![Un message complet : \[STeaMi\] Battery: the BQ27441 did not answer. (E10). \[STeaMi\] indique que la bibliothèque parle, Battery la fonction en cause, le texte anglais explique que le composant ne répond pas, et E10 est le code qui dit la cause. Le programme continue.](/img/diagrams/pratique-messages-carte.svg)

## Corriger le code de révision

Aucun bloc n'écrit le code de révision : il se corrige en MicroPython, une seule fois, par exemple par l'enseignant (voir [Modifier la configuration](/docs/software/micropython/explorer/fichiers/configuration#modifier-la-configuration)).
