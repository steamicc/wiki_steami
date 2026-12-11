---
title: "Montre"
sidebar_position: 11
---

<!-- cspell:ignore ddap celsius minmax pullup -->

# Montre

<!-- ORIGINE steami-screen.md#screenwatch : `watch.py` -->
**Ce qu'on observe** : une montre à aiguilles. Le cadran gris foncé porte douze graduations, plus longues et gris clair à 12, 3, 6 et 9, et ces quatre chiffres en blanc. Les aiguilles des heures et des minutes sont gris clair, la trotteuse, plus fine, est grise. La montre indique l'heure de l'horloge interne de la carte, et l'image est refaite deux fois par seconde. Sur une V1a ou une V1b, la même montre s'affiche en niveaux de gris sur l'écran de 128 pixels.

Tant que l'horloge interne n'a pas été réglée, elle part de 0 h quand le firmware la démarre, à la mise sous tension de la carte : la montre indique alors le temps écoulé depuis ce démarrage, et non l'heure. La console ne reçoit que la ligne de la release : l'exemple n'utilise aucun capteur.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/watch.py

```

**Comment ça marche** : `RTC()` donne l'horloge temps réel du microcontrôleur, cadencée par le quartz de 32 kHz de la carte. `rtc.datetime()` renvoie `(année, mois, jour, jour de la semaine, heures, minutes, secondes, microsecondes)` : le programme n'en garde que les heures, les minutes et les secondes. Une fois réglée, l'horloge garde l'heure à travers un appui sur Reset et le redémarrage de MicroPython qui suit **Arrêter**. Pour la régler depuis l'ordinateur, `mpremote rtc --set` copie l'heure de l'ordinateur sur la carte ; le bouton **Essayer sur la carte**, lui, ne la règle pas (voir [Horloge temps réel (RTC)](../../../avance.md#horloge-temps-réel-rtc)).

`watch(h, m, s)` dessine le cadran et les trois aiguilles. L'aiguille des heures avance avec les minutes, et celle des minutes avec les secondes : à 10:30, l'aiguille des heures est à mi-chemin entre 10 et 11. Les heures de 0 à 23 de l'horloge donnent le même angle que leur heure sur 12. Un quatrième argument facultatif, `color=`, change la couleur des aiguilles des heures et des minutes, gris clair (`LIGHT`) par défaut.

L'exemple Arduino [ScreenWatch](../../../../arduino/exemples/steami-board/ecran/montre.md) dessine la même montre, mais part d'une heure écrite dans le programme, 10:10:30, et compte les secondes depuis le démarrage. Le programme de la section [Montre](../../../ecran/widgets/montre.md) de la page Écran fait de même en MicroPython.
