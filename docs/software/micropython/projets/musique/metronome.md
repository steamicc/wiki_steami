---
title: Un métronome
sidebar_position: 6
description: "Donner la mesure, au son et à l'écran."
---

<!-- cspell:ignore activites projets elif -->

# Un métronome

A lance et arrête le battement. Haut et bas changent le tempo de 1, droite et gauche de 10. B choisit 2, 3 ou 4 temps. Le premier temps est plus aigu.

![Écran rond de la carte : En marche, 120 bpm et quatre ronds, un par temps](/img/software/micropython/projets/metronome.webp)

```python file=.external/micropython-steami-sample/examples/projets/metronome/main.py

```

Le prochain battement se calcule à partir du **précédent** : `prochain + 60000 // tempo`. Compter depuis l'instant présent ajouterait à chaque fois le temps passé à dessiner, et le métronome ralentirait.

**Défi** : afficher le nom italien du tempo : Lento sous 60, Andante sous 108, Allegro sous 168, Presto au-delà.

<details>
<summary>Une solution</summary>

Une fonction qui renvoie un texte. `return` la termine : les `elif` sont inutiles.

```python norun
def nom_du_tempo():
    if tempo < 60:
        return 'Lento'
    if tempo < 108:
        return 'Andante'
    if tempo < 168:
        return 'Allegro'
    return 'Presto'
```

Puis changer le titre, dans `afficher()` :

```python norun
    ecran.title(nom_du_tempo())
```

Ces limites varient d'un métronome à l'autre.

</details>

**Dossier** : <LienSample id="projets/metronome" />.

**En Arduino** : [Un métronome](/docs/software/arduino/projets/musique/metronome).

**Pour comprendre** : [Buzzer](/docs/software/micropython/explorer/son/buzzer).
