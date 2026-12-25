---
title: Collecter des données
sidebar_position: 3
description: 'Un relevé toutes les 10 secondes dans un fichier, puis une courbe dans un tableur.'
---

<!-- cspell:ignore Novmicro -->

# Collecter des données

La salle de classe est-elle plus chaude le matin ou l'après-midi ? Un réfrigérateur garde-t-il une température stable la nuit ? Une seule mesure ne répond pas. Il en faut beaucoup, à intervalles réguliers.

Un appareil qui fait ce travail tout seul s'appelle un **enregistreur de données**. La STeaMi peut en devenir un : elle mesure, range les résultats dans un fichier, et l'ordinateur en fait une courbe.

**Matériel** : la carte seule, aucun montage, et un tableur sur l'ordinateur. **Durée** : environ 50 minutes.

## Le programme

Toutes les 10 secondes, la carte enregistre la température, la pression et l'humidité dans le fichier `MESURES.CSV`.

- Le bouton **A** démarre l'enregistrement, le met en pause et le reprend.
- Le bouton **B**, tenu pendant le démarrage du programme jusqu'au message « Effacement », vide le fichier.

:::warning Ce programme écrit dans la mémoire de la carte

La carte n'a qu'un seul fichier de mesures. Le programme le nomme `MESURES.CSV` et ajoute ses lignes à la suite de celles qui s'y trouvent déjà. Copier d'abord sur l'ordinateur les mesures à garder : un appui sur **B** au démarrage les efface pour de bon.

:::

```python file=.external/micropython-steami-sample/examples/inovmicro/i15-collecte-donnees/main.py confirm="Nomme le fichier du disque USB MESURES.CSV et y ajoute une ligne toutes les 10 secondes après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

**Dossier** : <LienSample id="inovmicro/i15-collecte-donnees" />.

![Écran rond de la STeaMi V1c : le titre Mesure 1, 25.6 °C au centre, puis 1002.8 hPa et 23.4 % en bas](/img/software/fiches/i15-mesure.webp)

## Comment ça marche

- **Le fichier** : `UsbFile()` représente le fichier. `set_name()` le nomme et renvoie `False` si la mémoire ne répond pas. `write_line()` ajoute une ligne à la fin.
- **L'en-tête** : si le fichier est vide, la première ligne donne le nom des colonnes.
- **Le bouton A** : `was_pressed('A')` compte chaque appui une seule fois. `enregistrement = not enregistrement` change vrai en faux, et faux en vrai.
- **L'attente** : le programme ne dort pas 10 secondes, sinon le bouton ne répondrait plus. Il regarde l'heure à chaque tour avec `ticks_ms()`, et mesure quand 10 000 millisecondes ont passé.
- **La ligne** : le temps et les trois mesures, séparés par des points-virgules. C'est le format **CSV**, un simple texte que tous les tableurs savent ouvrir.

## Récupérer les mesures

1. Appuyer sur **A** pour mettre en pause : l'écran affiche « pour reprendre ». Une coupure pendant une écriture laisserait une ligne incomplète.
2. Débrancher le câble USB, et la batterie si la carte en a une. Le bouton Reset ne suffit pas.
3. Rebrancher la carte et ouvrir le lecteur **STEAMI**.
4. Copier `MESURES.CSV` sur l'ordinateur, puis ouvrir la copie dans un tableur.

Les colonnes sont séparées par des **points-virgules**, et les nombres à virgule sont écrits avec un **point**. Un tableur réglé en français attend une virgule, et peut prendre `23.4` pour du texte. Deux solutions :

- **avec LibreOffice Calc** : dans la fenêtre qui s'ouvre avec le fichier, choisir la langue **Anglais (USA)** et cocher le séparateur **Point-virgule** ;
- **avec un autre tableur** : ouvrir d'abord la copie dans un éditeur de texte (Bloc-notes, par exemple), remplacer tous les points par des virgules, enregistrer, puis l'ouvrir dans le tableur.

Le tableau a quatre colonnes :

```text
temps_s;temperature_C;pression_hPa;humidite_pct
0;23.4;1013.2;48.7
10;23.5;1013.1;48.9
```

Sélectionner ensuite `temps_s` et `temperature_C`, puis insérer un graphique. À quel moment la température monte-t-elle ? Y a-t-il un pic inattendu ?

La carte chauffe : sur la V1c, la température lue dépasse celle de l'air d'environ 4,7 °C, et l'humidité lue est trop basse. Les **variations**, elles, restent parlantes. Voir [Un thermomètre très lisible](/docs/software/micropython/apprendre/mesurer/thermometre).

## À essayer

1. Donner à `INTERVALLE_MS` la valeur 60000, soit une mesure par minute : 480 lignes pour une journée de 8 heures.
2. Comparer deux pièces, une heure dans chacune.
3. Suivre une chambre pendant une nuit. Pour une longue mesure, enregistrer le programme sur la carte sous le nom `main.py`, afin qu'il démarre seul, et brancher la carte sur un chargeur USB. Appuyer sur **A** pour commencer.

**Défi** : tracer sur l'écran la courbe des 20 dernières températures.

<details>
<summary>Une solution</summary>

Avant la boucle `while disque_pret:`, créer une liste vide avec `historique = []`. Remplacer ensuite la ligne `afficher_mesure(…)` par :

```python norun
        historique.append(temperature)
        if len(historique) > 20:
            historique.pop(0)  # retire la plus ancienne

        ecran.clear()
        ecran.title(f'Mesure {numero}')
        ecran.graph(historique, 0, 50)
        ecran.show()
```

</details>

La page [Fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb) détaille le fonctionnement du fichier.

## Pour comprendre

- [Enregistreur de données](https://fr.wikipedia.org/wiki/Enregistreur_de_donn%C3%A9es) : les appareils qui mesurent sans relâche.
- [Comma-separated values](https://fr.wikipedia.org/wiki/Comma-separated_values) : le format CSV, si simple que tous les logiciels le lisent.

_D'après la fiche [Collecter des données avec la STeaMi](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i15-collecter-donnees) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Premiers montages](/docs/software/micropython/apprendre/montages)
