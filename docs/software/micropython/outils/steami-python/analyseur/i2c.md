---
title: Observer le bus I²C
sidebar_label: Le bus I²C
sidebar_position: 1
description: "Comprendre le bus I²C de la carte STeaMi en le regardant : adresses, début et arrêt, accusé de réception et registres, dans l'analyseur logique de STeaMi Python."
---

<!-- cspell:ignore Qwiic readfrom ENODEV -->

# Observer le bus I²C

Température, distance, boussole, mouvement : ces capteurs sont tous branchés sur les deux mêmes fils. Quand la carte pose une question, tous l'entendent. Comment se fait-il qu'un seul réponde ?

## Voir un appel

Un échange très court pour commencer : demander à une puce qui elle est.

```python run
from steami import Steami

bus = Steami.i2c()
n = bus.readfrom_mem(0x76, 0xD0, 1)
print(hex(n[0]))
```

Le programme contient trois nombres :

- **0x76** est l'adresse du BME280, le capteur de température : c'est le nombre auquel il répond ;
- **0xD0** est le numéro d'un **registre**, une petite case de sa mémoire, comme un tiroir numéroté. Son identité est rangée là ;
- **1** est le nombre d'octets à lire.

1. Ouvrir le programme dans STeaMi Python et vérifier que **Simulateur** est choisi.
2. Ouvrir l'onglet **Analyseur logique**, sous-onglet **I²C**.
3. Dans le code, cliquer sur la ligne `n = bus.readfrom_mem(0x76, 0xD0, 1)`, puis sur **Essayer et observer la ligne 4**.
4. Dans la liste, cliquer sur l'échange : **BME280 → carte**, **1 octet**.

L'éditeur traduit : « La carte lit 1 octet dans le BME280 (0x76) : son numéro d'identité (registre 0xD0). » Les cases se lisent comme un dialogue :

| Case         | Ce qui se dit                                                       |
| ------------ | ------------------------------------------------------------------- |
| **D**        | la carte prend la parole                                            |
| **0x76 É**   | « 0x76 ? C'est pour écrire. » ✓ : le BME280 est là                  |
| **0xD0**     | « Tiroir 0xD0. » ✓ : bien reçu                                      |
| **D**        | la carte recommence, sans lâcher la parole                          |
| **0x76 L**   | « 0x76 ? Cette fois, c'est pour lire. » ✓ : toujours là             |
| **0x60 fin** | le BME280 donne le contenu du tiroir : 0x60, le numéro de ce modèle |
| **A**        | la carte a fini, les lignes sont libres                             |

Une case n'a pas de ✓ : **0x60 fin**. Un oubli ? La réponse est [un peu plus bas](#bien-recu).

## Deux lignes pour tout le monde

