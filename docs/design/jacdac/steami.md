---
title: Émettre et recevoir avec la STeaMi
sidebar_position: 4
description: 'La couche physique de Jacdac sur la STeaMi : câblage, rôle des broches PB6 et PB7, durées mesurées sur la ligne et rythme des bibliothèques, pile par pile.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Mbaud HDSEL Uart -->

# Émettre et recevoir avec la STeaMi

Comment la carte applique la norme avec l'USART1 du STM32WB55, et les pièges rencontrés en écrivant les pilotes. La page se limite à la couche physique. Quatre piles l'utilisent, et elles ne règlent pas l'USART de la même façon : la bibliothèque MicroPython, la bibliothèque Arduino, MakeCode et CODAL, ces deux dernières avec le même pilote de port série. Le détail de chaque pile est dans [La bibliothèque MicroPython](./micropython.md), [La bibliothèque Arduino](./arduino.md) et [Jacdac sous MakeCode et CODAL](./makecode-codal.md).

<TOCInline toc={toc} />

## Le câblage

**Conception** (schémas des indices B1 et C, bloc Jacdac identique) : les broches PB6 et PB7 de l'USART1 sont reliées ensemble par deux résistances de 0 Ω, puis à la ligne du connecteur par une résistance de 220 Ω et un filtre (33 pF et une perle de ferrite de 1 kΩ). C'est le filtre recommandé par Jacdac.

