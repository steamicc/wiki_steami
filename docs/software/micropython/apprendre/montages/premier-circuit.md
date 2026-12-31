---
title: Un premier circuit
sidebar_position: 1
description: "Trois LED sur une plaque d'essai, allumées l'une après l'autre."
---

<!-- cspell:ignore Novmicro -->

# Un premier circuit

Un interrupteur allume une lampe, un voyant passe au vert, une console démarre. Chaque fois, un courant parcourt un **circuit** : un chemin fermé, de la source d'énergie au composant, puis retour. Si le chemin est coupé, plus rien ne marche.

Voici un premier circuit à monter soi-même : trois LED, commandées par la carte.

**Matériel** : la carte, un adaptateur pour le connecteur edge, une plaque d'essai, trois LED (rouge, orange, verte), trois résistances de 330 Ω et des fils ([où les acheter](/docs/hardware/ou-se-procurer#montages)). **Durée** : environ 30 minutes.

## Le montage

![Trois LED sur P6, P7 et P8, chacune en série avec une résistance de 330 Ω reliée à GND](/img/diagrams/montage-feu-tricolore.svg)

La **plaque d'essai** relie des composants sans soudure. Ses trous sont reliés par groupes :

- les deux longues **bandes** de chaque bord, marquées `+` et `-`, sont reliées sur toute leur longueur ;
- au centre, les cinq trous d'une même **colonne** sont reliés entre eux, mais pas aux colonnes voisines.

Une **LED** a un sens. La patte longue est le côté `+`, la patte courte le côté `-`. À l'envers, elle reste éteinte.

Débrancher la carte, puis :

1. Relier une broche **GND** de l'adaptateur à une **bande -** de la plaque.
2. Enfoncer la LED rouge avec ses deux pattes dans **deux colonnes différentes**.
3. Placer une résistance de 330 Ω entre la colonne de la patte **courte** et la bande -.
4. Relier la colonne de la patte **longue** à la broche **P6**.
5. Recommencer avec la LED orange sur **P7**, puis la LED verte sur **P8**.
6. Vérifier chaque fil, puis brancher la carte.

:::warning Une résistance par LED

La résistance limite le courant. Sans elle, la LED ou la carte risque d'être abîmée. Une résistance de 330 Ω porte des anneaux orange, orange, marron, puis souvent or.

:::

## Le programme

Chaque LED s'allume une seconde : rouge, orange, verte, puis de nouveau rouge.

```python file=.external/micropython-steami-sample/examples/inovmicro/i02-premier-circuit-breadboard/main.py

```

**Dossier** : <LienSample id="inovmicro/i02-premier-circuit-breadboard" />.

## Comment ça marche

- **Les broches** : `Pin('P6', Pin.OUT)` prépare la broche P6 comme une sortie. `led.on()` la met à 3,3 V et `led.off()` à 0 V.
- **La liste** : `leds` range les trois broches dans l'ordre.
- **Les deux boucles** : `for led in leds:` prend les LED une par une. `while True:` recommence toute la série.
- **L'arrêt** : la partie `finally:` éteint les trois LED quand le programme est interrompu.

### Si une LED reste éteinte

- La retourner : elle est peut-être à l'envers.
- Vérifier que ses pattes sont dans deux colonnes différentes.
- Compter les broches de l'adaptateur : le fil est peut-être sur la voisine.
- Vérifier que la bande - est bien reliée à GND.

## À essayer

1. Donner à `DELAI` la valeur 200.
2. Changer l'ordre des LED dans la liste, puis relancer.
3. Faire un vrai feu tricolore, avec une durée pour chaque couleur : le vert, l'orange plus court, puis le rouge.

**Défi** : programmer une chenille. Les LED s'allument l'une après l'autre et restent allumées, puis s'éteignent toutes ensemble.

<details>
<summary>Une solution</summary>

Remplacer la boucle `for` de `while True:` par :

```python norun
        for led in leds:
            led.on()
            sleep_ms(150)
        sleep_ms(500)
        for led in leds:
            led.off()
        sleep_ms(500)
```

</details>

La suite : [Régler avec un potentiomètre](/docs/software/micropython/apprendre/montages/potentiometre).

## Pour comprendre

- [Platine d'expérimentation](https://fr.wikipedia.org/wiki/Platine_d%27exp%C3%A9rimentation) : pourquoi la plaque d'essai s'appelle « planche à pain » en anglais.
- [Loi d'Ohm](https://fr.wikipedia.org/wiki/Loi_d%27Ohm) : le calcul qui permet de choisir la résistance.

_D'après la fiche [Construire un premier circuit sur breadboard](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i02-premier-circuit-breadboard) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Régler avec un potentiomètre](/docs/software/micropython/apprendre/montages/potentiometre)
