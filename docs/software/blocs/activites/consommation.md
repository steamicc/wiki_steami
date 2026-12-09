---
title: Consommation électrique
sidebar_position: 3
description: "Des activités en blocs qui mesurent le courant que la carte STeaMi tire de sa batterie pendant que les LED, le buzzer, l'écran ou un capteur travaillent."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

# Consommation électrique

Ces activités mesurent le courant que la carte tire de sa batterie avec le bloc **batterie** (voir [Batterie](../capteurs/batterie.md)), pendant que la carte fait une chose précise : LED allumées, buzzer, écran, capteur. Chaque activité compare un témoin, la carte au repos, aux autres cas. Elles existent aussi [en MicroPython](../../micropython/activites/consommation.md), avec d'autres mesures, dont celles du capteur de distance et des connexions Bluetooth. Les mesures de la radio en blocs sont sur la page [Bluetooth entre cartes](./bluetooth.md#battery-ble-mode).

:::note Avant de commencer

- Les mesures ne valent que sur batterie, câble USB débranché : avec l'USB, la jauge voit la charge et le courant est positif. En décharge, le courant est négatif ; les programmes changent son signe pour afficher une consommation positive.
- Le programme téléversé reste sur la carte et repart à chaque démarrage, même loin de l'ordinateur, sur batterie (voir [Ce que fait Téléverser](../outils/fonctionnement.md#ce-que-fait-téléverser)). Téléverser le programme, débrancher le câble USB, puis lire les résultats à l'écran.
- La jauge donne un entier en mA, moyenné sur environ une seconde : un petit écart, comme celui d'une LED, reste près du bruit de mesure.
- Sans jauge de batterie, chaque programme le dit dans la console et à l'écran au lieu de mesurer 0 mA, puis attend sans rien faire. Le bouton RESET le relance.