[![PB6, qui émet, et PB7, qui écoute, sont reliées ensemble sur la carte. La ligne passe ensuite par une résistance de 220 ohms et un filtre de 33 pF et une ferrite, puis arrive au connecteur Jacdac. La carte entend donc ses propres trames et doit les ignorer. Au repos, PB6 lâche la ligne, sinon aucun module ne peut répondre.](/img/diagrams/jacdac-cablage.svg)](pathname:///img/diagrams/jacdac-cablage.svg)

Chaque pile choisit la broche par laquelle l'USART écoute :

| Pile              | Émet par | Écoute par                                 | Rôle de PB7                                                     |
| ----------------- | -------- | ------------------------------------------ | --------------------------------------------------------------- |
| MicroPython       | PB6      | PB7, entrée de l'USART1                    | Réception ; lue aussi comme simple broche juste avant d'émettre |
| Arduino           | PB6      | PB6, USART1 en mode à un fil (bit `HDSEL`) | Simple entrée, lue pour voir l'impulsion de départ d'un module  |
| MakeCode et CODAL | PB6      | PB6, USART1 en mode à un fil (bit `HDSEL`) | Inutilisée par le pilote `STM32SingleWireSerial`                |

Deux conséquences du câblage :

- les trames de la carte reviennent sur son entrée. Ce qu'elle en fait dépend de la pile, voir [La carte et ses propres trames](#echo) ;
- au repos, PB6 ne doit pas tenir la ligne à 3,3 V.

## La broche d'émission change de rôle

[![Au repos, PB6 est en drain ouvert : elle lâche la ligne, qui reste haute. Elle met la ligne à 0 pour l'impulsion de départ, la laisse haute pendant la pause, envoie les octets en sortie normale, remet la ligne à 0 pour l'impulsion de fin, puis lâche la ligne. Les modules ne peuvent répondre que lorsque PB6 a lâché la ligne.](/img/diagrams/jacdac-broche-emission.svg)](pathname:///img/diagrams/jacdac-broche-emission.svg)

| Moment                         | Réglage de PB6                                  | Effet                                                 |
| ------------------------------ | ----------------------------------------------- | ----------------------------------------------------- |
| Repos et réception             | Drain ouvert, résistance de tirage vers le haut | Les modules peuvent mettre la ligne à 0               |
| Pendant une trame              | Sortie normale (_push-pull_)                    | Fronts nets à 1 Mbaud                                 |
| Impulsions de départ et de fin | Sortie mise à 0 par le GPIO ou par l'USART      | Une durée choisie, sans rapport avec celle d'un octet |

:::warning Symptôme d'un mauvais réglage
PB6 laissée en sortie normale au repos empêche toute réception : la carte émet correctement et n'entend jamais de réponse.
:::

Qui rend la ligne à la fin d'une trame dépend de la pile :

- MicroPython : le code natif qui envoie la trame remet PB6 en drain ouvert avant de rendre la main à Python (`start()` dans [`jacdac_native.py`][native]).
- Arduino : en mode à un fil, l'USART relâche lui-même PB6 dès qu'il n'envoie rien, même quand la broche est encore en sortie normale ; le programme la remet ensuite en drain ouvert. **Mesuré** sur une carte : ligne relâchée moins de 55 µs après le dernier bit. Avant ce réglage, un croquis retenu dans une interruption à la fin d'une trame laissait PB6 tenue haute contre un module ([arduino-steami-lib#659](https://github.com/steamicc/arduino-steami-lib/issues/659)).
- MakeCode et CODAL : hors d'une émission, la broche est une entrée avec tirage vers le haut ; le pilote ne pousse jamais la ligne à 1 après l'impulsion de fin.

## Émettre une trame

Les étapes sont les mêmes dans les deux bibliothèques :

1. Attendre 1 ms depuis la fin de la trame précédente de la carte, puis regarder la ligne pendant 100 µs. Si elle bouge, renoncer et recommencer un peu plus tard, dix fois au plus ; ensuite la trame part quand même.
2. Passer PB6 en sortie normale, envoyer l'impulsion de départ, attendre la pause.
3. Envoyer les octets sans trou.
4. Envoyer l'impulsion de fin aussitôt après le dernier octet.
5. Rendre la ligne.

Le regard de l'étape 1 dure plus longtemps que la pause d'un module entre son impulsion de départ et son premier octet. Pendant cette pause, l'USART ne tient encore aucun octet : compter les octets reçus ne suffit pas à voir qu'un module a pris la parole.

Ce qui change d'une pile à l'autre :

| Étape               | MicroPython                                             | Arduino                                                       | MakeCode et CODAL                                                              |
| ------------------- | ------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Avant d'émettre     | Regard de 100 µs sur PB7, dans le même appel natif      | Regard de 100 µs, interruptions actives                       | Délai aléatoire de 87 à 214 µs, puis retour en réception si la ligne est basse |
| Impulsion de départ | _Break_ de l'USART, dix bits                            | GPIO, 11 µs, interruptions coupées                            | Attente de 9 µs dans le code                                                   |
| Pause               | `pause(53, 0)`, comptée sur SysTick                     | `delayMicroseconds(60)`, interruptions actives, durée mesurée | Attente de 30 µs, qui vise 51 µs sur la ligne                                  |
| Octets              | Boucle native : écriture de `TDR`, attente du bit `TC`  | DMA1, canal 3                                                 | DMA1, canal 3                                                                  |
| Impulsion de fin    | PB6 en sortie basse 12 µs, dans la même fonction native | _Break_ de l'USART, demandé par le DMA à la place d'un octet  | GPIO, depuis l'interruption du DMA, après le bit `TC`                          |

En MicroPython, toute la trame tient dans un seul appel natif, regard compris. Entre deux instructions Python, l'interpréteur peut exécuter un Ctrl-C en attente ou une fonction planifiée : un regard fait depuis Python laissait à un module le temps de commencer sa trame ([micropython-steami-lib#950](https://github.com/steamicc/micropython-steami-lib/pull/950)). Sans code natif, ou quand la trame est forcée, la bibliothèque garde l'ancien chemin : `UART.sendbreak()`, `pause(45, 0)`, puis les octets.

Durées sur la ligne, en µs. Sauf les valeurs marquées « consigne » ou « visée », elles ont été relevées par une seconde carte qui échantillonne la ligne toutes les 0,25 µs :

| Étape               | Norme   | MicroPython | Arduino                          | MakeCode et CODAL | micro:bit | Module Slider |
| ------------------- | ------- | ----------- | -------------------------------- | ----------------- | --------- | ------------- |
| Impulsion de départ | 11 à 15 | 10          | 11 (consigne)                    | 11,75 à 12        | 15 à 16   | 12,5          |
| Pause               | 60 à 89 | 74,5        | 60 (consigne), 65 à 66 relevés   | 51 (visée)        | 52        | 57            |
| Vide avant la fin   | 0 à 80  | 12,75       | 0 (_break_ enchaîné par l'USART) | 1,75 à 2          | 10        | 0             |
| Impulsion de fin    | 11 à 15 | 13,25       | 12 (consigne)                    | 12,5 à 12,75      | 12        | 13,5          |

- **Mesuré**, MicroPython : pause, vide et impulsion de fin relevés par l'émulateur sur une carte, dans [micropython-steami-lib#950](https://github.com/steamicc/micropython-steami-lib/pull/950). La pause y est comptée de l'impulsion de départ au premier octet. L'impulsion de départ vient d'un relevé plus ancien : c'est le _break_ de l'USART, qui dure dix bits. Elle est un peu courte et aucun module essayé ne la refuse.
- **Mesuré**, Arduino : la pause nominale de 65 à 66 µs vient de [arduino-steami-lib#660](https://github.com/steamicc/arduino-steami-lib/issues/660). Une interruption du croquis peut l'allonger, voir plus bas. Le _break_ de l'USART dure dix bits ; la ligne est relâchée pendant qu'il la tient basse, et sa remontée lente porte l'impulsion à 12 µs.
- **Mesuré**, MakeCode et CODAL : impulsions relevées sur une STeaMi sous MakeCode, cœur à 64 MHz (307 trames) ; vide avant la fin relevé sous CODAL à 32 MHz (34 trames, [letssteam/codal-stm32#118](https://github.com/letssteam/codal-stm32/pull/118)). Les 51 µs de pause sont la valeur visée par le code ; à confirmer à 64 MHz. Le détail par fréquence de cœur est dans [Jacdac sous MakeCode et CODAL](./makecode-codal.md#durees).
- Le micro:bit et le Slider ont eux-mêmes une pause un peu plus courte que le tableau de la norme.

La pause MicroPython bouge de 5 à 15 µs dès que du code Python est déplacé entre l'impulsion de départ et les octets. Toute modification de `Port._frame()` ou de `start()` demande donc de la mesurer de nouveau avec l'[émulateur](./emulateur.md).

### Aucun silence dans une trame {#vide}

La norme admet jusqu'à 80 µs entre deux octets, et autant avant l'impulsion de fin. **Mesuré** sur quelques modules des kits A et B : un silence de 60 µs dans une trame de la carte suffit à en faire redémarrer certains, et une seconde trame de la carte commencée moins de 1 ms après la précédente aussi. Les chiffres et les conditions des essais sont dans [Ce que tolèrent les vrais modules](./tolerances.md#silence).

Trois règles en viennent, appliquées par les deux bibliothèques :

- enchaîner les octets et l'impulsion de fin sans rien entre eux. En MicroPython, quelques appels Python entre les deux créaient un vide de 63 µs ([micropython-steami-lib#849](https://github.com/steamicc/micropython-steami-lib/issues/849)) ;
- ne jamais laisser une interruption ouvrir un trou dans une trame, voir la section suivante ;
- laisser 1 ms entre la fin d'une trame de la carte et le début de la suivante. Rien n'est attendu après une trame reçue d'un module.

## Attendre quelques microsecondes

Une interruption au milieu d'une trame y ajoute un trou. Les deux bibliothèques ne s'en protègent pas de la même façon.

| Trame                             | MicroPython                                                                                                   | Arduino                                                                 |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Envoyée par le programme          | Interruptions coupées pendant toute la trame (`disable_irq()`)                                                | Interruptions coupées pendant l'impulsion de départ, soit 12 µs environ |
| Annonce envoyée en arrière-plan   | Interruptions coupées, sauf celle de la console série (LPUART1) ; SysTick continue                            | Comme les autres trames                                                 |
| Ce qui garantit l'absence de trou | Le code natif n'est pas interrompu, sauf quelques microsecondes par la console ou SysTick pendant une annonce | Le DMA fournit les octets et la demande de _break_ à l'USART            |

En MicroPython :

- `sleep_us()` n'est pas fiable quand les interruptions sont coupées. La fonction native `pause()` compte les cycles du compteur SysTick.
- Un appel de fonction Python dure une dizaine de microsecondes : à cette échelle, le code Python ordinaire ne convient pas.
- L'UART de la console n'a pas de file d'attente matérielle. Avec toutes les interruptions coupées pendant l'annonce, un fichier envoyé à la carte perd des octets. **Mesuré** sur une carte : un fichier de 40 Ko copié par `mpremote` pendant 50 trames d'arrière-plan par seconde revient identique avec le réglage actuel, et la copie échoue quand tout est coupé ([micropython-steami-lib#919](https://github.com/steamicc/micropython-steami-lib/pull/919)).
- Rendre les interruptions demande une précaution propre à MicroPython, décrite dans [La bibliothèque MicroPython](./micropython.md#interruptions).

En Arduino :

- `tone()` bascule le buzzer depuis une interruption de minuterie. Des interruptions coupées plus de 20 µs par trame s'entendent dans une note ([arduino-steami-lib#598](https://github.com/steamicc/arduino-steami-lib/pull/598)). La bibliothèque ne les coupe donc que pour l'impulsion de départ.
- La pause entre l'impulsion de départ et le premier octet reste exposée : une interruption du croquis l'allonge de sa propre durée, et les vrais modules ignorent alors la trame. Le port mesure cette pause ; quand elle dépasse la consigne de plus de 40 µs et que la lecture reste sans réponse, le bus renvoie la trame sans compter l'essai. Mesures et détail dans [La bibliothèque Arduino](./arduino.md#pause).

## Recevoir sans rien perdre

À 1 Mbaud, un octet arrive toutes les 10 µs.

| Pile              | Réception                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------- |
| MicroPython       | Tampon de 4096 octets rempli par l'USART, relu toutes les 50 ms par une minuterie                    |
| Arduino           | DMA1, canal 2, vers un tampon circulaire de 512 octets ; aucune interruption par octet               |
| MakeCode et CODAL | DMA1, canal 2 ; l'interruption d'erreur de l'USART signale l'impulsion de fin et arrête le transfert |

Une interruption par octet, comme le fait par défaut la couche HAL, perd des données avec un cœur à 32 MHz.

Trois règles pour décoder :

- l'impulsion de fin met l'USART en erreur de trame : effacer cette erreur et continuer, sans arrêter la réception ;
- les impulsions laissent des octets nuls ou parasites dans le tampon. Chercher le début d'une trame en vérifiant la taille puis le contrôle, et avancer d'un octet en cas d'échec ;
- une trame peut être coupée entre deux lectures du tampon : garder la fin pour la fois suivante.

### La carte et ses propres trames {#echo}

Le câblage ramène chaque trame émise sur l'entrée de la carte. La suite dépend de la pile :

- Arduino : le DMA reçoit aussi les trames de la carte. Le bus les écarte au tri des paquets : une commande (drapeau `0x01`) ou une annonce sans service ne vient pas d'un module.
- MicroPython : la carte ne relit pas ses trames, puisque ses interruptions sont coupées pendant l'envoi. Le tri écarte de toute façon les commandes. Seule exception : une annonce d'arrière-plan envoyée sans code natif.

Dans les deux cas, un pilote ignore les commandes qu'il lit : elles viennent de lui ou d'un autre client.

## Le rythme des bibliothèques

Valeurs communes aux bibliothèques MicroPython et Arduino :

| Action                          | Valeur                                           | Raison                                                                 |
| ------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------- |
| Annonce du client               | toutes les 500 ms                                | Dit aux modules que la carte est là                                    |
| Découverte au démarrage         | 600 ms d'écoute                                  | Les modules KittenBot ne répondent pas à une demande d'annonce         |
| Attente d'une réponse           | 30 ms, puis 2 nouveaux essais                    | Compense une trame perdue                                              |
| Module considéré absent         | après 2 s de silence, contrôle toutes les 200 ms | Environ quatre annonces manquées                                       |
| Réponse réutilisée              | pendant 50 ms                                    | Une boucle rapide n'encombre pas la ligne                              |
| Entre deux trames de la carte   | 1 ms au moins                                    | Voir [Ce que tolèrent les vrais modules](./tolerances.md#ecart)        |
| Silence demandé avant d'émettre | 100 µs                                           | Plus long que la pause d'un module après son impulsion de départ       |
| Regards avant d'émettre         | 10 au plus, à 100 µs d'écart                     | Une ligne qui ne se repose jamais ne doit pas retenir une trame        |
| Copie tardive d'un événement    | écartée pendant 400 ms                           | Après un redémarrage, les copies du dernier événement arrivent encore  |
| Événement pris pour nouveau     | envoyé plus de 200 ms après le dernier entendu   | Un module redémarré recompte ses événements depuis 1 avant son annonce |

En Arduino, une lecture ou une écriture de registre peut recevoir jusqu'à deux essais de plus, quand la pause de départ a été allongée par une interruption. Dans les deux bibliothèques, un module resté sans réponse après tous ses essais n'a plus qu'un essai par appel jusqu'à sa prochaine annonce.

L'annonce de la carte est un rapport du service 0, sans aucun service à la suite, avec les drapeaux `0x0F0F` : client, trames à plusieurs paquets, diffusion, accusés de réception, et compteur à 15 une fois établi.

Sous MakeCode, la carte se comporte autrement : son annonce porte la liste de ses propres services et part toutes les 499 à 501 ms, suivie d'une diffusion `reset_in` de 2 s, comme sur le micro:bit. Un module qui comprend `reset_in` se remet à zéro si elle n'est pas renouvelée à temps, par exemple quand le programme s'arrête. Les bibliothèques MicroPython et Arduino ne l'envoient pas. Voir [Jacdac sous MakeCode et CODAL](./makecode-codal.md).

## Le connecteur comme simple liaison série {#uart}

Hors Jacdac, le connecteur donne accès à l'USART1 : `UART(1)` en MicroPython, la classe `Uart` sur les broches `JACDAC_DATA_RX` et `JACDAC_DATA_TX` en Arduino. Comme PB6 et PB7 sont reliées, un programme qui écrit sur cette liaison relit son propre texte sans rien brancher. Les exemples des pages [Liaisons série en MicroPython](../../software/micropython/explorer/broches/uart.md) et [Liaisons série en Arduino](../../software/arduino/explorer/broches/uart.md) le montrent.

Deux précautions :

- un tel programme et la bibliothèque Jacdac s'excluent : ils règlent le même USART1, à des vitesses différentes ;
- le connecteur porte le 5 V de la carte. Le projet [RobotIA](https://github.com/steamicc/RobotIA) y relie la sortie série d'une caméra alimentée en 3,3 V, à 115 200 bauds, avec `setHalfDuplex()` côté carte : le conducteur 5 V du câble y est isolé. Entre deux STeaMi, le câble ne doit pas non plus relier les deux 5 V, voir [Alimentation](./alimentation.md) et [Émulateur de modules](./emulateur.md).

## Dans le code

La page [De la norme au code](./implementation.md) donne la fonction qui réalise chaque étape, en MicroPython et en Arduino.

Sous Arduino, la bibliothèque définit `DMA1_Channel2_IRQHandler()`, `DMA1_Channel3_IRQHandler()`, `HAL_SYSTICK_Callback()` et `LCD_IRQHandler()`. Un croquis qui en a besoin peut les reprendre avec `STEAMI_JACDAC_NO_DMA_IRQ_HANDLER`, `STEAMI_JACDAC_NO_SYSTICK_CALLBACK` et `STEAMI_JACDAC_NO_USB_BRIDGE` ; les conséquences de chaque commutateur sont dans [La bibliothèque Arduino](./arduino.md). `LCD_IRQHandler()` sert au [pont USB](./pont-usb.md).

## Voir aussi

- [La ligne de données](./ligne.md) : le sens de chaque durée.
- [Ce que tolèrent les vrais modules](./tolerances.md) : les mesures derrière les règles de cette page.
- [Connecteur Jacdac](../../hardware/main-components/connectors/jacdac.md) : position et brochage.
- [STM32WB55](../../hardware/main-components/stm32wb55.md) : les autres périphériques utilisés sur la carte.

[native]: https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/jacdac_native.py