[![La carte et trois capteurs, le BME280 (0x76), le VL53L1X (0x29) et le LIS2MDL (0x1E), reliés aux deux mêmes lignes SCL et SDA ; deux résistances, une par ligne, les relient au 3,3 V et les tiennent à 1 au repos](/img/diagrams/analyseur-i2c-lignes.svg)](pathname:///img/diagrams/analyseur-i2c-lignes.svg)

**SCL** porte l'horloge : la carte y bat la mesure. **SDA** porte les données, dans les deux sens.

Au repos, les deux lignes sont à 1, et ce n'est pas un hasard. Chaque ligne est comme une sonnette à cordon : un ressort la tient en haut, n'importe qui peut la tirer vers le bas, personne ne peut la pousser vers le haut. Le ressort est une résistance reliée au 3,3 V. Deux puces ne peuvent donc jamais se battre, l'une pour 1 et l'autre pour 0 : il suffit d'une seule qui tire, et la ligne est à 0.

## Qui a le droit de parler

La scène ressemble à une classe où l'on ne répond que si son nom est appelé. Sur ce bus, seule la carte ouvre la conversation. Elle annonce une **adresse**, un nombre différent pour chaque puce de la carte. La puce appelée répond, les autres se taisent.

L'adresse dépend du modèle de la puce : ce n'est pas un numéro de série. Deux puces identiques sur le même bus peuvent donc porter la même adresse, et répondre ensemble, comme deux élèves qui ont le même prénom.

L'image de la classe a une limite : un capteur ne peut pas lever le doigt. S'il a du nouveau, il attend la prochaine question, ou il utilise un autre fil que le bus.

Encore faut-il reconnaître le **début** d'un appel au milieu des 0 et des 1. L'astuce est dans l'horloge.

[![Les lignes SCL et SDA d'un message raccourci à deux bits : SDA descend pendant que SCL est à 1, c'est le début ; SDA reste immobile chaque fois que SCL est à 1, le temps de lire un bit 1 puis un bit 0 ; SDA remonte pendant que SCL est à 1, c'est l'arrêt](/img/diagrams/analyseur-i2c-debut-arret.svg)](pathname:///img/diagrams/analyseur-i2c-debut-arret.svg)

Pour un bit, SDA se place pendant que SCL est à 0, puis ne bouge plus tant que SCL est à 1 : c'est le moment de lire. Pour le début et l'arrêt, la carte enfreint exprès cette règle. SDA descend (**D**) ou remonte (**A**) alors que SCL est à 1. Aucun bit ne peut être confondu avec eux.

À vérifier dans l'éditeur, sur le signal de l'échange : tout à gauche, SDA descend pendant que SCL est encore en haut. Cela n'arrive jamais au milieu d'un octet : seulement une seconde fois, au deuxième **D**, quand la carte recommence.

## « Bien reçu » ou silence {#bien-recu}

Après huit bits, celui qui parlait lâche SDA pour un neuvième coup d'horloge. C'est au destinataire de tirer la ligne à 0 : c'est l'**accusé de réception**, la coche ✓.

Et si personne n'est là ? Personne ne tire, le ressort garde la ligne à 1, et l'éditeur affiche ✗. Une puce absente se voit donc dès le premier octet.

Et la case **0x60 fin**, sans coche ? Cette fois, c'est la carte qui reçoit. Elle n'accuse pas réception du dernier octet, exprès : c'est sa façon de dire au capteur que cela suffit.

## Des tiroirs numérotés

Une puce range ses réglages et ses mesures dans ses registres, un octet par tiroir.

[![Les registres du BME280 dessinés comme des tiroirs : 0xD0 contient 0x60, son identité ; de 0xF7 à 0xF9, trois octets de pression ; de 0xFA à 0xFC, trois octets de température ; 0xFD et 0xFE, deux octets d'humidité ; une flèche descend de 0xF7 à 0xFE](/img/diagrams/analyseur-i2c-registres.svg)](pathname:///img/diagrams/analyseur-i2c-registres.svg)

Dans la [première observation](./index.md#première-observation--lire-une-température), la carte ne demande que le tiroir **0xF7**. Le capteur donne pourtant huit octets : après chaque tiroir, il passe de lui-même au suivant. Un seul appel suffit pour la pression, la température et l'humidité.

<details>
<summary>Question : pourquoi l'adresse 0x76 apparaît-elle deux fois ?</summary>

La carte fait deux choses. Elle écrit d'abord au capteur (**É**) le numéro du registre qui l'intéresse. Puis elle lit (**L**) ce que contient le capteur à partir de là. À chaque changement de sens, elle recommence par **D** et par l'adresse.

La lettre fait partie de l'octet envoyé : l'adresse 0x76 part comme 0xEC pour écrire, et comme 0xED pour lire.

</details>

## À essayer

Chaque fois, parier sur le résultat avant de cliquer.

**1. Appeler dans le vide.** Remplacer `0x76` par `0x42` et observer de nouveau la ligne 4. Combien d'octets vont passer ? Le programme s'arrête sur une erreur : revenir à l'onglet **Analyseur logique** pour voir l'échange.

<details>
<summary>Réponse</summary>

Un seul. « Personne ne répond à l'adresse 0x42 » : après **0x42 É** vient ✗, puis l'arrêt. La carte n'envoie même pas le numéro du tiroir. MicroPython signale ce silence par `OSError: [Errno 19] ENODEV`. Sur une vraie carte, la liste affiche **× 2** : l'appel est tenté une seconde fois, sans plus de succès.

[![L'appel de l'adresse 0x42 : une seule case d'octet, 0x42 É, marquée d'une croix, puis l'arrêt ; sur le schéma, la ligne SDA est à 1 au neuvième coup d'horloge, et l'éditeur écrit « Accusé à 1 : personne n'a confirmé la réception »](/img/software/steami-python/analyseur-i2c-absent.webp)](pathname:///img/software/steami-python/analyseur-i2c-absent.webp)

</details>

**2. Faire l'appel.** Remplacer la ligne 4 par `n = bus.scan()` et l'observer. La carte essaie 112 adresses, de 0x08 à 0x77. Combien de puces répondent ?

<details>
<summary>Réponse</summary>

Sept : 0x1E, 0x20, 0x29, 0x3B, 0x55, 0x6B et 0x76. Le [tableau des adresses](../../../explorer/broches/i2c/index.md#bus-interne-i2c1) dit qui se cache derrière chacune.

Sur une vraie carte, le compte peut tomber à cinq, et ce n'est pas une panne. 0x55, la jauge, ne répond que si une batterie est branchée. 0x20, la puce qui lit la croix directionnelle, dort au démarrage : une broche la tient à l'arrêt tant que le programme ne l'a pas réveillée.

</details>

**3. Chauffer le capteur.** Reprendre la [première observation](./index.md#première-observation--lire-une-température), noter les huit octets lus, puis amener le curseur **Température** à 35 °C et observer encore. Lesquels vont changer ?

<details>
<summary>Réponse</summary>

Les trois octets de température, bien sûr, mais aussi des octets de pression et d'humidité, alors que leurs curseurs n'ont pas bougé. Le capteur livre des nombres bruts, qui dépendent de sa propre température. C'est le programme qui les corrige ensuite, avec des réglages d'usine lus dans d'autres tiroirs.

</details>

## Sur la carte

[Connecter la carte](../carte.md#connecter-la-carte), puis reprendre la première observation, celle de la température, avec **Carte** choisi. Au-dessus de la liste, l'éditeur écrit « Mesuré sur la carte · pendant la ligne 6, 1er passage · 9 échanges ».

[![Le même échange de 8 octets mesuré sur la carte : la valeur v = 24.17, 9 échanges dans la liste, les lignes SCL et SDA avec des créneaux de largeurs inégales, et la durée de l'échange, 644 µs](/img/software/steami-python/analyseur-i2c-carte.webp)](pathname:///img/software/steami-python/analyseur-i2c-carte.webp)

- Sous le signal s'affiche la durée réelle : environ 640 µs pour cette lecture. Elle demande 11 octets, donc 99 coups d'horloge avec les accusés de réception.
- L'horloge SCL n'est pas aussi régulière que sur le dessin : c'est le programme de la carte qui la fabrique, coup par coup.
- Seul le bus interne, celui des capteurs de la carte, est observé. Le connecteur Qwiic ne l'est pas.

Dans le simulateur, la liste de la première observation commence par le **pont DAPLink**, une autre puce de la carte. Le programme y lit la configuration avant de s'adresser au capteur.

Sur une carte V1a ou V1b, rien ne répond à l'adresse 0x76 : la température vient d'un autre capteur (voir [Révisions](../../../../../hardware/revisions.md)).

## Voir aussi

- [Bus I2C](../../../explorer/broches/i2c/index.md) : les deux bus de la carte et leurs adresses.
- [La voie série](./serie.md) : que faire quand il n'y a pas de fil pour l'horloge ?
