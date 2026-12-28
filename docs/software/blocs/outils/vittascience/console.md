---
title: Console, graphique et son
sidebar_position: 6
description: Lire ce que la carte écrit, tracer des courbes et jouer des notes sur l'ordinateur avec la console de vittascience.steami.cc.
---

import TOCInline from '@theme/TOCInline';

# Console, graphique et son

Sous l'espace de travail, la console montre ce que la carte envoie à l'ordinateur. Elle a trois vues : la console de texte, le graphique et le son.

<TOCInline toc={toc} />

## La console

![La console pendant le premier programme : le message de succès du téléversement, la carte reconnue, puis une température par ligne ; (1) Console, (2) Graphique, (3) Son, (4) Effacer ; (5) la zone de message ; (6) Exporter, (7) Variables, (8) Fichiers, (9) REPL](/img/software/blocs/outils-console.webp)

| N°  | Élément                          | Ce qu'il fait                                                 |
| --- | -------------------------------- | ------------------------------------------------------------- |
| 1   | **Console**                      | affiche le texte que la carte écrit                           |
| 2   | **Graphique**                    | dessine les valeurs envoyées par **tracer le graphe**         |
| 3   | **Son**                          | joue sur l'ordinateur les notes envoyées par les blocs de son |
| 4   | **Effacer**                      | vide la console                                               |
| 5   | **Message à envoyer à la carte** | envoie une ligne de texte à la carte, avec la flèche à droite |
| 6   | **Exporter**                     | enregistre les données du graphique dans un fichier           |
| 7   | **Variables**                    | ouvre le [panneau des variables](#le-panneau-des-variables)   |
| 8   | **Fichiers**                     | ouvre les [fichiers de la carte](./fichiers.md)               |
| 9   | **REPL**                         | ouvre la [console MicroPython](#le-repl)                      |

La console affiche :

- ce qu'écrivent les blocs **écrire dans la console** : une ligne par bloc ;
- les messages du site, en vert, comme « Programme python envoyé avec succès dans la carte ! » ;
- les messages de la bibliothèque de la carte, comme `[STeaMi] Board V1c (detected: BME280 at 0x76)` ;
- les erreurs du programme, avec la ligne où elles se produisent.

Elle défile toute seule pour montrer les dernières lignes.

## Le graphique

Le bloc **tracer le graphe** (Communication › Connexion série) envoie des valeurs nommées. Le bouton **Graphique** les dessine en courbes, une par nom, avec l'heure en abscisse. Exemple : ce programme envoie la température chaque seconde.

![Programme en blocs : au démarrage, écrire Bonjour ! dans la console ; répéter indéfiniment, tracer le graphe Température avec la valeur [BME280] température, attendre 1 seconde](/img/software/blocs/communication-console.webp)

Dans le simulateur, en déplaçant le curseur du capteur de température, la courbe suit :

![Le graphique : la température passe de 20 à 64 °C puis redescend à 5 °C, en paliers ; (1) le bouton Graphique, (2) le bouton Exporter](/img/software/blocs/outils-graphique.webp)

Le bouton **Exporter** enregistre les valeurs du graphique dans un fichier.

Sur la carte, le graphique prend aussi les nombres que le site écrit dans la console pendant le téléversement, ce qui peut écraser l'échelle. Pour une courbe propre, essayer le programme dans le [simulateur](./simulateur.md), qui ne passe pas par un téléversement.

## Le son sur l'ordinateur

Les blocs **jouer la note … sur l'ordinateur**, **jouer la fréquence … sur l'ordinateur** et **terminer la note sur l'ordinateur** (Communication › Connexion série) font sonner l'ordinateur, et non le buzzer de la carte. Le bouton **Son** de la console ouvre un petit synthétiseur, qui règle la façon dont la note sonne :

![Le panneau du son : Note avec Arrêter et Tester, Son (Tenu ou Percussif), Volume, Octave, Forme d'onde (Triangulaire, Sinusoïdale, Carrée, Dent de scie), Effets (Réverbération, Délai, BitCrusher, Vibrato, Distorsion) et un oscilloscope qui montre l'onde](/img/software/blocs/outils-son.webp)

Exemple : ce programme joue Do, Mi et Sol, une demi-seconde chacune, puis se tait une seconde.

```text
répéter indéfiniment :
  jouer la note Do sur l'ordinateur, attendre 500 ms
  jouer la note Mi sur l'ordinateur, attendre 500 ms
  jouer la note Sol sur l'ordinateur, attendre 500 ms
  terminer la note sur l'ordinateur, attendre 1 s
```

Pour le buzzer de la carte, voir [Buzzer](../../explorer/son/buzzer.md).

## Le panneau des variables

Le bouton **Variables**, sous la console, affiche les variables globales du programme qui tourne sur la carte : leur nom, leur valeur, coupée après 17 caractères, et leur type. Le tableau se met à jour environ une fois par seconde. Pour lire les variables, le site relance le programme depuis le début.

![Le panneau des variables : un tableau Nom de la variable, Valeur et Type, avec compteur 8 int, temperature 25.47 float et texte tour 9 str](/img/software/blocs/ui-variables.webp)

Un second clic sur **Variables** ferme le panneau, et la mise à jour s'arrête. Ouvert, le panneau le reste d'un téléversement à l'autre : il se vide au téléversement, puis montre les variables du nouveau programme. Le simulateur a son propre panneau de variables : voir [Le simulateur](./simulateur.md#les-variables).

## Le REPL

Le bouton **REPL** arrête le programme de la carte et ouvre la console interactive de MicroPython, celle qu'utilisent aussi [mpremote](../../../micropython/outils/mpremote/index.md) et [Thonny](../../../micropython/outils/thonny/index.md) : la console affiche la version de MicroPython et l'invite `>>>`. Une ligne de MicroPython tapée dans la zone de message s'y exécute aussitôt, par exemple `print(1 + 1)`.

## Voir aussi

- [Broches et bus](../../explorer/broches/index.md) : les blocs de la console et du graphique.
- [Le simulateur](./simulateur.md).
