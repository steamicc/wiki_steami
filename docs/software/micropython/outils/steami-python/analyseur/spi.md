---
title: Observer le bus SPI
sidebar_label: Le bus SPI
sidebar_position: 3
description: "Voir un échange SPI de la carte STeaMi dans l'analyseur logique de STeaMi Python : chaque octet envoyé en ramène un, avec et sans fil entre P14 et P15."
---

<!-- cspell:ignore baudrate readinto envoi recu -->

# Observer le bus SPI

Le **SPI** sert à échanger vite avec un module, comme un écran. Il a quatre lignes : **CS** choisit le module, **SCK** donne le rythme, **MOSI** va de la carte vers le module, et **MISO** revient du module vers la carte. À chaque coup d'horloge, un bit part et un autre arrive.

Huit bits forment un octet, un nombre que l'éditeur écrit en **hexadécimal**, comme 0x53 : voir [Les bits et les octets](./index.md#les-bits-et-les-octets).

## Recevoir ce qu'on envoie

Aucun module n'est nécessaire. Un fil relie MISO (P14) à MOSI (P15) : la carte reçoit ses propres octets.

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

## Lire un échange

- **La phrase** dit ce qui part et ce qui revient : « La carte envoie 6 octets : le texte « STeaMi ». En même temps, elle en reçoit 6 : les mêmes. »
- **Les cases** vont par deux : **Envoyé** en haut, **Reçu** en bas.
- **Les bits** sont dans l'ordre de passage. Ils sont numérotés de 7 à 0 : le bit 7 part en premier.
- **Le signal** montre CS à 0 pendant l'échange : le module est sélectionné. MOSI et MISO ont ici le même dessin, à cause du fil. Ce signal est **dessiné** à partir des octets : ce n'est pas une mesure.

<details>
<summary>Question : sans le fil, combien d'octets la carte reçoit-elle ?</summary>

Décocher **Fil entre P14 et P15**, puis cliquer de nouveau sur **Essayer et observer la ligne 10**. La carte reçoit encore 6 octets, tous à **0x00**.

En SPI, chaque octet envoyé en ramène toujours un, même si personne ne répond. Recevoir des octets ne prouve donc pas qu'un module est branché : il faut regarder leur valeur.

</details>

## Sur la carte

Le sous-onglet **SPI** n'apparaît qu'avec **Simulateur**. Le programme, lui, tourne aussi sur la carte : relier P14 à P15 par un fil, choisir **Carte**, cliquer sur **Essayer**, puis lire le texte reçu dans la [console](../console.md). Sur la vraie carte, sans le fil, les octets reçus n'ont pas de sens : ils ne valent pas forcément 0x00.

## Voir aussi

- [Bus SPI](../../../explorer/broches/spi.md) : le bus de l'écran et celui des broches P13 à P16.
