---
title: La bibliothèque Arduino en détail
sidebar_position: 8
description: "Le fonctionnement interne de la bibliothèque Jacdac pour Arduino sur la STeaMi : USART1 en mode un fil, DMA, émission d'une trame, essais, cache, interruptions et limites."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore acked duino Haptic jacdac Keycap Mbaud suréchantillonnage SYSTICK -->

# La bibliothèque Arduino en détail

Ce que fait la bibliothèque Jacdac pour Arduino entre l'appel d'une méthode et les niveaux sur la ligne : les périphériques qu'elle prend, les étapes d'une trame, les attentes, les essais et les limites. La page [De la norme au code](./implementation.md) donne la correspondance avec MicroPython, notion par notion. Celle-ci décrit le code de [`lib/jacdac/src`][src] dans [arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib).

<TOCInline toc={toc} />

## Trois étages

| Étage                    | Rôle                                                                                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| [`JacdacBus`][bus]       | Instance unique `Jacdac` : table des appareils, `get()`, `set()`, `command()`, événements, attribution des modules aux objets |
| [`JacdacPort`][porth]    | Interface de la ligne : `begin()`, `read()`, `send()`, `sendFromIsr()`, `stretched()`, `boardId()`, `receiving()`, `heard()`  |
| [`JacdacUartPort`][port] | Seul fichier qui touche à USART1, au DMA et aux broches                                                                       |

Les durées et les tailles citées ici sont des constantes de [`SteamiJacdac_const.h`][const] et de [`JacdacBus.h`][bush].

Le port matériel n'est compilé que pour la carte (`STEAMI_TARGET_STM32`, `STM32WBxx`, `USART1` et `HAL_DMA_MODULE_ENABLED` définis). Ailleurs, `jacdacDefaultPort()` est une fonction faible qui renvoie `nullptr` : `Jacdac.start()` ne fait rien et aucun module n'est vu. Les tests natifs attachent une fausse ligne par `Jacdac.attach(port)`. `attach()` oublie tout ce que le bus savait (appareils, abonnements, réponses gardées) et incrémente `attachCount()`.

L'identifiant de la carte sur le bus est fait des 8 premiers octets de l'identifiant unique du microcontrôleur (`steamiUniqueId()`), comme en MicroPython.

## La ligne : USART1 en mode un fil

`JacdacUartPort::begin()` règle USART1 à 1 Mbaud, 8N1, suréchantillonnage 16. `BRR` est calculé depuis l'horloge réelle du périphérique. `CR3` vaut `DMAR | DMAT | OVRDIS | HDSEL` et aucune interruption de l'USART n'est activée : le DMA prend chaque octet, et ni une impulsion (vue comme une erreur de trame) ni un débordement ne l'arrêtent. Les drapeaux `ORE`, `FE` et `NE` sont effacés à chaque `read()`.

| Broche | Réglage                                           | Rôle                                                              |
| ------ | ------------------------------------------------- | ----------------------------------------------------------------- |
| PB6    | Fonction `AF7`, drain ouvert, tirage vers le haut | Émission et réception de l'USART                                  |
| PB7    | Entrée simple                                     | Lue comme une broche, pour voir l'impulsion de départ d'un module |

Le bit `HDSEL` met l'USART en mode un fil : il émet et écoute par PB6, et lâche lui-même la broche dès qu'il n'envoie rien, même quand elle est en push-pull. PB7 est reliée à PB6 sur la carte (voir [Émettre et recevoir avec la STeaMi](./steami.md)) et n'est plus l'entrée de l'USART.

