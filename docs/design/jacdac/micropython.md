---
title: La bibliothèque MicroPython en détail
sidebar_position: 7
description: 'Le fonctionnement interne de la bibliothèque jacdac en MicroPython : fichiers, contrat du port, envoi et réception des trames, tables du bus, objets de module, limites connues et portage sur une autre carte.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore acked bytecode byteport CCITT Ctrl Haptic irqs jacdac Keycap KittenBot LPUART mpremote NVIC PendSV Pico pyboard REPL Rotary rgbring rgbstrip rxbuf SysTick viper -->

# La bibliothèque MicroPython en détail

Ce que fait la bibliothèque `jacdac` de la carte, fichier par fichier, pour qui la modifie, cherche une panne ou la porte sur une autre carte. La page [De la norme au code](./implementation.md) donne la vue d'ensemble commune avec Arduino ; celle-ci descend dans le code MicroPython.

<TOCInline toc={toc} />

## Les fichiers

Les sources sont dans [`lib/jacdac`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/jacdac) de micropython-steami-lib.

| Fichier                  | Rôle                                                                                               | Où il se trouve sur la carte  |
| ------------------------ | -------------------------------------------------------------------------------------------------- | ----------------------------- |
| `jacdac.py`              | Trames, classe `Bus`, bases `Service` et `Module`                                                  | Firmware                      |
| `jacdac_port_stm32wb.py` | Le port de la STeaMi : USART1, broches, interruptions                                              | Firmware                      |
| `jacdac_byteport.py`     | Ce que partagent les ports qui reçoivent octet par octet : découpage en trames, contrôle en Python | Firmware                      |
| `jacdac_native.py`       | Code natif (viper) : contrôle, fin de trame, pauses, envoi d'une trame entière                     | Firmware                      |
| `jacdac_choose.py`       | `choose()`, chargé à son premier usage                                                             | Firmware                      |
| `jacdac_devices.py`      | `jacdac.devices()` et la table des noms de produits                                                | Firmware                      |
| `jacdac_sensor.py`       | Base des capteurs qui dorment (kit B, kit climat)                                                  | Firmware                      |
| `cmod/`                  | Module C `_jacdac_bridge`, qui montre les trames à un ordinateur                                   | Firmware                      |
| `jacdac_<module>.py`     | Le pilote d'un module, par exemple `jacdac_slider.py`                                              | `/flash/lib`, installé à part |

