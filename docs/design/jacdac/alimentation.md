---
title: Alimentation
sidebar_position: 3
description: "Ce que la norme Jacdac demande à un fournisseur d'énergie, ce que fournit le rail 5 V de la STeaMi d'après ses schémas, et les précautions de branchement."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Keycap Schottky Taiyo Yuden Breakout -->

# Alimentation des modules Jacdac

Le câble Jacdac transporte aussi l'énergie.

:::warning Valeurs calculées
Le courant disponible sur la STeaMi est ici **calculé** d'après les schémas et la documentation des composants. Ni la tension ni le courant du rail n'ont encore été mesurés, ni au multimètre ni à l'oscilloscope.
:::

<TOCInline toc={toc} />

## Ce que demande la norme

### Fournir ou consommer

Un appareil est soit **fournisseur** d'énergie, soit **consommateur**, soit alimenté de son côté. La carte fournit, les modules consomment.

| Fournisseur      | Courant nominal | Maximum | Obligation                                                     |
| ---------------- | --------------- | ------- | -------------------------------------------------------------- |
| À faible courant | 100 mA          | 120 mA  | Au moins 3,7 V à 120 mA                                        |
| À fort courant   | 900 mA          | 1000 mA | Au moins 4,3 V à 1 A, et dialogue avec les autres fournisseurs |

Un consommateur doit fonctionner entre **3,5 V et 5,5 V**. Les 5 V nominaux ne sont donc pas une valeur exacte à tenir, mais une réserve pour les pertes.

### La réserve de tension

Un câble a une résistance, et le courant la traverse deux fois : à l'aller par le fil d'alimentation, au retour par la masse. La norme admet 116 mΩ pour un câble de 35 cm, contacts compris. Avec 100 mA et trois câbles à la suite :

```text
0,1 A × 0,116 Ω × 2 (aller et retour) × 3 câbles = 0,07 V
```

La perte est faible à 100 mA. À 1 A elle serait dix fois plus grande : 0,7 V, sur une réserve de 1,5 V.

### Limiter le courant

Tout fournisseur doit avoir un **limiteur de courant électronique**. Il protège la carte et les câbles en cas de court-circuit ou de surcharge. Un fusible réarmable ne convient pas : sa résistance est trop grande et sa coupure trop imprécise.

### Quand il n'y a plus assez de courant

La tension baisse. Sous sa tension minimale, un microcontrôleur se remet à zéro : c'est un _brown-out_. Le module redémarre, consomme moins pendant ce temps, la tension remonte, puis tout recommence. Vu du programme, un module en sous-tension ressemble à un module qui redémarre sans raison.

## Ce que fournit la carte

Les éléments ci-dessous sont lus sur le schéma (feuille FP4) et la nomenclature de la V1c. La V1b a le même montage. Les V1a de série (indice A1) ont aussi un élévateur, avec quelques composants différents.

```text
+3V3 ──► U22 (élévateur, avec L5 et D25) ──► 5V_JD_PWR ──► J5 et J6
                                                │
                                               C87
```

| Repère   | Composant                      | Rôle                                                   |
| -------- | ------------------------------ | ------------------------------------------------------ |
| U22      | AP3015A (`AP3015AKTR-G1`)      | Élève le 3,3 V                                         |
| L5       | 10 µH                          | Emmagasine l'énergie entre deux commutations           |
| R56, R59 | 1 MΩ et 324 kΩ                 | Règlent la sortie : 1,23 V × (1 + 1000 / 324) ≈ 5,03 V |
| C87      | 47 µF, tension nominale de 4 V | Lisse la tension de sortie                             |

Le schéma nomme ce réseau `5V_JD_PWR@100mA`. Trois points s'écartent de la norme ou de ce nom.

