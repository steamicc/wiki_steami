---
title: Rattraper une erreur
sidebar_position: 15
description: "Continuer quand un texte n'est pas un nombre."
---

<!-- cspell:ignore bases celsius fahrenheit -->

# Rattraper une erreur

`int('douze')` n'a pas de réponse : Python lève une erreur `ValueError`, qui arrête le programme. `try` essaie une ligne, `except` dit quoi faire si l'erreur arrive, et la boucle continue avec le texte suivant.

```python file=.external/micropython-steami-sample/examples/bases/erreurs/main.py simuler consigne="Lire le texte affiché par le programme : deux textes sont ignorés, trois nombres sont ajoutés."

```

La console affiche :

```text
12 ajouté
douze n'est pas un nombre entier : ignoré
30 ajouté
4.5 n'est pas un nombre entier : ignoré
8 ajouté
Total : 50
```

![Cinq textes passent par int(). 12, 30 et 8 donnent un nombre, ajouté au total. douze et 4.5 lèvent une erreur ValueError : except les ignore et le total ne change pas. Total : 12, 12, 42, 42 puis 50.](/img/diagrams/bases-erreurs.svg)

Nommer l'erreur attendue est important. `except:` seul cacherait aussi les fautes du programme, et empêcherait de l'arrêter avec Ctrl-C.

**Défi** : accepter aussi les nombres à virgule. Le total doit alors donner 54.5.

<details>
<summary>Une solution</summary>

`float()` lit les nombres à virgule comme les entiers. Seul `douze` est encore ignoré :

```python norun
    try:
        nombre = float(texte)
    except ValueError:
        print(texte, "n'est pas un nombre : ignoré")
```

</details>

**Dossier** : <LienSample id="bases/erreurs" />.

**La suite** : [Mini-projet : rouge ou bleu ?](/docs/software/micropython/apprendre/bases/mini-projet)
