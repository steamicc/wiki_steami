---
title: Un thérémine
sidebar_position: 4
description: 'Jouer de la musique sans toucher la carte.'
---

<!-- cspell:ignore frequence Novmicro -->

# Un thérémine

Le **thérémine** se joue sans le toucher : la position des mains dans l'air change le son. Le physicien russe Léon Thérémine l'a présenté en 1920. C'est l'un des premiers instruments de musique électroniques. Ici, le capteur de distance de la STeaMi repère la main, et le buzzer joue la note.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 30 minutes.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le thérémine dans la page.

## Le programme

La main devant la carte, entre 5 et 50 cm, fait sonner le buzzer. Plus elle s'éloigne, plus la note est aiguë. L'écran montre la distance.

```python file=.external/micropython-steami-sample/examples/inovmicro/i08-theremine-ecran/main.py simuler consigne="Activer le son, puis bouger le curseur Distance entre 50 et 500 mm : la note change."

```

**Dossier** : <LienSample id="inovmicro/i08-theremine-ecran" />.

<video src="/img/software/fiches/theremine-ecran.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo d'une STeaMi V1c. L'écran affiche Distance, puis 60, 200 et 450 mm avec une barre de plus en plus remplie, puis deux tirets et une barre vide quand la main sort de la plage de jeu.">
</video>

## Comment ça marche

Le capteur envoie une lumière infrarouge invisible et mesure le temps qu'elle met à revenir de la main. Il en déduit la distance.

- **Les réglages** : `DIST_MIN` et `DIST_MAX` limitent la zone de jeu, en millimètres. `FREQ_MIN` et `FREQ_MAX` donnent la note la plus grave et la plus aiguë. De 440 à 880 Hz, la fréquence double : c'est une octave.
- **`capteur.read()`** donne la distance en millimètres, ou `-1` si rien n'est devant la carte.
- **La fonction `map_val()`** change une distance en fréquence, en gardant les proportions. À 50 mm, elle donne 440 Hz ; à 500 mm, 880 Hz ; au milieu, à 275 mm, 660 Hz.
- **`tone(frequence)`**, sans durée, joue une note continue. Le `tone()` suivant change sa hauteur sans couper le son : la note glisse avec la main.
- **Hors de la zone**, `no_tone()` coupe le son, et l'écran affiche `--`.
- **L'écran** n'est redessiné que toutes les 100 ms (`AFFICHAGE_MS`). Dessiner prend du temps : le faire à chaque tour retarderait la note.
- **`finally:`** coupe le son quand le programme est interrompu.

## À essayer

1. Jouer sur trois octaves : `FREQ_MIN = 220` et `FREQ_MAX = 1760`. Les notes justes deviennent plus difficiles à viser.
2. Échanger les valeurs de `FREQ_MIN` et `FREQ_MAX` : la note devient plus aiguë quand la main s'approche.
3. Réduire la zone de jeu : `DIST_MAX = 300`.

**Défi** : ne jouer que les notes d'une gamme, comme un piano, au lieu de glisser de l'une à l'autre.

<details>
<summary>Une solution</summary>

Ranger les notes dans une liste, puis chercher la plus proche. À placer avant la boucle :

```python norun
# La majeur : La, Si, Do dièse, Ré, Mi, Fa dièse, Sol dièse, La
GAMME = [440, 494, 554, 587, 659, 740, 831, 880]


def note_proche(frequence):
    return min(GAMME, key=lambda note: abs(note - frequence))
```

`min()` cherche le plus petit écart : `key` lui dit quoi comparer. Puis changer l'appel de `tone()`, dans la boucle :

```python norun
            tone(note_proche(frequence))
```

</details>

## Pour comprendre

- [Thérémine](https://fr.wikipedia.org/wiki/Th%C3%A9r%C3%A9mine) : l'histoire de l'instrument et de son inventeur.
- [Clara Rockmore](https://fr.wikipedia.org/wiki/Clara_Rockmore) : la grande virtuose du thérémine.
- [Caméra temps de vol](https://fr.wikipedia.org/wiki/Cam%C3%A9ra_temps_de_vol) : mesurer une distance avec la lumière.
- [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer) : le capteur de la carte et son programme le plus court.

_D'après la fiche [Fabriquer un thérémine](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i08-theremine) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
