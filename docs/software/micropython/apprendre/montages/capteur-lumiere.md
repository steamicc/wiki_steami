---
title: Mesurer la lumière
sidebar_position: 3
description: "Une photorésistance, et une LED qui dit s'il fait clair ou sombre."
---

<!-- cspell:ignore lumiere Novmicro -->

# Mesurer la lumière

Les lampadaires s'allument quand le jour baisse. L'écran d'un téléphone s'éclaircit au soleil. Ces objets mesurent la lumière qu'ils reçoivent.

La V1c n'a pas de capteur de lumière. Une **photorésistance** lui en donne un : ce petit composant laisse mieux passer le courant quand il fait clair.

**Matériel** : la carte, un adaptateur pour le connecteur edge, une plaque d'essai, une photorésistance, une résistance de 10 kΩ et des fils ([où les acheter](/docs/hardware/ou-se-procurer#montages)). **Durée** : environ 35 minutes.

## Le montage

![Une photorésistance entre 3V3 et P3, une résistance de 10 kΩ entre P3 et GND](/img/diagrams/montage-photoresistance.svg)

La plaque d'essai est expliquée dans [Un premier circuit](/docs/software/micropython/apprendre/montages/premier-circuit). La photorésistance et la résistance se branchent dans n'importe quel sens. Débrancher la carte, puis :

1. Enfoncer la photorésistance avec ses pattes dans **deux colonnes différentes**.
2. Relier une de ses pattes à **3V3**.
3. Relier l'autre patte à **P3**.
4. Placer la résistance de 10 kΩ entre cette seconde patte, côté P3, et **GND**.
5. Vérifier chaque fil, puis brancher la carte.

:::warning 3,3 V au plus

Alimenter le montage avec la broche **3V3**, jamais avec du 5 V : une entrée de la carte ne supporte pas plus de 3,3 V. Une résistance de 10 kΩ porte des anneaux marron, noir, orange, puis souvent or.

:::

Les deux composants se partagent les 3,3 V : c'est un **diviseur de tension**. Plus il fait clair, plus la tension monte sur P3.

## Le programme

Deux fois par seconde, la carte mesure la lumière et écrit la valeur dans la console. Sa LED s'allume en vert s'il fait clair, en rouge s'il fait sombre.

```python file=.external/micropython-steami-sample/examples/inovmicro/i04-capteur-lumiere/main.py

```

**Dossier** : <LienSample id="inovmicro/i04-capteur-lumiere" />.

Passer la main au-dessus de la photorésistance : la valeur baisse. L'éclairer avec un téléphone : elle monte.

## Comment ça marche

- **Les réglages** : `SEUIL_CLAIR` sépare le clair du sombre, `PAUSE_MS` fixe le temps entre deux mesures.
- **La mesure** : `ADC(Pin('P3'))` prépare une entrée **analogique**, qui mesure une tension. `read_u16()` donne un nombre de 0 (0 V) à 65535 (3,3 V).
- **La décision** : `if lumiere > SEUIL_CLAIR:` compare la mesure au seuil. Le programme éteint d'abord la LED, puis allume la bonne couleur, pour ne pas mélanger le rouge et le vert.
- **L'arrêt** : la partie `finally:` éteint la LED quand le programme est interrompu.

## À essayer

1. Régler le seuil. Noter la valeur avec la main sur le capteur, puis à la lumière de la pièce. Choisir un nombre entre les deux : entre 12000 et 42000, prendre 27000.
2. Fabriquer une veilleuse : supprimer la ligne `leds.on(Led.GREEN)`. La LED ne s'allume plus que dans le noir.

**Défi** : distinguer trois niveaux, avec deux seuils : rouge quand il fait sombre, bleu entre les deux, vert quand il fait clair.

<details>
<summary>Une solution</summary>

En haut du programme, écrire deux seuils : `SEUIL_SOMBRE = 15000` et `SEUIL_CLAIR = 40000`. Remplacer ensuite tout le bloc `if` / `else` par :

```python norun
        leds.off()
        if lumiere < SEUIL_SOMBRE:
            leds.on(Led.RED)
        elif lumiere < SEUIL_CLAIR:
            leds.on(Led.BLUE)
        else:
            leds.on(Led.GREEN)
```

</details>

Les V1a et V1b ont un capteur de lumière sur la carte : voir [Lumière](/docs/software/micropython/explorer/lumiere). Ce montage fonctionne aussi avec elles.

## Pour comprendre

- [Photorésistance](https://fr.wikipedia.org/wiki/Photor%C3%A9sistance) : comment la lumière change la résistance du composant.
- [Diviseur de tension](https://fr.wikipedia.org/wiki/Pont_diviseur_de_tension) : deux résistances qui se partagent une tension.
- [Éclairage public](https://fr.wikipedia.org/wiki/%C3%89clairage_public) : allumer les rues au bon moment.

_D'après la fiche [Mesurer la lumière ambiante](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i04-capteur-lumiere) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Animer un servomoteur](/docs/software/micropython/apprendre/montages/servomoteur)
