---
title: Animer un servomoteur
sidebar_position: 4
description: 'Un bras qui se place à un angle précis et y reste.'
---

<!-- cspell:ignore regler Novmicro -->

# Animer un servomoteur

Une figurine tourne la tête dans une vitrine, le gouvernail d'un bateau radiocommandé s'oriente, un bras de robot pose une pièce toujours au même endroit. Chaque fois, il faut atteindre un angle précis et y rester. C'est le travail du **servomoteur**.

Un moteur ordinaire tourne tant qu'il est alimenté. Un servomoteur mesure sa position, la corrige, et s'arrête à l'angle demandé.

**Matériel** : la carte, un adaptateur pour le connecteur edge, un petit servomoteur (par exemple un SG-90), une alimentation externe d'environ 5 V (par exemple un boîtier de 4 piles AA) et des fils. **Durée** : environ 30 minutes.

## Le montage

![Le signal du servomoteur sur P10, son alimentation 5 V externe, et la masse commune avec GND](/img/diagrams/montage-servomoteur.svg)

:::warning Une alimentation à part

Le connecteur de la carte ne donne que du 3,3 V, et un servomoteur demande beaucoup de courant. L'alimenter avec les piles, et ne relier **aucun fil** entre le + des piles et la carte.

:::

Débrancher la carte et retirer une pile, puis :

1. Relier le fil **noir ou marron** du servomoteur au **-** des piles.
2. Relier aussi ce **-** à la broche **GND** de la carte. C'est la **masse commune** : sans elle, le servomoteur tremble ou ne bouge pas.
3. Relier le fil **jaune ou orange**, le signal, à la broche **P10**.
4. Relier le fil **rouge** au **+** des piles.
5. Vérifier les couleurs : inverser le rouge et le noir peut abîmer le servomoteur.
6. Remettre la pile, puis brancher la carte. Un petit sursaut du bras est normal.

## Le programme

Le bras va d'un bout à l'autre de sa course : −90°, une seconde de pause, +90°, une seconde de pause, et ainsi de suite.

```python file=.external/micropython-steami-sample/examples/inovmicro/i13-servomoteur/main.py

```

**Dossier** : <LienSample id="inovmicro/i13-servomoteur" />.

## Comment ça marche

La carte parle au servomoteur par des **impulsions** : 50 fois par seconde, le fil de signal passe un court instant à 3,3 V. La durée de l'impulsion donne l'angle : 0,6 milliseconde pour −90°, 1,55 pour 0° et 2,5 pour +90°.

- **La sortie** : `PWM(Pin('P10'), freq=50, duty_u16=0)` prépare la broche à 50 impulsions par seconde. Avec 0, rien ne part avant le premier ordre.
- **La fonction `regler_servo()`** garde d'abord l'angle entre −90 et +90. Elle calcule ensuite la durée de l'impulsion, puis la donne à `duty_u16()` sur une échelle de 0 à 65535.
- **La pause** laisse au bras le temps d'arriver.
- **L'arrêt** : la partie `finally:` ramène le bras au centre, puis coupe les impulsions. Le servomoteur ne tient alors plus sa position.

### Si le bras tremble ou ne bouge pas

- Vérifier la masse commune : -, GND et fil noir ensemble.
- Vérifier les piles et le fil rouge.
- Vérifier que le signal est bien sur P10.
- Si le bras force et bourdonne aux deux bouts, ce modèle a une course plus courte. Dans `regler_servo()`, remplacer 950 par 500 pour réduire la course.

## À essayer

1. Changer les deux angles, par exemple −45° et +45°.
2. Ajouter une courte pause au centre, avec `regler_servo(0)`.
3. Raccourcir les pauses : à partir de quelle durée le bras n'a-t-il plus le temps d'arriver ?

**Défi** : obtenir un mouvement lent et régulier, comme un essuie-glace. Le bras doit passer par tous les angles, par petits pas.

<details>
<summary>Une solution</summary>

Remplacer la boucle, à l'intérieur de `try:`, par :

```python norun
    while True:
        for angle in range(-90, 91, 2):
            regler_servo(angle)
            sleep_ms(20)
        for angle in range(90, -91, -2):
            regler_servo(angle)
            sleep_ms(20)
```

</details>

## Balayage par pas de 10° {#pwm-servo-sweep}

Ce second programme va de −90° à +90° par pas de 10°, revient, puis se place au centre et relâche le servomoteur. Il ne tourne qu'une fois : le relancer, ou appuyer sur RESET s'il est enregistré sur la carte, pour recommencer.

**Changer un fil** : le signal passe de P10 à **P0** (`SERVO_BROCHE` dans `main.py`). Le reste du montage ne change pas.

P0 ne sait pas produire d'impulsions toute seule. Le module `servo.py`, placé à côté de `main.py`, les fabrique avec le Timer 2 de la carte : le servomoteur peut ainsi aller sur n'importe quelle broche. Les impulsions durent ici de 1 à 2 millisecondes, la plage d'un servomoteur standard. Avec un SG-90, le bras peut donc tourner moins loin que dans le premier programme.

La console donne chaque angle et la part du temps où le signal est à 3,3 V, par exemple `Angle :  -90° (rapport cyclique : 5.0 %)`, puis `✓ Test réussi!`.

```python file=.external/micropython-steami-sample/examples/activites/pwm-servo-sweep/main.py

```

**Dossier** : <LienSample id="activites/pwm-servo-sweep" />.

La page [Sortie PWM](/docs/software/micropython/explorer/broches/connecteur/pwm) donne les autres usages de ce type de signal.

## Pour comprendre

- [Servomoteur](https://fr.wikipedia.org/wiki/Servomoteur) : ce que contient le petit boîtier.
- [Rétroaction](https://fr.wikipedia.org/wiki/R%C3%A9troaction) : mesurer, comparer, corriger, comme le régulateur de vitesse d'une voiture.
- [Robot industriel](https://fr.wikipedia.org/wiki/Robot_industriel) : des bras qui reposent sur le même principe.

_D'après la fiche [Animer avec un servomoteur](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i13-servomoteur) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Réaliser un projet](/docs/software/micropython/projets)
