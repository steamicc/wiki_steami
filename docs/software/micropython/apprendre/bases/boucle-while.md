---
title: La boucle while
sidebar_position: 7
description: 'Attendre une main devant la carte.'
---

<!-- cspell:ignore bases imbriquees -->

# La boucle while

Une boucle répète des lignes sans les recopier. `while` recommence **tant que** sa condition est vraie. La carte attend qu'une main s'approche à moins de 20 cm, puis sourit. Personne ne sait d'avance combien de tours il faudra.

![Écran rond de la carte : un visage souriant](/img/software/micropython/bases/boucle-while.webp)

```python file=.external/micropython-steami-sample/examples/bases/boucle-while/main.py simuler consigne="Faire glisser Distance sous 200 mm : la carte sourit."

```

`capteur.read()` est écrit deux fois : avant la boucle, pour la première question, et dans la boucle, pour les suivantes. Sans la seconde lecture, `distance` ne changerait jamais et la boucle serait sans fin. La distance vaut -1 quand rien n'est devant le capteur, d'où `distance < 0`.

**Défi** : sourire seulement si la main est entre 10 et 20 cm.

<details>
<summary>Une solution</summary>

Il suffit de changer un nombre. -1 est plus petit que 100 : la nouvelle condition couvre aussi le cas où rien n'est devant le capteur.

```python norun
while distance < 100 or distance > 200:
    sleep_ms(100)
    distance = capteur.read()
```

</details>

**Dossier** : <LienSample id="bases/boucle-while" />.

**La suite** : [Une boucle dans une boucle](/docs/software/micropython/apprendre/bases/boucles-imbriquees)
