---
title: 'Créer et animer'
sidebar_position: 3
description: 'Six projets animés en MicroPython pour la carte STeaMi : badge, bougie à souffler, métronome, respiration guidée, tortue qui dessine et tour de magie.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore projets elif -->

# Créer et animer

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