:::

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Consommation des LED {#battery-led}

Le programme mesure le courant moyen (10 mesures, une par seconde, après 2 s de stabilisation) LED éteintes, puis avec la LED rouge, verte, bleue, les paires et les trois ensemble. L'écran affiche les 8 moyennes, la console les écarts au témoin, puis la série recommence 10 s plus tard.

**Matériel** : une carte avec sa batterie.

<Blocs sample="activites/battery-led" alt="Programme en blocs : trois fonctions, allumer qui allume ou éteint la LED rouge, la verte et la bleue selon trois indicateurs, mesurer_moyenne qui fait la moyenne de 10 mesures du courant de la batterie, changé de signe, à 1 seconde d'intervalle, mesurer_leds qui allume les LED choisies, attend 2 secondes, mesure la moyenne et éteint tout, et afficher_ecart qui écrit dans la console un courant et son écart au témoin ; au démarrage, démarrer la jauge de batterie et, sans jauge, afficher BATTERIE et Pas de jauge puis attendre sans fin ; répéter indéfiniment, effacer l'écran, attendre 1 seconde, temoin reçoit la moyenne, puis rouge, verte, bleue, rv, rb, vb et toutes reçoivent la mesure avec les LED correspondantes ; effacer l'écran, dessiner en sous-titre les 8 lignes T, R, V, B, R+V, R+B, V+B et RVB avec les courants arrondis à 1 décimale en mA, actualiser l'écran, écrire les résultats dans la console, attendre 10 secondes" />

**Différences avec MicroPython** : les huit lignes de bilan s'écrivent d'un seul bloc **sous-titre**, une ligne par argument ; les LED se règlent par trois tests, sans boucle sur des couples couleur et indicateur ; la console écrit des nombres arrondis. Il n'y a pas de bloc pour remettre les LED à zéro à l'arrêt : après une interruption en plein essai, une LED peut rester allumée. Voir la [consommation des LED en MicroPython](../../micropython/activites/consommation.md#battery-led).

## Consommation du buzzer {#battery-buzzer}

Le programme mesure un témoin, buzzer muet, puis, pour 5 fréquences (de 200 à 4000 Hz) et 3 durées (200, 500 et 1000 ms), le courant moyen et l'écart au témoin (10 mesures, une toutes les 0,5 s, après 2 s de stabilisation). Pendant tout un essai, le buzzer joue des bips de la durée choisie, séparés d'autant de silence, et le programme mesure pendant que le son joue. Chaque résultat reste 2 s à l'écran et part sur la console. Un seul passage dure environ 2 min 45.

**Matériel** : une carte avec sa batterie.

<Blocs sample="activites/battery-buzzer" alt="Programme en blocs : deux fonctions, attendre qui répète pas fois une pause de 100 ms et, quand frequence est positive, allume le buzzer à la fréquence frequence ou l'éteint selon le temps écoulé compté dans compteur et la durée duree, et mesurer_moyenne qui règle frequence et duree, attend 2 secondes de bips, puis fait la moyenne de 10 mesures du courant de la batterie, changé de signe, à 0,5 seconde d'intervalle, et éteint le buzzer ; au démarrage, démarrer la jauge de batterie et, sans jauge, afficher BATTERIE et Pas de jauge puis attendre sans fin ; temoin reçoit la moyenne buzzer muet ; pour f dans la liste 200, 500, 1000, 2000, 4000 et pour d dans la liste 200, 500, 1000, courant reçoit la moyenne, écrire dans la console la fréquence, la durée, la consommation et l'écart au témoin, effacer l'écran, dessiner en sous-titre Fréq, Durée, Conso et Diff, actualiser l'écran, attendre 2 secondes, effacer l'écran, attendre 1 seconde" />

**Différences avec MicroPython** : le temps avance par pas de 100 ms comptés dans une variable, et le buzzer est allumé ou éteint d'après ce compteur, au lieu de lire l'horloge de la carte. Les quatre lignes de résultat s'écrivent d'un seul bloc **sous-titre**. Il n'y a pas de bloc pour couper le son à l'arrêt : après une interruption en plein essai, le buzzer peut rester allumé. Voir la [consommation du buzzer en MicroPython](../../micropython/activites/consommation.md#battery-buzzer).

## Consommation de l'écran {#battery-screen}

Le programme mesure le courant moyen avec l'écran vide (noir), avec un texte, puis tout blanc (10 mesures chacune, une par seconde, après 2 s de stabilisation). L'écran reste allumé dans les trois cas. La console écrit chaque moyenne, l'écran affiche les trois, puis la série recommence 15 s plus tard.

**Matériel** : une carte avec sa batterie. Sur l'écran OLED de la V1a et de la V1b, un pixel noir est éteint : l'écart entre vide et blanc est net. Sur l'écran rétroéclairé de la V1c, la couleur change peu la consommation.

<Blocs sample="activites/battery-screen" alt="Programme en blocs : une fonction mesurer_moyenne qui attend 2 secondes, puis fait la moyenne de 10 mesures du courant de la batterie, changé de signe, à 1 seconde d'intervalle ; au démarrage, démarrer la jauge de batterie et, sans jauge, afficher BATTERIE et Pas de jauge puis attendre sans fin ; répéter indéfiniment, effacer et actualiser l'écran, vide reçoit la moyenne et la console l'écrit, effacer l'écran, dessiner le texte Consommation: à un point fixe, actualiser l'écran, texte reçoit la moyenne et la console l'écrit, effacer l'écran en blanc, actualiser l'écran, plein reçoit la moyenne et la console l'écrit ; effacer l'écran, dessiner en sous-titre Moyennes:, pour 10 mesures, Vide, Texte et Plein avec les courants arrondis à 1 décimale en mA, actualiser l'écran, attendre 15 secondes" />

**Différences avec MicroPython** : le texte de la deuxième mesure est posé en un point fixe au lieu du centre, donc il n'est pas centré sur l'écran de la V1c. Les cinq lignes de bilan s'écrivent d'un seul bloc **sous-titre**. Voir la [consommation de l'écran en MicroPython](../../micropython/activites/consommation.md#battery-screen).

## Consommation du capteur de température et d'humidité {#battery-temp-humidity}

Le programme mesure le courant moyen (5 mesures, une toutes les 0,5 s) capteur au repos (OFF), puis en lisant la température (TEMP), l'humidité (HUM) et les deux (T+H), après 2 s de stabilisation. Pendant les séries TEMP, HUM et T+H, le capteur est lu en boucle, sans pause. L'écran affiche les moyennes et les dernières valeurs lues, la console les mêmes chiffres, puis la série recommence ; un tour dure environ 25 s.

**Matériel** : une carte avec sa batterie. Température et humidité viennent de la même puce : le WSEN-HIDS sur une V1a ou une V1b, le BME280 sur une V1c.

<Blocs sample="activites/battery-temp-humidity" alt="Programme en blocs : deux fonctions, attendre qui, pendant ms millisecondes comptées avec l'horloge de la carte, lit en boucle la température dans temp et l'humidité dans hum selon deux indicateurs, et mesurer_moyenne qui attend 2 secondes de lecture puis fait la moyenne de 5 mesures du courant de la batterie, changé de signe, à 0,5 seconde d'intervalle ; au démarrage, démarrer la jauge de batterie et, sans jauge, afficher BATTERIE et Pas de jauge puis attendre sans fin ; temp et hum valent nan ; répéter indéfiniment, repos reçoit la moyenne sans lecture, puis conso_temp avec la température, conso_hum avec l'humidité et conso_both avec les deux, chaque fois précédée d'une attente de 1 seconde et suivie d'une ligne écrite dans la console ; effacer l'écran, dessiner en sous-titre Consommation, OFF, TEMP, HUM et T+H avec les courants arrondis à 1 décimale en mA, puis T: et la température et H: et l'humidité, actualiser l'écran, attendre 5 secondes, effacer l'écran, attendre 1 seconde" />

**Différences avec MicroPython** : le temps se lit avec les blocs de temps de la carte, et les sept lignes de bilan s'écrivent d'un seul bloc **sous-titre**. La console écrit des nombres arrondis. Voir la [consommation du capteur de température et d'humidité en MicroPython](../../micropython/activites/consommation.md#battery-temp-humidity).

## Voir aussi

- La même activité [en MicroPython](../../micropython/activites/consommation.md), avec les mesures du capteur de distance et des connexions Bluetooth, et [en Arduino](../../arduino/activites/consommation.md).
- [Batterie](../capteurs/batterie.md) : les blocs de la jauge, un par un.
- [Bluetooth entre cartes](./bluetooth.md#battery-ble-mode) : la consommation de la radio, en blocs.
