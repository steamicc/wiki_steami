---
title: 'Objets et animations'
sidebar_position: 4
description: 'Six projets animés en MicroPython pour la carte STeaMi : badge, bougie à souffler, métronome, respiration guidée, tortue qui dessine et tour de magie.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore projets elif -->

# Objets et animations

Des programmes à personnaliser : un nom, un dessin, un rythme. Commencer par changer les constantes en haut du code.

<TOCInline toc={toc} />

## Un badge animé {#badge}

Écrire son nom à la place de `'Camille'`, huit lettres au plus. A change la couleur, B ajoute un visage. Posée écran vers le bas, la carte efface son dessin.

![Écran rond de la carte : Camille en jaune, entouré de douze points dont trois allumés](/img/software/micropython/projets/badge.webp)

```python file=.external/micropython-steami-sample/examples/projets/badge/main.py

```

Trois points sur douze sont allumés, ceux dont le numéro donne 0 dans `(i - image) % 4`. `image` augmente à chaque tour de boucle : les points semblent tourner. Leurs places sont calculées une seule fois, au début, car cosinus et sinus prennent du temps.

**Défi** : ajouter sa classe ou son métier sous le nom.

<details>
<summary>Une solution</summary>

Une ligne suffit, à côté de celle qui écrit le nom :

```python norun
            ecran.text(NOM, color=couleur, scale=2)
            ecran.subtitle('4e B')
```

</details>

**Dossier** : <LienSample id="projets/badge" />.

## Une bougie à souffler {#bougie}

Souffler sur la carte éteint la flamme, et un filet de fumée monte. A la rallume.

![Écran rond de la carte : une bougie blanche et sa flamme rouge et jaune](/img/software/micropython/projets/bougie.webp)

```python file=.external/micropython-steami-sample/examples/projets/bougie/main.py

```

Le microphone entend le souffle comme un bruit fort. Un claquement de mains est fort aussi, mais bref : la flamme ne s'éteint que si le bruit dépasse `SEUIL_DB` pendant quatre images de suite. Si le bruit de la pièce suffit à l'éteindre, augmenter ce seuil.

**Défi** : fabriquer une bougie farceuse, qui se rallume toute seule au bout de quelques secondes.

<details>
<summary>Une solution</summary>

`etape` compte déjà les images depuis l'extinction :

```python norun
        if boutons.was_pressed('A') or etape > 40:
            allumee = True
            images_fortes = 0
            print('Allumée')
```

</details>

**Dossier** : <LienSample id="projets/bougie" />.

## Une respiration guidée {#respiration}

Inspirer pendant que le cercle grandit, bloquer, souffler pendant qu'il rétrécit. A met en pause.

![Écran rond de la carte : Inspire, écrit dans un disque bleu](/img/software/micropython/projets/respiration.webp)

```python file=.external/micropython-steami-sample/examples/projets/respiration/main.py

```

La taille dépend de la **part** du temps écoulé, un nombre entre 0 et 1. Que la carte dessine vite ou lentement, l'étape dure toujours le même temps.

**Défi** : s'arrêter après cinq respirations, avec un message.

<details>
<summary>Une solution</summary>

Remplacer `while True:`, la boucle sans fin, par une boucle qui compte :

```python norun
while compte < 5:
    ...
```

Puis ajouter cette ligne tout à la fin, sans décalage. Elle s'exécute quand la boucle est finie :

```python norun
dessiner('Bravo', 1)
```

</details>

**Dossier** : <LienSample id="projets/respiration" />.

## Une tortue qui dessine {#tortue}

Une tortue avance et tourne en laissant un trait, comme dans le langage Logo ou le module `turtle` de Python. A passe au dessin suivant : un carré, une étoile, une spirale, une rosace.

![Écran rond de la carte : une rosace de carrés rouges et bleus](/img/software/micropython/projets/tortue.webp)

```python file=.external/micropython-steami-sample/examples/projets/tortue/main.py

```

La classe `Tortue` range ensemble une position, une direction et les ordres qui les changent. Chaque ordre part de là où le précédent s'est arrêté. Pour l'étoile, la tortue tourne de 144 degrés, cinq fois : 720 degrés, soit deux tours complets.

**Défi** : dessiner une maison, un carré surmonté d'un triangle.

<details>
<summary>Une solution</summary>

Après le carré, la tortue est revenue à son départ, tournée vers la droite. Il reste le toit :

```python norun
def maison(tortue):
    tortue.aller(33, 44)
    for _ in range(4):
        tortue.avancer(34)
        tortue.tourner(90)
    tortue.tourner(-60)
    tortue.avancer(34)
    tortue.tourner(120)
    tortue.avancer(34)
```

Ajouter enfin `('Maison', maison)` au début de la liste `DESSINS`.

</details>

**Dossier** : <LienSample id="projets/tortue" />.

## Un tour de magie {#tour-de-magie}

Un camarade passe la main au-dessus du chapeau : rien. Le magicien passe la sienne, un petit aimant caché entre les doigts : un visage sort du chapeau. Garder l'aimant loin des cartes bancaires.

![Écran rond de la carte : un visage jaune souriant sort d'un chapeau gris au ruban rouge](/img/software/micropython/projets/tour-de-magie.webp)

```python file=.external/micropython-steami-sample/examples/projets/tour-de-magie/main.py

```

La Terre a son propre champ magnétique, et un meuble en fer le change. Le programme mesure donc le champ **sans** aimant au démarrage, `repos`, puis surveille l'écart. Lancer le programme avant de sortir l'aimant.

**Défi** : inverser le tour : le visage est là au départ, et l'aimant le fait disparaître.

<details>
<summary>Une solution</summary>

Échanger les deux cas, en déplaçant `not` :

```python norun
    if not aimant and not sorti:
        ...
```

et, plus bas, `elif sorti and aimant:`.

</details>

**Dossier** : <LienSample id="projets/tour-de-magie" />.

## Interrupteur à claquement {#clap-led}

Chaque claquement de mains allume ou éteint la LED bleue. Le microphone mesure le son sur des fenêtres courtes de 10 ms : un claquement, son fort de quelques millisecondes, ressort du bruit de fond. Une fenêtre plus forte que 80 dB SPL (`CLAP_DB`, testé avec `is_loud()`) compte comme un claquement. Ensuite, le programme ignore le son pendant 300 ms (`HOLD_OFF_MS`), pour que l'écho du même claquement ne compte pas deux fois.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : un claquement de mains près de la carte allume la LED bleue, le suivant l'éteint. L'écran montre ON ou OFF et le nombre de claquements. Dans une pièce bruyante, monter `CLAP_DB` ; pour un claquement lointain, le baisser.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CLAQUEMENTS en haut, OFF en grands caractères gris, puis Nombre : 0 et Applaudir en gris](/img/software/micropython/activites/clap-led-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CLAQUEMENTS en haut, OFF en grands caractères gris, puis Nombre : 0 et Taper des mains en gris](/img/software/micropython/activites/clap-led-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/clap-led/main.py

```

**Dossier** : <LienSample id="activites/clap-led" />.

**En Arduino** : [Interrupteur à claquement](../../arduino/projets/objets.md#clap-led).
