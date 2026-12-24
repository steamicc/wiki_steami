---
title: La ligne de données
sidebar_position: 1
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Mbaud -->

# La ligne de données

Plusieurs appareils se parlent sur un seul fil. Cette page présente ce que dit la norme. Les réglages de la carte sont dans [Émettre et recevoir avec la STeaMi](./steami.md).

<TOCInline toc={toc} />

## Un fil partagé

Une liaison série ordinaire a deux fils, un par sens. Jacdac n'en a qu'un, commun à tous les appareils. Trois règles en découlent :

- **Un seul parle à la fois.** La liaison est dite _half-duplex_ : tous les autres écoutent pendant ce temps.
- **Au repos, la ligne est à 1**, soit 3,3 V. Une résistance de tirage vers le haut la tient à ce niveau quand personne n'émet.
- **Personne ne force la ligne au repos.** Un appareil qui la maintiendrait à 3,3 V empêcherait les autres de la mettre à 0. Entre deux trames, chacun la relâche donc complètement.

Il n'y a pas de chef d'orchestre : la carte et les modules peuvent émettre à tout moment. Un module envoie ainsi un appui sur un bouton sans attendre qu'on le lui demande.

## Un octet

La vitesse est toujours de 1 Mbaud : un bit dure 1 µs. Un octet prend dix bits, soit 10 µs :

1. un bit de départ, à 0 ;
2. huit bits de données, le bit de poids faible en premier ;
3. un bit d'arrêt, à 1.

C'est le format 8N1 des liaisons série courantes : l'USART d'un microcontrôleur sait l'envoyer et le recevoir. La norme n'autorise aucune autre vitesse.

## Prendre la parole : la trame

Les octets sont groupés en **trames**. Comme n'importe qui peut parler, l'émetteur doit d'abord prévenir, puis dire quand il a fini. Il le fait par deux impulsions à 0, une au début et une à la fin.

[![Chronogramme d'une trame Jacdac : impulsion de départ de 11 à 15 µs, pause de 60 à 89 µs, octets séparés d'au plus 80 µs, vide d'au plus 80 µs, impulsion de fin de 11 à 15 µs, puis au moins 200 µs de silence](/img/diagrams/jacdac-ligne.svg)](pathname:///img/diagrams/jacdac-ligne.svg)

| Repère | Étape                  | Durée           | Pourquoi                                                                   |
| ------ | ---------------------- | --------------- | -------------------------------------------------------------------------- |
| A      | Impulsion de départ    | 11 à 15 µs      | Réveille les récepteurs. Plus longue qu'un octet, elle ne peut en être un. |
| B      | Pause                  | 60 à 89 µs      | Laisse au récepteur le temps de régler son USART.                          |
| C      | Vide entre deux octets | 0 à 80 µs       | Au-delà, le récepteur considère la trame comme perdue.                     |
| D      | Vide avant la fin      | 0 à 80 µs       | Même règle.                                                                |
| E      | Impulsion de fin       | 11 à 15 µs      | Dit que la trame est complète.                                             |
| F      | Silence                | 200 µs au moins | Laisse les autres appareils prendre la parole.                             |

Ces valeurs viennent du tableau de la norme. Son texte donne par endroits des bornes plus larges, par exemple 50 µs au moins pour la pause B. Rester dans le tableau satisfait les deux.

### Le choix de 11 µs

Un octet dont tous les bits valent 0 met la ligne à 0 pendant 9 µs : le bit de départ et les huit bits de données. Le bit d'arrêt la remonte ensuite. Une ligne encore à 0 à la dixième microseconde ne peut donc pas être un octet. L'USART du récepteur le remarque : il attendait un bit d'arrêt à 1 et signale une **erreur de trame** (_framing error_), qu'on appelle aussi un _break_.

Ce qui serait une erreur sur une liaison ordinaire devient ici un signal. Un récepteur peut utiliser cette erreur pour savoir, sans compter les octets, que la trame est finie.

:::warning L'impulsion de fin n'est pas facultative
Certains modules se fient à la taille annoncée dans la trame et répondent même sans impulsion de fin. D'autres attendent cette impulsion et jettent tout ce qui n'en a pas. Un pilote essayé avec un seul module peut donc sembler bon et rester muet avec le suivant.
:::

## Les collisions

Avant d'émettre, un appareil vérifie que la ligne est libre. Il attend ensuite un délai qui comporte une part de hasard, pour que deux appareils qui guettaient la même fin de trame ne partent pas ensemble.

Une collision reste possible. Les octets sont alors mélangés et le contrôle placé en tête de la trame ne correspond plus : le récepteur la jette. L'émetteur n'en sait rien, sauf s'il a demandé un accusé de réception (voir [Trames, services et événements](./trames.md#accuse)).

La norme compte sur moins de 1 % de trames perdues et prévoit de vivre avec : les annonces reviennent sans cesse, les événements sont envoyés trois fois et une lecture sans réponse se répète.

## La durée d'une trame

Exemple avec une demande de lecture, 16 octets :

```text
départ 12 + pause 60 + 16 octets × 10 + fin 12 = 244 µs
```

La réponse, 20 octets, prend environ 290 µs. Une lecture complète occupe donc la ligne pendant un peu plus d'une demi-milliseconde, sans compter les silences ni le temps de réaction du module.

## Voir aussi

- [Trames, services et événements](./trames.md) : ce que contiennent les octets.
- [Émettre et recevoir avec la STeaMi](./steami.md) : les mêmes durées, mesurées sur la carte.
- [De la norme au code](./implementation.md#la-ligne) : les fonctions qui font chaque étape.
- [Ligne série à un fil](https://jacdac.github.io/jacdac-docs/reference/single-wire-serial/) : le texte de la norme.
