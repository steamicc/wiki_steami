---
title: Observer la voie série
sidebar_label: La voie série
sidebar_position: 1
description: "Voir partir le texte d'un print() de la carte STeaMi vers l'ordinateur, lettre par lettre et bit par bit, dans l'analyseur logique de STeaMi Python."
---

<!-- cspell:ignore UART -->

# Observer la voie série

`print()` envoie un texte à l'ordinateur. Ce texte part par la **voie série**, aussi appelée **UART**. De la carte vers l'ordinateur, il n'y a qu'un fil, **TX** : les bits y passent les uns après les autres. Il n'y a pas de fil pour l'horloge. La carte et l'ordinateur se sont mis d'accord avant sur la vitesse.

Chaque caractère part sous la forme d'un ou de plusieurs nombres, les octets, écrits en **hexadécimal**, comme 0x42 : voir [Les bits et les octets](./index.md#les-bits-et-les-octets).

## Voir partir un texte

```python run
print("Bonjour")
print("Été")
```

1. Ouvrir le programme dans STeaMi Python et vérifier que **Simulateur** est choisi.
2. Ouvrir l'onglet **Analyseur logique**, puis le sous-onglet **Série**.
3. Dans le code, cliquer sur la ligne `print("Bonjour")`, puis sur **Essayer et observer la ligne 1**.
4. Dans la liste, cliquer sur **Bonjour**, le message marqué ◆ : il est parti pendant la ligne 1.
5. À droite, cliquer sur la case **B**.

[![Le sous-onglet Série : la liste avec les messages Bonjour et Été ; le message Bonjour montré par une phrase, une case par caractère, le schéma de la ligne TX, puis les bits de la lettre B entre le bit de départ et le bit d'arrêt](/img/software/steami-python/analyseur-serie.webp)](pathname:///img/software/steami-python/analyseur-serie.webp)

## Lire un message

- **La phrase** compte les octets : « La carte envoie 9 octets : le texte « Bonjour », puis la fin de ligne (\r\n). »
- **Les cases** donnent le nombre envoyé pour chaque caractère : **B** part comme **0x42**. Les deux dernières, **\r** et **\n**, disent à l'ordinateur de passer à la ligne. `print()` les ajoute.
- **Les bits** d'une lettre sont entourés d'un bit de **départ**, à 0, et d'un bit d'**arrêt**, à 1. L'ordinateur sait ainsi où commence chaque octet.
- **Le signal** se lit de gauche à droite : le bit de départ, puis les huit bits de la lettre en commençant par le bit 0, puis le bit d'arrêt. Dans le simulateur, il est **dessiné** à partir des octets : ce n'est pas une mesure.

<details>
<summary>Question : « Été » n'a que trois lettres. Pourquoi le message fait-il 7 octets ?</summary>

Cliquer sur **Été** dans la liste. Un caractère accentué occupe deux octets : **É** part comme **0xC3 0x89**, et **é** comme **0xC3 0xA9**. Avec le **t** et les deux octets de fin de ligne, cela fait 2 + 1 + 2 + 2 = 7.

</details>

## Sur la carte

Les étapes sont les mêmes, avec **Carte** au lieu de **Simulateur**. Le signal est alors **mesuré** sur la ligne TX, et l'éditeur donne la durée du message. La liste ne contient que ce que la carte a envoyé pendant la ligne observée.

Cette vue ne montre que la liaison avec l'ordinateur, dans le sens de la carte vers l'ordinateur.

## Voir aussi

- [La console](../console.md) : lire ce que le programme affiche.
- [Liaisons série (UART)](../../../explorer/broches/uart.md) : les deux liaisons série de la carte.
