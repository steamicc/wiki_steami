---
title: Messages radio
sidebar_position: 1
description: "Envoyer et recevoir des messages radio par groupe entre cartes STeaMi en MicroPython : textes, nombres, mesures nommées et icône d'activité."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore cybersecurite inovmicro exao labaixbidouille expediteur aioble -->

# Messages radio

![Un personnage à antenne lance un avion en papier ; deux autres en reçoivent chacun un](/img/software/explorer/messages-radio-banniere.webp)

Les **messages radio** sont la façon la plus simple de faire communiquer deux cartes STeaMi ou plus : pas de connexion à ouvrir, pas d'appairage. Une carte envoie un message (un texte, un nombre ou une paire `nom = valeur`) ; toutes les cartes qui écoutent sur le même **groupe** le reçoivent dans une file d'attente.

<TOCInline toc={toc} />

## Comment ça fonctionne

[![Une carte du groupe 1 envoie « Bonjour ! » avec le bouton A : une autre carte du groupe 1 fait défiler le texte, une carte du groupe 2 n'affiche rien](/img/diagrams/radio-messages.svg)](pathname:///img/diagrams/radio-messages.svg)

- **Groupes de `0` à `255`** : `radio.set_group(n)` choisit le groupe de la carte (`0` par défaut). Seules les cartes d'un même groupe reçoivent leurs messages mutuels. En classe, attribuer un numéro de groupe différent à chaque équipe évite que les échanges ne se mélangent.
- **Écoute automatique** : dès qu'un programme appelle `set_group()`, `send()`, `send_value()` ou `receive()`, la radio démarre l'écoute toute seule (sauf si le programme l'a coupée explicitement avec `listen(False)`).
- **Icône d'activité** : `radio.show_activity(screen)` réserve une fine bande en haut de l'écran (un dixième de la hauteur) pour afficher une petite icône d'ondes pendant qu'un message part ou arrive.
- **Mémoire de l'écran** : créer et démarrer `Screen()` **avant** `Radio()`, car la radio réserve de la mémoire vive sur le tas.

Les exemples ci-dessous demandent le firmware MicroPython v0.70.0 ou plus récent et la [pile radio](./index.md#la-pile-radio).

## 1. Envoyer et recevoir un texte

Ce premier programme se téléverse à l'identique sur deux cartes ou plus. Dans le groupe `1`, le bouton **A** envoie `"Bonjour !"` et le bouton **B** envoie `"Salut !"`. À la réception, chaque carte écrit l'expéditeur dans la console et fait défiler le texte sur son écran.

```python file=.external/micropython-steami-sample/examples/communication/radio-texte/main.py

```

**Dossier** : <LienSample id="communication/radio-texte" />.

### Essayer le texte

Il faut deux cartes. Avec une seule, l'icône d'ondes montre l'envoi, mais rien n'est reçu.

1. Lancer le programme sur les deux cartes : chacune affiche « Radio texte » et son nom.
2. Appuyer sur le bouton A de la première carte : l'icône d'ondes s'affiche en haut de son écran. « Bonjour ! » défile ensuite sur l'autre carte, et la console de celle-ci écrit l'expéditeur et le texte.
3. Appuyer sur le bouton B : c'est « Salut ! » qui arrive.
4. Remplacer `GROUPE = 1` par `GROUPE = 5` sur une seule carte, puis relancer : les cartes ne s'entendent plus. Faire le même changement sur l'autre carte : elles s'entendent à nouveau.

### Points clés à retenir

- `radio.send('Bonjour !')` envoie une chaîne de caractères (jusqu'à 128 octets en UTF-8).
- `radio.receive()` renvoie le plus ancien message reçu sous forme d'un quadruplet `(genre, nom, valeur, expediteur)`, ou `None` si la file est vide. Pour un texte seul, `genre` vaut `0` et `nom` vaut `None`.
- L'envoi bloque le programme pendant environ 0,8 s (et jusqu'à 3 s de plus si une autre carte émet juste avant) : utiliser `boutons.was_pressed('A')` plutôt que `is_pressed('A')` pour ne manquer aucun appui.

## 2. Envoyer et recevoir un nombre (dé radio)

Pour envoyer un nombre seul (comme le bloc **[Radio] envoyer le nombre**), `radio.send_value('', valeur)` passe un nom vide. Dans cet exemple (groupe `2`), un appui sur **A** tire un nombre au hasard entre 1 et 6 et l'envoie aux autres cartes, qui l'affichent à l'écran avec l'identifiant de l'expéditeur. À la réception, un nombre seul a `genre == 1` (entier) ou `genre == 2` (flottant) et `nom == ''`.

```python file=.external/micropython-steami-sample/examples/communication/radio-nombre/main.py

```

**Dossier** : <LienSample id="communication/radio-nombre" />.

### Essayer le dé

Il faut deux cartes, avec le même programme.

1. Appuyer sur le bouton A de la première carte : la console de cette carte écrit par exemple `Envoi : 4`, et son écran ne change pas, sauf l'icône d'ondes.
2. Regarder l'autre carte : le même nombre s'affiche, avec « De » et l'identifiant de l'expéditeur.
3. Appuyer sur le bouton A de la deuxième carte : cette fois, c'est la première qui affiche le nombre.

## 3. Envoyer et recevoir des mesures nommées

Pour distinguer plusieurs sortes de données dans un même programme (température, humidité, commande…), `radio.send_value(nom, valeur)` associe un **nom** et une **valeur** (entier, flottant ou texte).

Dans cet exemple (groupe `3`), le bouton **A** envoie la température sous le nom `'temp'` et le bouton **B** envoie l'humidité sous le nom `'hum'`. Sur la carte réceptrice, tester `nom` permet d'afficher chaque mesure avec son titre et son unité (`°C` ou `%`).

```python file=.external/micropython-steami-sample/examples/communication/radio-mesures/main.py

```

**Dossier** : <LienSample id="communication/radio-mesures" />.

### Essayer les mesures

Il faut deux cartes, avec le même programme.

1. Appuyer sur le bouton A de la première carte : l'autre affiche « Température » et la valeur en degrés.
2. Appuyer sur le bouton B : l'autre affiche « Humidité » et la valeur en %.
3. Poser un doigt sur le capteur de température de la première carte, attendre un peu, puis appuyer sur le bouton A : la valeur reçue a augmenté.

:::note[Le groupe filtre, il ne chiffre pas]
Un numéro de groupe évite les interférences entre équipes, mais ne protège pas la confidentialité : toute carte sur le même groupe (ou l'[écouteur radio](./ecouteur-radio.md), qui entend tous les groupes) lit les messages en clair.
:::

## Récapitulatif des méthodes

| Méthode                          | Ce qu'elle fait                                                                                                                                                                                                                                |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `set_group(groupe)`              | Choisit le groupe d'émission et de réception, de `0` à `255` (`0` au départ).                                                                                                                                                                  |
| `send(texte)`                    | Envoie un texte UTF-8 (128 octets au plus). Bloque le programme pendant l'émission, puis renvoie `True` si le message est parti, `False` sinon (voir les limites).                                                                             |
| `send_value(nom, valeur)`        | Envoie un nom et une valeur (entier, flottant, booléen ou texte). `nom`, un octet nul et la valeur en texte tiennent dans 128 octets. Passer `''` pour un nombre seul. Renvoie `True` ou `False`, comme `send()`.                              |
| `receive()`                      | Renvoie le plus ancien message reçu `(genre, nom, valeur, expediteur)`, ou `None`. `genre` : `0` texte seul (`nom` vaut `None`), `1` entier, `2` flottant, `3` texte nommé. `expediteur` : les 4 caractères finaux de `name()` (ex. `'37DE'`). |
| `show_activity(screen, on=True)` | Affiche une icône d'ondes en haut de l'écran `screen` pendant l'envoi et à la réception d'un message (`on=False` la retire).                                                                                                                   |
| `sending()`                      | `True` pendant qu'un appel à `send()` ou `send_value()` émet (utile depuis un rappel).                                                                                                                                                         |
| `name()`                         | Renvoie le nom radio fixe de la carte, par exemple `'STeaMi-37DE'`.                                                                                                                                                                            |
| `end()`                          | Arrête l'émission et l'écoute et libère la radio Bluetooth.                                                                                                                                                                                    |

Une valeur invalide (groupe hors `0..255`, message de plus de 128 octets) lève `ValueError`.

## Limites à connaître

- **Durée d'émission** : un message est découpé en trames de 22 octets, chacune répétée 3 fois. Compter environ 0,8 s jusqu'à 22 octets, puis 0,6 s par tranche de 22 octets en plus, avec l'icône d'activité (mesuré sur V1c). S'y ajoutent jusqu'à 3 s d'attente si une autre carte vient d'émettre. Pendant l'émission, la carte n'écoute pas.
- **File de 8 messages** : au-delà de 8 messages en attente non lus par `receive()`, le plus ancien est perdu. Vider la file régulièrement dans la boucle principale.
- **Message parti ne veut pas dire message reçu** : `send()` renvoie `False` quand la carte n'a pas pu émettre (radio non démarrée, écoute brute de `sniff()`, trame refusée par la radio). Elle ne sait pas si une autre carte a entendu.
- **Pas d'accusé de réception** : si la carte destinataire est en train d'émettre au même moment ou hors de portée, le message n'est pas renvoyé.
- **Séparé des annonces** : les trames de messages n'apparaissent pas dans `devices()`, `value()` ou `received()`, et inversement les annonces continues n'arrivent pas dans `receive()`.
- **La radio pour un seul usage** : ne pas combiner `steami.Radio` avec `aioble` dans le même programme.

## Suite du parcours

- Essayer ces programmes sans carte, avec une carte radio virtuelle ou entre deux onglets : [le simulateur de STeaMi Python](../../outils/steami-python/simulateur/radio-bluetooth/deux-cartes.md).
- Observer en direct ce qui circule dans l'air : [Écouteur radio](./ecouteur-radio.md).
- Diffuser une mesure en continu et mesurer la proximité (RSSI) : [Annonces et proximité](./annonces-radio.md).
- Exemple de la bibliothèque (compteur `ping` au bouton A) : [`radio_messages.py`](/docs/software/micropython/reference/exemples/steami-board/carte/radio-messages).
- Mettre en pratique les messages radio dans des scénarios client/serveur, d'écoute et de chiffrement : [Kit cybersécurité avec la STeaMi](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/c00-kit-cybersecurite).
- La même page [en Blocs](/docs/software/blocs/explorer/radio/messages-radio) et [en Arduino](/docs/software/arduino/explorer/radio/messages-radio).
