---
title: Messages radio
sidebar_position: 1
description: "Envoyer et recevoir des messages radio par groupe entre cartes STeaMi avec les blocs [Radio] : textes, nombres, paires nom/valeur et icône d'activité."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore cybersecurite inovmicro exao labaixbidouille -->

# Messages radio

Les blocs **[Radio]** sont la façon la plus simple de faire communiquer deux cartes STeaMi ou plus : pas de connexion ni d'appairage. Une carte envoie un message (un texte, un nombre ou une paire `nom = valeur`) ; toutes les cartes réglées sur le même **groupe** le reçoivent.

<TOCInline toc={toc} />

## Comment ça fonctionne

- **Groupes de `0` à `255`** : **[Radio] configurer Groupe …** choisit le groupe de la carte (`0` par défaut). Seules les cartes d'un même groupe s'entendent. En classe, attribuer un groupe par équipe évite que les messages ne se mélangent.
- **Écoute automatique** : pas besoin de bloc pour démarrer l'écoute ; les blocs `[Radio]` écoutent automatiquement en arrière-plan.
- **Icône d'activité** : **[Radio] afficher l'activité radio** affiche une petite icône d'ondes dans une bande en haut de l'écran dès qu'un message part ou arrive.

Les exemples progressifs ci-dessous sont tirés du [Kit cybersécurité avec la STeaMi](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/c00-kit-cybersecurite). Ils demandent la [pile radio](./index.md#la-pile-radio) et un firmware MicroPython à jour (v0.70.0 ou plus récent).

## 1. Envoyer et recevoir un texte

Ce premier programme se téléverse à l'identique sur deux cartes ou plus. Un appui sur le bouton **A** envoie la chaîne `"Bonjour !"` aux cartes du groupe `0`. À la réception, chaque carte fait défiler le texte reçu sur son écran.

<Blocs sample="kit-cyber/ch03-premier-programme" alt="Programme en blocs : au démarrage, configurer le groupe radio à 0, afficher le titre Premier programme et le nom Bluetooth de la carte, afficher l'activité radio ; dans la boucle, si le bouton A a été appuyé envoyer la chaîne Bonjour !, et si une chaîne est reçue la faire défiler à l'écran" />

Points clés à retenir :

- L'envoi d'un message bloque la carte pendant environ 0,6 s (et jusqu'à 3 s si une autre carte émet juste avant) : utiliser le bloc **si le bouton A a été appuyé** plutôt que **est appuyé** pour ne manquer aucun appui.
- Le bloc **[Radio] si une chaîne est reçue dans … alors** n'exécute ses blocs que lorsqu'une chaîne est arrivée, et range le texte dans la variable choisie.

## 2. Envoyer et recevoir une valeur nommée (client / serveur)

Pour distinguer plusieurs informations dans un même échange, **[Radio] envoyer la valeur … = …** associe un **nom** et une **valeur** (nombre ou texte).

Dans cet échange à deux cartes (un client et un serveur), le client envoie `demande_solde = "abcdef"` au bouton **A**. Le serveur cherche cet identifiant dans sa liste et renvoie `reponse_solde` avec le solde correspondant (ou `-999` s'il est inconnu).

**Carte client** :

<Blocs sample="kit-cyber/ch04-client" alt="Programme en blocs de la carte client : au démarrage, groupe 0, titre Client et activité radio ; dans la boucle, si le bouton A a été appuyé envoyer la valeur demande_solde égale à abcdef ; si une valeur est reçue et que son nom est reponse_solde, faire défiler la valeur à l'écran" />

**Carte serveur** :

<Blocs sample="kit-cyber/ch04-serveur" alt="Programme en blocs de la carte serveur : au démarrage, groupe 0, listes identifiants et soldes, titre Serveur et activité radio ; dans la boucle, si une valeur demande_solde est reçue, chercher l'identifiant et renvoyer la valeur reponse_solde avec le solde correspondant ou -999" />

## 3. Écouter tout ce qui passe dans un groupe

Parce que la radio diffuse sans connexion, toute carte réglée sur le même groupe entend les échanges. Cette troisième carte n'envoie rien : elle écrit dans la console toutes les valeurs nommées reçues dans le groupe `0`, puis fait défiler `identifiant : solde` à l'écran.

<Blocs sample="kit-cyber/ch05-malveillante" alt="Programme en blocs d'une carte qui écoute le groupe 0 : au démarrage, groupe 0, titre Malveillante et activité radio ; dans la boucle, si une valeur est reçue, écrire son nom et sa valeur dans la console, retenir demande_solde et faire défiler identifiant : solde à réception de reponse_solde" />

:::note[Le groupe filtre, il ne chiffre pas]
Un numéro de groupe évite les interférences entre équipes, mais ne protège pas la confidentialité : toute carte sur le même groupe (ou l'[écouteur radio](./ecouteur-radio.md), qui entend tous les groupes) lit les messages en clair.
:::

## Récapitulatif des blocs `[Radio]`

| Bloc                                               | Ce qu'il fait                                                                                       |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **[Radio] configurer Groupe …**                    | Choisit le groupe des messages radio, de `0` à `255` (`0` au départ).                               |
| **[Radio] envoyer la chaîne …**                    | Envoie un texte (128 octets au plus). Bloque le programme pendant l'envoi.                          |
| **[Radio] envoyer le nombre …**                    | Envoie un nombre entier ou décimal.                                                                 |
| **[Radio] envoyer la valeur … = …**                | Envoie une paire composée d'un nom et d'une valeur (nombre ou texte).                               |
| **[Radio] si une chaîne est reçue dans … alors**   | Exécute ses blocs lorsqu'un texte arrive, rangé dans la variable choisie.                           |
| **[Radio] si un nombre est reçu dans … alors**     | Exécute ses blocs lorsqu'un nombre arrive, rangé dans la variable choisie.                          |
| **[Radio] si une valeur est reçue dans … … alors** | Exécute ses blocs lorsqu'une paire nom/valeur arrive, rangée dans les deux variables choisies.      |
| **[Radio] afficher l'activité radio**              | Affiche une petite icône d'ondes en haut de l'écran pendant l'envoi ou à la réception d'un message. |

## Limites à connaître

- **Un message par bloc de son type** : chaque message reçu est remis à un seul bloc « si … est reçue » correspondant à son type ; un message qu'aucun bloc ne prend pendant un tour de boucle est jeté.
- **Durée d'émission** : compter environ 0,6 s par tranche de 22 octets (et jusqu'à 3 s d'attente si une autre carte vient d'émettre). Pendant l'émission, la carte n'écoute pas.
- **File de 8 messages** : au-delà de 8 messages en attente, le plus ancien est perdu.
- **Un seul mode Bluetooth par programme** : ne pas mélanger les blocs `[Radio]` avec le [thermomètre Bluetooth](./telephone.md#thermometre-bluetooth) ou la [liaison téléphone](./telephone.md#liaison-avec-un-telephone).

## Suite du parcours

- Observer en direct ce qui circule dans l'air : [Écouteur radio](./ecouteur-radio.md).
- Diffuser une mesure en continu et mesurer la proximité (RSSI) : [Annonces et proximité](./annonces-radio.md).
- La même page [en MicroPython](/docs/software/micropython/communication/radio-bluetooth/messages-radio) et [en Arduino](/docs/software/arduino/communication/radio-bluetooth/messages-radio).
