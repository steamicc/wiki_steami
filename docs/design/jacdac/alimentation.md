---
title: Alimentation
sidebar_position: 3
---

import TOCInline from '@theme/TOCInline';

# Alimentation des modules Jacdac

Le câble Jacdac transporte aussi l'énergie. Cette page rappelle ce que demande la norme, puis la compare au rail 5 V de la carte.

:::warning Valeurs calculées
Le courant disponible sur la STeaMi est ici **calculé** d'après les schémas et la documentation des composants. Ni la tension ni le courant du rail n'ont encore été mesurés.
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

L'AP3015A cesse de charger l'inductance quand son courant atteint environ **100 mA** (de 75 à 125 mA selon l'exemplaire). Cette valeur n'est pas le courant de sortie, pour deux raisons :

1. **C'est une pointe.** Le courant monte à 100 mA, puis redescend vers 15 mA à chaque cycle. En moyenne, il vaut environ 57 mA.
2. **Élever la tension coûte du courant.** L'énergie se conserve : plus de volts en sortie, donc moins d'ampères.

```text
baisse à chaque cycle : (5,03 + 0,4 − 3,3) V ÷ 10 µH × 400 ns ≈ 85 mA
courant moyen         : 100 − 85 ÷ 2                          ≈ 57 mA
courant de sortie     : 57 × 3,3 ÷ (5,03 + 0,4)               ≈ 35 mA
```

Les 0,4 V sont la chute de tension dans la diode D25. Les autres pertes sont négligées. Avec la tolérance du composant, le calcul donne de **20 à 50 mA**, loin des 100 mA du nom du réseau.

La même famille contient l'AP3015, sans « A », dont la limite est de 350 mA. Le même calcul lui donne environ 190 mA. Le marquage du boîtier les distingue : `G6F` pour l'AP3015A, `G6E` pour l'AP3015. Le marquage lu sur une carte est `G6F`.

### Pas de limiteur de courant

La sortie de U22 va directement aux connecteurs J5 et J6. La norme demande un limiteur entre les deux. L'adaptateur Jacdac de référence pour micro:bit, qui part lui aussi d'un 3,3 V, élève la tension à 4,1 V puis passe par un limiteur réglé à 75 mA.

:::danger Éviter les courts-circuits
Sans limiteur, rien ne coupe proprement le rail 5 V en cas de court-circuit entre l'alimentation et la masse d'un connecteur Jacdac.
:::

### Un condensateur prévu pour 4 V

C87 est un condensateur de tension nominale 4 V sur un rail d'environ 5 V. Il travaille donc au-dessus de cette tension. L'effet sur les cartes n'est pas connu.

Ces trois points sont suivis dans [steami-reference-design#31](https://github.com/steamicc/steami-reference-design/issues/31).

## Ce que montrent les essais

Huit modules du kit A, la même carte V1c, le même programme. Seul change l'appareil qui alimente la ligne :

| Alimentation des huit modules    | Redémarrages en 180 s |
| -------------------------------- | --------------------- |
| Adaptateur Jacdac d'un micro:bit | 0                     |
| STeaMi V1c                       | 60                    |

Une surcharge de U22 semblait l'expliquer. D'autres essais l'écartent : un Keycap Button redémarre même seul sur la carte, et ajouter un module Power ne change rien tant que le 5 V de la carte reste relié. Le courant calculé plus haut est une limite de conception, pas la cause de ces redémarrages. Le détail est dans [Modules qui redémarrent](./redemarrages.md#alimentation).

## En pratique

- Brancher peu de modules à la fois sur la carte, pour rester dans le courant calculé.
- [Trier les Keycap Button](./redemarrages.md#trier) avant un atelier : certains exemplaires redémarrent, même branchés seuls.
- Garder les LED à faible luminosité : une LED allumée consomme bien plus qu'un bouton.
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

- [Alimentation : boost 5V Jacdac](/docs/hardware/main-components/power/#boost-5v-jacdac--ap3015) : le montage selon la release de la carte.
- [Spécification électrique](https://jacdac.github.io/jacdac-docs/reference/electrical-spec/) et [guide de conception](https://jacdac.github.io/jacdac-docs/ddk/design/electrical/) de Jacdac.
