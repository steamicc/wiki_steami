---
title: Mesurer la lumière
sidebar_position: 3
description: "Une photorésistance, et une LED qui dit s'il fait clair ou sombre."
---

<!-- cspell:ignore Novmicro -->

# Mesurer la lumière

Les lampadaires s'allument quand le jour baisse. L'écran d'un téléphone s'éclaircit au soleil. Ces objets mesurent la lumière qu'ils reçoivent.

La V1c n'a pas de capteur de lumière. Une **photorésistance** lui en donne un : ce petit composant laisse mieux passer le courant quand il fait clair.

**Matériel** : la carte, un adaptateur pour le connecteur edge, une plaque d'essai, une photorésistance, une résistance de 10 kΩ et des fils ([où les acheter](/docs/hardware/ou-se-procurer#montages)). **Durée** : environ 35 minutes.

## Le montage

![Une photorésistance entre 3V3 et P3, une résistance de 10 kΩ entre P3 et GND](/img/diagrams/montage-photoresistance.svg)

La plaque d'essai est expliquée dans [Un premier circuit](/docs/software/blocs/apprendre/montages/premier-circuit). La photorésistance et la résistance se branchent dans n'importe quel sens. Débrancher la carte, puis :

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

<Blocs sample="inovmicro/i04-capteur-lumiere" alt="Programme en blocs qui fixe SEUIL_CLAIR à 30000, lit la valeur analogique sur la broche P3 convertie entre 0 et 65535 et l'affiche dans la console toutes les 500 ms. La LED de la STeaMi s'allume en vert au-dessus du seuil et en rouge en dessous." />

Passer la main au-dessus de la photorésistance : la valeur baisse. L'éclairer avec un téléphone : elle monte.

## Comment ça marche

- **Le seuil** : la variable `SEUIL_CLAIR` sépare le clair du sombre.
- **La mesure** : <Selon vittascience="lire la broche analogique" makecode="valeur analogique de la broche P3" /> mesure la tension de P3 et donne un nombre de 0 à <Selon vittascience="4095" makecode="1023" />. Un calcul en tire la variable `part`, de 0 à 1. Multipliée par 65535, elle devient `lumiere`, un nombre entier de 0 à 65535 environ.
- **La décision** : le bloc **si / sinon** compare la mesure au seuil. Le programme éteint d'abord la LED, puis allume la bonne couleur, pour ne pas mélanger le rouge et le vert.

<Vittascience>

Le calcul de `part` est une division par 4095. À l'arrêt, le programme éteint la LED.

</Vittascience>

<MakeCode>

Le calcul de `part` multiplie la mesure par 4, puis la divise par 4095. Les seuils ont ainsi la même valeur dans tous les langages du wiki.

</MakeCode>

## À essayer

1. Régler le seuil. Noter la valeur avec la main sur le capteur, puis à la lumière de la pièce. Choisir un nombre entre les deux : entre 12000 et 42000, prendre 27000.
2. Fabriquer une veilleuse : retirer le bloc qui allume la LED en vert. La LED ne s'allume plus que dans le noir.

**Défi** : distinguer trois niveaux, avec deux seuils : rouge quand il fait sombre, bleu entre les deux, vert quand il fait clair. Le bouton **+** du bloc **si** ajoute un cas **sinon si**.

Les V1a et V1b ont un capteur de lumière sur la carte : voir [Lumière](/docs/software/blocs/explorer/lumiere). Ce montage fonctionne aussi avec elles.

## Pour comprendre

- [Photorésistance](https://fr.wikipedia.org/wiki/Photor%C3%A9sistance) : comment la lumière change la résistance du composant.
- [Diviseur de tension](https://fr.wikipedia.org/wiki/Pont_diviseur_de_tension) : deux résistances qui se partagent une tension.
- [Éclairage public](https://fr.wikipedia.org/wiki/%C3%89clairage_public) : allumer les rues au bon moment.

**Pour la classe, avec MakeCode** : la fiche [Mesurer la lumière ambiante avec MakeCode](https://wiki.labaixbidouille.com/ressources/lets-steam/r1as04-capteur-lumiere) du projet Let's STEAM, avec un module Jacdac à la place du montage. Elle contient des notes pour l'enseignant, les corrigés et une version à imprimer.

_D'après la fiche [Mesurer la lumière ambiante](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i04-capteur-lumiere) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Animer un servomoteur](/docs/software/blocs/apprendre/montages/servomoteur)
