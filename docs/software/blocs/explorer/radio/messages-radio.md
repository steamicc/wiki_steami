---
title: Messages radio
sidebar_position: 1
description: "Envoyer et recevoir des messages radio par groupe entre cartes STeaMi avec les blocs [Radio] : textes, nombres, mesures nommées et icône d'activité."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore cybersecurite inovmicro exao labaixbidouille -->

# Messages radio

![Un personnage à antenne lance un avion en papier ; deux autres en reçoivent chacun un](/img/software/explorer/messages-radio-banniere.webp)

Les blocs **[Radio]** sont la façon la plus simple de faire communiquer deux cartes STeaMi ou plus : pas de connexion ni d'appairage. Une carte envoie un message (un texte, un nombre ou une paire `nom = valeur`) ; toutes les cartes réglées sur le même **groupe** le reçoivent.

<TOCInline toc={toc} />

## Comment ça fonctionne

[![Une carte du groupe 1 envoie « Bonjour ! » avec le bouton A : une autre carte du groupe 1 fait défiler le texte, une carte du groupe 2 n'affiche rien](/img/diagrams/radio-messages.svg)](pathname:///img/diagrams/radio-messages.svg)

- **Groupes de `0` à `255`** : **[Radio] choisir le groupe …** choisit le groupe de la carte (`0` par défaut). Seules les cartes d'un même groupe s'entendent. En classe, attribuer un groupe par équipe évite que les messages ne se mélangent.
- **Écoute automatique** : pas besoin de bloc pour démarrer l'écoute ; les blocs `[Radio]` écoutent automatiquement en arrière-plan.
- **Icône d'activité** : **[Radio] afficher l'activité de la radio sur l'écran** affiche une petite icône d'ondes dans une bande en haut de l'écran dès qu'un message part ou arrive.

Les exemples ci-dessous demandent la [pile radio](./index.md#la-pile-radio) et un firmware MicroPython à jour (v0.70.0 ou plus récent).

## 1. Envoyer et recevoir un texte

Ce premier programme se téléverse à l'identique sur deux cartes ou plus. Dans le groupe `1`, le bouton **A** envoie `"Bonjour !"` et le bouton **B** envoie `"Salut !"`. À la réception, chaque carte écrit le texte dans la console et le fait défiler sur son écran.

<Blocs sample="communication/radio-texte" alt="Programme en blocs : au démarrage, choisir le groupe 1, afficher le titre Radio texte et le nom par défaut de la carte, afficher l'activité de la radio ; dans la boucle, si le bouton A a été appuyé envoyer le texte Bonjour !, si le bouton B a été appuyé envoyer le texte Salut !, et si un texte est reçu l'écrire dans la console et la faire défiler à l'écran" />

### Essayer le texte

Il faut deux cartes. Avec une seule, l'icône d'ondes montre l'envoi, mais rien n'est reçu.

1. Lancer le programme sur les deux cartes : chacune affiche « Radio texte » et son nom.
2. Appuyer sur le bouton A de la première carte : l'icône d'ondes s'affiche en haut de son écran. « Bonjour ! » défile ensuite sur l'autre carte, et la console de celle-ci écrit le texte.
3. Appuyer sur le bouton B : c'est « Salut ! » qui arrive.
4. Dans **[Radio] choisir le groupe 1**, remplacer 1 par 5 sur une seule carte, puis relancer : les cartes ne s'entendent plus. Faire le même changement sur l'autre carte : elles s'entendent à nouveau.

### Points clés à retenir

- L'envoi d'un message bloque la carte pendant environ 0,6 s (et jusqu'à 3 s si une autre carte émet juste avant) : utiliser le choix **a été appuyé** du bloc **le bouton A …** plutôt que **est appuyé** pour ne manquer aucun appui.
- Le bloc **[Radio] si un texte est reçu dans …** n'exécute ses blocs que lorsqu'un texte est arrivé, et range le texte dans la variable choisie.

## 2. Envoyer et recevoir un nombre (dé radio)

Dans cet exemple (groupe `2`), un appui sur **A** tire un entier au hasard entre 1 et 6 et l'envoie avec **[Radio] envoyer le nombre …**. À la réception, chaque carte affiche le nombre reçu sur son écran et dans la console.

<Blocs sample="communication/radio-nombre" alt="Programme en blocs de dé radio : au démarrage, groupe 2, titre Dé radio et activité radio ; dans la boucle, si le bouton A a été appuyé tirer un entier aléatoire de 1 à 6 et envoyer ce nombre par radio ; si un nombre est reçu, l'écrire dans la console et l'afficher sur l'écran" />

### Essayer le dé

Il faut deux cartes, avec le même programme.

1. Appuyer sur le bouton A de la première carte : la console de cette carte écrit le nombre tiré, et son écran ne change pas, sauf l'icône d'ondes.
2. Regarder l'autre carte : le même nombre s'affiche.
3. Appuyer sur le bouton A de la deuxième carte : cette fois, c'est la première qui affiche le nombre.

## 3. Envoyer et recevoir des mesures nommées

Pour distinguer plusieurs sortes de données dans un même programme (température, humidité, commande…), **[Radio] envoyer la valeur … = …** associe un **nom** et une **valeur** (nombre ou texte).

Dans cet exemple (groupe `3`), le bouton **A** envoie la température sous le nom `"temp"` et le bouton **B** envoie l'humidité sous le nom `"hum"`. À la réception, tester la variable `name` permet d'afficher chaque mesure avec son titre et son unité (`°C` ou `%`).

<Blocs sample="communication/radio-mesures" alt="Programme en blocs de mesures radio : au démarrage, groupe 3, titre Mesures radio et activité radio ; dans la boucle, si le bouton A a été appuyé envoyer la valeur temp égale à la température arrondie, si le bouton B a été appuyé envoyer la valeur hum égale à l'humidité arrondie ; si une valeur est reçue, afficher Température ou Humidité sur l'écran selon son nom" />

### Essayer les mesures

Il faut deux cartes, avec le même programme.

1. Appuyer sur le bouton A de la première carte : l'autre affiche « Température » et la valeur en degrés.
2. Appuyer sur le bouton B : l'autre affiche « Humidité » et la valeur en %.
3. Poser un doigt sur le capteur de température de la première carte, attendre un peu, puis appuyer sur le bouton A : la valeur reçue a augmenté.

:::note[Le groupe filtre, il ne chiffre pas]
Un numéro de groupe évite les interférences entre équipes, mais ne protège pas la confidentialité : toute carte sur le même groupe (ou l'[écouteur radio](./ecouteur-radio.md), qui entend tous les groupes) lit les messages en clair.
:::

## Récapitulatif des blocs `[Radio]`

| Bloc                                                    | Ce qu'il fait                                                                                                                                |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Radio] choisir le groupe …**                         | Choisit le groupe des messages radio, de `0` à `255` (`0` au départ).                                                                        |
| **[Radio] envoyer le texte …**                          | Envoie un texte (128 octets au plus). Bloque le programme pendant l'envoi.                                                                   |
| **[Radio] envoyer le nombre …**                         | Envoie un nombre entier ou décimal.                                                                                                          |
| **[Radio] envoyer la valeur … = …**                     | Envoie une paire composée d'un nom et d'une valeur (nombre ou texte).                                                                        |
| **[Radio] si un texte est reçu dans …**                 | Exécute ses blocs lorsqu'un texte arrive, rangé dans la variable choisie.                                                                    |
| **[Radio] si un nombre est reçu dans …**                | Exécute ses blocs lorsqu'un nombre arrive, rangé dans la variable choisie.                                                                   |
| **[Radio] si une valeur est reçue dans … = …**          | Exécute ses blocs lorsqu'une paire nom/valeur arrive, rangée dans les deux variables choisies.                                               |
| **[Radio] afficher l'activité de la radio sur l'écran** | Affiche une petite icône d'ondes en haut de l'écran pendant l'envoi ou à la réception d'un message ; le choix **ne pas afficher** la retire. |

## Limites à connaître

- **Un message par bloc de son type** : chaque message reçu est remis à un seul bloc « si … est reçue » correspondant à son type ; un message qu'aucun bloc ne prend pendant un tour de boucle est jeté.
- **Durée d'émission** : compter environ 0,6 s par tranche de 22 octets (et jusqu'à 3 s d'attente si une autre carte vient d'émettre). Pendant l'émission, la carte n'écoute pas.
- **File de 8 messages** : au-delà de 8 messages en attente, le plus ancien est perdu.
- **Un seul mode Bluetooth par programme** : ne pas mélanger les blocs `[Radio]` avec le [thermomètre Bluetooth](./telephone.md#thermometre-bluetooth) ou la [liaison téléphone](./telephone.md#liaison-avec-un-telephone).

## Suite du parcours

- Observer en direct ce qui circule dans l'air : [Écouteur radio](./ecouteur-radio.md).
- Diffuser une mesure en continu et mesurer la proximité (RSSI) : [Annonces et proximité](./annonces-radio.md).
- Mettre en pratique les messages radio dans des scénarios client/serveur, d'écoute et de chiffrement : [Kit cybersécurité avec la STeaMi](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/c00-kit-cybersecurite).
- La même page [en MicroPython](/docs/software/micropython/explorer/radio/messages-radio) et [en Arduino](/docs/software/arduino/explorer/radio/messages-radio).
