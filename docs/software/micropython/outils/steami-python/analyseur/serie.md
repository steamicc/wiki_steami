---
title: Observer la voie série
sidebar_label: La voie série
sidebar_position: 2
description: "Voir partir le texte d'un print() de la carte STeaMi vers l'ordinateur, lettre par lettre et bit par bit, et comprendre comment un seul fil suffit, dans l'analyseur logique de STeaMi Python."
---

<!-- cspell:ignore UART -->

# Observer la voie série

`print("Bonjour")` : le mot apparaît sur l'ordinateur. Il a quitté la carte sur un seul fil, un bit après l'autre, et aucun second fil ne marque le rythme. Comment l'ordinateur sait-il où finit une lettre et où commence la suivante ?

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

- **La phrase** compte les octets : « La carte envoie 9 octets : le texte « Bonjour », puis la fin de ligne (\r\n). »
- **Les cases** donnent le nombre envoyé pour chaque caractère : **B** part comme **0x42** (voir [Les bits et les octets](./index.md#les-bits-et-les-octets)). Les deux dernières, **\r** et **\n**, disent à l'ordinateur de passer à la ligne. `print()` les ajoute.
- **Le signal** se lit de gauche à droite. Dans le simulateur, il est [dessiné, pas mesuré](./index.md#lire-un-échange).

## Se mettre d'accord sur la vitesse

La **voie série**, aussi appelée **UART**, a un fil par sens. Celui de la carte vers l'ordinateur s'appelle **TX**. Il s'arrête en fait à une autre puce de la carte, la **puce relais** : c'est elle qui lit les bits, puis transmet le texte à l'ordinateur par le câble USB.

Sur le [bus I²C](./i2c.md), un fil d'horloge dit quand lire chaque bit. Ici, rien de tel. Celui qui parle et celui qui écoute sont comme deux musiciens qui jouent chacun dans une pièce, sans pouvoir s'écouter, après avoir réglé leur métronome sur le même tempo. Sur la STeaMi, ce tempo est de **115 200 bits par seconde**, ou 115 200 **bauds** : chaque bit dure un peu moins de 9 millionièmes de seconde (9 µs).

Si les deux vitesses sont trop différentes, les bits sont lus au mauvais moment. Des caractères arrivent quand même, mais ce ne sont plus les bons.

## Un départ, huit bits, un arrêt

Deux métronomes finissent toujours par se décaler un peu. La parade : les remettre d'accord à chaque octet.

[![La ligne TX pendant la lettre B : au repos à 1, puis le bit de départ à 0, les huit bits 0, 1, 0, 0, 0, 0, 1, 0 en commençant par le bit 0, et le bit d'arrêt à 1](/img/diagrams/analyseur-serie-octet.svg)](pathname:///img/diagrams/analyseur-serie-octet.svg)

Au repos, la ligne est à 1. Quand elle tombe à 0, c'est le bit de **départ** : la puce relais lance son chronomètre et lit les huit bits qui suivent. Le bit d'**arrêt**, à 1, ramène la ligne au repos. La prochaine chute à 0 sera donc visible, même si la lettre se termine par des 0.

L'octet se lit à l'envers de l'habitude : le bit 0, celui qui compte pour 1, passe en premier.

Chaque octet coûte donc **10 bits** sur le fil, et non 8.

## Calculer, puis vérifier

Combien de temps faut-il à « Bonjour » pour partir ?

- 7 lettres et 2 octets de fin de ligne : 9 octets ;
- 9 × 10 = 90 bits ;
- 90 ÷ 115 200 = 0,000 781 seconde, soit **781 µs**.

Sur une carte V1c, l'éditeur a mesuré **790,8 µs** : environ 1 % de plus. Le calcul suppose des octets collés les uns aux autres et une vitesse parfaite.

À titre de comparaison, une seconde suffit à faire passer 11 520 octets : quelques pages de texte.

## Des caractères et des octets

Le fil ne transporte que des nombres. Pour écrire, les deux côtés doivent partager une table : 0x42 veut dire **B**. Cette table s'appelle **UTF-8**. Les lettres sans accent, les chiffres et la ponctuation courante y tiennent en un octet. Les lettres accentuées et les émojis, par exemple, en demandent deux, trois ou quatre.

<details>
<summary>Question : « Été » n'a que trois lettres. Pourquoi le message fait-il 7 octets ?</summary>

Cliquer sur **Été** dans la liste. Un caractère accentué occupe deux octets : **É** part comme **0xC3 0x89**, et **é** comme **0xC3 0xA9**. Avec le **t** et les deux octets de fin de ligne, cela fait 2 + 1 + 2 + 2 = 7.

</details>

## À essayer

Remplacer la ligne 1, parier sur le résultat, puis l'observer.

**1. Un nombre.** `print(42)` : 42 tient dans un seul octet. Est-ce bien un seul octet qui part, avant la fin de ligne ?

<details>
<summary>Réponse</summary>

Non, deux : **0x34** pour le caractère « 4 », puis **0x32** pour le caractère « 2 ». `print()` n'envoie pas le nombre, il envoie son écriture. L'ordinateur reçoit du texte.

</details>

**2. Une émotion.** `print("🙂")` : combien d'octets pour un seul dessin ?

<details>
<summary>Réponse</summary>

Quatre : **0xF0 0x9F 0x99 0x82**. Avec la fin de ligne, le message fait 6 octets. Le dessin lui-même ne passe pas sur le fil : l'ordinateur reçoit un numéro, et le dessine à sa façon.

</details>

**3. Une lettre pas comme les autres.** `print("U")` : la lettre U vaut 0x55, soit 01010101. Dessiner la ligne sur une feuille, départ et arrêt compris, puis cliquer sur la case **U** pour comparer.

<details>
<summary>Réponse</summary>

Un créneau régulier, comme le haut d'un rempart : la ligne change de niveau à chaque bit, du départ jusqu'à l'arrêt.

</details>

## Sur la carte

Les étapes sont les mêmes, avec **Carte** au lieu de **Simulateur**. Le signal est alors **mesuré** sur la ligne TX, et l'éditeur donne la durée du message. La liste ne contient que ce que la carte a envoyé pendant la ligne observée.

Cette vue montre seulement ce que la carte envoie à l'ordinateur. Il n'y a pas d'accusé de réception : si aucun ordinateur n'écoute, la carte parle quand même.

## Voir aussi

- [La console](../console.md) : lire ce que le programme affiche.
- [Liaisons série (UART)](../../../explorer/broches/uart.md) : les deux liaisons série de la carte.
- [Le fil Jacdac](./jacdac.md) : les mêmes bits, mais un fil pour tout le monde.
