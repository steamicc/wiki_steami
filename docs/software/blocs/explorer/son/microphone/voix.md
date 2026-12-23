---
title: 'Détecter une voix'
sidebar_position: 6
description: 'La LED verte s’allume quand quelqu’un parle.'
---

# Détecter une voix

Parler près de la carte allume la LED verte. La console écrit « Voix », puis la durée de la parole. Rester silencieux pendant la première seconde : la carte mesure le bruit de la pièce.

![La carte STeaMi dans le simulateur, sa LED allumée en vert](/img/software/blocs/ecrans/voix.webp)

<Blocs sample="imp34dt05/voice-activity-detector" alt="Programme en blocs : au démarrage, écrire Garder le silence, attendre 1 seconde et affecter à fond le niveau sonore ; répéter indéfiniment : affecter à niveau le niveau sonore et à maintenant le temps ; si niveau dépasse fond de 10 dB, ajouter 1 à serie, sinon remettre serie à 0, et rapprocher fond de niveau ; si serie vaut au moins 2, retenir le moment et, si parle est faux, allumer la LED verte et écrire Voix ; si parle est vrai et que 400 millisecondes ont passé, éteindre la LED et écrire la durée" />

Le programme ne compare pas le son à un niveau fixe, mais au bruit de **fond** de la pièce. `fond` suit lentement ce bruit : la carte s'habitue à un ventilateur.

Deux mesures fortes de suite sont nécessaires, et la LED attend 400 ms de calme avant de s'éteindre : elle ne clignote pas entre deux mots.

**Défi** : compter les prises de parole.

<details>
<summary>Une solution</summary>

Affecter 0 à `nombre` au démarrage. Quand la LED s'allume, ajouter 1 à `nombre` et l'écrire dans la console.

</details>

**Différence avec MicroPython** : le programme en texte reconnaît aussi l'allure d'une voix. Ici, un autre bruit prolongé allume la LED. Voir la page [en MicroPython](/docs/software/micropython/explorer/son/microphone/voix).
