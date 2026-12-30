---
title: Des blocs au code
sidebar_position: 5
description: Lire le texte que donnent les blocs, MicroPython dans Vittascience ou JavaScript dans MakeCode, bloc par bloc, et passer à la programmation en texte.
---

<!-- cspell:ignore degres -->

import TOCInline from '@theme/TOCInline';

# Des blocs au code

Chaque programme en blocs existe aussi en texte : du MicroPython dans Vittascience, du JavaScript dans MakeCode. Le lire aide à passer des blocs au texte. Avec le MicroPython, on retrouve ses programmes dans les pages [MicroPython](../../micropython/index.md) du wiki.

Sur cette page, comme dans toute la section, les onglets **Blocs** et <Selon vittascience="MicroPython" makecode="JavaScript" /> au-dessus de chaque programme passent de l'un à l'autre. Le second montre le code que l'éditeur produit à partir de ces blocs.

<TOCInline toc={toc} />

## Lire le code produit

<Vittascience>

Le mode mixte (voir [Utiliser Vittascience](../outils/vittascience/modes.md)) montre aussi le code à côté des blocs.

</Vittascience>

<MakeCode>

Dans l'éditeur, le bouton **JavaScript**, en haut, remplace les blocs par le texte. Son menu propose aussi **Python** : c'est le même programme, avec les noms de MakeCode, et non ceux de MicroPython. Voir [Du bloc au JavaScript](../outils/makecode/javascript.md).

</MakeCode>

Voici le premier programme, qui affiche la température, à lire dans ses deux onglets :

<Blocs sample="carte/premier-programme" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Bonjour, afficher la valeur arrondie de la température avec 1 décimale en °C, écrire la température dans la console, attendre 1 seconde" />

<Vittascience>

Son code a trois parties :

1. **Les imports** : `from steami import Screen` charge la partie de la bibliothèque `steami` dont les blocs ont besoin, et `import utime` le module du temps, pour **attendre 1 seconde**.
2. **La préparation** : `steami_screen = Screen()` crée l'objet qui dessine, puis `steami_screen.begin()` allume l'écran. Le site ajoute ces lignes une seule fois, même si plusieurs blocs utilisent l'écran.
3. **Le programme** : les blocs de **Au démarrage** s'exécutent une fois, puis ceux de **Répéter indéfiniment** dans une boucle `while True:`. Ici, **Au démarrage** est vide : le code passe directement à la boucle.

Chaque bloc de la carte devient un appel de méthode : **[Écran] afficher le titre** devient `steami_screen.title(...)`, **[BME280] température** devient `steami_temperature.read()`. Les pages MicroPython décrivent ces méthodes : [`Screen`](../../micropython/explorer/ecran/index.md), [`Temperature`](../../micropython/explorer/environnement/index.md).

</Vittascience>

<MakeCode>

Son code est court, car MakeCode n'écrit ni import ni préparation :

- `forever(function () {` ouvre **répéter indéfiniment**, et `})` le ferme. Les lignes entre les deux recommencent sans fin.
- Chaque bloc de la carte devient un appel de fonction. Le mot avant le point est sa catégorie, le mot après est ce qu'elle fait : **afficher le titre** devient `screen.title("Bonjour")`, et **température (°C)** devient `sensors.temperature()`.
- Un bloc placé dans un autre s'écrit entre ses parenthèses : `Math.roundDecimals(sensors.temperature(), 1)` arrondit la température à une décimale.
- `pause(1000)` attend 1000 millisecondes.

Les blocs de **au démarrage** s'écrivent en dehors de `forever`, sans rien autour. Ici, il n'y en a pas.

</MakeCode>

## Bloc par bloc

<Vittascience>

Les blocs des catégories générales (boucles, logique, variables, texte) deviennent les mots du langage Python :

| Bloc                                       | Code MicroPython                        |
| ------------------------------------------ | --------------------------------------- |
| **Au démarrage**                           | les lignes avant la boucle              |
| **Répéter indéfiniment**                   | `while True:`                           |
| **attendre …** (secondes ou millisecondes) | `utime.sleep(…)` ou `utime.sleep_ms(…)` |
| **si … alors**, **sinon**                  | `if …:`, `else:`                        |
| **affecter à … la valeur …**               | `nom = …`                               |
| **nul**                                    | `None`                                  |
| **quitter la boucle**                      | `break`                                 |
| **créer le texte**                         | `'…' + str(…)`                          |
| **écrire dans la console**                 | `print(…)`                              |
| **définir … avec : …**, **retour**         | `def nom(…):`, `return …`               |

