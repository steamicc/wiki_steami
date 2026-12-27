---
title: Émettre et recevoir avec la STeaMi
sidebar_position: 4
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Mbaud -->

# Émettre et recevoir avec la STeaMi

Comment les bibliothèques de la carte appliquent la norme avec l'USART1 du STM32WB55, et les pièges rencontrés en les écrivant.

<TOCInline toc={toc} />

## Le câblage

L'USART1 a deux broches : PB6 pour émettre, PB7 pour recevoir. Sur la carte, elles sont reliées ensemble, puis à la ligne du connecteur par une résistance de 220 Ω et un filtre (33 pF et une perle de ferrite de 1 kΩ). C'est le filtre recommandé par Jacdac.

[![PB6, qui émet, et PB7, qui écoute, sont reliées ensemble sur la carte. La ligne passe ensuite par une résistance de 220 ohms et un filtre de 33 pF et une ferrite, puis arrive au connecteur Jacdac. La carte entend donc ses propres trames et doit les ignorer. Au repos, PB6 lâche la ligne, sinon aucun module ne peut répondre.](/img/diagrams/jacdac-cablage.svg)](pathname:///img/diagrams/jacdac-cablage.svg)

Deux conséquences :

- la carte **reçoit ses propres trames**. Un pilote ignore les commandes qu'il lit, puisqu'elles viennent de lui ou d'un autre client ;
- au repos, PB6 ne doit **pas** tenir la ligne à 3,3 V.

## La broche d'émission change de rôle

[![Au repos, PB6 est en drain ouvert : elle lâche la ligne, qui reste haute. Elle met la ligne à 0 pour l'impulsion de départ, la laisse haute pendant la pause, envoie les octets en sortie normale, remet la ligne à 0 pour l'impulsion de fin, puis lâche la ligne. Les modules ne peuvent répondre que lorsque PB6 a lâché la ligne.](/img/diagrams/jacdac-broche-emission.svg)](pathname:///img/diagrams/jacdac-broche-emission.svg)

| Moment                         | Réglage de PB6                                  | Effet                                                 |
| ------------------------------ | ----------------------------------------------- | ----------------------------------------------------- |
| Repos et réception             | Drain ouvert, résistance de tirage vers le haut | Les modules peuvent mettre la ligne à 0               |
| Pendant une trame              | Sortie normale (_push-pull_)                    | Fronts nets à 1 Mbaud                                 |
| Impulsions de départ et de fin | Sortie mise à 0 par le GPIO ou l'USART          | Une durée choisie, sans rapport avec celle d'un octet |

:::warning Symptôme d'un mauvais réglage
PB6 laissée en sortie normale au repos empêche toute réception : la carte émet correctement et n'entend jamais de réponse.
:::

## Émettre une trame

1. Vérifier qu'aucune trame n'arrive ; sinon attendre un peu.
2. Passer PB6 en sortie normale, envoyer l'impulsion de départ, attendre la pause.
3. Envoyer les octets sans trou.
4. Attendre la fin réelle du dernier octet (bit `TC` de l'USART, et non `TXE`), puis envoyer l'impulsion de fin.
5. Rendre la ligne : PB6 en drain ouvert.

Durées relevées sur la ligne par une seconde carte, en échantillonnant PB7 toutes les 0,25 µs (en µs) :

| Étape               | Norme   | STeaMi, MicroPython | STeaMi, Arduino (consigne) | micro:bit | Module Slider |
| ------------------- | ------- | ------------------- | -------------------------- | --------- | ------------- |
| Impulsion de départ | 11 à 15 | **10**              | 11                         | 15 à 16   | 12,5          |
| Pause               | 60 à 89 | 67                  | 60                         | 52        | 57            |
| Vide avant la fin   | 0 à 80  | 16 à 18             | 0                          | 10        | 0             |
| Impulsion de fin    | 11 à 15 | 13                  | 12                         | 12        | 13,5          |

La colonne Arduino donne les durées programmées ; les trames d'Arduino ont passé le même contrôle sans écart à la norme.

L'impulsion de départ de MicroPython est un peu courte. Elle vient de `UART.sendbreak()`, qui dure dix bits. Aucun module essayé ne la refuse.

Le micro:bit et le Slider ont eux-mêmes une pause un peu plus courte que le tableau de la norme.

### Le vide avant la fin compte plus que ne le dit la norme {#vide}

La norme admet jusqu'à 80 µs entre le dernier octet et l'impulsion de fin. Un Slider du kit A supporte pourtant mal un vide de 63 µs. Sur 17 annonces envoyées par la carte, tout le reste étant égal :

| Vide avant la fin | Redémarrages du Slider    |
| ----------------- | ------------------------- |
| 0 µs              | 0                         |
| 10 µs             | 0                         |
| 63 µs             | de 5 à 9 selon les essais |

Quelques appels Python entre l'envoi des octets et l'impulsion suffisent à créer ce vide. La bibliothèque MicroPython envoie donc les deux depuis une seule fonction compilée en code natif. À retenir pour tout pilote : **enchaîner l'impulsion de fin tout de suite**.

## Attendre quelques microsecondes

- Une interruption au milieu d'une trame y ajoute un trou. Les bibliothèques coupent donc les interruptions pendant les trames envoyées par le programme.
- En MicroPython, `sleep_us()` n'est pas fiable quand les interruptions sont coupées. La bibliothèque compte les cycles du compteur SysTick.
- Un appel de fonction Python dure plusieurs microsecondes, parfois plus de dix : à cette échelle, le code Python ordinaire ne convient pas.

Couper les interruptions a un prix : pendant une trame, la liaison série vers l'ordinateur peut perdre des octets. Pour cette raison, l'annonce envoyée en arrière-plan toutes les 500 ms ne les coupe pas (MicroPython) ou seulement pendant les deux impulsions (Arduino). Couper les interruptions pendant cette annonce bloque les transferts de fichiers de `mpremote`.

## Recevoir sans rien perdre

À 1 Mbaud, un octet arrive toutes les 10 µs.

| Environnement | Réception                                                                              |
| ------------- | -------------------------------------------------------------------------------------- |
| MicroPython   | Tampon de 4096 octets rempli par l'USART, relu toutes les 50 ms par une minuterie      |
| Arduino       | DMA1, canal 2, vers un tampon circulaire de 512 octets ; aucune interruption par octet |

Une interruption par octet, comme le fait par défaut la couche HAL, perd des données avec un cœur à 32 MHz.

Trois règles pour décoder :

- l'impulsion de fin met l'USART en erreur de trame : effacer cette erreur et continuer, sans arrêter la réception ;
- les impulsions laissent des octets nuls ou parasites dans le tampon. Chercher le début d'une trame en vérifiant la taille puis le contrôle, et avancer d'un octet en cas d'échec ;
- une trame peut être coupée entre deux lectures du tampon : garder la fin pour la fois suivante.

## Le rythme des bibliothèques

| Action                  | Valeur                        | Raison                                                         |
| ----------------------- | ----------------------------- | -------------------------------------------------------------- |
| Annonce du client       | toutes les 500 ms             | Dit aux modules que la carte est là                            |
| Découverte au démarrage | 600 ms d'écoute               | Les modules KittenBot ne répondent pas à une demande d'annonce |
| Attente d'une réponse   | 30 ms, puis 2 nouveaux essais | Compense une trame perdue                                      |
| Module considéré absent | après 2 s de silence          | Environ quatre annonces manquées                               |
| Réponse réutilisée      | pendant 50 ms (MicroPython)   | Une boucle rapide n'encombre pas la ligne                      |

L'annonce de la carte est un rapport du service 0, sans aucun service à la suite, avec les drapeaux `0x0F0F` : client, trames à plusieurs paquets, diffusion, accusés de réception, et compteur à 15 une fois établi.

Le micro:bit envoie en plus, à chaque annonce, une diffusion `reset_in` de 2 s : un module qui la comprend se remet à zéro si elle n'est pas renouvelée à temps, par exemple quand le programme s'arrête. La STeaMi ne l'envoie pas.

## Dans le code

La page [De la norme au code](./implementation.md) donne la fonction qui réalise chaque étape, en MicroPython et en Arduino.

Sous Arduino, la bibliothèque définit `DMA1_Channel2_IRQHandler()` et `HAL_SYSTICK_Callback()`. Un croquis qui en a besoin peut les reprendre avec `STEAMI_JACDAC_NO_DMA_IRQ_HANDLER` et `STEAMI_JACDAC_NO_SYSTICK_CALLBACK`.

## Voir aussi

- [La ligne de données](./ligne.md) : le sens de chaque durée.
- [Connecteur Jacdac](/docs/hardware/main-components/connectors/jacdac) : position et brochage.
- [STM32WB55](/docs/hardware/main-components/stm32wb55) : les autres périphériques utilisés sur la carte.
