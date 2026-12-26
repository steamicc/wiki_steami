---
title: Observer le bus SPI
sidebar_label: Le bus SPI
sidebar_position: 4
description: "Voir un échange SPI de la carte STeaMi dans l'analyseur logique de STeaMi Python, et comprendre pourquoi chaque octet envoyé en ramène toujours un."
---

<!-- cspell:ignore baudrate readinto envoi recu -->

# Observer le bus SPI

L'écran de la V1c a 240 × 240 points, soit 57 600 points à colorier pour une seule image. Pour un tel débit, la carte utilise un autre bus que pour ses capteurs : le **SPI**. Il va vite, et il a une étrange manie : impossible d'envoyer un octet sans en recevoir un.

## Recevoir ce qu'on envoie

Aucun module n'est nécessaire, un fil suffit. Les octets sortent de la carte par **MOSI** (P15) et y entrent par **MISO** (P14). En reliant les deux broches, ce qui sort rentre aussitôt : la carte reçoit ses propres octets.

Dans le programme, `cs` commande la broche P16. Elle sert à choisir le module à qui la carte parle : son rôle est expliqué [plus bas](#un-fil-pour-choisir-pas-daccusé-de-réception).

```python run
from machine import SPI, Pin

cs = Pin("P16", Pin.OUT, value=1)
spi = SPI(2, baudrate=1_000_000)

envoi = b"STeaMi"
recu = bytearray(6)

cs.off()
spi.write_readinto(envoi, recu)
cs.on()

print(recu)
```

1. Ouvrir le programme dans STeaMi Python et vérifier que **Simulateur** est choisi.
2. Ouvrir l'onglet **Analyseur logique**, puis le sous-onglet **SPI**.
3. Cocher **Fil entre P14 et P15** : le simulateur pose le fil.
4. Dans le code, cliquer sur la ligne `spi.write_readinto(envoi, recu)`, puis sur **Essayer et observer la ligne 10**.
5. Dans la liste, cliquer sur l'échange : **6 octets dans chaque sens**.
6. À droite, cliquer sur la première case, **0x53 S**.

[![Le sous-onglet SPI, avec Fil entre P14 et P15 coché : l'échange de 6 octets, les octets envoyés au-dessus des octets reçus, identiques, le schéma des lignes CS, SCK, MOSI et MISO, puis les bits de l'octet 0x53 envoyé et reçu](/img/software/steami-python/analyseur-spi.webp)](pathname:///img/software/steami-python/analyseur-spi.webp)

- **La phrase** dit ce qui part et ce qui revient : « La carte envoie 6 octets : le texte « STeaMi ». En même temps, elle en reçoit 6 : les mêmes. »
- **Les cases** vont par deux : **Envoyé** en haut, **Reçu** en bas, en hexadécimal (voir [Les bits et les octets](./index.md#les-bits-et-les-octets)).
- **Les bits** sont dans l'ordre de passage : le bit 7 part en premier, à l'inverse de la [voie série](./serie.md).
- **Le signal** montre CS à 0 pendant l'échange. MOSI et MISO ont ici le même dessin, à cause du fil. Dans le simulateur, ce signal est [dessiné, pas mesuré](./index.md#lire-un-échange).

## Un anneau de seize bits

[![Huit cases dans la carte et huit cases dans le module, reliées en anneau : les bits sortent de la carte par MOSI, entrent dans le module, et ceux du module reviennent par MISO ; à chaque coup d'horloge, chaque bit avance d'une case. Les bits sont numérotés de 7 à 0 dans la carte, de 0 à 7 dans le module : le bit 7 est toujours du côté de la sortie](/img/diagrams/analyseur-spi-anneau.svg)](pathname:///img/diagrams/analyseur-spi-anneau.svg)

La carte et le module ont chacun huit cases, une par bit. Deux fils les relient en anneau : **MOSI** va de la carte vers le module, **MISO** revient du module vers la carte. La carte donne le rythme sur **SCK**. À chaque coup, tout l'anneau avance d'une case : un bit sort de chaque côté, un autre y entre. Après huit coups, les deux octets ont changé de place.

D'où l'étrange manie : envoyer et recevoir sont un seul et même geste.

Sur le dessin, l'octet du module se lit de droite à gauche : son bit 7 est à droite, prêt à sortir le premier.

L'image a une limite. Le module ne peut pas répondre à un octet qu'il est encore en train de recevoir. L'octet qui revient était donc prêt avant. En général, la carte envoie sa demande, puis des octets sans importance, juste pour faire tourner l'anneau et ramener la réponse.

## Un fil pour choisir, pas d'accusé de réception

Pas d'adresse ici. Chaque module a son propre fil de sélection, **CS**, au repos à 1. La carte le met à 0 pour dire « c'est à ce module », et le remet à 1 pour finir. Le prix à payer : un fil de plus par module, là où l'I²C se contente de deux fils pour tous.

Personne ne dit « bien reçu » non plus. Si aucun module n'est branché, la carte envoie ses octets, reçoit quelque chose, et ne remarque rien. Le programme doit vérifier lui-même, par exemple en demandant au module un nombre connu d'avance.

<details>
<summary>Question : sans le fil, combien d'octets la carte reçoit-elle ?</summary>

Décocher **Fil entre P14 et P15**, puis cliquer de nouveau sur **Essayer et observer la ligne 10**. La carte reçoit encore 6 octets, tous à **0x00**.

En SPI, chaque octet envoyé en ramène toujours un, même si personne ne répond. Recevoir des octets ne prouve donc pas qu'un module est branché : il faut regarder leur valeur.

</details>

## Pourquoi c'est rapide

Chaque coup d'horloge transporte un bit dans chaque sens. En I²C et sur la voie série, une partie du temps passe en adresses, en accusés de réception ou en bits de départ et d'arrêt. En I²C, il faut aussi laisser à la résistance le temps de ramener la ligne à 1.

Avec `baudrate=1_000_000`, l'horloge bat un million de fois par seconde : un coup dure 1 µs. « STeaMi » fait 6 × 8 = 48 bits, donc **48 µs**. Sur une carte V1c, l'éditeur a mesuré **47,50 µs**. Où est passée la demi-microseconde ? L'échange est mesuré du premier changement de niveau de SCK, un **front**, jusqu'au dernier. Or, pendant la seconde moitié du dernier coup, SCK est déjà revenue au repos.

La lettre B de la voie série prenait près de 87 µs. Ici, six lettres passent en 48 µs.

## À essayer

**1. Oublier de choisir.** Remettre le fil, ajouter `#` devant `cs.off()`, et observer encore la ligne 10. La carte recevra-t-elle ses octets ?

<details>
<summary>Réponse</summary>

Oui, car un simple fil ne regarde pas CS. Mais l'éditeur prévient : « P16 n'est pas à 0 : un module dont la sélection est sur P16 n'écoute pas. » Un vrai module serait resté muet.

</details>

**2. Seulement lire.** Retirer le `#`, puis remplacer la ligne 10 par `recu = spi.read(6)`. Que va envoyer la carte ?

<details>
<summary>Réponse</summary>

Six octets à **0x00**. Pour recevoir, il faut faire tourner l'anneau, donc envoyer quelque chose. Et comme le fil ramène ce qui part, la carte lit six zéros.

</details>

## Sur la carte

Les étapes sont les mêmes, avec **Carte** au lieu de **Simulateur**. Il n'y a pas de fil à cocher : relier P14 à P15 par un vrai fil, ou observer sans fil. Le signal est alors **mesuré**, et l'éditeur donne la durée de l'échange.

[![Le même programme observé sur la carte, sans fil : les octets envoyés écrivent STeaMi, les octets reçus valent tous 0x00 ; sous les cases, les lignes CS, SCK, MOSI et MISO mesurées, et la durée de l'échange, 47,50 µs](/img/software/steami-python/analyseur-spi-carte.webp)](pathname:///img/software/steami-python/analyseur-spi-carte.webp)

Ici, aucun fil n'est posé : MISO reste à 0, et l'éditeur le signale. Sans rien de branché, les octets reçus peuvent aussi valoir 0xFF, ou n'importe quoi.

Deux limites :

- l'éditeur lit les octets jusqu'à 2 MHz. Plus vite, il conseille d'essayer avec `baudrate=1_000_000` ;
- il observe seulement **SPI(2)**, sur les broches P13 à P16. L'écran a son propre bus, qui n'est pas montré.

## Voir aussi

- [Bus SPI](../../../explorer/broches/spi.md) : le bus de l'écran et celui des broches P13 à P16.
- [Le bus I²C](./i2c.md) : deux fils, des adresses et des accusés de réception.
