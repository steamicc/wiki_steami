---
title: Un thérémine de lumière
sidebar_position: 4
description: 'La lumière choisit la note : une main au-dessus du capteur la fait descendre.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Un thérémine de lumière

Ce croquis demande une V1a ou une V1b.

**Ce qu'on observe** : le buzzer joue une note qui dépend de la lumière reçue par le capteur, comme un thérémine (un instrument dont on joue sans le toucher, en approchant la main). Plus le capteur reçoit de lumière, plus la note est aiguë : en approchant la main, on lui fait de l'ombre et la note descend. Le capteur complètement couvert, le buzzer se tait. La console écrit un titre, `Thérémine de lumière`, encadré de lignes de signes `=`, puis deux consignes, `Bouger la main au-dessus du capteur.` et `Le couvrir complètement coupe le son.`. Ensuite, au plus cinq fois par seconde, elle écrit la lumière et la note jouée, par exemple `Lumière : 312 | Fréquence : 330 Hz`, ou `Lumière : 20 | Muet` quand le buzzer se tait.

```cpp file=.external/arduino-steami-sample/examples/apds9960/light-theremin/light-theremin.ino

```

**Comment ça marche** : le programme demande le canal clair à `ambientLight()` toutes les 20 ms, et le transforme en note avec `lightToFrequency()` :

- en dessous de 45 (`MIN_LIGHT`), la note vaut `0` : le buzzer se tait ;
- de 45 à 569, la plage est découpée en 14 parts égales de 37 ou 38 unités, une par note, de 131 Hz à 784 Hz ;
- à partir de 570 (`MAX_LIGHT`), la note est la plus aiguë, 880 Hz.

Les notes ne sont pas des fréquences quelconques : elles viennent du tableau `PENTATONIC_NOTES`, une gamme pentatonique (do, ré, mi, sol, la) sur trois octaves, de 131 Hz à 880 Hz. Cette gamme n'a pas de demi-tons, ce qui évite les enchaînements dissonants. Les bornes 45 et 570 sont fixées dans le code : dans une pièce si éclairée que la valeur dépasse 570 sans la main, la note reste à 880 Hz tant que la main ne fait pas assez d'ombre ; dans une pièce si sombre que la valeur reste sous 45, le buzzer reste muet.

`setBuzzerFrequency()` ne touche au buzzer que quand la note change. `tone(BUZZER_PIN, frequency)`, sans durée, fait sonner le buzzer en continu jusqu'au changement suivant, et `noTone()` le coupe (voir [Jouer un son](/docs/software/arduino/apprendre/premiers-programmes/son)). Si une lecture échoue, le buzzer se tait aussi.

Le programme demande une valeur toutes les 20 ms, mais `ambientLight()` attend que le capteur ait une mesure prête. D'après la fiche technique, lire une valeur efface l'indicateur de mesure prête : chaque lecture attend donc la mesure suivante, et la boucle tourne en pratique au rythme des mesures, environ toutes les 103 ms. La note ne peut donc pas changer plus d'une dizaine de fois par seconde.

<EssayerExemple id="apds9960/light-theremin" source="sample" />
