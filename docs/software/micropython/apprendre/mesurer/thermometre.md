---
title: Un thermomètre très lisible
sidebar_position: 1
description: 'La température avec une jauge, un grand nombre et un message de confort.'
---

<!-- cspell:ignore ecran Novmicro -->

# Un thermomètre très lisible

Un réfrigérateur arrête son moteur quand il fait assez froid, un four signale la fin du préchauffage, une station météo annonce 25 °C dans le jardin. Un **capteur de température** se cache dans chacun de ces objets.

La STeaMi en a un aussi. Il reste à rendre la mesure facile à lire : une jauge, un grand nombre et quelques mots.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 20 minutes.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le thermomètre sur une carte affichée dans la page. Un curseur y règle la température.

## Le programme

Deux fois par seconde environ, la carte mesure la température. Elle dessine une jauge de 0 à 50 °C, écrit la valeur au centre et un message de confort en bas.

```python file=.external/micropython-steami-sample/examples/inovmicro/i11-thermometre/main.py simuler consigne="Faire glisser Température : la jauge et le message changent."

```

**Dossier** : <LienSample id="inovmicro/i11-thermometre" />.

<video src="/img/software/fiches/i11-thermometre.webm" autoPlay loop muted playsInline style={{maxWidth: '280px', width: '100%'}} aria-label="Écran de la STeaMi V1c : la jauge et la température passent de 14 à 28 degrés, et le message de Trop froid à Un peu chaud"></video>

Pour voir la valeur monter sur une vraie carte, souffler doucement dessus ou poser un doigt sur le capteur. Dans le simulateur, faire glisser le curseur **Température**.

## Comment ça marche

- **Les réglages** : les bornes de la jauge et les seuils de confort sont écrits en haut du programme, pour les changer facilement.
- **La fonction `confort()`** reçoit une température et renvoie un message. Dès qu'une condition est vraie, `return` donne le message et la fonction s'arrête. Un nombre devient ainsi une information que tout le monde comprend.
- **La mesure** : `capteur.read()` donne la température en degrés Celsius.
- **Le dessin** : `ecran.gauge()` trace la jauge, `ecran.value()` écrit le nombre, `ecran.subtitle()` écrit le message. La jauge vient en premier pour rester derrière le texte. `ecran.show()` montre le tout.
- **L'arrondi** : `round(temperature, 1)` garde un seul chiffre après la virgule.
- **L'arrêt** : la partie `finally:` efface l'écran quand le programme est interrompu.

### Pourquoi la valeur est trop haute

Le capteur est soudé sur la carte, et l'électronique chauffe en fonctionnant. Il mesure donc la température **de la carte**, plus chaude que l'air. Sur la V1c, l'écart est d'environ 4,7 °C. Il change un peu d'une carte à l'autre. La carte simulée ne chauffe pas : elle affiche la température du curseur.

## À essayer

1. Changer les seuils pour un réfrigérateur : trop froid sous 2 °C, confortable jusqu'à 6 °C.
2. Resserrer la jauge, par exemple de 15 à 35 °C : elle bouge davantage.
3. Corriger l'écart. Laisser la carte allumée quelques minutes, puis lire un vrai thermomètre posé à côté. Ajouter la correction juste après `capteur.begin()` :

```python norun
# La carte affiche 28,7 °C, le thermomètre 24,0 °C
capteur.set_offset(24.0 - 28.7)
```

La page [Calibrer la température](/docs/software/micropython/parcours/calibrer/temperature) va plus loin.

**Défi** : montrer la température pendant 2 secondes, puis la pression de l'air pendant 2 secondes, et recommencer. La pression se situe en général entre 980 et 1040 hPa.

<details>
<summary>Une solution</summary>

Ajouter `Pressure` à la ligne `from steami import …`, puis préparer le baromètre avant `try:` :

```python norun
barometre = Pressure()
barometre.begin()
```

Remplacer ensuite la boucle, à l'intérieur de `try:` :

```python norun
    while True:
        temperature = capteur.read()
        ecran.clear()
        ecran.gauge(temperature, TEMP_MIN, TEMP_MAX)
        ecran.value(round(temperature, 1), unit='°C', label='Température')
        ecran.subtitle(confort(temperature))
        ecran.show()
        sleep_ms(2000)

        pression = barometre.read()
        ecran.clear()
        ecran.gauge(pression, 980, 1040)
        ecran.value(round(pression), unit='hPa', label='Pression')
        ecran.show()
        sleep_ms(2000)
```

</details>

La page [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer) présente les trois mesures.

## Pour comprendre

- [Température](https://fr.wikipedia.org/wiki/Temp%C3%A9rature) : ce que mesure un thermomètre, l'agitation des molécules.
- [Effet Joule](https://fr.wikipedia.org/wiki/Effet_Joule) : pourquoi un circuit électrique chauffe.
- [Pression atmosphérique](https://fr.wikipedia.org/wiki/Pression_atmosph%C3%A9rique) : son lien avec le temps qu'il fait.

_D'après la fiche [Afficher un thermomètre très lisible](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i11-thermometre-lisible) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Mesurer l'inclinaison](/docs/software/micropython/apprendre/mesurer/inclinaison)
