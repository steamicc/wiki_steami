---
title: 'À plusieurs cartes'
sidebar_position: 5
description: "Quatre projets MicroPython à plusieurs cartes STeaMi reliées par radio : patate chaude, lucioles, alarme de porte et simulation d'épidémie."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore projets  -->

# À plusieurs cartes

Ces projets demandent au moins deux cartes, avec le **même programme** sur chacune et la [pile radio](../../preparer/pile-radio.md) installée. [Pierre, feuille, ciseaux](./jeux.md#pierre-feuille-ciseaux) se joue aussi à deux cartes.

Sans carte, ouvrir le même programme dans deux onglets de STeaMi Python : les cartes simulées s'entendent (voir [Avec un deuxième onglet](../outils/steami-python/simulateur/radio-bluetooth.md#avec-un-deuxième-onglet)).

Chaque carte répète sans arrêt ce qu'elle sait, au lieu de l'envoyer une seule fois. Une annonce perdue n'a donc pas d'importance : la suivante dit la même chose.

<TOCInline toc={toc} />

## La patate chaude {#patate-chaude}

A lance la partie. La carte qui a la patate bipe de plus en plus vite : appuyer sur A pour la passer à une autre, prise au hasard. Celle qui la tient quand le temps est écoulé a perdu.

![Écran rond de la carte : un grand disque jaune, la patate, et A : passer !](/img/software/micropython/projets/patate-chaude.webp)

```python file=.external/micropython-steami-sample/examples/projets/patate-chaude/main.py

```

Chaque annonce ressemble à `7:BC46:12` : la septième passe, la patate chez BC46, encore 12 secondes. Une carte qui entend un numéro plus grand que le sien prend cette nouvelle et la répète.

**Défi** : à trois cartes ou plus, interdire de rendre la patate à celle qui vient de la donner.

<details>
<summary>Une solution</summary>

Retenir qui avait la patate avant chaque nouvelle. D'abord, au début du programme :

```python norun
precedent = ''  # la carte qui l'avait avant
```

Dans la boucle, juste avant de prendre la nouvelle :

```python norun
        precedent = porteur
        passe, porteur, reste = nouvelle
```

Enfin dans `donner()`, avant le tirage. `or autres` garde toutes les cartes si le tri n'en laisse aucune, à deux joueurs par exemple :

```python norun
    autres = [carte for carte in autres if carte != precedent] or autres
```

</details>

**Dossier** : <LienSample id="projets/patate-chaude" />.

## Des lucioles qui s'accordent {#lucioles}

Chaque carte brille toutes les trois secondes, en partant d'un moment différent. Peu à peu, les cartes voisines s'accordent, comme certaines lucioles, sans chef et sans horloge commune.

![Écran rond de la carte : une luciole au ventre jaune allumé et Voisines : 1](/img/software/micropython/projets/lucioles.webp)

```python file=.external/micropython-steami-sample/examples/projets/lucioles/main.py

```

Quand une voisine brille, la carte avance ou recule un peu son propre éclat, de 30 % de l'écart. `RETARD_MS` tient compte du temps que met l'annonce à arriver. L'accord n'est pas parfait : dans le simulateur, il reste souvent deux à trois dixièmes de seconde d'écart.

**Défi** : faire briller la LED en bleu tant que la carte n'a entendu aucune voisine.

<details>
<summary>Une solution</summary>

`comptes` range les voisines entendues. Un dictionnaire vide vaut faux dans une condition :

```python norun
        led.on(Led.GREEN if comptes else Led.BLUE)
```

</details>

**Dossier** : <LienSample id="projets/lucioles" />.

## Une alarme de porte {#alarme-porte}

Fixer une carte sur le cadre d'une porte, avec un aimant sur la porte juste en face. Porte fermée, y appuyer sur A. Garder l'autre avec soi et y appuyer sur B. Quand la porte s'ouvre, l'aimant s'éloigne et la seconde carte sonne. A arrête la sonnerie.

![Écran rond de la carte : Alarme, Ouverte en rouge et A : silence](/img/software/micropython/projets/alarme-porte.webp)

```python file=.external/micropython-steami-sample/examples/projets/alarme-porte/main.py

```

La première carte annonce `1` (ouverte) ou `0` (fermée), sans arrêt. La seconde distingue donc trois cas : ouverte, fermée, ou **plus rien**. Une alarme en panne ne doit pas passer pour une porte fermée. Si d'autres groupes font le même projet à côté, changer `NOM` sur ses deux cartes.

**Défi** : compter les ouvertures sur la carte que l'on garde.

<details>
<summary>Une solution</summary>

Dans `recevoir()`, créer le compteur avant la boucle :

```python norun
    sonne = False
    ouvertures = 0
```

Puis l'augmenter quand la porte s'ouvre :

```python norun
                ouvertures += 1
                print('Ouverte !', ouvertures, 'fois')
```

</details>

**Dossier** : <LienSample id="projets/alarme-porte" />.

## Simuler une épidémie par radio {#epidemie}

Chaque carte est une personne : verte si elle est saine, rouge si elle est malade, bleue si elle est guérie. A rend malade une première carte. Une carte saine proche d'une malade a une chance sur dix par seconde de l'attraper. B vaccine, MENU rend saine.

![Écran rond de la carte : un grand disque rouge, Malade, et le temps restant ; un petit point au-dessus pour la carte voisine](/img/software/micropython/projets/epidemie.webp)

```python file=.external/micropython-steami-sample/examples/projets/epidemie/main.py

```

La force du signal radio sert de distance : sous `SIGNAL_MIN`, la carte malade est jugée trop loin. C'est approximatif, car un corps ou un mur affaiblit aussi le signal. Les petits points du haut sont les cartes entendues. La console compte chaque sorte, et l'onglet [Courbes](../outils/steami-python/courbes.md) trace l'épidémie. Ce modèle ne reproduit aucune maladie réelle.

**Défi** : ajouter un masque, mis ou retiré avec le haut de la croix, qui divise le risque par deux.

<details>
<summary>Une solution</summary>

Créer la variable, à côté de `secondes = 0` :

```python norun
masque = False
```

Lire le bouton, avec les autres :

```python norun
    if boutons.was_pressed('UP'):
        masque = not masque
        print('Masque :', masque)
```

Calculer le risque chaque seconde, avant la boucle `for` :

```python norun
        risque = RISQUE / 2 if masque else RISQUE
```

Enfin, remplacer `random() < RISQUE` par `random() < risque`.

</details>

**Dossier** : <LienSample id="projets/epidemie" />.
