---
title: 'Trames, services et événements'
sidebar_position: 2
---

import TOCInline from '@theme/TOCInline';

# Trames, services et événements

Cette page explique le contenu des trames d'après la norme, avec l'exemple d'un module Slider.

<TOCInline toc={toc} />

## Le vocabulaire

| Terme        | Sens                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------ |
| **Appareil** | La carte, un module. Il a un identifiant de 8 octets, unique.                                    |
| **Service**  | Une fonction de l'appareil : bouton, curseur, bande de LED. Un appareil peut en avoir plusieurs. |
| **Classe**   | Le numéro qui désigne une sorte de service, le même chez tous les fabricants.                    |
| **Client**   | L'appareil qui utilise les services des autres : ici, la carte.                                  |
| **Trame**    | L'enveloppe envoyée sur la ligne.                                                                |
| **Paquet**   | Un message. Une trame en contient un ou plusieurs.                                               |

Le Rotary Button du kit KittenBot, par exemple, est un seul appareil avec deux services : un encodeur rotatif et un bouton.

## L'enveloppe

Voici les 16 octets qui demandent sa position à un Slider :

[![Trame de 16 octets : contrôle 65 11, taille 04, drapeaux 01, identifiant du Slider sur 8 octets, puis le paquet : taille des données 00, service 01, commande 01 11](/img/diagrams/jacdac-trame.svg)](pathname:///img/diagrams/jacdac-trame.svg)

- Le **contrôle** (CRC-16 CCITT, valeur de départ `0xFFFF`, polynôme `0x1021`) porte sur tout ce qui le suit. Un seul bit changé en route le rend faux, et la trame est jetée.
- La **taille** est celle de la partie qui suit l'en-tête de 12 octets. Elle vaut 240 au plus et reste un multiple de 4 : des zéros complètent le dernier paquet si besoin.
- L'**identifiant** est le seul de la trame. Il n'y a pas un expéditeur et un destinataire : les drapeaux disent lequel des deux il désigne.

| Drapeau | Signification quand il vaut 1                                                                                                          |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `0x01`  | C'est une **commande** : l'identifiant est celui du destinataire. À 0, c'est un **rapport** : l'identifiant est celui de l'expéditeur. |
| `0x02`  | Un accusé de réception est demandé.                                                                                                    |
| `0x04`  | La commande s'adresse à tous les services d'une classe, placée dans les 4 premiers octets de l'identifiant.                            |

## L'annonce : « je suis là »

Chaque appareil envoie une annonce environ deux fois par seconde. C'est tout le mécanisme de branchement : un module est présent tant que ses annonces arrivent, et absent après une à deux secondes de silence.

Annonce du même Slider, captée sur la ligne :

```text
95 BE  0C  00  C0 A4 DA CD E5 0F 23 92  08 00 00 00  1F 03 00 00  46 47 27 1F
```

| Octets          | Lecture                                                             |
| --------------- | ------------------------------------------------------------------- |
| `95 BE`         | contrôle                                                            |
| `0C`            | 12 octets après l'en-tête                                           |
| `00`            | un rapport : l'identifiant est celui de l'expéditeur                |
| `C0 A4 … 23 92` | identifiant du module                                               |
| `08 00 00 00`   | 8 octets de données, service 0, commande `0x0000` : une annonce     |
| `1F 03`         | `0x031F` : compteur de redémarrages et capacités de l'appareil      |
| `00 00`         | nombre de trames envoyées (0 : ce module ne le compte pas), réserve |
| `46 47 27 1F`   | `0x1F274746`, la classe « potentiomètre » : le service n° 1         |

Le service n° 0 est réservé : c'est le **service de contrôle**, présent partout, qui envoie l'annonce et sait faire clignoter le voyant du module (`identify`). Les services suivants sont numérotés dans l'ordre de l'annonce.

### Le compteur de redémarrages {#compteur}

Les quatre bits de poids faible de `0x031F`, ici `F`, comptent les annonces depuis la mise en route. Le compteur part de 1, monte de 1 à chaque annonce et s'arrête à 15.

**Un compteur qui redescend signale donc un redémarrage.** Le client doit alors régler de nouveau le module, qui a tout oublié. Un compteur qui se répète sous 15 en signale un aussi : un module qui redémarre entre sa première et sa deuxième annonce dit deux fois 1. Les deux bibliothèques de la STeaMi appliquent ces deux règles. C'est aussi l'outil de mesure de la page [Modules qui redémarrent](./redemarrages.md).

### L'annonce du client

La carte s'annonce elle aussi, avec un drapeau qui dit « je suis un client ». Sans elle, les modules se croient seuls sur la ligne. L'effet sur leur voyant est décrit dans [Les modules du kit A](./kit-a.md#voyant).

## Lire et écrire : les registres

L'état d'un service est rangé dans des **registres** numérotés. La commande combine une opération et un numéro de registre :

| Commande          | Opération | Exemple                                                   |
| ----------------- | --------- | --------------------------------------------------------- |
| `0x1000` + numéro | Lire      | `0x1101` : lire le registre `0x101`, la valeur du capteur |
| `0x2000` + numéro | Écrire    | `0x2001` : écrire le registre `0x001`, l'intensité        |
| `0x0000` + numéro | Agir      | `0x0081` au service 0 : faire clignoter le voyant         |

Le module répond à une lecture par un rapport qui porte la même commande :

```text
5E B8  08  00  C0 A4 DA CD E5 0F 23 92  02 01 01 11  00 80  00 00
```

Deux octets de données, `00 80`, soit `0x8000` : 32768 sur 65535, donc un curseur au milieu. Les deux derniers zéros complètent le paquet à un multiple de 4.

Les numéros sont les mêmes pour tous les services : `0x101` est toujours la valeur mesurée, `0x001` toujours l'intensité. Un pilote de capteur se réutilise ainsi d'un module à l'autre.

### L'accusé de réception {#accuse}

Une écriture n'appelle pas de réponse. Pour savoir si elle est arrivée, le client met le drapeau `0x02` ; le module renvoie alors un paquet au service `0x3F` dont la commande est le contrôle de la trame reçue. Sans accusé, le client recommence.

L'accusé dit seulement que la trame a été reçue. Un registre inconnu du module est accusé aussi.

## Recevoir en continu

Lire dix fois par seconde demande vingt trames. Avec l'**envoi automatique** (_streaming_), le client écrit un nombre dans le registre `0x003` (`streaming_samples`) et le module envoie de lui-même ce nombre de valeurs, à l'intervalle du registre `0x004`. Il faut réécrire `0x003` avant la fin pour continuer.

## Les événements

Un appui sur un bouton ne se lit pas : le module l'envoie quand il arrive. La commande d'un événement a son bit de poids fort à 1 :

```text
commande = 0x8000 + compteur × 256 + code
```

Perdre un « bouton relâché » laisserait le programme croire à un appui sans fin. La norme prévoit donc **trois envois** du même événement : tout de suite, après environ 20 ms, puis après environ 100 ms. Le compteur, de 0 à 127, est le même dans les trois copies : le client garde la première et ignore les autres.

Deux précautions pour un pilote :

- une copie peut arriver **après** un événement plus récent : il faut l'ignorer aussi, donc comparer l'ordre des compteurs, au lieu de tester seulement leur égalité ;
- après un redémarrage, le module recommence à compter. Le client doit alors oublier l'ancien compteur, sinon il prend les nouveaux événements pour de vieilles copies.

## Voir aussi

- [La ligne de données](./ligne.md) : comment ces octets passent sur le fil.
- [Les modules du kit A](./kit-a.md) : les services et registres relevés.
- [De la norme au code](./implementation.md#les-messages) : les fonctions qui fabriquent et lisent ces trames.
- [Protocole Jacdac](https://jacdac.github.io/jacdac-docs/reference/protocol/) et [catalogue des services](https://jacdac.github.io/jacdac-docs/services/).
