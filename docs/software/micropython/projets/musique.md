---
title: Musique et sons
sidebar_position: 3
description: 'Des projets musicaux en MicroPython pour la carte STeaMi.'
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore elif activites projets -->

# Musique et sons

Deux outils de musicien : un métronome qui donne la mesure et un accordeur qui écoute. Le bouton **Essayer sur la carte** lance un programme depuis le navigateur ; pour qu'il démarre seul, sur batterie, voir [Installer un programme sur la carte](./index.md#lancer-un-programme).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Un métronome {#metronome}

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

## Accordeur {#tuner}

`frequency()` enregistre 512 échantillons (32 ms) et trouve leur fréquence la plus forte. Le programme la convertit en la note la plus proche de la gamme tempérée (la 4 = A4 = 440 Hz) et en écart en cents (100 cents font un demi-ton).

**Matériel** : une carte, V1a, V1b ou V1c, et une source de son : siffler, chanter ou jouer une note près de la carte.

**Ce qu'on observe** : l'écran montre la note (`A4`, `C#5`…), la fréquence et l'écart en cents. La note est verte à moins de 5 cents de la hauteur exacte, jaune sinon. Sous 60 dB SPL (`MIN_DB`), la fréquence la plus forte d'un son faible n'est que du bruit : `frequency()` renvoie `nan` et l'écran montre « -- ». Le programme ignore aussi les fréquences sous 100 Hz (`MIN_HZ`, cases de 31 Hz trop larges pour lire juste une note plus grave : le mi grave de la guitare n'est pas affiché) et n'affiche une note que si deux mesures consécutives donnent la même : l'affichage a une mesure de retard (32 ms).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : ACCORDEUR en haut, la note C7 au centre, puis 2093.1 Hz et +0 cents en gris](/img/software/micropython/activites/tuner-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : ACCORDEUR en haut, la note C7 en vert au centre, puis 2093.1 Hz et +0 cents en gris](/img/software/micropython/activites/tuner-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/tuner/main.py

```

**Dossier** : <LienSample id="activites/tuner" />.

**En Arduino** : [Accordeur](../../arduino/projets/musique.md#tuner).

## Voir aussi

- La même page [en Arduino](../../arduino/projets/musique.md) et [en blocs](../../blocs/projets/musique.md).