En Python, l'indentation, c'est-à-dire le décalage des lignes vers la droite, montre ce qui est à l'intérieur d'un bloc : les blocs emboîtés dans **si … alors** deviennent les lignes décalées sous le `if`.

</Vittascience>

<MakeCode>

Les blocs des catégories générales (boucles, logique, variables, texte) deviennent les mots du langage JavaScript :

| Bloc                          | Code JavaScript                     |
| ----------------------------- | ----------------------------------- |
| **au démarrage**              | les lignes en dehors de `forever`   |
| **répéter indéfiniment**      | `forever(function () { … })`        |
| **pause … ms**                | `pause(…)`                          |
| **si … alors**, **sinon**     | `if (…) { … } else { … }`           |
| **tant que … faire**          | `while (…) { … }`                   |
| **définir … à …**             | `nom = …`                           |
| **modifier … de 1**           | `nom += 1`                          |
| **et**, **ou**, **non**       | `&&`, `\|\|`, `!`                   |
| **concaténation**             | `"…" + …`                           |
| **envoyer le texte**          | `console.log(…)`                    |
| **fonction …**, **retourner** | `function nom(…) { … }`, `return …` |

En JavaScript, les accolades `{` et `}` montrent ce qui est à l'intérieur d'un bloc : les blocs emboîtés dans **si … alors** sont entre les accolades du `if`. Les lignes sont aussi décalées vers la droite, pour la lecture.

Au début du texte, `let` crée chaque variable et lui donne sa première valeur : `let compte = 0`. Les blocs n'en montrent rien quand cette valeur est 0, faux ou un texte vide.

</MakeCode>

### Si … sinon

<Blocs sample="io/lire-boutons" alt="Programme en blocs : répéter indéfiniment, si le bouton A est appuyé alors allumer la LED rouge sinon éteindre la LED rouge ; la même chose avec le bouton B et la LED verte, puis avec le bouton Menu et la LED bleue" />

<Vittascience>

Le bloc **si … alors … sinon** devient `if …:` suivi des lignes à exécuter quand la condition est vraie, puis `else:` suivi des autres. Les choix d'un menu deviennent des valeurs du code : le bouton **A** devient le texte `'A'`, la LED **rouge** devient la constante `Led.RED`.

</Vittascience>

<MakeCode>

Le bloc **si … alors … sinon** devient `if (…)` suivi des lignes à exécuter quand la condition est vraie, puis `else` suivi des autres. Les choix d'un menu deviennent des valeurs du code : le bouton **A** devient `BoardButton.A`, la LED **rouge** devient `LedColor.Red`, et ON devient `true`.

</MakeCode>

### Variable, nul et sortie de boucle

<Blocs sample="io/attendre-un-appui" alt="Programme en blocs : au démarrage, écrire Appuyer sur un bouton (MENU pour finir) dans la console ; répéter sans fin : attendre un appui pendant 10000 ms et garder le bouton dans nom, si personne n'a appuyé alors écrire Aucun appui depuis 10 s : fin et quitter la boucle, écrire Bouton suivi du nom dans la console, si nom = MENU alors quitter la boucle" />

<Vittascience>

- **affecter à nom la valeur …** devient `nom = ...` : la variable garde le nom du bouton appuyé.
- **nul** devient `None`, la valeur que donne **attendre un appui pendant … ms et renvoyer le bouton** quand le délai passe sans appui.
- **quitter la boucle** devient `break` : la boucle `while True:` s'arrête, et le programme avec elle.
- **créer le texte** colle les morceaux avec `+`. `str(nom)` transforme la valeur en texte avant de la coller.

</Vittascience>

<MakeCode>

- **définir nom à …** devient `nom = …` : la variable garde le bouton appuyé, sous la forme d'un numéro.
- **bouton appuyé avant 10000 ms** devient `buttons.pressedWithin(10000)`. Il donne 0 quand le délai passe sans appui, d'où le test `nom == 0`. En JavaScript, un seul `=` range une valeur, deux `==` comparent.
- **tant que vrai** devient `while (true)`, une boucle sans fin. **quitter la boucle** devient `break` : la boucle s'arrête, et le programme avec elle.
- **concaténation** colle les morceaux avec `+`. **nom de …** devient `buttons.buttonName(nom)` et donne le nom du bouton, prêt à être collé.

</MakeCode>

### Fonction et retour

