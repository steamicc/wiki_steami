---
title: Un podomètre
sidebar_position: 1
description: "Compter ses pas avec l'accéléromètre."
---

<!-- cspell:ignore activites projets -->

# Un podomètre

Marcher avec la carte à la main ou dans une poche. L'arc avance vers l'objectif, et un visage content le fête. MENU remet à zéro. Dans le simulateur, **Secouer** fait un pas : attendre deux secondes entre deux secousses.

![Écran rond de la carte : 3 pas et le début d'un arc jaune](/img/software/micropython/projets/podometre.webp)

```python file=.external/micropython-steami-sample/examples/projets/podometre/main.py

```

À chaque pas, la force mesurée monte puis redescend. Le programme utilise **deux** seuils : un pas compte au-dessus de 1,25 g, et le suivant n'est possible qu'après un retour sous 1,1 g. Avec un seul seuil, une force qui tremble autour de lui compterait plusieurs pas.

**Défi** : afficher aussi la distance parcourue, avec des pas de 65 cm.

<details>
<summary>Une solution</summary>

Ajouter une constante, à mesurer sur sa propre marche :

```python norun
PAS_M = 0.65  # longueur d'un pas
```

Puis une ligne dans `afficher()` :

```python norun
        ecran.value(pas, unit='pas')
        ecran.subtitle(str(round(pas * PAS_M)) + ' m')
```

</details>

**Dossier** : <LienSample id="projets/podometre" />.

**En Arduino** : [Un podomètre](/docs/software/arduino/projets/instruments/podometre).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
