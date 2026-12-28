---
title: Lire la charge, la tension et le courant
sidebar_position: 1
description: "La charge sur une jauge à l'écran, la tension dans la console."
---

<!-- cspell:ignore activites projets -->

# Lire la charge, la tension et le courant

![Un personnage perché sur un escabeau regarde le niveau d'une grande batterie ; un autre le note](/img/software/explorer/batterie-charge-banniere.webp)

Ce programme montre la charge sur une jauge à l'écran. Toutes les 2 secondes, il écrit aussi dans la console la tension, puis si la batterie est en charge. Le courant se lit avec <Selon vittascience="[BQ27441] état de charge (%), choix courant moyen (mA)" makecode="batterie : courant (mA)" /> :

<Blocs sample="batterie/niveau" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Batterie, afficher la jauge de l'état de charge en % de 0 à 100, écrire la tension en V dans la console, écrire en charge dans la console, attendre 2 secondes" />

## Essayer

[![En charge : True, la tension monte. Batterie pleine, câble branché : False, autour de 4,2 V. Câble débranché : False, la tension baisse](/img/diagrams/batterie-charge-blocs.svg)](pathname:///img/diagrams/batterie-charge-blocs.svg)

1. Batterie et câble USB branchés, envoyer le programme à la carte : la jauge se remplit à l'écran selon la charge, et la console écrit deux lignes toutes les 2 secondes, la tension, puis **vrai** (`True` ou `true`) ou **faux** (`False` ou `false`).
2. Avec une batterie entamée, la console écrit vrai : elle se recharge. Une fois la batterie pleine, elle écrit faux.
3. Débrancher le câble USB : la console s'arrête, mais la jauge reste à l'écran, car la carte vit sur sa batterie.
4. Rebrancher le câble, puis ajouter un bloc qui écrit dans la console <Selon vittascience="[BQ27441] état de charge (%), choix courant moyen (mA)" makecode="batterie : courant (mA)" />, et envoyer de nouveau le programme : le courant est positif en charge, proche de 0 batterie pleine.

## Ce qui s'affiche

Batterie pleine et câble USB branché :

![Écran rond de 240 pixels d'une V1c : Batterie en titre, une jauge circulaire remplie de 0 à 100](/img/software/blocs/batterie-charge-v1c.webp)

La console écrit la tension en volts, puis faux : la batterie pleine ne charge plus.

<Vittascience>

```text
4.162
False
```

</Vittascience>

<MakeCode>

```text
4.162
false
```

</MakeCode>