**Mesuré** (une V1c, 2026-12-28, [arduino-steami-lib#659][i659]) : en mode un fil, la ligne est lâchée moins de 55 µs après le dernier bit. Avant ce réglage, un gestionnaire d'interruption qui tombait à la fin d'une trame laissait PB6 à l'état haut en push-pull contre un module. Sous une interruption de 150 µs toutes les 937 µs, l'impulsion de fin se réduisait aux 10 µs de l'impulsion de l'USART dans 54 à 60 trames sur 300, modules joués par l'[émulateur](./emulateur.md). Le correctif est [arduino-steami-lib#742][p742].

## Recevoir

La réception passe par DMA1 canal 2, en mode circulaire, dans un anneau de 512 octets (`JACDAC_DMA_RING`). Le canal 1 appartient au microphone (SAI1). `read()` copie ce qui est arrivé depuis sa dernière lecture. Un tour complet de l'anneau entre deux lectures ne se distingue pas de « rien de nouveau ».

`JacdacBus::poll()` recopie ces octets dans un tampon de 768 octets (`JACDAC_RX_SIZE`), y cherche des trames (`scan()`), puis n'en garde que les 512 derniers (`JACDAC_KEEP`).

### Écoute en arrière-plan

Les interruptions « moitié » et « fin » du DMA de réception tombent tous les 256 octets reçus et appellent `Jacdac.tickFromIsr()` à la priorité la plus basse. Cette fonction lit la ligne (`pollFromIsr()`), puis envoie une trame au plus : l'annonce de la carte si elle est due, sinon la trame suivante d'une [réécriture après un redémarrage](#modules-redemarres). Aucune minuterie matérielle n'est prise. `tickFromIsr()` ne fait rien tant qu'une méthode publique tient le bus (classe `Guard`, compteur `_busy`).

Deux conséquences pour un croquis :

- un appui fait pendant un `delay()` est gardé ;
- un gestionnaire d'événement (appui, geste) peut s'exécuter dans une interruption.

Le test sur carte `test_bus_keeps_every_module_through_a_long_delay` vérifie qu'après un `delay(5000)` la table compte autant de modules qu'avant.

### Contrôles à la réception {#reception}

`scan()` cherche une trame à chaque position du tampon : taille de 4 à 240 octets, puis contrôle (CRC). En cas d'échec, la recherche avance d'un octet. Un début plausible mais incomplet est gardé pour la lecture suivante.

| Cas                                                         | Traitement                                                |
| ----------------------------------------------------------- | --------------------------------------------------------- |
| Trame au drapeau réservé `0x80`                             | Jetée entière                                             |
| Paquet qui annonce plus d'octets que la trame n'en contient | Jeté avec ce qui le suit, les paquets d'avant sont gardés |
| Paquet aux drapeaux commande (`0x01`) ou classe (`0x04`)    | Ignoré : écho de la carte, autre client ou diffusion      |
| Index de service                                            | Réduit à ses 6 bits bas (`0x3F`)                          |
| Annonce de 4 octets ou moins, sans service                  | Ignorée : autre cerveau, ou écho de l'annonce de la carte |

La carte entend ses propres trames, puisque la ligne est partagée : `packet()` les écarte d'après le drapeau commande.

Pour les événements, `packet()` applique la règle du compteur décrite dans [Trames, services et événements](./trames.md) : un événement est gardé si le compteur est inconnu ou si `0 < (compteur - dernier) & 0x7F < 64`. Une copie tardive (même compteur et même code que le dernier événement, moins de 400 ms après, `JACDAC_COPIES_MS`) est jetée, même après l'annonce d'un redémarrage. La fenêtre se compte au moment où la carte lit la trame, pas à celui où le module l'envoie : un croquis retenu ailleurs lit les copies en retard, d'où 400 ms ([arduino-steami-lib#703](https://github.com/steamicc/arduino-steami-lib/pull/703)).

Un module qui redémarre recompte ses événements depuis 1, et les envoie avant même sa première annonce. Un événement envoyé plus de 200 ms (`JACDAC_SENT_MS`) après le dernier entendu du même service est donc pris pour nouveau, quel que soit son compteur : les copies d'un événement partent en 120 ms. Un appui fait entre le redémarrage d'un module et son annonce est ainsi compté. L'heure d'envoi se déduit de la dernière lecture qui a vidé le port (`_readAt`) : si elle a eu lieu plus de 200 ms après le dernier événement entendu, ce que la lecture suivante trouve a été envoyé depuis. Sans lecture du bus dans cet intervalle, seule la règle du compteur s'applique. C'est le cas d'un événement lu à la lecture qui suit celle du précédent, quand le croquis n'appelle rien et que la ligne n'est lue qu'en arrière-plan.

## Émettre une trame, étape par étape

`JacdacUartPort::send()` :

```text
1. interruptions coupées
     PB6 en push-pull (OTYPER)
     impulsion de départ par la broche       lowFor(JACDAC_BREAK_US), 11 µs
     lecture de l'heure                      gapMicros()
   interruptions rétablies
2. pause                                     delayMicroseconds(JACDAC_GAP_US), 60 µs
3. DMA1 canal 3 vers USART1->TDR             les octets partent sans le programme
   mesure de la pause réellement faite       jacdacGapStretched()
4. interruption de fin du canal 3            armBreak() : le canal écrit USART_RQR_SBKRQ
                                             dans USART1->RQR à la place d'un octet
5. attente du drapeau SBKF ou TC             40 µs au plus (JACDAC_END_WAIT_US)
   si l'impulsion de fin est en cours        12 µs de plus (JACDAC_LAST_BYTE_US)
   PB6 en drain ouvert, arrêt du canal 3
```

Les octets et l'impulsion de fin sont donc émis par le matériel, interruptions actives : une interruption du croquis pendant la trame ne laisse aucun silence entre deux octets ni avant l'impulsion de fin. L'impulsion de fin est celle de l'USART, 10 µs. La ligne est lâchée pendant qu'elle la tient basse, et sa remontée lente donne les 12 µs. Si le programme voit trop tard que l'impulsion est finie, elle a duré 10 µs.

Ce choix vient de deux défauts mesurés sur de vrais modules, dont les chiffres sont dans [Ce que tolèrent les vrais modules](./tolerances.md) :

- un silence de 60 µs entre deux octets ou avant l'impulsion de fin fait redémarrer des modules ([arduino-steami-lib#655][i655], corrigé par [arduino-steami-lib#657][p657]) ;
- des interruptions coupées pendant toute la trame s'entendent dans `tone()` ([arduino-steami-lib#596][i596], voir [plus bas](#tone)).

`sendFromIsr()` appelle `send()` : l'annonce de la carte suit le même chemin que les trames du programme.

### Replis

- Là où l'interruption du canal 3 ne peut pas s'exécuter (appel depuis une interruption de même priorité, interruptions coupées, ou `STEAMI_JACDAC_NO_DMA_IRQ_HANDLER`), une boucle de `send()` arme elle-même l'impulsion de fin.
- Si le DMA n'a pas fini au bout de 1 000 µs plus 20 µs par octet (canal pris par le croquis), `send()` arrête le canal et fait l'impulsion de fin par la broche, interruptions coupées : `lowFor(JACDAC_FINAL_BREAK_US)`, 12 µs.

## Avant d'émettre {#avant}

`JacdacBus::transmit()` regarde la ligne jusqu'à 10 fois (`JACDAC_BUSY_TRIES`) :

1. lire le bus ;
2. si une trame arrive (`receiving()`), attendre 100 µs (`JACDAC_BUSY_WAIT_US`) et recommencer ;
3. sinon, attendre que 1 ms (`JACDAC_APART_US`) soit passée depuis la fin de la dernière trame de la carte, puis regarder de nouveau.

Au bout des 10 regards, la trame part quand même : une ligne qui ne se repose jamais ne doit pas la retenir.

### Fenêtre de silence

`JacdacUartPort::receiving()` répond vrai tout de suite si l'USART reçoit un octet (`ISR.BUSY`). Sinon la ligne est observée pendant 100 µs (`JACDAC_QUIET_US`), interruptions actives. Elle est jugée libre si PB7 n'a jamais été basse, si l'USART n'a jamais été occupé et si le compteur du DMA de réception n'a pas bougé. Ce dernier contrôle rattrape un octet qu'un gestionnaire du croquis aurait caché. La règle est dans [`JacdacQuiet.h`][quiet] (`jacdacLineQuiet()`) et se teste sans matériel. Elle coûte 100 µs par trame. Le code la marque « prototype, à mesurer au banc ».

Raison ([arduino-steami-lib#713][i713], [arduino-steami-lib#719][p719]) : un module qui vient d'envoyer son impulsion de départ n'envoie son premier octet que plus tard (**Mesuré** : 46 µs, **Norme** : 60 à 89 µs). Pendant cette pause, le drapeau `BUSY` seul ne voit rien, et la carte émettait par-dessus.

**Mesuré** (émulateur sur une V1b qui envoie 20 000 trames à des instants aléatoires, V1c qui lit 20 fois par seconde) :

| Pause de départ de l'émulateur    | Collisions sans la fenêtre | Avec la fenêtre de 100 µs |
| --------------------------------- | -------------------------- | ------------------------- |
| 60 µs                             | 26                         | 3                         |
| 60 µs, croquis sous interruptions | 23                         | 5                         |
| 89 µs                             | 45                         | 2                         |
| 89 µs, croquis sous interruptions | 46                         | 9                         |

Les collisions qui restent sont deux départs à moins d'une impulsion d'écart. Deux limites connues ne sont pas traitées : une trame de plus de 100 octets environ peut encore être recouverte (**Calculé** : dix regards espacés de 100 µs), et il reste un court délai entre le dernier regard et l'impulsion de départ.

### Une milliseconde entre deux trames de la carte

Deux trames de la carte ne sont jamais à moins de 1 ms l'une de l'autre : de vrais modules redémarrent quand la seconde commence plus tôt ([arduino-steami-lib#656][i656], [arduino-steami-lib#662][p662], chiffres dans [Ce que tolèrent les vrais modules](./tolerances.md)). Un croquis qui enchaîne les commandes en envoie donc moins de 1 000 par seconde, environ 750 pour les trames courtes d'après le [README][readme] de la bibliothèque.

Rien n'est attendu après une trame d'un module, une réponse par exemple. **Mesuré** (vrai kit B, 5 minutes de lectures) : attendre 0,3, 1 ou 2 ms après les trames lues faisait redémarrer le Haptic 66 à 90 fois, contre 16 à 29 fois avec une trame envoyée aussitôt.

## Lire, écrire, agir

| Méthode                    | Drapeaux de la trame | Attente                              | Essais                                       |
| -------------------------- | -------------------- | ------------------------------------ | -------------------------------------------- |
| `get()`                    | commande             | réponse, 30 ms (`JACDAC_TIMEOUT_MS`) | 3, plus 2 au plus si la pause était allongée |
| `set()` d'un registre      | commande et accusé   | accusé, 30 ms                        | 3, plus 2 au plus si la pause était allongée |
| `ackedCommand()`           | commande et accusé   | accusé, 30 ms                        | 3                                            |
| `command()`, `broadcast()` | commande             | aucune                               | 1                                            |

Pendant l'attente, le bus est relu toutes les millisecondes. L'accusé attendu par `set()` est un paquet au service `0x3F` dont la commande est le CRC de la trame envoyée et l'identifiant celui du module. `ackedCommand()` sert au programme du ruban de LED et n'a pas d'essai en plus : renvoyée, la commande pourrait s'exécuter deux fois.

### Module muet

Un `get()` ou un `set()` resté sans réponse marque l'appareil `mute`. Ses appels suivants n'ont qu'un seul essai compté, jusqu'à sa prochaine annonce, qui lève le drapeau. Un module débranché ne bloque donc pas le croquis 90 ms à chaque appel. En contrepartie, un long silence d'un module coûte plusieurs lectures.

### Pause de départ mesurée et essais en plus {#pause}

La pause entre l'impulsion de départ et le premier octet (étape 2) est le seul endroit où un gestionnaire d'interruption du croquis se voit encore sur la ligne : elle s'allonge de la durée du gestionnaire. Les interruptions y restent actives pour ne pas bruiter `tone()`.

Le port mesure la pause réellement faite à chaque trame. `stretched()` est vrai si elle dépasse `JACDAC_GAP_US + JACDAC_GAP_SLACK_US`, soit 60 + 40 = 100 µs. Dans `get()` et dans `set()` d'un registre, un essai sans réponse dont la pause était allongée n'est pas compté, 2 fois au plus par appel (`JACDAC_EXTRA_TRIES`). Un appel qui échoue envoie donc cinq trames au plus et dure 150 ms au plus, au lieu de 90 ms.

`stretched()` se demande juste après `send()` : la trame suivante, annonce comprise, remplace la réponse. Un port qui ne sait pas mesurer répond faux.

Piège de cette mesure : la fin de l'impulsion de départ est lue interruptions coupées. Quand le tic système boucle sous l'impulsion (environ 13 trames sur 1 000 d'après le code), `micros()` du cœur retarde de 1 ms et une trame à l'heure passait pour allongée. Le port lit donc lui-même `SysTick->VAL` et le bit `PENDSTSET` (`gapMicros()`, `jacdacTickMicros()`).

### Les mesures de l'issue 660 {#lectures-manquees}

[arduino-steami-lib#660][i660] décrit des lectures manquées (un `get()` sans réponse après tous ses essais) quand une interruption du croquis tient le processeur.

**Mesuré** (vrai kit A de 12 modules sur une V1c, interruption de minuterie de 150 µs toutes les 937 µs, 5 minutes de lectures à 10 Hz des dix services lisibles, soit environ 30 000 lectures par passe, 2026-12-27 et 28) :

| Bibliothèque                                                | Lectures manquées par passe | Pire lecture |
| ----------------------------------------------------------- | --------------------------- | ------------ |
| Avant la fin de trame par le matériel                       | 154                         | non relevée  |
| Avec [arduino-steami-lib#657][p657]                         | 87                          | non relevée  |
| Avec la fenêtre de silence ([arduino-steami-lib#719][p719]) | 5, 10, 9 et 6               | 90 ms        |
| Essai : interruptions coupées pendant la pause (87 µs)      | 0 et 0                      | 63 ms        |
| Essai : pause mesurée et essais en plus                     | 0 et 0                      | 121 ms       |

Ce que ces passes établissent :

- Sans la charge d'interruptions, le même croquis manque 0 à 4 lectures sur 30 000.
- La pause nominale mesurée est de 65 à 66 µs. Sous la charge, elle atteint 169 à 202 µs dans les relevés (jusqu'à 210 µs vus), dans environ 7 % des trames. Les vrais modules ne répondent pas à une telle trame.
- **Calculé** : trois essais de suite échouent dans 0,07³ des lectures, soit environ 10 sur 30 000. C'est ce que montrent les passes avec la fenêtre de silence.
- Les manques restants étaient sur les trois Keycap Button (`2b0e`, `5bed`, `a687`), les modules qui redémarrent. Leurs redémarrages sont les mêmes avec toutes les versions (`a687` : 119 à 135 en 5 minutes).
- Le vrai kit B (8 modules, trois services lisibles) ne manque rien sous la même charge.
- Couper les interruptions pendant la pause donne aussi 0 lecture manquée, mais bruite `tone()` : solution écartée.

Le correctif retenu est [arduino-steami-lib#748][p748]. **Mesuré** sur le même banc, en passes alternées : 43 lectures sans réponse en cinq passes sans le correctif, 5 en sept passes avec, toutes sur le Keycap `5bed`. La seule de ces lectures dont les pauses ont été enregistrées montre huit pauses de 65 ou 66 µs : le module n'a pas répondu à des trames bien formées. Dans ces passes, un module sorti de la table (lecture non envoyée) compte à part, avec ou sans le correctif : cela relève des [redémarrages](./redemarrages.md).

La tolérance des modules à une pause allongée est dans [Ce que tolèrent les vrais modules](./tolerances.md).

## Réponses gardées 50 ms

`get()` rend sans rien émettre une réponse de moins de 50 ms (`JACDAC_KEEP_MS`) : 20 lectures par seconde au plus sur la ligne pour chaque registre de chaque service ([arduino-steami-lib#667](https://github.com/steamicc/arduino-steami-lib/pull/667)).

| Règle                      | Valeur                                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------------------- |
| Réponses gardées à la fois | 16 (`JACDAC_MAX_KEPT`) ; table pleine : la plus ancienne est remplacée                         |
| Taille gardée              | 12 octets au plus (`JACDAC_KEPT_SIZE`) ; une réponse plus longue est redemandée à chaque appel |
| `set()` du même registre   | Efface la réponse gardée, même sans accusé                                                     |
| Redémarrage du module      | Sa « génération » change : ses anciennes réponses ne sont plus trouvées                        |
| `attach()`                 | Vide la table                                                                                  |
| Module muet                | Une réponse encore jeune est servie quand même                                                 |

Effet visible : `isPressed()` appelé dans une boucle serrée peut manquer un appui de moins de 50 ms. `wasPressed()` et `getPresses()` passent par les événements et ne manquent rien.

## Découverte et annonce de la carte

`Jacdac.start()` est appelé par le premier `bind()` d'un module. Il ouvre le port, diffuse une demande d'annonce à la classe 0 (drapeaux commande et classe, service `0x3D`), envoie tout de suite la première annonce de la carte, puis écoute 600 ms (`JACDAC_DISCOVERY_MS`) en lisant le bus toutes les 5 ms.

L'annonce de la carte est un rapport du service 0, commande 0, de 4 octets :

| Octet | Valeur | Sens                                                   |
| ----- | ------ | ------------------------------------------------------ |
| 0     | 1 à 15 | Compteur, qui monte jusqu'à 15 (`JACDAC_RESTARTS_MAX`) |
| 1     | `0x0F` | Drapeaux d'un client (`JACDAC_CLIENT_FLAGS`)           |
| 2     | 1      | « Un paquet envoyé »                                   |
| 3     | 0      |                                                        |

La trame fait 20 octets. Elle part toutes les 500 ms (`JACDAC_ANNOUNCE_MS`), et jamais avant le premier usage du bus.

Le tic système (1 ms, `HAL_SYSTICK_Callback()`) lève l'interruption de DMA1 canal 2 quand l'annonce est due. `announceFromIsr()` l'envoie alors à la priorité la plus basse, en 0,5 ms environ d'après le [README][readme]. Elle est remise au tic suivant dans quatre cas : une méthode publique tient le bus, un `get()` ou un `set()` attend, une trame arrive, ou la dernière trame de la carte a fini depuis moins de 1 ms.

Un croquis qui ne lâche jamais le bus s'annonce quand même : `write()` envoie l'annonce due avant chaque trame, et `keepAnnouncing()` sert aux méthodes qui tiennent le bus longtemps sans émettre, comme `choose()` en attente d'un appui.

## Modules partis, revenus, redémarrés {#modules-redemarres}

Un appareil est oublié après 2 000 ms sans annonce (`JACDAC_GONE_MS`). Le contrôle est fait toutes les 200 ms (`JACDAC_CHECK_MS`), après la lecture du bus. Son attribution à un objet est gardée : rebranché, il revient au même objet, et aucun autre objet ne le prend entre-temps.

Un redémarrage se voit au compteur de l'annonce (4 bits bas) : plus petit que le précédent, ou égal à lui tant qu'il est sous 15 (`JACDAC_RESTARTS_MAX`). Le compteur d'un module monte à chaque annonce jusqu'à 15, où il reste : sous 15, deux annonces du même compteur viennent donc de deux démarrages, et un module qui redémarre de nouveau entre sa première et sa deuxième annonce est vu. Reste invisible un redémarrage dont les premières annonces sont perdues, quand la suivante porte un compteur plus grand que le dernier lu. L'entrée de l'appareil est remise à zéro avec une nouvelle « génération » (16 bits, jamais 0), et le compteur d'événements de ses abonnements redevient inconnu. Au prochain appel d'une méthode, `bind()` voit la génération changée, relit les index de service et relance `configure()`, à chaque appel jusqu'à ce que toute la configuration ait eu ses réponses.

Ce que la carte avait écrit au module est alors réécrit de deux façons : en arrière-plan, sans appel du croquis, puis au prochain appel d'une méthode de l'objet.

### Réécriture en arrière-plan {#reecriture-arriere-plan}

Chaque pilote confie au bus la liste de ses écritures par `JacdacBus::keepState()`, dans un `JacdacState` par service : quatre écritures au plus pour un anneau ou un ruban (longueur d'un ruban, luminosité, plafond de courant, image), deux pour une sortie de servomoteur (angle, activation), une par service d'un capteur qui dort (réveil). Le relais et le vibreur n'en confient aucune. Ces fonctions sont internes à la bibliothèque.

`announce()` appelle `queueReplays()` quand un appareil redémarre, ou revient sur la ligne après avoir été oublié. `replayOne()` envoie ensuite ces écritures depuis `tickFromIsr()`, donc depuis l'interruption de DMA1 canal 2, sans exécuter de code des pilotes :

- une trame par interruption, et une toutes les 50 ms au plus (`JACDAC_REPLAY_STEP_MS`). La première part 50 ms au plus tôt après la lecture de l'annonce ;
- toute la liste, depuis sa première écriture. Un redémarrage vu au milieu d'une réécriture l'arrête, et la liste entière repart plus tard ;
- avec le seul drapeau commande, donc sans accusé de réception ;
- une trame dont la [pause de départ](#pause) a été allongée par une interruption (`stretched()`) repart une fois de plus, au pas suivant, 50 ms plus tard. Les vrais modules ignorent une telle trame, et rien ne l'accuse ici. Chaque écriture part donc deux fois au plus par réécriture, même si le second envoi est allongé aussi. Ces trames portent un état (une luminosité, une image, un angle) : écrit deux fois, il reste le même ;
- jamais pendant qu'une méthode publique tient le bus, qu'un `get()` ou un `set()` attend sa réponse, qu'une trame arrive, ni moins de 1 ms après une trame de la carte. L'annonce de la carte passe avant ;
- avant chaque trame, l'appareil doit être sur la ligne et annoncer la même classe de service au même index. Sinon l'état gardé est oublié jusqu'au prochain appel de l'objet ;
- 2 s au moins (`JACDAC_REPLAY_APART_MS`) entre la dernière trame réécrite après un redémarrage et la réécriture suivante du même service ;
- trois réécritures de suite au plus (`JACDAC_REPLAY_ROW`). Le compte repart après un appel du croquis dont le module accuse toutes les écritures.

Une écriture du croquis qu'un anneau, un ruban ou un capteur n'accuse pas est réécrite de la même façon, 50 ms plus tard, avec toute la liste et sans attendre les 2 s. Elle compte parmi les trois. Un angle ou une activation qu'un servomoteur n'accuse pas n'est jamais confié à l'arrière-plan.

Le tic système lève l'interruption de DMA1 canal 2 quand une réécriture est due (`replayDue()`), comme pour l'annonce. Tant que le croquis n'appelle rien, la ligne n'est lue qu'à ces interruptions : l'annonce d'un redémarrage est lue au plus tard 0,5 s après son arrivée, avec l'annonce de la carte.

**Conception** : ces délais et ces bornes sont ceux du code et de ses tests natifs. D'après le [README][readme], l'image d'un anneau revient 0,2 à 0,7 s après l'annonce du redémarrage, et une trame réécrite tient l'interruption de priorité la plus basse le temps de sa durée sur la ligne, à 10 µs par octet : environ 0,5 ms pour l'image d'un anneau de 8 LED, 2,6 ms pour celle d'un ruban de 75 LED, 0,3 ms pour un réglage. Ces durées sont calculées, pas mesurées. Pendant ce temps, les autres interruptions continuent et le croquis attend. La réécriture a été essayée sur l'[émulateur](./emulateur.md) (scénario `restarted_ring_is_written_again_without_a_call`), pas sur de vrais modules ([arduino-steami-lib#725][p725]). Le second envoi d'une trame allongée vient de la lecture du code : aucune trame allongée n'a été comptée sur une carte ([arduino-steami-lib#781](https://github.com/steamicc/arduino-steami-lib/pull/781)).

### Réécriture au prochain appel {#reecriture-prochain-appel}

`configure()` réécrit tout de nouveau, avec accusé de réception cette fois, puisque la bibliothèque ne sait pas si les trames de l'arrière-plan sont arrivées : les réglages, puis la dernière image d'un anneau ou d'un ruban (`JacdacPixels::configure()`), ou le dernier angle d'un servomoteur suivi de l'activation de sa sortie (`JacdacServo::configure()`). Le module reçoit alors deux fois la même image ou le même angle, sans effet visible. Ce que le module accuse n'est plus à réécrire en arrière-plan.

Ni `configure()` ni l'arrière-plan ne referment un relais ou ne rejouent une vibration. Le détail et les cas particuliers sont dans [Modules qui redémarrent](./redemarrages.md#arduino-prochain-appel).

## Interruptions et priorités

| Interruption         | Priorité                                      | Rôle                                                                                              |
| -------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `DMA1_Channel3_IRQn` | 0, la plus haute (`JACDAC_SEND_IRQ_PRIORITY`) | Armer l'impulsion de fin d'une trame, en moins d'une microseconde d'après le code                 |
| `DMA1_Channel2_IRQn` | 15, la plus basse (`JACDAC_DMA_IRQ_PRIORITY`) | Lire la ligne, envoyer l'annonce et les trames réécrites après un redémarrage, servir le pont USB |
| `LCD_IRQn`           | 15                                            | Levée par la page web du [pont USB](./pont-usb.md)                                                |

La carte n'a pas d'écran LCD à segments : son interruption est libre et sert de signal à la page.

Un gestionnaire de priorité plus basse que 0 ne peut pas retarder la fin d'une trame. Un gestionnaire à la priorité 0, celle du tic système, ou du code qui coupe les interruptions le peut encore s'il dure assez.

La bibliothèque définit quatre symboles : `DMA1_Channel2_IRQHandler()`, `DMA1_Channel3_IRQHandler()`, `HAL_SYSTICK_Callback()` et `LCD_IRQHandler()`. Ils sont présents dans tout croquis qui inclut `STeaMi.h`, même sans module Jacdac, parce qu'arduino-cli lie les archives de bibliothèque avec `--whole-archive`. Le [README][readme] donne l'empreinte : environ 2,9 Ko de RAM et 1 Ko de flash, table de CRC comprise.

Avec le cœur STM32duino utilisé, `detachInterrupt()` sur une broche des lignes EXTI 5 à 9, dont les broches Jacdac, coupe aussi les interruptions des boutons A (ligne 7) et B (ligne 8) jusqu'au prochain `attachInterrupt()` (README de `steami_board`).

### `tone()` et la durée d'interruptions coupées {#tone}

`tone()` bascule le buzzer depuis une interruption de minuterie. Tant que `send()` coupait les interruptions pendant toute la trame, chaque trame retardait un front et la note cliquait ([arduino-steami-lib#596][i596]). Les octets partent par DMA depuis [arduino-steami-lib#598][p598].

**Mesuré** dans cette PR (une V1c, modules joués par une seconde STeaMi) :

| Relevé                                                           | Interruptions coupées pendant la trame | Octets par DMA       |
| ---------------------------------------------------------------- | -------------------------------------- | -------------------- |
| Plus longue attente d'une interruption de minuterie de 100 µs    | 316 µs                                 | 108 µs               |
| Écart entre fronts d'une note de 1 046 Hz (478 µs attendus)      | 233 à 722 µs                           | 466 à 491 µs         |
| Bruit entre les harmoniques, au microphone (39,5 dB sans Jacdac) | 16,1 dB sous la note                   | 37,4 dB sous la note |

Les niveaux au microphone sont des estimations sans étalonnage.

L'envoi par DMA ne change pas les redémarrages. **Mesuré** (un vrai Keycap Button `2b0e` sur une V1c, `tone()` actif, 30 minutes par version) : 72 redémarrages avant, 67 après.

D'après le [README][readme], des interruptions coupées plus de 20 µs environ par trame s'entendent dans une note. D'où les deux choix de `send()` : ne couper les interruptions que pour l'impulsion de départ, environ 12 µs, et mesurer la pause de départ au lieu de la protéger.

Un test sur carte garde ce résultat : une minuterie TIM16 à 100 µs (TIM17 appartient à `tone()`) mesure son plus long intervalle pendant 100 demandes d'annonce, et il doit rester sous 150 µs.

## Tables et limites

| Limite                              | Valeur | Constante                  | Au-delà                                                      |
| ----------------------------------- | ------ | -------------------------- | ------------------------------------------------------------ |
| Appareils connus                    | 16     | `JACDAC_MAX_DEVICES`       | L'annonce d'un nouveau est ignorée                           |
| Services par appareil               | 8      | `JACDAC_MAX_SERVICES`      | Les suivants ne sont pas notés                               |
| Services écoutés (événements)       | 16     | `JACDAC_MAX_SUBSCRIPTIONS` |                                                              |
| Objets à l'écoute d'un même service | 4      | `JACDAC_MAX_LISTENERS`     | Le cinquième n'entend rien tant qu'aucune place ne se libère |
| Attributions d'un module à un objet | 16     | `JACDAC_MAX_HOLDERS`       |                                                              |
| Réponses gardées                    | 16     | `JACDAC_MAX_KEPT`          | La plus ancienne est remplacée                               |
| Paquets d'une trame, sans l'en-tête | 240    | `JACDAC_MAX_SIZE`          | Trame refusée                                                |

`Classe(n)` prend le module de rang n du type, compté à partir de 0, dans l'ordre des identifiants : `Classe(1)` vise le deuxième. Deux objets de même numéro partagent le module. Un module est reconnu par ses seules classes de service : un appareil qui annonce d'autres services après un redémarrage est délié de son objet.

Le budget de courant des LED (60 mA partagés entre anneaux et rubans) est décrit dans [Les modules du kit A](./kit-a.md).

## Commutateurs de compilation

À définir dans `build_opt.h` (arduino-cli) ou dans `build_flags` (PlatformIO).

| Commutateur                         | Effet                                                                                            | Ce que le croquis doit faire                                                                                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `STEAMI_JACDAC_NO_DMA_IRQ_HANDLER`  | Retire les gestionnaires des canaux 2 et 3 du DMA et laisse l'interruption du canal 3 désactivée | Appeler `JacdacUartPort::handleDmaInterrupt()` depuis son `DMA1_Channel2_IRQHandler()`                                                                 |
| `STEAMI_JACDAC_NO_SYSTICK_CALLBACK` | Retire `HAL_SYSTICK_Callback()`                                                                  | Appeler `JacdacUartPort::handleTick()` depuis le sien, sinon le tic ne déclenche plus ni l'annonce de la carte ni les réécritures après un redémarrage |
| `STEAMI_JACDAC_NO_USB_BRIDGE`       | Retire le [pont USB](./pont-usb.md) et `LCD_IRQHandler()`                                        | Rien                                                                                                                                                   |
| `-DSTEAMI_JACDAC_QUIET_US=100`      | Règle la fenêtre de silence en microsecondes (100 par défaut ; 0 : drapeau `BUSY` seul)          | Rien                                                                                                                                                   |

Avec `STEAMI_JACDAC_NO_DMA_IRQ_HANDLER`, les trames partent toujours, mais `send()` arme l'impulsion de fin dans une boucle : une interruption peut de nouveau retarder la fin d'une trame. Pour retrouver la fin par le matériel, le croquis définit `DMA1_Channel3_IRQHandler()`, y appelle `JacdacUartPort::handleSendInterrupt()` et active `DMA1_Channel3_IRQn`.

## Trames montrées à une page web

Chaque trame entière décodée sur la ligne, celles de la carte comprises, est remise une fois à `port.heard()`, qui la copie dans un tampon que la page lit dans la RAM de la carte pendant que le croquis tourne. Le croquis n'a rien à ajouter. Tant qu'une page lit, la ligne est aussi relue toutes les 5 ms depuis l'interruption du canal 2 : les gestionnaires d'événements tournent alors plus souvent en interruption. Le mécanisme, commun aux environnements de la carte, est décrit dans [Lire les trames par USB](./pont-usb.md).

## Limites connues

Quatre limites sont connues, d'après le code et le README :

- un redémarrage n'est vu qu'à une annonce du module. Deux redémarrages sans annonce entre eux comptent pour un seul, et un redémarrage dont les premières annonces sont perdues n'est pas vu si la suivante porte un compteur plus grand que le dernier lu. Un redémarrage que la bibliothèque ne voit pas n'est suivi d'aucune réécriture, en arrière-plan comme au prochain appel ;
- entre le redémarrage d'un module et son annonce, les trames qui restaient d'une réécriture en cours vont à un module qui a oublié les premières. L'annonce arrête cette réécriture, et toute la liste repart ;
- une trame réécrite en arrière-plan n'a pas d'accusé. Perdue pour une autre raison qu'une pause de départ allongée, elle n'est pas renvoyée avant le prochain appel de l'objet ;
- un événement n'est pris pour nouveau malgré son compteur que si le bus a été lu plus de 200 ms après le précédent : voir [Contrôles à la réception](#reception).

**Conception** : la détection d'un second redémarrage au même compteur, l'appui compté avant l'annonce et l'absence de zéro d'un capteur redémarré ont été essayés sur un module émulé, entre une V1c et une V1b émulateur ([Essayer la bibliothèque](./essais.md#emulateur)). Aucun n'a été essayé en Arduino sur de vrais modules ([arduino-steami-lib#775](https://github.com/steamicc/arduino-steami-lib/pull/775), [arduino-steami-lib#776](https://github.com/steamicc/arduino-steami-lib/pull/776), [arduino-steami-lib#777](https://github.com/steamicc/arduino-steami-lib/pull/777)). Les cas à deux objets sur le même module sont dans [Modules qui redémarrent](./redemarrages.md#arduino-prochain-appel).

## Ce qui diffère de MicroPython

Les deux bibliothèques exposent les mêmes classes et le même comportement. La bibliothèque MicroPython est décrite dans [La bibliothèque MicroPython en détail](./micropython.md).

### Fonctionnement

| Sujet                                           | Arduino                                                                                                                                                                                                                                                                                                                                                                                                                      | MicroPython                                                                                                                                     |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Écoute en arrière-plan                          | Interruptions du DMA de réception, sans minuterie matérielle                                                                                                                                                                                                                                                                                                                                                                 | Fonction appelée à intervalle régulier par le port (`Port.background()`)                                                                        |
| Octets et fin de trame                          | Émis par le matériel (DMA, impulsion de l'USART), interruptions actives                                                                                                                                                                                                                                                                                                                                                      | Émis par le programme, interruptions coupées autour de la trame                                                                                 |
| Interruptions coupées par trame                 | Impulsion de départ seulement, environ 12 µs                                                                                                                                                                                                                                                                                                                                                                                 | Toute la trame, pour celles que le programme envoie                                                                                             |
| Pause de départ allongée par une interruption   | Mesurée (`stretched()`) : essais en plus pour `get()` et `set()`, second envoi d'une trame réécrite en arrière-plan                                                                                                                                                                                                                                                                                                          | Pas d'essai en plus : la trame du programme part interruptions coupées                                                                          |
| La carte reçoit ses propres trames              | Oui, écartées d'après le drapeau commande                                                                                                                                                                                                                                                                                                                                                                                    | Voir [Émettre et recevoir avec la STeaMi](./steami.md)                                                                                          |
| Réécriture en arrière-plan après un redémarrage | Depuis l'interruption de DMA1 canal 2, première trame 50 ms au plus tôt après la lecture de l'annonce, elle-même lue au plus tard 0,5 s après son arrivée                                                                                                                                                                                                                                                                    | Depuis le tic de 50 ms, première trame 50 à 150 ms après la lecture de l'annonce : voir [Modules qui redémarrent](./redemarrages.md#rattrapage) |
| Trame réécrite et méthode en cours              | Jamais tant qu'une méthode tient le bus (`Guard`) : toute la durée de `fill()`, `show()`, `setBrightness()` ou `setAngle()`. La lecture de l'Env Sensor, de l'accéléromètre, du capteur à ultrasons ou d'un capteur du kit climat le tient aussi du début à la fin (`measure()`, `read()`). La lecture d'un autre capteur ou la commande d'un relais le tient pendant `bind()`, puis pendant son échange, pas entre les deux | Peut partir, pour un autre module, entre deux échanges d'une méthode                                                                            |
| Durée de vie de ce qui est gardé                | Celle de l'objet : un objet détruit emporte son image ou son angle                                                                                                                                                                                                                                                                                                                                                           | Celle du module : gardé après la fin du programme, et pour un objet abandonné sans `release()`                                                  |

Communs aux deux : 1 ms entre deux trames de la carte, 10 regards avant d'émettre, fenêtre de silence de 100 µs, 30 ms d'attente et 3 essais, module muet, réponses gardées 50 ms, copies d'événements jetées pendant 400 ms, événement envoyé plus de 200 ms après le dernier entendu pris pour nouveau, redémarrage vu à un compteur d'annonce plus petit ou égal sous 15, zéro d'un capteur contrôlé par son état, budget de 60 mA pour les LED. Pour la réécriture après un redémarrage : une trame toutes les 50 ms, sans accusé, 2 s entre deux réécritures d'un même module, trois de suite au plus, puis tout de nouveau au prochain appel, avec accusé.

### Interface

D'après le [README][readme] de la bibliothèque :

| Sujet                      | Arduino                                                                       | MicroPython                                                      |
| -------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Couleurs                   | Trois `float` : `fill(r, g, b)`, `setPixel(i, r, g, b)`                       | Un tuple                                                         |
| `choose()`                 | Méthode d'un objet déjà déclaré ; un délai de 0 veut dire « sans limite »     | Méthode de classe ; `timeout_ms=0` abandonne après un regard     |
| Messages codés             | `J01`, `J02`, `J04`, `J05`, `J06`, vers `Serial` ou vers `Jacdac.setLogger()` | `J03` n'existe qu'en MicroPython                                 |
| Liste des modules          | `Jacdac.printDevices(Print&)`                                                 | `jacdac.devices()`                                               |
| Identifiant d'un module    | `deviceId()` rend une `String`                                                | `device_id()` rend une chaîne, ou `None` si le module est absent |
| Gestes                     | Valeurs de `JacdacGesture`                                                    | Chaînes de caractères                                            |
| Sortie de servo impossible | Message `J06`, rien n'est fait                                                | `ValueError` à la création de l'objet (sortie autre que 1 ou 2)  |

## Voir aussi

- [Émettre et recevoir avec la STeaMi](./steami.md) : le câblage et les réglages du microcontrôleur.
- [Ce que tolèrent les vrais modules](./tolerances.md) : les durées de trame que les modules acceptent ou refusent, avec les chiffres.
- [Essayer la bibliothèque](./essais.md) : les suites de tests natifs, sur carte et sur émulateur.

[src]: https://github.com/steamicc/arduino-steami-lib/tree/main/lib/jacdac/src
[readme]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/README.md
[bus]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacBus.cpp
[bush]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacBus.h
[porth]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacPort.h
[port]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacUartPort.cpp
[const]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/SteamiJacdac_const.h
[quiet]: https://github.com/steamicc/arduino-steami-lib/blob/main/lib/jacdac/src/JacdacQuiet.h
[i596]: https://github.com/steamicc/arduino-steami-lib/issues/596
[i655]: https://github.com/steamicc/arduino-steami-lib/issues/655
[i656]: https://github.com/steamicc/arduino-steami-lib/issues/656
[i659]: https://github.com/steamicc/arduino-steami-lib/issues/659
[i660]: https://github.com/steamicc/arduino-steami-lib/issues/660
[i713]: https://github.com/steamicc/arduino-steami-lib/issues/713
[p598]: https://github.com/steamicc/arduino-steami-lib/pull/598
[p657]: https://github.com/steamicc/arduino-steami-lib/pull/657
[p662]: https://github.com/steamicc/arduino-steami-lib/pull/662
[p719]: https://github.com/steamicc/arduino-steami-lib/pull/719
[p742]: https://github.com/steamicc/arduino-steami-lib/pull/742
[p748]: https://github.com/steamicc/arduino-steami-lib/pull/748
[p725]: https://github.com/steamicc/arduino-steami-lib/pull/725
