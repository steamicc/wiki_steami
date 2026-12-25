---
title: Mesurer l'inclinaison
sidebar_position: 2
description: 'Savoir dans quel sens la carte est tenue, et biper quand elle est secouée.'
---

<!-- cspell:ignore accelerometre ecran Novmicro -->

# Mesurer l'inclinaison

Un téléphone tourne son écran quand on l'incline. Une manette réagit quand on la secoue. Un airbag se gonfle au moment du choc. Ces trois objets contiennent le même composant : un **accéléromètre**.

Celui de la STeaMi mesure les secousses, mais aussi la **pesanteur**, qui attire tout vers le sol. C'est elle qui indique dans quel sens la carte est tenue.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 30 minutes.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le programme sur une carte affichée dans la page.

## Le programme

L'écran montre l'orientation de la carte et trois mesures. Un bip retentit quand la carte est secouée.

```python file=.external/micropython-steami-sample/examples/inovmicro/i09-inclinaison/main.py simuler consigne="Faire glisser les deux inclinaisons, puis essayer Retourner et Secouer : l'orientation et les mesures changent."

```

**Dossier** : <LienSample id="inovmicro/i09-inclinaison" />.

<video src="/img/software/fiches/i09-inclinaison.webm" autoPlay loop muted playsInline style={{maxWidth: '280px', width: '100%'}} aria-label="Écran de la STeaMi V1c : le titre Inclinaison, l'orientation au centre, qui passe de SCREEN_UP à MOVING puis RIGHT_EDGE_DOWN, et les trois accélérations X, Y et Z en dessous"></video>

## Ce que mesure le capteur

L'accéléromètre mesure selon trois directions, les **axes** : X dans la longueur de la carte, Y dans sa largeur, Z entre l'écran et le dos. L'unité est le **g** : 1 g est l'effet de la pesanteur sur Terre.

![Six positions de la carte et la mesure qui domine : debout, x = −1 g ; tête en bas, x = +1 g ; sur le bord droit, y = +1 g ; sur le bord gauche, y = −1 g ; à plat, écran vers le haut, z = −1 g ; écran vers le bas, z = +1 g](/img/diagrams/axes-carte.svg)

- **À plat, écran vers le haut**, X et Y sont proches de 0 et Z vaut environ −1 g.
- **Penchée**, la pesanteur se partage entre les axes.
- **Secouée**, les valeurs montent d'un coup.

L'orientation s'écrit en anglais : `SCREEN_UP` (écran vers le haut), `SCREEN_DOWN` (écran vers le bas), ou le bord tourné vers le sol, comme `RIGHT_EDGE_DOWN` (bord droit en bas). `MOVING` s'affiche quand aucune direction ne domine : la carte est penchée ou en mouvement.

## Comment ça marche

- **La mesure** : `x, y, z = accelerometre.read()` range les trois valeurs dans trois variables d'un seul coup.
- **L'affichage** : `f'X:{x:+.2f}g'` écrit la valeur avec son signe et deux chiffres après la virgule. `ecran.subtitle()` accepte plusieurs lignes.
- **La force totale** : `accelerometre.strength()` combine les trois axes en un seul nombre. Immobile, la carte donne environ 1 g dans toutes les positions.
- **Le choc** : si cette force dépasse `SEUIL_CHOC`, soit 1,5 g, `tone()` lance un bip de 880 Hz pendant 80 millisecondes, sans arrêter le programme.
- **L'arrêt** : la partie `finally:` coupe le son quand le programme est interrompu.

La carte ne mesure qu'à chaque tour de boucle, soit moins de 5 fois par seconde. Un coup très bref peut donc tomber entre deux mesures : mieux vaut secouer que taper.

## À essayer

1. Poser la carte sur chacun de ses bords et noter le texte affiché.
2. Régler `SEUIL_CHOC` : plus près de 1, le bip part au moindre geste. À 3, il faut secouer fort.
3. Détecter une chute. Pendant une chute libre, la force totale tombe presque à 0 g. `accelerometre.is_falling(0.3)` vaut `True` sous 0,3 g. Réduire aussi la pause à 50 ms, et lâcher la carte de quelques centimètres au-dessus d'un coussin épais.

**Défi** : fabriquer un niveau à bulle. Une barre se remplit selon l'axe Y : à moitié quand la carte est à plat, davantage quand elle penche à droite, moins quand elle penche à gauche.

<details>
<summary>Une solution</summary>

Ajouter cette fonction avant `try:`. Elle change une valeur de −1 à +1 g en un nombre de 0 à 100 :

```python norun
def axe_vers_pourcent(valeur_g):
    valeur_bornee = max(-1.0, min(1.0, valeur_g))
    return int((valeur_bornee + 1.0) * 50)
```

Remplacer ensuite la boucle, à l'intérieur de `try:` :

```python norun
    while True:
        x, y, z = accelerometre.read()

        ecran.clear()
        ecran.title('Niveau')
        ecran.value(round(y, 2), unit='g')
        ecran.bar(axe_vers_pourcent(y), 100)
        ecran.show()

        sleep_ms(100)
```

</details>

La page [Mouvement](/docs/software/micropython/explorer/mouvement) présente aussi le gyroscope et la boussole.

## Pour comprendre

- [Accéléromètre](https://fr.wikipedia.org/wiki/Acc%C3%A9l%C3%A9rom%C3%A8tre) : comment une masse minuscule, gravée dans une puce, sent les mouvements.
- [Apesanteur](https://fr.wikipedia.org/wiki/Apesanteur) : pourquoi les astronautes flottent, comme la carte pendant sa chute.
- [Podomètre](https://fr.wikipedia.org/wiki/Podom%C3%A8tre) : compter les pas avec un accéléromètre.

_D'après la fiche [Mesurer l'inclinaison](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i09-inclinaison-accelerometre) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Collecter des données](/docs/software/micropython/apprendre/mesurer/collecter-donnees)