<Blocs sample="boussole/inclinee" alt="Programme en blocs : une fonction degres qui écrit un cap arrondi suivi de °, ou nan ; au démarrage, écrire Boussole prête dans la console ; répéter indéfiniment, si le bouton Menu a été appuyé, écrire la consigne dans la console puis, si calibrer la boussole pendant 12 s sans enregistrer a réussi, écrire Calibration terminée, sinon écrire qu'un axe n'a pas assez tourné ; affecter à a_plat le cap, affecter à compense le cap corrigé de l'inclinaison, écrire à plat et compensé avec les deux caps dans la console, attendre 500 millisecondes" altMakecode="Programme en blocs : une fonction degres qui écrit un cap arrondi suivi de °, ou nan ; au démarrage, si la boussole est prête, écrire Boussole prête dans la console, sinon Pas de boussole et son état ; répéter indéfiniment, si le bouton Menu a été appuyé, écrire la consigne dans la console puis, si calibrer la boussole pendant 12 s sans enregistrer a réussi, écrire Calibration terminée, sinon écrire qu'un axe n'a pas assez tourné ; affecter à a_plat le cap, affecter à compense le cap corrigé de l'inclinaison, écrire à plat et compensé avec les deux caps dans la console, attendre 500 millisecondes" />

<Vittascience>

- Le bloc **définir** de la fonction `degres`, avec son paramètre `cap`, devient `def degres(cap):`, et le bloc **retour** devient `return`. Le programme appelle ensuite `degres(a_plat)` et `degres(compense)` : la même mise en forme sert pour les deux caps.
- Le bloc **test … si vrai … si faux** tient sur une ligne : `'nan' if cap != cap else ...`.
- `cap != cap` repère la valeur `nan` (« pas un nombre »), que donne la boussole quand il lui manque un capteur : c'est la seule valeur différente d'elle-même.
- La fonction est écrite avant la boucle, qui l'appelle.

</Vittascience>

<MakeCode>

- Le bloc **fonction degres**, avec son paramètre `cap`, devient `function degres(cap: number)`, et le bloc **retourner** devient `return`. `number` dit que le paramètre est un nombre. Le programme appelle ensuite `degres(a_plat)` et `degres(compense)` : la même mise en forme sert pour les deux caps.
- `cap != cap` repère la valeur `NaN` (« pas un nombre ») : c'est la seule valeur différente d'elle-même.
- `%` est le bloc **reste de … / …** : le reste de la division par 360 ramène le cap entre 0 et 359.
- La fonction est écrite avant la boucle, qui l'appelle.

</MakeCode>

## Du code aux blocs

<Vittascience>

En mode code, le texte se modifie à la main. Le site traduit alors le code en blocs : il y parvient pour le code qu'il sait produire, mais pas pour tout le Python. Une ligne sans bloc équivalent devient un bloc **Code non traduit**, qui garde la ligne telle quelle.

</Vittascience>

<MakeCode>

Le texte se modifie à la main, en JavaScript ou en Python. Le bouton **Blocs** le retraduit aussitôt. Une ligne sans bloc équivalent devient un bloc gris, qui la garde telle quelle.

</MakeCode>

Le lien **Ouvrir dans Vittascience** des pages MicroPython du wiki ouvre leur programme dans Vittascience, traduit en blocs de la même façon : voir [Ouvrir dans Vittascience](../../micropython/outils/vittascience/ouvrir-du-wiki.md).

## Écrire le programme à la main {#aller-plus-loin-en-micropython}

Le programme qui attend un appui existe aussi écrit à la main, dans [Attendre un appui](/docs/software/micropython/explorer/led-boutons/boutons/attendre) en MicroPython. Il fait la même chose, mais s'écrit un peu autrement que le code produit par les blocs :

```python file=.external/micropython-steami-sample/examples/io/attendre-un-appui/main.py

```

<Vittascience>

- Les objets portent un nom choisi (`boutons`) plutôt que le nom donné par le site (`steami_buttons`).
- `nom is None` est la façon habituelle en Python de tester **nul**.
- `print('Bouton', nom)` écrit plusieurs valeurs séparées par une espace, sans les coller avec `+` ni passer par `str()`.

</Vittascience>

Ce que les blocs ne font pas se programme en MicroPython, dans le mode code de Vittascience ou avec [mpremote](../../micropython/outils/mpremote/index.md) : les bus I2C et SPI, les timers et les interruptions, la mise en veille, plusieurs tâches à la fois. Voir [Mémoire, timers et veille](../../micropython/explorer/avance/index.md).

## Voir aussi

- [Bases de Python](../../micropython/apprendre/bases/index.md) : les mots du langage, une notion à la fois.
- [MicroPython](../../micropython/index.md) : la bibliothèque `steami` et ses pilotes.

**La suite** : [Réaliser un projet](/docs/software/blocs/projets), en blocs, ou les [Bases de Python](/docs/software/micropython/apprendre/bases) pour continuer en texte.