Le manifeste [`manifest.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/jacdac/manifest.py) gèle les sept fichiers Python de la base et le module C dans le firmware. Les pilotes sont des fichiers `.mpy` installés à part : voir [Installer la bibliothèque](./implementation.md#installer).

Seul `jacdac_native.py` contient du code natif. Un test (`test_jacdac_layers_mock.py`) le vérifie, et vérifie aussi que `jacdac.py` ne touche à aucun matériel.

### Le chargement des pilotes

`from jacdac import Slider` passe par la fonction `__getattr__` de `jacdac.py`. Elle importe le fichier `jacdac_slider` (le nom de la classe en minuscules), y prend la classe et la range dans les variables du module pour les fois suivantes.

Si le fichier manque, l'erreur est `AttributeError: Slider`, la même que pour un nom qui n'existe pas. Si le pilote existe mais qu'un autre fichier dont il a besoin manque, l'`ImportError` d'origine est relancée telle quelle, avec le nom du fichier absent.

## Le contrat du port {#port}

`jacdac.py` ne touche ni aux broches ni à l'USART. Il passe par un port : un fichier `jacdac_port_<nom>.py` qui fournit une fonction `crc16` et une classe `Port`. Le [document de conception du port](https://github.com/steamicc/micropython-steami-lib/blob/main/docs/superpowers/specs/2026-12-26-jacdac-port-design.md) (en anglais) fait référence.

| Nom                                               | Ce qu'il garantit                                                                                     |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `crc16(buf, start, end)`                          | Le contrôle CRC-16/CCITT-FALSE de `buf[start:end]`, avec le code le plus rapide de la cible           |
| `Port.start()`                                    | Ouvre la ligne. Appelée une fois, avant tout le reste                                                 |
| `Port.send(frame, background=False, force=False)` | Envoie une trame entière, contrôle compris, et ajoute les impulsions                                  |
| `Port.poll(buf)`                                  | Copie la prochaine trame juste au début de `buf` et rend sa longueur, 0 s'il n'y en a pas             |
| `Port.busy()`                                     | Vrai tant que des octets arrivés de la ligne n'ont pas été pris par `poll()`                          |
| `Port.device_id()`                                | L'identifiant de la carte sur le bus : 8 octets, toujours les mêmes                                   |
| `Port.background(callback, period_ms)`            | Fait appeler `callback()` à peu près à cette période, et rend `True` ; `False` si le port ne peut pas |

Le contrat est au niveau des trames : aucun octet, aucune impulsion, aucune broche ne le traverse. La bibliothèque calcule le contrôle de ce qu'elle envoie, parce que l'accusé de réception d'une écriture le reprend. Le port vérifie celui de ce qu'il reçoit.

Règles de `send()` :

- elle rend `False` quand la trame n'a pas été envoyée parce que la ligne n'était pas silencieuse. Toute autre valeur, `None` compris, veut dire envoyée ;
- un refus laisse les broches et les interruptions comme elles étaient ;
- avec `force=True`, elle envoie sans regarder la ligne et ne refuse jamais ;
- elle ne lève jamais d'erreur à cause de l'état de la ligne, et ne dit rien de la livraison : seuls une réponse ou un accusé de réception prouvent qu'un module a reçu la trame ;
- `background=True` marque une trame qui ne doit pas bloquer le reste de la carte. La bibliothèque ne le donne que pour son annonce de client. Une trame envoyée par un gestionnaire d'événement, qui s'exécute lui aussi en arrière-plan, garde `False`.

Règles de `poll()` et de `busy()` :

- `poll()` ne rend que des trames entières dont le contrôle est juste, une par appel, dans l'ordre d'arrivée ;
- `buf` fait au moins 252 octets, la plus longue trame : 12 octets d'en-tête et 240 de paquets. Une trame plus longue est sautée ;
- `poll()` n'attend jamais et n'alloue rien quand aucun octet n'est arrivé. La bibliothèque l'appelle jusqu'à ce qu'elle rende 0 ;
- `busy()` ne compte pas les octets d'une trame inachevée que `poll()` a déjà pris : une trame coupée ne doit pas retarder la suivante.

`jacdac.py` choisit le port au chargement, par la table `_PORTS`, qui associe une valeur de `sys.platform` à un nom de port. Cette table est vide : toute plate-forme reçoit `jacdac_port_stm32wb`, y compris le simulateur de l'éditeur, où `sys.platform` vaut `webassembly`.

## Envoyer une trame

### Avant la trame : `Bus._write()`

Toute trame passe par `Bus._write()`, qui fait au plus dix tours (`_TRIES`) :

1. lire ce qui est arrivé (`_poll()`) ;
2. si `port.busy()` est vrai, attendre 100 µs et recommencer ;
3. s'il s'est écoulé moins de 1 ms (`_APART_US`) depuis la fin de la dernière trame envoyée par la carte, attendre le reste et recommencer : un module a pu commencer une trame entre-temps ;
4. sinon appeler `port.send()`. Sur un refus, attendre 100 µs et recommencer.

Les dix tours épuisés, la trame est forcée (`send(frame, background, True)`) : une ligne qui ne se repose jamais ne doit pas retenir une trame.

Le délai de 1 ms ne compte que depuis les trames de la carte, pas depuis une trame lue d'un module. Les deux règles viennent de mesures sur les vrais modules, données dans [Ce que tolèrent les vrais modules](./tolerances.md).

Le drapeau `Bus._busy` empêche l'arrière-plan d'entrer dans le bus pendant une lecture ou une trame du programme : `poll()` appelée à ce moment ne fait rien, et l'annonce de client attend le tic suivant. Une trame envoyée depuis un gestionnaire d'événement ne relit pas la ligne. `busy()` y reste donc vrai tant que des octets attendent, et la trame finit forcée.

La bibliothèque n'attend pas de délai aléatoire avant d'émettre et ne détecte pas les collisions. Elle évite la plus probable, une trame commencée pendant qu'un module émet ou va émettre.

### Le chemin normal : un seul appel natif {#start}

Sur la STeaMi, `Port._frame()` envoie la trame par un seul appel de `start(QUIET_US, uart, frame, n)`, une fonction viper de `jacdac_native.py`. `QUIET_US` vaut 100.

1. Surveiller PB7 (bit 7 de `GPIOB_IDR`) pendant 100 µs. Dès qu'elle est basse, rendre `False` sans rien avoir fait.
2. Préparer PB6 à 0 pour le moment où elle quittera l'USART (`BRR`), puis la passer en sortie normale (`OTYPER`).
3. Demander l'impulsion de départ à l'USART1 (`SBKRQ` dans `RQR`). Elle dure dix bits, soit 10 µs.
4. `pause(53, 0)` : avec le reste, 75 µs entre l'impulsion et le premier octet d'après le commentaire du code.
5. `send_bytes()` : les octets, puis l'impulsion de fin.
6. Remettre PB6 en drain ouvert : la ligne est rendue.

Python ne fait rien entre le regard sur la ligne et le relâchement. Deux raisons :

- un module laisse la ligne au repos entre son impulsion de départ et son premier octet. **Norme** : jusqu'à 89 µs. **Mesuré** sur les modules KittenBot : 46 µs. Pendant ce temps, l'USART ne tient aucun octet, et un simple compte des octets en attente voit une ligne libre ;
- à un saut du bytecode, MicroPython exécute un Ctrl-C en attente et les fonctions planifiées, même interruptions coupées. Du code Python entre le regard et l'impulsion laisserait donc à un module le temps de commencer.

**Mesuré** ([micropython-steami-lib#950](https://github.com/steamicc/micropython-steami-lib/pull/950)), collisions comptées par une seconde carte qui joue les modules, 20 000 trames par essai : 24 et 29 collisions sans regard sur la ligne (pour un repos de 60 puis de 89 µs), 19 et 31 avec un regard fait depuis Python dans `busy()`, 0 et 2 avec le regard dans l'appel natif.

**Mesuré** (même PR) sur les vrais kits, registres lus 10 fois par seconde :

| Essai                                                            | Sans regard | Avec regard |
| ---------------------------------------------------------------- | ----------- | ----------- |
| Kit A, 12 modules, V1c : lectures de plus de 35 ms en 3 min      | 137 à 180   | 68 à 77     |
| Kit B, V1b : lectures de plus de 35 ms en 5 min (9 000 lectures) | 44          | 1 et 2      |
| Kit B, V1b : plus longue lecture                                 | 67 ms       | 36 et 38 ms |

Sur le kit B, 55 à 64 trames sur environ 9 750 ont été refusées puis renvoyées. Le regard ne change pas le nombre de redémarrages des modules : voir [Modules qui redémarrent](./redemarrages.md).

Les durées relevées sur la ligne sont dans le tableau d'[Émettre et recevoir avec la STeaMi](./steami.md).

### Le chemin de repli

`Port._frame()` prend un chemin écrit en Python dans trois cas : une trame forcée, `QUIET_US` à 0, ou pas de code natif.

```python norun
tx.init(Pin.ALT, Pin.PULL_UP, value=0, alt=Pin.AF7_USART1)
uart.sendbreak()
pause(45, 0)
send_bytes(uart, frame, n)
tx.init(Pin.ALT_OPEN_DRAIN, Pin.PULL_UP, alt=Pin.AF7_USART1)
```

Ce chemin ne regarde pas la ligne et ne refuse jamais. La pause vaut 45 dans le code, pour 73 µs relevés entre l'impulsion et le premier octet d'après le commentaire du code : les appels Python qui l'entourent durent le reste. L'UART et la longueur sont lus avant l'impulsion pour ne pas allonger ce temps. Changer une ligne de cette fonction change la forme de la trame et demande de la mesurer de nouveau.

### Sans code natif

`jacdac_native.py` est livré compilé pour le firmware de la même release. Le port prend des versions Python de ses fonctions dans deux cas :

- dans le simulateur de l'éditeur, où le fichier est absent ;
- quand le fichier `.mpy` a été compilé pour un autre firmware : le message `J03` le dit.

Dans ce mode, `crc16` et `frame_end` viennent de `jacdac_byteport.py`. `pause()` n'attend pas : ses deux accès à `GPIOB_MODER` durent à peu près le temps de l'impulsion de fin. `send_bytes()` écrit la trame par `uart.write()`. `irqs()` ne fait rien : une trame d'arrière-plan garde ses interruptions actives. La carte fonctionne, avec des trames moins régulières.

### Attendre et envoyer les octets : `pause()` et `send_bytes()`

`sleep_us()` est fausse quand les interruptions sont coupées ([micropython-steami-lib#845](https://github.com/steamicc/micropython-steami-lib/issues/845)), et un appel de fonction Python dure environ 10 µs. D'où deux fonctions viper :

- `pause(us, flip)` compte les cycles du compteur SysTick, ce qui donne la même durée à toute fréquence du cœur. La boucle est bornée : un compteur arrêté ne doit pas bloquer la carte. `flip` est appliqué à `GPIOB_MODER` pendant la pause : `0x3000` fait passer PB6 de l'USART à une sortie basse, 0 ne change rien ;
- `send_bytes(uart, p, n)` écrit chaque octet dans le registre `TDR` de l'USART1 et attend le bit `TC`, dans une boucle bornée, puis fait l'impulsion de fin par `pause(12, 0x3000)`.

Les octets et l'impulsion de fin sont dans le même appel parce qu'un silence entre les deux fait redémarrer des modules ([micropython-steami-lib#849](https://github.com/steamicc/micropython-steami-lib/issues/849)). Les seuils sont dans [Ce que tolèrent les vrais modules](./tolerances.md).

### Les interruptions pendant une trame {#interruptions}

Une interruption qui s'exécute pendant une trame y laisse un silence. `Port._send()` les coupe donc jusqu'au relâchement de la ligne, de deux façons :

| Trame                              | Interruptions                                                                                            |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Du programme                       | Toutes coupées (`disable_irq()`)                                                                         |
| D'arrière-plan (annonce de client) | Toutes celles du NVIC coupées sauf celle du port série (LPUART1, numéro 37), par `irqs(_saved, -1, -33)` |

SysTick et PendSV ne sont pas dans le NVIC et continuent. Le port série de la console n'a pas de file d'attente matérielle : un fichier envoyé à la carte pendant une trame perdrait des octets. Les interruptions retenues ne sont pas perdues, elles attendent la fin de la trame.

En MicroPython, la carte n'entend donc pas ses propres trames : l'interruption de l'USART1 est coupée pendant l'envoi.

**Mesuré** ([micropython-steami-lib#919](https://github.com/steamicc/micropython-steami-lib/pull/919)), ligne échantillonnée à 4 MHz par une seconde carte, 300 trames d'arrière-plan sous une charge d'interruptions de 150 µs toutes les millisecondes :

| Trames d'arrière-plan            | Interruptions actives | Coupées sauf le port série |
| -------------------------------- | --------------------- | -------------------------- |
| Plus de 80 µs entre deux octets  | 108                   | 0                          |
| Premier octet en retard          | 28                    | 0                          |
| Impulsion de fin en retard       | 17                    | 0                          |
| Illisibles pour la seconde carte | 151                   | 0                          |

Dans la même PR, un fichier de 40 Ko copié par `mpremote` pendant 50 trames d'arrière-plan par seconde revient identique. Avec toutes les interruptions coupées pour ces trames, la copie échoue.

### Le piège du Ctrl-C

MicroPython lève un Ctrl-C en attente à un saut du bytecode. Un test placé entre `disable_irq()` et son `try`, ou dans le `finally`, peut donc laisser la carte interruptions coupées. `Port._send()` a pour cette raison deux branches droites, sans test, et la trame elle-même est dans `_frame()`.

**Mesuré** (micropython-steami-lib#919), Ctrl-C envoyé à un moment aléatoire pendant qu'un programme émet en boucle : avec un test dans le `finally`, 23 trames d'arrière-plan sur 30 ont laissé les interruptions coupées et 3 ont bloqué la carte ; avec le code actuel, 0 sur 60 en arrière-plan et 0 sur 60 pour les trames du programme. Le test `test_jacdac_irqs_mock.py` garde cette forme du code.

## Recevoir

`Port.start()` ouvre `UART(1, 1000000, rxbuf=4096, timeout=0)`. PB6 (`JACDAC_DATA_TX`) est en drain ouvert avec tirage vers le haut, PB7 (`JACDAC_DATA_RX`) en entrée de l'USART avec tirage vers le haut. L'USART remplit seul le tampon de 4096 octets. La bibliothèque le relit quand le programme l'utilise et, sinon, toutes les 50 ms depuis l'[arrière-plan](#arriere-plan).

### Le découpage : `BytePort.poll()`

1. Si aucune lecture n'est en cours et que `uart.any()` vaut 0, rendre 0 tout de suite, sans allocation. C'est le cas habituel de l'arrière-plan.
2. Sinon lire les octets présents par `uart.read(n)` et les ajouter au tampon `_rx`. La taille est toujours donnée : sans elle, `read()` attend la fin d'un délai sur ce port de MicroPython.
3. Chercher une trame par `frame_end()` : taille d'au moins 4, trame entière présente, contrôle juste. En cas d'échec, avancer d'un octet.
4. Rendre une trame par appel. La position est gardée dans `_at` pour l'appel suivant.
5. En fin de balayage, couper le tampon au premier endroit où une trame peut encore être en train d'arriver, en gardant au plus 512 octets (`_KEEP`).

### Les contrôles des paquets

`iter_packets()` et `Bus._packet()` appliquent les contrôles les plus stricts de jacdac-c et de jacdac-ts ([micropython-steami-lib#937](https://github.com/steamicc/micropython-steami-lib/pull/937)) :

- une trame qui porte le drapeau `0x80` (une autre disposition des octets) est ignorée ;
- un paquet qui porte le drapeau `0x04` (l'identifiant est une classe de service) n'est jamais un rapport ;
- l'index de service est masqué par `0x3F` : les deux bits hauts sont réservés ;
- un paquet qui dépasse la fin de sa trame arrête la lecture. Les paquets d'avant sont gardés.

`Bus._packet()` trie ensuite dans cet ordre :

| Paquet                                    | Sort                                                                                            |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Commande (drapeau `0x01`), classe, `0x80` | Ignoré                                                                                          |
| Service 0, commande `0x0000`              | Annonce, prise si elle liste au moins un service ; sinon c'est une autre carte, pas un module   |
| Service `0x3F`                            | Accusé de réception, accepté si l'identifiant et le contrôle sont ceux de l'écriture en attente |
| Commande avec le bit `0x8000`             | Événement                                                                                       |
| Autre                                     | Réponse, gardée si elle correspond exactement à la lecture en attente                           |

### La règle des onze mots

Quand les variables locales et la pile d'une fonction dépassent onze mots, MicroPython prend son cadre dans le tas à chaque appel. `BytePort.poll()` et `Bus._poll()` gardent donc peu de variables locales, pour que l'écoute d'arrière-plan n'alloue rien quand la ligne est calme. Un essai sur carte le contrôle (`test_a_poll_with_nothing_new_leaves_the_heap_alone_hardware` dans `tests/test_jacdac_hardware.py`).

## Le bus

### Les tables

| Attribut de `Bus`   | Clé                             | Valeur                                       |
| ------------------- | ------------------------------- | -------------------------------------------- |
| `_devices`          | identifiant                     | objet `Device`                               |
| `_handlers`         | (identifiant, index de service) | dictionnaire propriétaire → gestionnaire     |
| `_counters`         | (identifiant, index de service) | (dernière commande d'événement, heure)       |
| `_kept`             | (identifiant, index, registre)  | (heure, réponse)                             |
| `_holders`          | (classe de module, numéro)      | identifiant du module gardé pour ces objets  |
| `_wanted`, `_reply` |                                 | la lecture en attente et sa réponse          |
| `_ack`, `_acked`    |                                 | l'écriture en attente et son accusé          |
| `_buf`              |                                 | 252 octets : la trame en cours de traitement |
| `_ended`            |                                 | heure de fin de la dernière trame envoyée    |

Un `Device` porte `id` (8 octets), `services` (les classes ; le service n est à l'indice n − 1), `restarts` (les 4 bits bas du premier octet de l'annonce), `seen` (heure de la dernière annonce), `raw` (contenu de la dernière annonce : les services ne sont décodés de nouveau que s'il change) et `mute`.

### Découverte, annonces et oubli

Au premier appel, `get_bus()` crée le port et l'ouvre, puis `Bus.start()` diffuse une demande d'annonce et écoute 600 ms (`DISCOVERY_MS`) avec une lecture toutes les 5 ms. Les modules KittenBot ignorent cette demande : c'est l'écoute qui les trouve. `get_bus()` lance ensuite l'arrière-plan.

À chaque annonce reçue, `Bus._announce()` compare le compteur de redémarrages. Pour un module nouveau, ou dont le compteur redescend, ou reste le même sous 15 :

- un nouvel objet `Device` remplace l'ancien. Les objets de module voient ainsi qu'il faut reconfigurer (`device is not self._device`) ;
- ses réponses gardées dans `_kept` sont effacées ;
- ses compteurs d'événements sont marqués, pas effacés : tout événement est alors nouveau, sauf les copies tardives du dernier entendu.

Le compteur d'un module monte à chaque annonce jusqu'à 15, où il reste. Sous 15, deux annonces du même compteur viennent donc de deux démarrages : un module qui redémarre de nouveau entre sa première et sa deuxième annonce est vu, et réglé de nouveau. Reste invisible un redémarrage dont les premières annonces sont perdues, quand la suivante porte un compteur plus grand que le dernier lu.

**Mesuré** sur le kit B (V1b, 2026-12-29, [micropython-steami-lib#985](https://github.com/steamicc/micropython-steami-lib/pull/985)) : l'anneau, l'accéléromètre et l'Env Sensor annoncent 1, 2, 3 jusqu'à 15, puis 15, sans valeur répétée sous 15. À un anneau redémarré deux fois à 1 s d'écart, sans appel du programme, la carte envoie de nouveau la luminosité, le plafond et l'image, 2,1 s après la première réécriture ; la luminosité relue ensuite est celle du programme. Les LED n'ont pas été observées. Les autres modules du kit B n'ont été entendus qu'à 15, et le kit A n'a pas été essayé.

Un module est oublié après 2 s sans annonce (`GONE_MS`). Le contrôle se fait toutes les 200 ms (`_CHECK_MS`), après la lecture des trames. L'entrée de `_holders` reste : rebranché, le module revient au même objet.

### Lire : `get()`

`get()` envoie la commande `0x1000 | registre` et attend la réponse 30 ms, en relisant la ligne toutes les millisecondes. Sans réponse, elle renvoie la même commande : trois essais en tout.

- Une réponse de moins de 50 ms (`_FRESH_MS`) est rendue sans rien émettre : 20 lectures par seconde au plus par registre. Un `set()` sur le registre ou l'annonce d'un redémarrage l'efface.
- Après trois essais sans réponse, le module est marqué `mute`. Jusqu'à sa prochaine annonce, chaque appel ne fait plus qu'un essai : il est sans doute débranché.

**Mesuré** ([micropython-steami-lib#937](https://github.com/steamicc/micropython-steami-lib/pull/937), kit A, 14 990 lectures en 150 s) : environ 14 600 lectures en 10 ms ou moins, environ 270 entre 11 et 30 ms, environ 110 entre 31 et 45 ms, 3 à 5 au-delà. Une lecture réussie au deuxième essai prend 35 à 36 ms, trois essais sans réponse 94 ms.

:::warning Piège pour un script de mesure
`_announce()` crée un nouveau `Device` à chaque redémarrage. Un script qui garde l'ancien objet le lit ensuite avec un seul essai, pour toujours : `mute` n'y est jamais effacé. Reprendre les objets de `bus.devices()` à chaque tour.
:::

### Écrire : `set()`

`set()` fabrique la trame une fois, avec le drapeau de demande d'accusé (`0x02`), et retient son contrôle. Elle attend un paquet du service `0x3F`, venu du même module, dont la commande est ce contrôle : 30 ms, trois essais, la même trame à chaque fois. `command()` et `send()` n'attendent rien.

### Les événements et leurs copies {#evenements}

Un événement est remis aux gestionnaires si son service a un auditeur et si son compteur est inconnu ou en avance : `0 < (compteur - dernier) & 0x7F < 64`. Sans auditeur, il est ignoré et son compteur n'est pas retenu. Les gestionnaires reçoivent le code et le contenu de l'événement. Ils sont appelés depuis la lecture qui a trouvé la trame, donc souvent depuis l'arrière-plan.

**Mesuré** (modules KittenBot, relevé du 2026-12-23 cité dans `jacdac.py`) : un module envoie chaque événement trois fois, à 0, 20 et 120 ms. **Norme** : environ 20 et 100 ms.

Un module qui redémarre recompte ses événements depuis 1, et les envoie avant même sa première annonce. Deux règles en tiennent compte.

**Envoyé plus de 200 ms après le dernier entendu** (`_SENT_MS`). L'événement est nouveau quel que soit son compteur, puisque les copies d'un événement partent en 120 ms. Un appui fait entre le redémarrage d'un module et son annonce est ainsi compté. L'heure d'envoi se déduit de la lecture précédente du bus (`Bus._read`, notée à la fin de chaque `_poll()`) : si elle a eu lieu plus de 200 ms après le dernier événement entendu de ce service, ce que la lecture en cours trouve a été envoyé depuis. L'arrière-plan lit le bus toutes les 50 ms. Quand un programme a retenu la carte et qu'aucune lecture n'a eu lieu dans cet intervalle, cette règle ne joue pas : une copie lue très tard reste jugée à son compteur, ou par la règle suivante après un redémarrage.

**Après l'annonce d'un redémarrage ou un `release()`.** Un événement de même compteur et de même code que le dernier entendu, lu moins de 400 ms après lui (`_COPIES_MS`), est pris pour une copie et ignoré. Deux limites :

- l'heure d'une copie est celle où elle est lue, 50 ms plus tard au plus avec l'arrière-plan. Un programme qui retient la carte plus de 280 ms dans un seul appel juste après peut recevoir la dernière copie comme un nouvel événement ;
- un vrai nouvel événement de même compteur et de même code est perdu s'il est lu dans cette fenêtre sans que la première règle l'ait reconnu : aucune lecture du bus n'a eu lieu plus de 200 ms après le dernier entendu et avant celle qui le trouve. Avec l'arrière-plan, c'est le cas d'un événement envoyé moins de 200 à 250 ms après.

**Conception** : la règle des 200 ms a été essayée sur un module émulé, pas sur un vrai module ([micropython-steami-lib#984](https://github.com/steamicc/micropython-steami-lib/pull/984)).

## Les objets de module

### `_bind()`, au début de chaque méthode

Chaque méthode publique d'un module commence par `_bind()` :

1. marquer l'objet comme utilisé (`_idle = False`), prendre le bus, lire la ligne ;
2. demander son module à `Bus.claim()` ;
3. sans module : appeler `_unbound()` si l'objet en avait un, imprimer `J01` une seule fois, rendre `False` ;
4. avec un module nouveau, ou un nouvel objet `Device` après un redémarrage : recréer les services, imprimer `J02` ou `J05` s'il y a lieu (seulement à la première liaison ou si le module a changé), et demander une nouvelle configuration ;
5. appeler `_configure()` tant qu'elle n'a pas réussi. Une configuration dont toutes les réponses ne sont pas arrivées rend `False` et sera reprise à l'appel suivant.

Un module est reconnu à ses services seulement : `_match()` demande toutes les classes de `_SERVICES` et aucune de `_EXCLUDES`. Deux modules de fabricants différents qui annoncent les mêmes services sont donc pris par la même classe : voir [Les modules du Climate Action Kit](./kit-climat.md).

### L'attribution : `Bus.claim()`

- Il y a un module par couple (classe, numéro). Les candidats sont pris dans l'ordre des identifiants : `Slider(1)` vise le deuxième.
- Un numéro au-delà des modules branchés ne prend rien (`J01`) tant qu'il n'y en a pas assez.
- Deux objets de même classe et de même numéro partagent le même module.
- Un module débranché reste gardé pour son objet. Si un module libre du même genre est présent, l'objet prend celui-là et l'ancien redevient libre.
- Un objet qui a perdu son module prend n'importe quel module libre du genre.

### Plusieurs objets sur un module

Plusieurs objets peuvent écouter le même service : `subscribe(device_id, index, handler, owner)` range les gestionnaires par propriétaire. MicroPython ne dit pas à la bibliothèque qu'un objet est abandonné, et la carte ne doit pas garder tous ceux qu'un programme crée dans une boucle. La règle :

- quand un nouveau propriétaire arrive sur un service qui a déjà quatre auditeurs ou plus, ceux qui n'ont fait aucun appel depuis le passage précédent sont retirés, et les autres sont marqués ;
- un appel de méthode enlève la marque ;
- huit auditeurs au plus : un neuvième prend la place d'un autre, même en usage ;
- un objet retiré s'abonne de nouveau à son prochain appel. Les événements arrivés entre-temps sont perdus pour lui ;
- un gestionnaire donné sans propriétaire reste jusqu'à `unsubscribe()`.

Quand le dernier auditeur d'un service part, son compteur d'événements part aussi. Avec `late=True`, `unsubscribe()` le garde comme après un redémarrage, pour que l'auditeur suivant n'entende pas les copies tardives du dernier événement.

### `release()`

`release()` rend le module : il est libre tout de suite pour un autre objet, et l'objet oublie ce que le module lui a dit (appuis, aimant, gestes, surcharge) par `_unbound(True)`. Ensuite :

- un objet créé avec un numéro reprend son module à son prochain appel, comme un objet neuf ;
- un objet créé par `choose()` reste sans module (`J01`) ;
- sur un objet qui n'a jamais pris de module, `release()` ne fait rien.

**Mesuré** ([micropython-steami-lib#935](https://github.com/steamicc/micropython-steami-lib/pull/935)) : 20 tours de `release()` sur les kits A et B, module repris à chaque fois.

### `choose()`

`KeycapButton.choose(text)`, `RotaryButton.choose(text)` et `Slider.choose(text)` lient un objet au module que touche la personne. Le code est dans `jacdac_choose.py` :

1. imprimer le texte et créer un objet de numéro négatif (−1, −2…), qui n'est jamais attribué par son numéro ;
2. toutes les 100 ms, surveiller les modules libres du genre ;
3. retenir le premier geste : un événement d'appui (code `0x01`) pour un bouton, un clic d'écart pour l'encodeur, 10 % d'écart pour le curseur (registre `0x101`) ;
4. lier l'objet au module du geste.

Tant qu'aucun module libre du genre n'est sur le bus, `J04` est rappelé toutes les 5 s. Avec `timeout_ms`, l'objet se comporte en module absent pour toujours une fois le délai dépassé. Un module qui redémarre pendant le choix repart de sa nouvelle valeur : son saut n'est pas un geste.

Un module choisi reste gardé même si le programme abandonne l'objet. Seul `release()` le rend.

### Les messages `J01` à `J06`

Un programme ne s'arrête jamais pour un module absent : les lectures rendent `nan`, les actions ne font rien, et les méthodes ignorent un appel qui contient `nan`. La bibliothèque imprime une ligne de la forme `[STeaMi] <nom>: <détail> (<code>)`.

| Code  | Sens                                                                                                              | Fichier                  |
| ----- | ----------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `J01` | Le module n'est pas sur le bus                                                                                    | `jacdac.py`              |
| `J02` | Plusieurs modules du genre : le message dit lequel est pris et quel numéro donner pour l'autre                    | `jacdac.py`              |
| `J03` | Le code natif ne se charge pas (fichier `.mpy` d'un autre firmware) : la bibliothèque est plus lente              | `jacdac_port_stm32wb.py` |
| `J04` | `choose()` attend un module libre de son genre                                                                    | `jacdac_choose.py`       |
| `J05` | Le module (`_HUNGRY`) demande le module Power du kit B, et aucun n'est sur le bus ; jamais pour la Breakout Board | `jacdac.py`              |
| `J06` | Le module Servo n'a pas la sortie demandée                                                                        | `jacdac_servo.py`        |

## L'arrière-plan {#arriere-plan}

`Port.background()` crée une minuterie logicielle périodique de 50 ms (`_TICK_MS`). Son rappel ne fait que planifier une fonction par `micropython.schedule()` ; si la file est pleine, le tic suivant fera le travail. La fonction planifiée :

1. lit la ligne (`bus.poll()`), ce qui remet les événements aux gestionnaires ;
2. si 500 ms ont passé (`_ANNOUNCE_MS`) et que le bus n'est ni occupé ni en attente d'une réponse ou d'un accusé, envoie l'annonce de client avec `background=True` ;
3. sinon, dans les mêmes conditions, envoie une trame de [réécriture](#rejeu) due à un module (`Bus._replay()`). Une seule trame part par tic : l'annonce ou une réécriture.

L'annonce est un rapport du service 0, commande `0x0000`, de quatre octets : un compteur qui monte de 1 à 15, `0x0F`, puis 1 et 0. Sans elle, les modules se comportent comme si aucune carte n'était branchée ([micropython-steami-lib#847](https://github.com/steamicc/micropython-steami-lib/issues/847)).

**Mesuré** (six modules, avant que la base soit gelée dans le firmware, à refaire) : l'écoute d'arrière-plan prend 2,5 à 5,3 % du processeur sur trois fenêtres de 10 s, et 5,3 à 5,8 % avec un tic de 20 ms. Source : le [document de conception de la bibliothèque](https://github.com/steamicc/micropython-steami-lib/blob/main/docs/superpowers/specs/2026-12-15-jacdac-design.md).

### Réécrire après un redémarrage {#rejeu}

Un module qui redémarre oublie ce que la carte lui a écrit. Le bus garde donc ce que les pilotes écrivent et le réécrit de lui-même, depuis l'arrière-plan, sans appel du programme. Tout est dans `jacdac.py`.

**L'état gardé.** Chaque classe de service déclare dans `Service._AGAIN` les commandes à réécrire, dans l'ordre (pour un capteur qui dort, `SensorModule._configure()` pose la liste sur chacun de ses services). Ce qui suit `None` est ce que le programme a demandé en dernier (une image, un angle) et ne part jamais sans la commande qui le précède.

| Fichier              | `_AGAIN`                               | Contenu                                          |
| -------------------- | -------------------------------------- | ------------------------------------------------ |
| `jacdac_rgbring.py`  | `(0x2001, 0x2007, None, 0x2002)`       | luminosité, plafond de courant ; puis les pixels |
| `jacdac_rgbstrip.py` | `(0x2081, 0x2001, 0x2007, None, 0x81)` | longueur, luminosité, plafond ; puis l'image     |
| `jacdac_servo.py`    | `(None, 0x2002, 0x2001)`               | l'angle, puis l'activation de la sortie          |
| `jacdac_sensor.py`   | `(0x2001, None)`                       | le réveil du capteur                             |

`Service.set()` passe le service à `Bus.set()` (paramètre `again`). Pour une commande de la liste, `Bus.set()` range le contenu écrit dans `Bus._plays`, une entrée par couple (identifiant du module, index de service) : l'état est gardé par module, pas par objet. Les autres classes ne déclarent rien : un relais n'est jamais refermé et une vibration n'est jamais rejouée.

**Le déclenchement.** Quand `Bus._announce()` voit le compteur d'un module redescendre, ou rester le même sous 15, il marque toutes les commandes gardées de ce module comme dues et fixe l'attente : 50 ms (`_SETTLED_MS`), ou ce qui reste des 2 s (`_AGAIN_MS`) comptées depuis la dernière trame réécrite pour un redémarrage précédent.

**L'envoi.** `Bus._replay()`, appelé par le tic de 50 ms de l'[arrière-plan](#arriere-plan), envoie une trame par appel, sans drapeau d'accusé, entre deux échanges du programme. Avant chaque trame, `Bus._there()` vérifie que le module est sur le bus avec le même service au même index ; sinon l'entrée est effacée et le prochain appel de l'objet écrira.

**Les bornes.**

- Une réécriture par module toutes les 2 s au plus. Un module qui redémarre pendant ses trames les reçoit toutes, depuis la première, une fois les 2 s passées.
- Trois réécritures de suite au plus (`_AGAIN_MAX`). Le compte ne repart qu'après un appel du programme dont toute la liste gardée a été accusée.
- Une écriture du programme restée sans accusé après ses trois essais est réécrite une fois, 50 ms plus tard, avec toute la liste. Pour un servomoteur, dont la liste commence par `None`, elle est oubliée : la bibliothèque n'active jamais d'elle-même une sortie sur un angle que le module n'a pas accusé.
- `Service._lose()` efface ce que le programme a demandé en dernier (appelé par `fill()`, `show()` et `set_angle()` avant la nouvelle valeur) ou toute l'entrée (`release()`).
- Sur un port sans tâche d'arrière-plan, seul le prochain appel écrit.

Au prochain appel d'une méthode après un redémarrage, `_configure()` réécrit quand même tout, avec accusé : la bibliothèque ne sait pas si les trames de l'arrière-plan sont arrivées. Ce que cet appel écrit et que le module accuse n'est plus envoyé par l'arrière-plan. Les tests sur ordinateur sont dans `test_jacdac_replay_mock.py`. Les délais vus du programme et les cas particuliers sont dans [Modules qui redémarrent](./redemarrages.md#arriere-plan).

## Tailles et parties générées

Le script [`scripts/build_library_mpy.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/scripts/build_library_mpy.py) compile les pilotes et refuse un pilote de plus de 1 536 octets de `.mpy` (`MODULE_BUDGET`). Il vérifie aussi que seul `jacdac_native.mpy` contient du code natif.

