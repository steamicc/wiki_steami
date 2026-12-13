---
title: Messages radio
sidebar_position: 1
description: "Envoyer et recevoir des messages radio par groupe entre cartes STeaMi en Arduino avec SteamiRadio : textes, nombres, paires nom/valeur et icône d'activité."
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore cybersecurite inovmicro exao labaixbidouille reponse -->

# Messages radio

Les **messages radio** sont la façon la plus simple de faire communiquer deux cartes STeaMi ou plus : pas de connexion à ouvrir, pas d'appairage. Une carte envoie un message (un texte, un nombre ou une paire `nom = valeur`) ; toutes les cartes qui écoutent sur le même **groupe** le reçoivent dans une file d'attente.

Les croquis ci-dessous sont complets : voir les [prérequis de `SteamiRadio`](./index.md#prerequis-steamiradio) et la [pile radio](./index.md#la-pile-radio).

<TOCInline toc={toc} />

## Comment ça fonctionne

- **Groupes de `0` à `255`** : `radio.setGroup(n)` choisit le groupe de la carte (`0` par défaut). Seules les cartes d'un même groupe reçoivent leurs messages mutuels. En classe, attribuer un groupe différent à chaque équipe isole les échanges.
- **Écoute automatique** : dès qu'un croquis appelle `setGroup()`, `send()`, `sendValue()` ou `receive()`, la radio démarre l'écoute toute seule (sauf si le croquis a appelé `listen(false)`).
- **Appeler `radio.update()` dans `loop()`** : c'est `update()` qui réceptionne les trames et met à jour l'icône d'activité. Éviter les longs `delay()` dans `loop()`.
- **Icône d'activité** : `radio.showActivity(screen)` réserve une fine bande en haut de l'écran (un dixième de la hauteur) pour afficher une icône d'ondes pendant l'émission ou à la réception.

Les exemples progressifs ci-dessous sont tirés du [Kit cybersécurité avec la STeaMi](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/c00-kit-cybersecurite) et s'entendent directement avec les versions MicroPython et Blocs.

## 1. Envoyer et recevoir un texte

Ce premier croquis se téléverse à l'identique sur deux cartes ou plus. Un appui sur le bouton **A** envoie la chaîne `"Bonjour !"` aux cartes du groupe `0`. À la réception, chaque carte fait défiler le texte reçu sur son écran.

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch03-premier-programme/ch03-premier-programme.ino

```

<EssayerExemple id="kit-cyber/ch03-premier-programme" source="sample" />

Points clés à retenir :

- `radio.send("Bonjour !")` envoie un texte UTF-8 (jusqu'à 128 octets).
- `radio.receive(message)` remplit une structure `SteamiRadioMessage` (`kind`, `name`, `value`, `sender`) et renvoie `true` lorsqu'un message était en attente. Pour un texte seul, `kind` vaut `0` et `name` est vide.
- L'envoi bloque le croquis pendant environ 0,6 s (et jusqu'à 3 s si une autre carte émet juste avant) : utiliser `boutons.wasPressed(SteamiButton::A)` plutôt que `isPressed()`.

## 2. Envoyer et recevoir une paire nom / valeur

Pour distinguer plusieurs sortes de données (une mesure, un identifiant, une réponse…), `radio.sendValue(nom, valeur)` associe un **nom** et une **valeur** (entier, flottant ou texte).

Dans cet échange à deux cartes (un client et un serveur), le client envoie `demande_solde = "abcdef"` au bouton **A**. Le serveur cherche cet identifiant dans sa table et renvoie `reponse_solde` avec le solde correspondant (ou `-999` s'il est inconnu).

**Carte client** :

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch04-client/ch04-client.ino

```

<EssayerExemple id="kit-cyber/ch04-client" source="sample" />

**Carte serveur** :

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch04-serveur/ch04-serveur.ino

```

<EssayerExemple id="kit-cyber/ch04-serveur" source="sample" />

Sur la carte réceptrice, tester `message.name == "reponse_solde"` ne traite que les messages attendus. Pour envoyer un nombre seul (comme le bloc **[Radio] envoyer le nombre**), passer un nom vide : `radio.sendValue("", 42)`.

## 3. Écouter tout ce qui passe dans un groupe

Parce que la radio diffuse sans connexion, toute carte réglée sur le même groupe entend les échanges. Cette troisième carte n'envoie rien : elle affiche sur le moniteur série tous les messages nommés du groupe `0`, puis recompose `identifiant : solde` à l'écran.

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch05-malveillante/ch05-malveillante.ino

```

<EssayerExemple id="kit-cyber/ch05-malveillante" source="sample" />

:::note[Le groupe filtre, il ne chiffre pas]
Un numéro de groupe évite les interférences entre équipes, mais ne protège pas la confidentialité : toute carte sur le même groupe (ou l'[écouteur radio](./ecouteur-radio.md), qui entend tous les groupes) lit les messages en clair.
:::

Pour un autre exemple prêt à l'emploi qui envoie un compteur nommé `ping` au bouton A, voir aussi [RadioMessages](/docs/software/arduino/exemples/steami-board/carte/radio-messages).

## Récapitulatif des méthodes

| Méthode                    | Ce qu'elle fait                                                                                                                                                                                                                                                                     |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setGroup(groupe)`         | Choisit le groupe d'émission et de réception, de `0` à `255` (`0` au départ).                                                                                                                                                                                                       |
| `send(texte)`              | Envoie un texte UTF-8 (128 octets au plus). Bloque le croquis pendant l'émission ; renvoie `false` en cas d'erreur.                                                                                                                                                                 |
| `sendValue(nom, valeur)`   | Envoie un nom et une valeur (entier, flottant ou texte). `nom`, un octet nul et la valeur en texte tiennent dans 128 octets.                                                                                                                                                        |
| `receive(message)`         | Lit le plus ancien message reçu dans `SteamiRadioMessage` (`kind`, `name`, `value`, `sender`) et renvoie `true`, ou `false` si la file est vide. `kind` : `0` texte seul, `1` entier, `2` flottant, `3` texte nommé. `sender` : les 4 caractères finaux de `name()` (ex. `"37DE"`). |
| `showActivity(screen, on)` | Affiche une icône d'ondes en haut de l'écran `screen` pendant l'envoi et à la réception (`on = true` par défaut, `false` la retire).                                                                                                                                                |
| `update()`                 | Reçoit les trames et rafraîchit l'icône d'activité : à appeler à chaque tour de `loop()`.                                                                                                                                                                                           |
| `name()`                   | Renvoie le nom radio fixe de la carte, par exemple `"STeaMi-37DE"`.                                                                                                                                                                                                                 |
| `end()`                    | Arrête l'émission et l'écoute et libère la radio.                                                                                                                                                                                                                                   |

## Limites à connaître

- **Durée d'émission** : compter environ 0,6 s par tranche de 22 octets (et jusqu'à 3 s d'attente préalable si une autre carte vient d'émettre). Pendant l'émission, la carte n'écoute pas.
- **File de 8 messages** : au-delà de 8 messages non lus par `receive()`, le plus ancien est perdu. Appeler `update()` et `receive()` régulièrement dans `loop()`.
- **Pas d'accusé de réception** : un message perdu n'est pas renvoyé.
- **Séparé des annonces** : les trames de messages n'apparaissent pas dans `devices()`, `value()` ou `received()`, et inversement les annonces continues n'arrivent pas dans `receive()`.
- **`SteamiRadio` ou `BLE`, pas les deux** : un croquis utilise l'un ou l'autre, et un seul objet `SteamiRadio`.

## Suite du parcours

- Observer en direct ce qui circule dans l'air : [Écouteur radio](./ecouteur-radio.md).
- Diffuser une mesure en continu et mesurer la proximité (RSSI) : [Annonces et proximité](./annonces-radio.md).
- La même page [en Blocs](/docs/software/blocs/communication/radio-bluetooth/messages-radio) et [en MicroPython](/docs/software/micropython/communication/radio-bluetooth/messages-radio).
