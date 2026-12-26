---
title: Observer les broches
sidebar_label: Les broches
sidebar_position: 5
description: "Observer l'état des broches de la carte STeaMi au fil du temps avec le sous-onglet Réglage libre de l'analyseur logique de STeaMi Python."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore chronogramme chronogrammes -->

# Observer les broches

Un doigt appuie une fois sur un bouton. Le contact, lui, s'est-il fermé une seule fois ? L'œil ne peut pas le dire, `print()` non plus : tout va trop vite.

Le sous-onglet **Réglage libre** de l'[analyseur logique](./index.md) filme des broches de la carte et montre, instant par instant, si elles valent 0 ou 1 : un appui sur un bouton, une commande de servomoteur, un échange entre deux cartes. Pour les échanges de la carte avec ses capteurs, les autres sous-onglets sont plus simples : ils donnent directement les octets.

Sans carte, il observe les boutons A et B du [simulateur](../simulateur/observer.md#voir-le-signal-dun-bouton) : de quoi apprendre à lire et à mesurer un signal. Les autres broches demandent la vraie carte.

Il lit des niveaux logiques, pas des tensions. Ce n'est pas un voltmètre : il dit 0 ou 1, jamais 1,7 V.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

:::danger[3,3 V au plus]

Ne relier que des signaux de 0 à 3,3 V, **jamais de 5 V** : une tension trop haute peut abîmer la carte. Relier aussi la masse (GND) du montage à celle de la carte, sans quoi les niveaux lus n'ont pas de sens.

:::

## Première capture : le bouton A

Cette capture se fait sur la vraie carte. Aucun montage n'est nécessaire : la broche **P5** est reliée au bouton A de la carte. Elle vaut 1 au repos et 0 pendant l'appui.

1. Connecter la carte, vérifier que **Carte** est choisi et arrêter le programme en cours : pendant une capture, le programme de la carte ne tourne pas.
2. Ouvrir l'onglet **Analyseur logique**, puis le sous-onglet **Réglage libre**. Cocher **P5** et décocher **P1**.
3. Choisir la fréquence **10 kHz** et la durée **1 s**.
4. Dans **Déclenchement**, choisir **P5 passe à 0**.
5. Cliquer sur **Capturer**, puis appuyer brièvement sur le bouton A dans les 10 secondes.

[![Le sous-onglet Réglage libre avant la première capture : P5 cochée, fréquence 10 kHz, durée 1 s, déclenchement P5 passe à 0, et le bouton Capturer](/img/software/steami-python/analyseur-reglages.webp)](pathname:///img/software/steami-python/analyseur-reglages.webp)

Le tracé descend à 0 au moment de l'appui et remonte quand le bouton est relâché. En agrandissant le début avec la loupe **+**, chercher d'éventuels **rebonds** : plusieurs passages rapides entre 0 et 1. Les contacts d'un bouton peuvent rebondir l'un contre l'autre, comme une balle qui tombe, avant de se stabiliser. Beaucoup d'appuis n'en montrent aucun : recommencer plusieurs fois.

## Les réglages

Après une capture, les réglages se replient derrière un bouton qui les résume, à côté de **Capturer** : cliquer dessus pour les changer.

- **Broches à observer** : jusqu'à quatre parmi P1, P3, P4, P5, P7, P8, P10 et P11, sur le [connecteur de la carte](../../../../../hardware/main-components/connectors/edge-connector.md). P5 et P11 sont aussi les boutons A et B.
- **Fréquence** : le nombre de lectures par seconde, comme le nombre d'images par seconde d'un film. Trop basse, elle manque ce qui se passe entre deux lectures. La prendre au moins dix fois plus grande que celle du signal : 100 kHz pour un signal de 10 kHz au plus.
- **Durée** : les choix dépendent de la fréquence, car la mémoire de la carte limite le nombre de lectures.
- **Déclenchement** : **Tout de suite**, ou au moment où une broche observée passe à 0 ou à 1. Dans ce cas, la capture attend au plus 10 secondes, et l'instant 0 du tracé est celui du changement.

| Fréquence | Durées possibles  | Pour observer                                    |
| --------- | ----------------- | ------------------------------------------------ |
| 1 kHz     | de 2 s à 20 s     | des gestes : boutons, interrupteurs              |
| 10 kHz    | de 200 ms à 2 s   | un appui en détail, la commande d'un servomoteur |
| 100 kHz   | de 20 ms à 200 ms | un signal PWM, une liaison UART à 9 600 bauds    |
| 1 MHz     | de 2 ms à 20 ms   | des échanges rapides, comme un bus I²C à 100 kHz |

Pendant la capture, les broches cochées servent d'entrées : un signal à observer doit venir d'un montage, d'un module ou d'une autre carte.

## Lire et mesurer

[![Une capture de P1 et P3 à 100 kHz : les chronogrammes des deux broches ; les repères A et B, placés sur deux montées de P1, donnent 1,000 ms, soit 1,00 kHz si c'est une période, et P1 à 1 pendant 25 % du temps](/img/software/steami-python/analyseur.webp)](pathname:///img/software/steami-python/analyseur.webp)

Chaque broche a son **chronogramme** : la ligne est en haut quand la broche vaut 1, en bas quand elle vaut 0.

- À côté de **Capturer**, les loupes **+** et **−** (**Zoom avant**, **Zoom arrière**) agrandissent ou réduisent ; **Tout voir**, la double flèche, revient à la capture entière.
- Un clic sur un chronogramme place le repère **A**, Maj+clic le repère **B**.
- Au clavier, atteindre **A** ou **B** avec Tab. Les flèches déplacent le repère ; Maj+flèche droite ou gauche le pose exactement sur le **front** suivant ou précédent, le moment où une des broches change de niveau.
- Sous les chronogrammes s'affichent le temps entre A et B, la fréquence si cet intervalle est une période, et la part du temps que chaque broche passe à 1.

Sur la capture, A et B sont placés sur deux montées successives de P1 : le signal dure 1 ms, soit 1 kHz, et reste à 1 pendant 25 % du temps. C'est le **rapport cyclique** d'un signal PWM.

**Télécharger la capture (CSV)** enregistre la capture pour un tableur : une colonne `temps (ms)`, puis une colonne par broche.

## À essayer : l'appui le plus bref

Combien de temps dure l'appui le plus bref possible sur le bouton A ? Parier d'abord sur un nombre de millisecondes. Le simulateur suffit.

1. Vérifier que **Simulateur** est choisi, puis ouvrir **Réglage libre**. Choisir **P5**, **1 kHz**, **2 s** et le déclenchement **P5 passe à 0**.
2. Cliquer sur **Capturer**, puis toucher le bouton A le plus brièvement possible.
3. Placer le repère **A** au début de l'appui, à l'instant 0, et le repère **B** au moment où la ligne remonte. Le temps entre les deux est la durée de l'appui.

Recommencer trois fois : la durée est-elle toujours la même ?

<details>
<summary>Question : pendant un appui de 80 ms, combien de fois la broche est-elle lue ?</summary>

80 fois : à 1 kHz, il y a une lecture par milliseconde. À 10 kHz, il y en aurait 800. Un geste très bref pour un doigt laisse à la carte le temps de regarder bien des fois.

</details>

## Quand la capture n'aboutit pas

| Message                              | Solution                                                                              |
| ------------------------------------ | ------------------------------------------------------------------------------------- |
| « Aucun front sur … en 10 s »        | Vérifier le câblage, ou choisir **Tout de suite** pour voir si la broche change       |
| « Mémoire de la carte insuffisante » | Choisir une durée plus courte, ou redémarrer la carte avec **Ctrl-D** dans la console |
| « Arrêter d'abord le programme »     | Cliquer sur **Arrêter**, puis recommencer                                             |

## Voir aussi

- [Broches du connecteur Edge](../../../explorer/broches/connecteur/index.md) : entrées, sorties et PWM.
- [Broches et bus](../../../explorer/broches/index.md) : I²C, SPI et UART.