Deux parties des pilotes sont écrites par [`scripts/jacdac_services.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/scripts/jacdac_services.py), entre deux commentaires de marquage :

- les classes de service faites d'une seule lecture (classe, registre, format), tirées d'un extrait épinglé du catalogue Jacdac (`tests/golden/jacdac_catalogue.json`) et des choix de `scripts/jacdac_modules.json` ;
- la table des noms de `jacdac_devices.py`, de l'identifiant de produit vers le nom.

`--check` échoue si un bloc n'est plus à jour. Le reste d'un pilote (unités, sommeil, événements) s'écrit à la main : voir [Ajouter un module](./implementation.md#ajouter-un-module).

`jacdac.devices()` lit une fois par module le registre `0x181` du service de contrôle (l'identifiant de produit) et imprime l'identifiant du module suivi de son nom. Pour un produit absent de la table, elle imprime son numéro et ses classes de service en hexadécimal.

## Les trames vues par un ordinateur

Le port donne au module C `_jacdac_bridge` chaque trame rendue par `poll()` et chaque trame envoyée, sans rien ajouter au programme. Une page web reliée par USB les lit dans la mémoire de la carte. Le mécanisme est décrit dans [Lire les trames par USB](./pont-usb.md).

## Limites connues

Limites autour des redémarrages et de la [réécriture qui les suit](#rejeu), d'après `jacdac.py` et le README de la bibliothèque :

- un redémarrage n'est vu qu'à une annonce du module, deux fois par seconde. Deux redémarrages sans annonce entre eux comptent pour un seul, et un redémarrage dont les premières annonces sont perdues n'est pas vu si la suivante porte un compteur plus grand que le dernier lu. Un redémarrage que la bibliothèque ne voit pas n'est suivi d'aucune réécriture ;
- un module qui redémarre au milieu des trames réécrites n'en reçoit que la fin (les pixels sans leur plafond) jusqu'à ce que son annonce soit lue. Toute la liste repart alors, une fois les 2 s passées ;
- un événement n'est pris pour nouveau malgré son compteur que si le bus a été lu plus de 200 ms après le précédent : voir [Les événements et leurs copies](#evenements).

D'autres points mineurs sur les redémarrages restent suivis dans [micropython-steami-lib#879](https://github.com/steamicc/micropython-steami-lib/issues/879) : un objet `Device` gardé par un programme qui utilise le bus directement, et un module qui revient avec le même identifiant et un autre type. Ce qui est rattrapé et ce qui est perdu, module par module, est dans [Modules qui redémarrent](./redemarrages.md#rattrapage).

## Porter sur une autre carte {#portage}

Un seul port est livré, celui de la STeaMi. Le contrat a été écrit pour que `jacdac.py` et les pilotes ne changent pas d'une carte à l'autre.

| Cible        | État                                                                                                                                                 |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| STeaMi       | Livré                                                                                                                                                |
| micro:bit V2 | En cours : [micropython-steami-lib#914](https://github.com/steamicc/micropython-steami-lib/pull/914), en brouillon, pas essayé avec de vrais modules |
| Pico         | **Supposé** : contrat jugé adapté à la lecture du code, rien n'a été exécuté                                                                         |

Étapes prévues par le document de conception du port :

1. écrire `jacdac_port_<nom>.py` avec `crc16` et `Port`. Un port qui reçoit octet par octet hérite de `BytePort`, qui fournit `poll()` et `busy()` : il lui reste `start()`, qui range l'UART dans `_uart`, `send()`, `device_id()` et `background()` ;
2. ajouter le port à la table `PORTS` du test de contrat (`tests/test_jacdac_port_contract_mock.py`), qui passe les mêmes vérifications sur chaque port ;
3. ajouter sa ligne à `_PORTS`, avec la valeur que `sys.platform` a sur la carte ;
4. mettre le code natif dans un fichier à part, `jacdac_native_<nom>.py`, déclaré dans `NATIVE` du script de compilation. Le simulateur de l'éditeur n'écarte que `jacdac_native.py` : sa liste est à changer d'abord ;
5. passer les scénarios de l'[émulateur](./emulateur.md), puis essayer de vrais modules.

Points d'attention :

- `sys.platform` nomme le port de MicroPython, pas la carte : toutes les cartes STM32 disent `pyboard`. Deux cartes du même port câblées autrement demanderaient un choix plus fin ;
- entre deux trames, la broche d'émission doit lâcher la ligne (drain ouvert), en 3,3 V ;
- un port dont `background()` rend `False` n'est pas encore pris en charge : la lecture de la ligne et l'annonce de client devraient alors se faire quand le programme utilise la bibliothèque, ce que `jacdac.py` ne fait pas ;
- les seuils de [Ce que tolèrent les vrais modules](./tolerances.md) valent pour tout port : pas de silence dans une trame, impulsion de fin tout de suite après le dernier octet, 1 ms entre deux trames de la carte.

## Voir aussi

- [De la norme au code](./implementation.md) : la correspondance avec la norme et avec Arduino, l'installation et l'ajout d'un module.
- [La bibliothèque Arduino en détail](./arduino.md) : l'autre bibliothèque, et ce qui diffère entre les deux.
- [Essayer la bibliothèque](./essais.md) : les suites de tests et ce que chacune prouve.
- [Jacdac en MicroPython](../../software/micropython/parcours/jacdac/index.md) : les pages d'utilisation.
