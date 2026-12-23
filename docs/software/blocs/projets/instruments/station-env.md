---
title: 'Une station climat'
sidebar_position: 7
description: 'Température, humidité et pression, avec un verdict de confort.'
---

# Une station climat

Fait-il bon dans la pièce ? La carte affiche ses trois mesures et un verdict : IDEAL, CHAUD, FROID ou OK. La jauge prend la couleur du verdict.

![Écran rond de la carte : CLIMAT, 22 C au centre d'une jauge verte, 50 % 1013 hPa et IDEAL](/img/software/blocs/ecrans/climat.webp)

<Blocs sample="steami-screen/station-env" alt="Programme en blocs : répéter indéfiniment : affecter à temperature, humidite et pression les mesures arrondies ; affecter à ideal vrai entre 18 et 26 °C, puis faux si l'humidité est hors de 40 à 60 % ; si la température dépasse 30 ou l'humidité 75, verdict CHAUD en rouge ; sinon si la température est sous 15 ou l'humidité sous 25, verdict FROID en bleu ; sinon si ideal, verdict IDEAL en vert ; sinon verdict OK en blanc ; écrire les mesures dans la console, dessiner et attendre 1 seconde ; définir dessiner : une jauge de 0 à 50, le titre, la température et deux lignes de sous-titre" />

Les conditions se lisent de haut en bas, et la carte s'arrête à la première vraie. L'ordre compte : une pièce à 22 °C, donc agréable, mais à 80 % d'humidité, donne CHAUD et non OK.

Dans le simulateur, déplacer les curseurs de température et d'humidité pour voir les quatre verdicts.

**Défi** : ne donner IDEAL que si la pression atteint 1000 hPa.

<details>
<summary>Une solution</summary>

Après le premier **si**, en ajouter un autre : si **pression < 1000**, affecter à `ideal` la valeur **faux**.

</details>

**Différence avec MicroPython** : le verdict du programme en texte dépend aussi de la pression. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/station-env).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/blocs/explorer/environnement/mesurer).
