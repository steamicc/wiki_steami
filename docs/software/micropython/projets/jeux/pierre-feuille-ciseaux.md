---
title: Pierre, feuille, ciseaux
sidebar_position: 2
description: 'Jouer contre la carte, ou à deux cartes par radio.'
---

<!-- cspell:ignore activites projets -->

# Pierre, feuille, ciseaux

Choisir avec la croix : gauche pour pierre, haut pour feuille, droite pour ciseaux. Une victoire donne un point, et la partie continue jusqu'à l'arrêt du programme. La carte joue au hasard. Avec deux cartes et ce même programme, MENU sur chacune fait jouer l'une contre l'autre par radio, si la [pile radio](/docs/software/preparer/pile-radio) est installée.

![Écran rond de la carte : Pierre à gauche, Feuille en haut, Ciseaux à droite et le score 0 - 0](/img/software/micropython/projets/pierre-feuille-ciseaux.webp)

```python file=.external/micropython-steami-sample/examples/projets/pierre-feuille-ciseaux/main.py

```

Les choix ont un numéro : 0 pour pierre, 1 pour feuille, 2 pour ciseaux. Chacun bat le précédent, et pierre bat ciseaux. Le reste de `(mon_choix - son_choix) % 3` suffit donc : 0 égalité, 1 gagné, 2 perdu.

**Défi** : terminer la partie dès qu'un joueur a 5 points, puis en recommencer une.

<details>
<summary>Une solution</summary>

Après chaque manche, regarder le plus grand des deux scores :

```python norun
            manche += 1
            if max(mes_points, ses_points) == 5:
                print('Partie finie :', mes_points, 'à', ses_points)
                mes_points = ses_points = 0
```

</details>

**Dossier** : <LienSample id="projets/pierre-feuille-ciseaux" />.

**En Arduino** : [Pierre, feuille, ciseaux](/docs/software/arduino/projets/jeux/pierre-feuille-ciseaux).

**Pour comprendre** : [Messages radio](/docs/software/micropython/explorer/radio/messages-radio).
