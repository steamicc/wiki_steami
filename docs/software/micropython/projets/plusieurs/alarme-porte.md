---
title: Une alarme de porte
sidebar_position: 3
description: 'Une carte sur la porte, une autre qui prévient.'
---

<!-- cspell:ignore activites projets -->

# Une alarme de porte

Deux cartes surveillent une porte. Fixer la première sur le cadre d'une porte, avec un aimant sur la porte juste en face. Y appuyer sur A, puis suivre l'écran : ouvrir la porte et appuyer sur A, la fermer et appuyer sur A. La carte ne doit plus bouger ensuite. Garder la seconde avec soi et y appuyer sur B. Quand la porte s'ouvre, l'aimant s'éloigne et la carte gardée sonne. A arrête la sonnerie.

**Matériel** : un aimant et deux cartes, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune. Sans carte, l'ouvrir dans deux onglets de STeaMi Python (voir [À plusieurs cartes](/docs/software/micropython/projets/plusieurs)). Le curseur **Aimant** ferme la porte quand il est au maximum.

![Écran rond de la carte : Alarme, Ouverte en rouge et A : silence](/img/software/micropython/projets/alarme-porte.webp)

```python file=.external/micropython-steami-sample/examples/projets/alarme-porte/main.py

```

La première carte retient le champ magnétique porte **ouverte**, sur les trois axes. Ensuite, la porte est fermée quand ce champ a beaucoup changé, quel que soit le sens de l'aimant, et ouverte quand il est presque revenu. Il y a donc **deux limites**, 700 et 350 microteslas : entre les deux, l'état ne change pas, et l'alarme n'hésite pas.

La force seule ne suffirait pas : selon sa place, un aimant l'augmente ou la diminue.

Elle annonce `1` (ouverte) ou `0` (fermée), sans arrêt. La seconde distingue donc trois cas : ouverte, fermée, ou **plus rien**. Une alarme en panne ne doit pas passer pour une porte fermée. Si d'autres groupes font le même projet à côté, changer `NOM` sur ses deux cartes.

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

**En Arduino** : [Une alarme de porte](/docs/software/arduino/projets/plusieurs/alarme-porte).

**Pour comprendre** : [Le champ magnétique](/docs/software/micropython/explorer/mouvement/boussole/champ-magnetique) et [Messages radio](/docs/software/micropython/explorer/radio/messages-radio).