:::note Prototypes V1a à l'indice A
Les cinq prototypes à l'indice A n'ont pas U22 : J5 et J6 y reçoivent directement le 3,3 V. Cette tension est inférieure aux 3,5 V à partir desquels la norme garantit le fonctionnement d'un module. Un module peut marcher sur ces cartes, sans garantie. L'indice de chaque carte est expliqué dans [Révisions](../../hardware/revisions.md).
:::

### Le courant réellement disponible {#courant}

L'AP3015A cesse de charger l'inductance quand son courant atteint environ 100 mA (de 75 à 125 mA selon l'exemplaire). Cette valeur n'est pas le courant de sortie, pour deux raisons :

1. **C'est une pointe.** Le courant monte à 100 mA, puis redescend vers 15 mA à chaque cycle. En moyenne, il vaut environ 57 mA.
2. **Élever la tension coûte du courant.** L'énergie se conserve : plus de volts en sortie, donc moins d'ampères.

```text
baisse à chaque cycle : (5,03 + 0,4 − 3,3) V ÷ 10 µH × 400 ns ≈ 85 mA
courant moyen         : 100 − 85 ÷ 2                          ≈ 57 mA
courant de sortie     : 57 × 3,3 ÷ (5,03 + 0,4)               ≈ 35 mA
```

Les 0,4 V sont la chute de tension dans la diode D25. Les autres pertes sont négligées. Avec la tolérance du composant, le calcul donne de **20 à 50 mA**, loin des 100 mA du nom du réseau.

La même famille contient l'AP3015, sans « A », dont la limite est de 350 mA (300 mA au moins). Le même calcul lui donne environ 190 mA. Le marquage du boîtier les distingue : `G6F` pour l'AP3015A, `G6E` pour l'AP3015. Le marquage lu sur une carte est `G6F`.

Le calcul inverse donne le même écart. **Calculé** : fournir 100 mA sous 5 V demande environ 165 mA en moyenne dans l'inductance, soit une pointe un peu au-dessus de 200 mA, deux fois la limite de l'AP3015A.

La nomenclature décrit U22 par la mention « 1 Sortie 75mA (Commutateur) ». Ces 75 mA sont le minimum garanti de la limite de commutation, côté 3,3 V, et non un courant de sortie. L'origine du choix de ce composant est **supposée** : une confusion entre ces deux courants. Seul le concepteur de la carte peut le confirmer.

### Pas de limiteur de courant

La sortie de U22 va directement aux connecteurs J5 et J6. La norme demande un limiteur entre les deux.

L'[adaptateur de référence pour micro:bit](https://github.com/microsoft/jacdac-ddk/tree/main/electronics/deprecated_form_factor/altium_deprecated/module-reference-designs/JacdacMicroBitShieldLP%2029-0.6), publié avec les modèles de conception de Jacdac, part lui aussi d'un 3,3 V. La comparaison, lue sur les schémas :

| Point                   | Adaptateur de référence pour micro:bit                       | STeaMi V1b et V1c              |
| ----------------------- | ------------------------------------------------------------ | ------------------------------ |
| Tension de sortie       | 4,1 V                                                        | 5,03 V                         |
| Limiteur de courant     | TPS2553 : 75 mA typique, 100 mA au plus, réessai automatique | Aucun                          |
| Condensateurs de sortie | Tension nominale de 10 V                                     | C87 : tension nominale de 4 V  |
| Courant tiré du 3,3 V   | 145 mA pour 100 mA en sortie, d'après une note du schéma     | Limité par U22, voir ci-dessus |

:::danger Éviter les courts-circuits
Sans limiteur, rien ne coupe proprement le rail 5 V en cas de court-circuit entre l'alimentation et la masse d'un connecteur Jacdac.
:::

### Un condensateur prévu pour 4 V

C87 est un condensateur de tension nominale 4 V sur un rail d'environ 5 V. Il travaille donc au-dessus de cette tension tant que la carte est allumée. Sa valeur a changé entre deux indices de la carte :

| Indice            | C87 sur le schéma | C87 dans la nomenclature                                       |
| ----------------- | ----------------- | -------------------------------------------------------------- |
| A1 (V1a de série) | 47 µF, 6,3 V      | pas de nomenclature pour cet indice                            |
| B1 (V1b)          | 47 µF, 4 V        | Taiyo Yuden `AMK107BBJ476MA-RE`, 47 µF, 4 V, X5R, boîtier 0603 |
| C (V1c)           | 47 µF, 4 V        | la même référence                                              |

C3 a la même référence et partage la même ligne de nomenclature, mais il est sur le 3,3 V, sous sa tension nominale. Un regroupement des deux pièces lors du passage à l'indice B1 est **supposé**.

Un condensateur céramique de ce type perd une bonne part de sa capacité près de sa tension nominale : le rail a peut-être bien moins que 47 µF. L'effet sur les cartes n'est pas connu, et aucune panne de C87 n'a été vue. La pièce réellement montée sur les V1b et les V1c est à confirmer : ces lignes ne lisent que les fichiers de conception.

Ces trois points sont suivis dans [steami-reference-design#31](https://github.com/steamicc/steami-reference-design/issues/31).

## Ce que montrent les essais

**Mesuré** : huit modules du kit A, la même carte V1c, le même programme MicroPython. Seul change l'appareil qui alimente la ligne :

| Alimentation des huit modules    | Redémarrages en 180 s |
| -------------------------------- | --------------------- |
| Adaptateur Jacdac d'un micro:bit | 0                     |
| STeaMi V1c                       | 60                    |

Une surcharge de U22 semblait l'expliquer. D'autres essais l'écartent : un Keycap Button redémarre même seul sur la carte, et ajouter un module Power ne change rien tant que le 5 V de la carte reste relié. Le courant calculé plus haut est une limite de conception, pas la cause de ces redémarrages. Le détail est dans [Modules qui redémarrent](./redemarrages.md#alimentation).

Les mêmes modules, alimentés par la carte, redémarrent autant sous MakeCode et sous CODAL que sous MicroPython et Arduino. Alimentés par l'adaptateur du micro:bit, ils ne redémarrent sous aucune des piles essayées. Les redémarrages suivent donc l'alimentation, pas le logiciel : voir [La pile logicielle ne change rien](./redemarrages.md#pile).

Chaque redémarrage dure de 0,3 à 2,1 s, ce qui correspond à une remise à zéro simple du module (voir [Combien de temps dure un redémarrage](./redemarrages.md#duree)). Une ondulation ou des chutes brèves du rail restent **supposées** : rien n'a été mesuré.

### Les mesures à faire {#a-mesurer}

Aucune de ces mesures n'est faite. Elles sont suivies dans [steami-reference-design#31](https://github.com/steamicc/steami-reference-design/issues/31) et [micropython-steami-lib#855](https://github.com/steamicc/micropython-steami-lib/issues/855).

1. Le 5 V à l'oscilloscope, sur la cathode de D25 : sans module, avec un seul Keycap Button, puis avec huit modules.
2. La tension et le courant du rail avec un module, puis huit. Sous 3,5 V, un module n'est plus tenu de fonctionner.
3. Le 3,3 V à l'intérieur d'un Keycap Button pendant qu'il redémarre.
4. La tension du rail quand un module Power et la carte alimentent ensemble la ligne.
5. La pièce réellement montée en C87.
6. Sur une seule carte, à titre d'essai : un `AP3015KTR-G1` à la place de U22, même boîtier et même brochage. Sans limiteur, il pourrait dépasser les 120 mA de la norme : ce n'est pas une correction définitive.

## Ce qu'il ne faut pas brancher {#interdits}

La carte fournit son 5 V sans limiteur. Les montages suivants mettent deux alimentations l'une contre l'autre, ou une tension de trop sur un appareil.

:::danger Deux cartes, jamais par un câble complet
Chaque STeaMi produit son propre 5 V sur J5 et J6. Pour relier deux cartes, par exemple une carte et un [émulateur](./emulateur.md), ou deux cartes qui se parlent en liaison série par le connecteur, utiliser un câble dont le conducteur 5 V est coupé. Les données et la masse suffisent.
:::

- **Un appareil en 3,3 V relié au connecteur.** Le connecteur peut servir de simple liaison série (voir [Émettre et recevoir avec la STeaMi](./steami.md)). Le projet [RobotIA](https://github.com/steamicc/RobotIA) y relie ainsi une caméra alimentée en 3,3 V : seules la masse et la ligne de données sont branchées, et le conducteur 5 V du câble est isolé.
- **La Breakout Board du Climate Action Kit.** Elle a sa propre batterie. La relier par un câble Jacdac sans fil 5 V et ne jamais insérer la STeaMi dans son connecteur, dont le 3,3 V est relié directement à celui de la carte. Voir [La Breakout Board](./kit-climat.md#breakout).
- **Un module Power et la carte ensemble.** Ce montage a servi pendant les comptages de [Modules qui redémarrent](./redemarrages.md#alimentation). La tension du rail n'y a pas été mesurée, et il ne réduit pas les redémarrages. Pour alimenter une chaîne par un module Power, préférer un câble sans conducteur 5 V vers la carte.

Avant de brancher un câble modifié, vérifier au multimètre que le contact 5 V n'est plus relié d'un bout à l'autre, et que les données et la masse le sont encore.

## En pratique

- Brancher peu de modules à la fois sur la carte, pour rester dans le courant calculé.
- [Trier les Keycap Button](./redemarrages.md#trier) avant un atelier : certains exemplaires redémarrent, même branchés seuls.
- Garder les LED à faible luminosité : une LED allumée consomme bien plus qu'un bouton.
- Garder les modules écartés, sur une surface qui ne conduit pas, et ne pas laisser un module Power dans la chaîne sans son chargeur : dans les deux cas, [toute la chaîne peut s'éteindre](./kit-b.md#power-coupure).
- Prévoir une alimentation à part pour les servomoteurs, les relais et les rubans de LED. Le module Power du kit B de KittenBot est fait pour cela. Il a alimenté seul une chaîne de neuf modules pendant 90 s sans redémarrage, une fois deux Keycap Button fragiles retirés, avec un câble sans conducteur 5 V vers la carte.

### Mesurer le rail

Sur la face avant de la V1c, U22 est au bord gauche, juste sous le connecteur J5.

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/jacdac/rail-5v-v1c.webp" alt="Gros plan du bord gauche de la face avant de la STeaMi V1c. De haut en bas, quatre repères : l'élévateur U22, la borne droite de la diode D25, le condensateur C87 et la pastille dorée GND." loading="lazy" width="1133" height="1114" style={{width: '100%', maxWidth: '600px', height: 'auto'}} />
<figcaption>Face avant de la V1c, sous le connecteur J5 : les points de mesure du 5 V et de la masse.</figcaption>
</figure>

1. Régler un multimètre en tension continue.
2. Poser la pointe noire sur la pastille `GND`.
3. Poser la pointe rouge sur la borne droite de D25, côté bague (cathode). Les bornes sont proches : ne pas toucher deux composants à la fois avec la pointe.
4. Lire la tension avec un seul module branché, puis avec tous.

Sous 3,5 V, les modules ne sont plus tenus de fonctionner.

## Voir aussi

- [Modules qui redémarrent](./redemarrages.md) : les essais qui ont écarté la surcharge du rail.
- [Ce que tolèrent les vrais modules](./tolerances.md) : les mesures faites avec des modules alimentés par la carte.
- [Alimentation : boost 5V Jacdac](../../hardware/main-components/power/index.md#boost-5v-jacdac--ap3015) : le montage selon la release de la carte.
- [Spécification électrique](https://jacdac.github.io/jacdac-docs/reference/electrical-spec/) et [guide de conception](https://jacdac.github.io/jacdac-docs/ddk/design/electrical/) de Jacdac.
