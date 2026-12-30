---
title: Messages radio
sidebar_position: 1
description: "Envoyer et recevoir des messages radio par groupe entre cartes STeaMi en blocs : textes, nombres, mesures nommées et icône d'activité."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore cybersecurite inovmicro exao labaixbidouille -->

# Messages radio

![Un personnage à antenne lance un avion en papier ; deux autres en reçoivent chacun un](/img/software/explorer/messages-radio-banniere.webp)

Les messages radio sont la façon la plus simple de faire communiquer deux cartes STeaMi ou plus : pas de connexion ni d'appairage. Une carte envoie un message (un texte, un nombre ou une paire `nom = valeur`) ; toutes les cartes réglées sur le même **groupe** le reçoivent. Leurs blocs sont dans <Selon vittascience="Communication › Bluetooth" makecode="Radio" />.

<TOCInline toc={toc} />

## Comment ça fonctionne

[![Une carte du groupe 1 envoie « Bonjour ! » avec le bouton A : une autre carte du groupe 1 fait défiler le texte, une carte du groupe 2 n'affiche rien](/img/diagrams/radio-messages.svg)](pathname:///img/diagrams/radio-messages.svg)

- **Groupes de `0` à `255`** : <Selon vittascience="[Radio] choisir le groupe …" makecode="radio, choisir le groupe …" /> choisit le groupe de la carte (`0` au départ). Seules les cartes d'un même groupe s'entendent. En classe, attribuer un groupe par équipe évite que les messages ne se mélangent.
- **Écoute automatique** : pas besoin de bloc pour démarrer l'écoute ; les blocs qui reçoivent un message écoutent d'eux-mêmes en arrière-plan.
- **Icône d'activité** : <Selon vittascience="[Radio] afficher l'activité de la radio sur l'écran" makecode="montrer l'activité de la radio" /> affiche une petite icône d'ondes dans une bande en haut de l'écran dès qu'un message part ou arrive.

Les exemples ci-dessous demandent la [pile radio](./index.md#la-pile-radio).

<Vittascience>

Il faut aussi un firmware MicroPython à jour (v0.70.0 ou plus récent).

</Vittascience>

<MakeCode>

Sans deuxième carte, le simulateur en ouvre une au premier message envoyé, avec le même programme. Voir [Plusieurs cartes](/docs/software/blocs/outils/makecode/plusieurs-cartes). Pour recevoir un message précis, l'écrire dans le champ sous la carte simulée tant qu'elle est seule (`Bonjour !`, `4` ou `temp=21.5`), puis cliquer sur le bouton à sa droite.

</MakeCode>

## 1. Envoyer et recevoir un texte

Ce premier programme s'envoie à l'identique sur deux cartes ou plus. Dans le groupe `1`, le bouton **A** envoie `"Bonjour !"` et le bouton **B** envoie `"Salut !"`. À la réception, chaque carte écrit le texte dans la console et le fait défiler sur son écran.

<Blocs sample="communication/radio-texte" alt="Programme en blocs : au démarrage, choisir le groupe 1, afficher le titre Radio texte et le nom de la carte, afficher l'activité de la radio ; dans la boucle, si le bouton A a été appuyé envoyer le texte Bonjour !, si le bouton B a été appuyé envoyer le texte Salut ! ; quand un texte est reçu, l'écrire dans la console et le faire défiler à l'écran" altMakecode="Programme en blocs : au démarrage, choisir le groupe 1, afficher le titre Radio texte et le nom de la carte, montrer l'activité de la radio ; quand le bouton A est appuyé, envoyer le texte Bonjour ! ; quand le bouton B est appuyé, envoyer le texte Salut ! ; quand la radio reçoit un texte, l'écrire dans la console et le faire défiler à l'écran" />

### Essayer le texte

Il faut deux cartes. Avec une seule, l'icône d'ondes montre l'envoi, mais rien n'est reçu.

1. Lancer le programme sur les deux cartes : chacune affiche « Radio texte » et son nom.
2. Appuyer sur le bouton A de la première carte : l'icône d'ondes s'affiche en haut de son écran. « Bonjour ! » défile ensuite sur l'autre carte, et la console de celle-ci écrit le texte.
3. Appuyer sur le bouton B : c'est « Salut ! » qui arrive.
4. Dans <Selon vittascience="[Radio] choisir le groupe 1" makecode="radio, choisir le groupe 1" />, remplacer 1 par 5 sur une seule carte, puis relancer : les cartes ne s'entendent plus. Faire le même changement sur l'autre carte : elles s'entendent à nouveau.

### Points clés à retenir

L'envoi d'un message prend environ 0,8 s, et jusqu'à 3 s de plus si une autre carte émet juste avant.

<Vittascience>

La boucle attend pendant ce temps : utiliser le choix **a été appuyé** du bloc **le bouton A …** plutôt que **est appuyé** pour ne manquer aucun appui.

Le bloc **[Radio] si un texte est reçu dans …** se place dans la boucle. Il n'exécute ses blocs que lorsqu'un texte est arrivé, et range le texte dans la variable choisie.

</Vittascience>

<MakeCode>

Un appui pendant l'envoi n'est pas perdu : le bloc **quand le bouton A est appuyé** le garde, puis envoie le message suivant.

Le bloc **quand la radio reçoit** se pose à part, lui aussi. Il exécute ses blocs à chaque texte reçu, et sa variable contient ce texte : la glisser dans un autre bloc pour s'en servir.

Plusieurs textes envoyés de suite s'affichent l'un après l'autre : le suivant attend que le précédent ait fini de défiler, ce qui prend plusieurs secondes. Il n'est pas perdu.

</MakeCode>

## 2. Envoyer et recevoir un nombre (dé radio)

Dans cet exemple (groupe `2`), un appui sur **A** tire un entier au hasard entre 1 et 6 et l'envoie par radio. À la réception, chaque carte affiche le nombre reçu sur son écran et dans la console.

<Blocs sample="communication/radio-nombre" alt="Programme en blocs de dé radio : au démarrage, groupe 2, titre Dé radio et activité radio ; dans la boucle, si le bouton A a été appuyé tirer un entier aléatoire de 1 à 6 et envoyer ce nombre par radio ; quand un nombre est reçu, l'écrire dans la console et l'afficher sur l'écran" altMakecode="Programme en blocs : au démarrage, groupe 2, titre Dé radio et activité de la radio ; quand le bouton A est appuyé, tirer un nombre au hasard de 1 à 6 et l'envoyer par radio ; quand la radio reçoit un nombre, l'écrire dans la console et l'afficher sur l'écran" />

### Essayer le dé

Il faut deux cartes, avec le même programme.

1. Appuyer sur le bouton A de la première carte : la console de cette carte écrit le nombre tiré, et son écran ne change pas, sauf l'icône d'ondes.
2. Regarder l'autre carte : le même nombre s'affiche.
3. Appuyer sur le bouton A de la deuxième carte : cette fois, c'est la première qui affiche le nombre.

## 3. Envoyer et recevoir des mesures nommées

Pour distinguer plusieurs sortes de données dans un même programme (température, humidité, commande…), <Selon vittascience="[Radio] envoyer la valeur … = …" makecode="envoyer par radio la valeur … = …" /> associe un **nom** et une **valeur**.

Dans cet exemple (groupe `3`), le bouton **A** envoie la température sous le nom `"temp"` et le bouton **B** envoie l'humidité sous le nom `"hum"`. À la réception, tester la variable <Selon vittascience="name" makecode="nom" /> permet d'afficher chaque mesure avec son titre et son unité (`C` ou `%`).

<Blocs sample="communication/radio-mesures" alt="Programme en blocs de mesures radio : au démarrage, groupe 3, titre Mesures radio et activité radio ; dans la boucle, si le bouton A a été appuyé envoyer la valeur temp égale à la température arrondie, si le bouton B a été appuyé envoyer la valeur hum égale à l'humidité arrondie ; quand une valeur est reçue, afficher Température ou Humidité sur l'écran selon son nom" altMakecode="Programme en blocs : au démarrage, groupe 3, titre Mesures radio et activité de la radio ; quand le bouton A est appuyé, envoyer la valeur temp égale à la température arrondie ; quand le bouton B est appuyé, envoyer la valeur hum égale à l'humidité arrondie ; quand la radio reçoit une valeur avec un nom, afficher Température ou Humidité sur l'écran selon ce nom" />

### Essayer les mesures

Il faut deux cartes, avec le même programme.

1. Appuyer sur le bouton A de la première carte : l'autre affiche « Température » et la valeur en degrés.
2. Appuyer sur le bouton B : l'autre affiche « Humidité » et la valeur en %.
3. Poser un doigt sur le capteur de température de la première carte, attendre un peu, puis appuyer sur le bouton A : la valeur reçue a augmenté.

:::note[Le groupe filtre, il ne chiffre pas]
Un numéro de groupe évite les interférences entre équipes, mais ne protège pas la confidentialité : toute carte sur le même groupe (ou l'[écouteur radio](./ecouteur-radio.md), qui entend tous les groupes) lit les messages en clair.
:::

## Récapitulatif des blocs `[Radio]`

<Vittascience>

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

</Vittascience>

<MakeCode>

Ces blocs sont dans **Radio**, groupes **Messages**, **Réception** et **Réglages**.

| Bloc                                          | Ce qu'il fait                                                                                                     |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **radio, choisir le groupe …**                | Choisit le groupe des messages radio, de `0` à `255` (`0` au départ).                                             |
| **envoyer par radio le texte …**              | Envoie un texte (128 octets au plus). La suite des blocs attend la fin de l'envoi.                                |
| **envoyer par radio le nombre …**             | Envoie un nombre entier ou décimal.                                                                               |
| **envoyer par radio la valeur … = …**         | Envoie un nombre avec un nom.                                                                                     |
| **envoyer par radio le texte … = …**          | Envoie un texte avec un nom.                                                                                      |
| **quand la radio reçoit** _texteReçu_         | Exécute ses blocs lorsqu'un texte arrive.                                                                         |
| **quand la radio reçoit** _nombreReçu_        | Exécute ses blocs lorsqu'un nombre arrive.                                                                        |
| **quand la radio reçoit** _nom_, _valeur_     | Exécute ses blocs lorsqu'un nombre arrive avec un nom.                                                            |
| **quand la radio reçoit** _nom_, _texteNommé_ | Exécute ses blocs lorsqu'un texte arrive avec un nom.                                                             |
| **expéditeur du dernier message**             | Le nom de la carte qui a envoyé le dernier message reçu.                                                          |
| **montrer l'activité de la radio …**          | Affiche une petite icône d'ondes en haut de l'écran pendant l'envoi ou à la réception d'un message, ou la retire. |

</MakeCode>

## Limites à connaître

<Vittascience>

- **Un message par bloc de son type** : chaque message reçu est remis à un seul bloc « si … est reçue » correspondant à son type ; un message qu'aucun bloc ne prend pendant un tour de boucle est jeté.

</Vittascience>

<MakeCode>

- **Un bloc par type de message** : placer un seul bloc **quand la radio reçoit** de chaque sorte. Un message qu'aucun bloc n'attend est jeté.

</MakeCode>

- **Durée d'émission** : compter environ 0,8 s jusqu'à 22 octets, puis 0,6 s par tranche de 22 octets en plus, avec l'icône d'activité (mesuré en MicroPython sur V1c). S'y ajoutent jusqu'à 3 s d'attente si une autre carte vient d'émettre. Pendant l'émission, la carte n'écoute pas.
- **File de 8 messages** : au-delà de 8 messages en attente, le plus ancien est perdu.

<Vittascience>

- **Un seul mode Bluetooth par programme** : ne pas mélanger les blocs `[Radio]` avec le [thermomètre Bluetooth](./telephone.md#thermometre-bluetooth) ou la [liaison téléphone](./telephone.md#liaison-avec-un-telephone).

</Vittascience>

## Suite du parcours

- Observer en direct ce qui circule dans l'air : [Écouteur radio](./ecouteur-radio.md).
- Diffuser une mesure en continu et mesurer la proximité (RSSI) : [Annonces et proximité](./annonces-radio.md).
- Mettre en pratique les messages radio dans des scénarios client/serveur, d'écoute et de chiffrement : [Kit cybersécurité avec la STeaMi](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/c00-kit-cybersecurite).
- La même page [en MicroPython](/docs/software/micropython/explorer/radio/messages-radio) et [en Arduino](/docs/software/arduino/explorer/radio/messages-radio).
