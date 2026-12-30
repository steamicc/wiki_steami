---
title: Messages radio
sidebar_position: 1
description: "Envoyer et recevoir des messages radio par groupe entre cartes STeaMi en Arduino avec SteamiRadio : textes, nombres, mesures nommées et icône d'activité."
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore cybersecurite inovmicro exao labaixbidouille recu -->

# Messages radio

![Un personnage à antenne lance un avion en papier ; deux autres en reçoivent chacun un](/img/software/explorer/messages-radio-banniere.webp)

Les **messages radio** sont la façon la plus simple de faire communiquer deux cartes STeaMi ou plus : pas de connexion à ouvrir, pas d'appairage. Une carte envoie un message (un texte, un nombre ou une paire `nom = valeur`) ; toutes les cartes qui écoutent sur le même **groupe** le reçoivent dans une file d'attente.

Les croquis ci-dessous sont complets : voir les [prérequis de `SteamiRadio`](./index.md#prerequis-steamiradio) et la [pile radio](./index.md#la-pile-radio).

<TOCInline toc={toc} />

## Comment ça fonctionne

[![Une carte du groupe 1 envoie « Bonjour ! » avec le bouton A : une autre carte du groupe 1 fait défiler le texte, une carte du groupe 2 n'affiche rien](/img/diagrams/radio-messages.svg)](pathname:///img/diagrams/radio-messages.svg)

- **Groupes de `0` à `255`** : `radio.setGroup(n)` choisit le groupe de la carte (`0` par défaut). Seules les cartes d'un même groupe reçoivent leurs messages mutuels. En classe, attribuer un groupe différent à chaque équipe isole les échanges.
- **Écoute automatique** : dès qu'un croquis appelle `setGroup()`, `send()`, `sendValue()` ou `receive()`, la radio démarre l'écoute toute seule (sauf si le croquis a appelé `listen(false)`).
- **Appeler `radio.update()` dans `loop()`** : c'est `update()` qui réceptionne les trames et met à jour l'icône d'activité. Éviter les longs `delay()` dans `loop()`.
- **Icône d'activité** : `radio.showActivity(screen)` réserve une fine bande en haut de l'écran (un dixième de la hauteur) pour afficher une icône d'ondes pendant l'émission ou à la réception.

Les trois croquis ci-dessous s'entendent directement avec les versions MicroPython et Blocs.

## 1. Envoyer et recevoir un texte

Ce premier croquis se téléverse à l'identique sur deux cartes ou plus. Dans le groupe `1`, le bouton **A** envoie `"Bonjour !"` et le bouton **B** envoie `"Salut !"`. À la réception, chaque carte écrit l'expéditeur sur le moniteur série et fait défiler le texte sur son écran.

```cpp file=.external/arduino-steami-sample/examples/communication/radio-texte/radio-texte.ino

```

<EssayerExemple id="communication/radio-texte" source="sample" />

### Essayer le texte

Il faut deux cartes. Avec une seule, l'icône d'ondes montre l'envoi, mais rien n'est reçu.

1. Lancer le croquis sur les deux cartes : chacune affiche « Radio texte » et son nom.
2. Appuyer sur le bouton A de la première carte : l'icône d'ondes s'affiche en haut de son écran. « Bonjour ! » défile ensuite sur l'autre carte, et le moniteur série de celle-ci écrit l'expéditeur et le texte.
3. Appuyer sur le bouton B : c'est « Salut ! » qui arrive.
4. Remplacer `GROUPE = 1` par `GROUPE = 5` sur une seule carte, puis relancer : les cartes ne s'entendent plus. Faire le même changement sur l'autre carte : elles s'entendent à nouveau.

### Points clés à retenir

- `radio.send("Bonjour !")` envoie un texte UTF-8 (jusqu'à 128 octets).
- `radio.receive(message)` remplit une structure `SteamiRadioMessage` (`kind`, `name`, `value`, `sender`) et renvoie `true` lorsqu'un message était en attente. Pour un texte seul, `kind` vaut `0` et `name` est vide.
- L'envoi bloque le croquis pendant environ 0,7 s (et jusqu'à 3 s de plus si une autre carte émet juste avant) : utiliser `boutons.wasPressed(SteamiButton::A)` plutôt que `isPressed()`.

## 2. Envoyer et recevoir un nombre (dé radio)

Pour envoyer un nombre seul (comme le bloc **[Radio] envoyer le nombre**), `radio.sendValue("", valeur)` passe un nom vide. Dans cet exemple (groupe `2`), un appui sur **A** tire un nombre au hasard entre 1 et 6 et l'envoie aux autres cartes, qui l'affichent à l'écran avec l'identifiant de l'expéditeur. À la réception, un nombre seul a `kind == 1` (entier) ou `kind == 2` (flottant) et `name` vide.

```cpp file=.external/arduino-steami-sample/examples/communication/radio-nombre/radio-nombre.ino

```

<EssayerExemple id="communication/radio-nombre" source="sample" />

### Essayer le dé

Il faut deux cartes, avec le même croquis.

1. Appuyer sur le bouton A de la première carte : le moniteur série de cette carte écrit par exemple `Envoi : 4`, et son écran ne change pas, sauf l'icône d'ondes.
2. Regarder l'autre carte : le même nombre s'affiche, avec « De » et l'identifiant de l'expéditeur.
3. Appuyer sur le bouton A de la deuxième carte : cette fois, c'est la première qui affiche le nombre.

## 3. Envoyer et recevoir des mesures nommées

Pour distinguer plusieurs sortes de données dans un même croquis (température, humidité, commande…), `radio.sendValue(nom, valeur)` associe un **nom** et une **valeur** (entier, flottant ou texte).

Dans cet exemple (groupe `3`), le bouton **A** envoie la température sous le nom `"temp"` et le bouton **B** envoie l'humidité sous le nom `"hum"`. Sur la carte réceptrice, tester `recu.name` permet d'afficher chaque mesure avec son titre et son unité (`°C` ou `%`).

```cpp file=.external/arduino-steami-sample/examples/communication/radio-mesures/radio-mesures.ino

```

<EssayerExemple id="communication/radio-mesures" source="sample" />

### Essayer les mesures

Il faut deux cartes, avec le même croquis.

1. Appuyer sur le bouton A de la première carte : l'autre affiche « Température » et la valeur en degrés.
2. Appuyer sur le bouton B : l'autre affiche « Humidité » et la valeur en %.
3. Poser un doigt sur le capteur de température de la première carte, attendre un peu, puis appuyer sur le bouton A : la valeur reçue a augmenté.

:::note[Le groupe filtre, il ne chiffre pas]
Un numéro de groupe évite les interférences entre équipes, mais ne protège pas la confidentialité : toute carte sur le même groupe (ou l'[écouteur radio](./ecouteur-radio.md), qui entend tous les groupes) lit les messages en clair.
:::

## Récapitulatif des méthodes

| Méthode                    | Ce qu'elle fait                                                                                                                                                                                                                                                                     |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setGroup(groupe)`         | Choisit le groupe d'émission et de réception, de `0` à `255` (`0` au départ).                                                                                                                                                                                                       |
| `send(texte)`              | Envoie un texte UTF-8 (128 octets au plus). Bloque le croquis pendant l'émission ; renvoie `true` si le message est parti, `false` sinon (voir les limites).                                                                                                                        |
| `sendValue(nom, valeur)`   | Envoie un nom et une valeur (entier, flottant ou texte). `nom`, un octet nul et la valeur en texte tiennent dans 128 octets. Passer `""` pour un nombre seul. Renvoie `true` ou `false`, comme `send()`.                                                                            |
| `receive(message)`         | Lit le plus ancien message reçu dans `SteamiRadioMessage` (`kind`, `name`, `value`, `sender`) et renvoie `true`, ou `false` si la file est vide. `kind` : `0` texte seul, `1` entier, `2` flottant, `3` texte nommé. `sender` : les 4 caractères finaux de `name()` (ex. `"37DE"`). |
| `showActivity(screen, on)` | Affiche une icône d'ondes en haut de l'écran `screen` pendant l'envoi et à la réception (`on = true` par défaut, `false` la retire).                                                                                                                                                |
| `update()`                 | Reçoit les trames et rafraîchit l'icône d'activité : à appeler à chaque tour de `loop()`.                                                                                                                                                                                           |
| `name()`                   | Renvoie le nom radio fixe de la carte, par exemple `"STeaMi-37DE"`.                                                                                                                                                                                                                 |
| `end()`                    | Arrête l'émission et l'écoute et libère la radio.                                                                                                                                                                                                                                   |

## Limites à connaître

- **Durée d'émission** : compter environ 0,7 s jusqu'à 22 octets, puis 0,6 s par tranche de 22 octets en plus, avec l'icône d'activité (mesuré sur V1b et V1c). S'y ajoutent jusqu'à 3 s d'attente si une autre carte vient d'émettre. Pendant l'émission, la carte n'écoute pas.
- **File de 8 messages** : au-delà de 8 messages non lus par `receive()`, le plus ancien est perdu. Appeler `update()` et `receive()` régulièrement dans `loop()`.
- **Message parti ne veut pas dire message reçu** : `send()` renvoie `false` quand le message est trop long, ou quand la carte n'a pas pu émettre (radio non démarrée, écoute brute de `sniff()`, trame refusée par la radio). Elle ne sait pas si une autre carte a entendu.
- **Pas d'accusé de réception** : un message perdu n'est pas renvoyé.
- **Séparé des annonces** : les trames de messages n'apparaissent pas dans `devices()`, `value()` ou `received()`, et inversement les annonces continues n'arrivent pas dans `receive()`.
- **`SteamiRadio` ou `BLE`, pas les deux** : un croquis utilise l'un ou l'autre, et un seul objet `SteamiRadio`.

## Suite du parcours

- Observer en direct ce qui circule dans l'air : [Écouteur radio](./ecouteur-radio.md).
- Diffuser une mesure en continu et mesurer la proximité (RSSI) : [Annonces et proximité](./annonces-radio.md).
- Exemple de la bibliothèque (compteur `ping` au bouton A) : [RadioMessages](/docs/software/arduino/reference/exemples/steami-board/carte/radio-messages).
- Mettre en pratique les messages radio dans des scénarios client/serveur, d'écoute et de chiffrement : [Kit cybersécurité avec la STeaMi](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/c00-kit-cybersecurite).
- La même page [en Blocs](/docs/software/blocs/explorer/radio/messages-radio) et [en MicroPython](/docs/software/micropython/explorer/radio/messages-radio).
