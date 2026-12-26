---
title: Trouver pi au hasard
sidebar_position: 2
description: 'Lancer des points et compter ceux du disque.'
---

<!-- cspell:ignore activites projets -->

# Trouver pi au hasard

Trouver la valeur de pi en lançant des points au hasard. Cette idée étonnante s'appelle la méthode de Monte-Carlo.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le calcul dans la page.

## Essayer

[![Cent points tombent au hasard dans un carré qui contient un disque : 77 dans le disque, 23 dans les coins. Quatre fois 77 divisé par 100 donne 3,08, une valeur proche de pi](/img/diagrams/projet-pi.svg)](pathname:///img/diagrams/projet-pi.svg)

1. Démarrer le programme : les points tombent un peu partout dans le carré.
2. Suivre la valeur de pi en haut de l'écran. Au début, elle change beaucoup.
3. Attendre les 20 000 points : la valeur se stabilise près de 3,14.
4. Redémarrer la carte et comparer : le résultat n'est jamais tout à fait le même.

## À l'écran

<video src="/img/software/micropython/projets/pi-au-hasard-video.webm" poster="/img/software/micropython/projets/pi-au-hasard-video.webp" autoPlay loop muted playsInline width="360" style={{maxWidth: '100%', borderRadius: '50%'}} aria-label="Vidéo de la carte : les points jaunes et bleus remplissent le carré, et la valeur de pi s'approche de 3,14"></video>

Les points **jaunes** sont tombés dans le disque, les **bleus** dans les coins du carré. En haut, la valeur de pi trouvée ; en bas, le nombre de points lancés.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/pi-au-hasard/main.py simuler consigne="Regarder les points tomber : la valeur de pi se précise peu à peu."

```

## Comprendre le programme

- **D'où vient pi ?** Prendre un carré de côté 2 et le disque qui le remplit, de rayon 1. La surface du carré vaut 2 × 2 = 4. Celle du disque vaut pi × 1 × 1 = pi. Le disque occupe donc pi ÷ 4 du carré.
- **Pourquoi compter des points ?** Des points lancés au hasard se répartissent partout de la même façon. La part tombée dans le disque est donc proche de pi ÷ 4 : la multiplier par 4 donne pi.
- **Comment savoir si un point est dans le disque ?** Il y est quand `x × x + y × y` ne dépasse pas 1 : c'est le théorème de Pythagore.
- **Pourquoi est-ce si lent ?** Pour une décimale juste de plus, il faut environ cent fois plus de points.

**Défi** : arrêter le programme dès que pi arrondi vaut 3,14, et afficher le nombre de points. Est-ce une bonne façon de savoir si le calcul est précis ?

<details>
<summary>Une solution</summary>

Créer `valeur = 0` avant la boucle, puis changer sa condition :

```python norun
valeur = 0
while round(valeur, 2) != 3.14:
    ...
```

Une dernière ligne, après la boucle :

```python norun
print('3.14 après', points, 'points')
```

Relancer plusieurs fois : le nombre change beaucoup. Le programme peut tomber sur 3,14 par chance, avec peu de points. S'arrêter au moment qui arrange n'est pas une preuve de précision.

</details>

**Dossier** : <LienSample id="projets/pi-au-hasard" />.

**En Arduino** : [Trouver pi au hasard](/docs/software/arduino/projets/modeles/pi-au-hasard).

**Pour comprendre** : [Les formes](/docs/software/micropython/explorer/ecran/dessiner/formes).
