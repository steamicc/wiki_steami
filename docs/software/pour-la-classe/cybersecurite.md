---
title: Kit cybersécurité
sidebar_position: 1
description: 'Le kit cybersécurité du Wiki@LAB : écouter, chiffrer, attaquer et protéger des messages radio entre trois cartes STeaMi, sur plusieurs séances.'
---

<!-- cspell:ignore Escriva -->

# Kit cybersécurité

Le [kit cybersécurité](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/c00-kit-cybersecurite) montre comment un message peut être écouté, deviné, détourné ou falsifié, et comment s'en protéger. Chaque partie raconte une attaque, puis la parade.

Tout se joue par radio, entre des cartes STeaMi. Une équipe reçoit **trois cartes** (V1b ou V1c), qui tiennent chacune un rôle : un client, un serveur et, selon l'activité, une carte malveillante ou une autorité de certification. La partie III demande aussi un servomoteur, avec les modules [Servo](/docs/software/micropython/parcours/jacdac/servo) et [Power](/docs/software/micropython/parcours/jacdac/power) du kit Jacdac B de KittenBot et un chargeur USB-C.

![Une carte cliente envoie par radio un message à une carte serveur. Une troisième carte, malveillante, l’entend aussi : elle peut écouter, deviner, imiter ou falsifier. Chaque partie du kit montre une attaque, puis la parade.](/img/diagrams/pratique-cybersecurite.svg)

| Partie                        | Ce qu'on y fait                                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------ |
| I. Découverte                 | Repérer la carte, ouvrir l'éditeur, envoyer un premier message par radio                                     |
| II. Écoute des communications | Lire une conversation en clair, puis la chiffrer avec le chiffre de César                                    |
| III. Cassage de mots de passe | Ouvrir un coffre-fort par radio, essayer un dictionnaire de mots de passe, protéger le bon par une empreinte |
| IV. Injection de code         | Détourner une calculatrice à distance, puis filtrer ce qu'elle accepte                                       |
| V. Certificats                | Échanger des clés publiques, imiter un serveur, faire signer les certificats                                 |
| VI. Culture et métiers        | Lire et discuter, sans programme                                                                             |

Les parties se suivent dans l'ordre, sur plusieurs séances. Le simulateur de l'éditeur Vittascience ne permet pas d'essayer la radio entre plusieurs cartes : il faut de vraies cartes. Quand plusieurs équipes partagent une salle, chacune choisit son **groupe radio**, un numéro de 0 à 255.

Sur ce wiki, [Messages radio](/docs/software/micropython/explorer/radio/messages-radio) explique comment les cartes se parlent, et l'[écouteur radio](/docs/software/micropython/explorer/radio/ecouteur-radio) montre en direct tout ce qui circule.

_Le kit est adapté du livret « Kit cybersécurité » de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr)._
