---
title: 'À plusieurs cartes'
sidebar_position: 6
description: "Quatre projets MicroPython à plusieurs cartes STeaMi reliées par radio : patate chaude, lucioles, alarme de porte et simulation d'épidémie."
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore rssi activite activites projets  -->

# À plusieurs cartes

Ces projets demandent au moins deux cartes, avec le **même programme** sur chacune et la [pile radio](../../preparer/pile-radio.md) installée. [Pierre, feuille, ciseaux](./jeux.md#pierre-feuille-ciseaux) se joue aussi à deux cartes.

Sans carte, ouvrir le même programme dans deux onglets de STeaMi Python : les cartes simulées s'entendent (voir [Avec un deuxième onglet](../outils/steami-python/simulateur/radio-bluetooth/deux-cartes.md#avec-un-deuxième-onglet)).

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

## Chasse au trésor chaud-froid {#ble-hot-cold}

Deux cartes avec le même programme. UP et DOWN choisissent TRÉSOR ou CHERCHEUR, RIGHT valide ; sans appui sur RIGHT, le choix affiché est validé au bout de 10 s (CHERCHEUR par défaut). LEFT revient au choix. Le trésor s'annonce comme la balise `Beacon_M1`. Le chercheur traduit son RSSI en zone de proximité, l'affiche et bipe de plus en plus vite :

- FROID (0 à 25) : visage triste, un bip lent toutes les 3 s (440 Hz) ;
- TIÈDE (25 à 50) : visage endormi, un bip toutes les 1,2 s (660 Hz) ;
- CHAUD (50 à 75) : visage content, deux bips toutes les 500 ms (880 Hz) ;
- BRÛLANT (75 à 100) : visage amoureux, trois bips rapides toutes les 150 ms (1200 Hz).

Le RSSI est lissé par une moyenne exponentielle, et une hystérésis évite de changer de zone sans cesse près d'un seuil. Le buzzer est piloté par `steami.tone()`, qui utilise un timer matériel : les bips ne bloquent ni le scan ni l'écran.

**Matériel** : deux cartes, V1a, V1b ou V1c, ou une carte et la balise `Beacon_M1` d'une autre activité.

**Ce qu'on observe** : le trésor affiche « TRÉSOR » et « À trouver ! ». Le chercheur affiche « CHERCHEUR », une jauge et un visage, et bipe ; tant qu'il n'entend pas le trésor, il affiche « RECHERCHE... » avec un visage surpris et bipe brièvement chaque seconde.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CHOIX MODE en haut, TRÉSOR et CHERCHEUR, sélectionné avec une flèche sur une barre grise, puis H/B:choix, D:OK et le compte à rebours 4s en gris](/img/software/micropython/activites/ble-hot-cold-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, TRÉSOR et CHERCHEUR, sélectionné avec une flèche sur une barre grise, puis H/B:choix, D:OK et le compte à rebours 5s en gris](/img/software/micropython/activites/ble-hot-cold-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-hot-cold/main.py

```

**Dossier** : <LienSample id="activites/ble-hot-cold" />.

**En Arduino** : [Chasse au trésor chaud-froid](../../arduino/projets/plusieurs.md#ble-hot-cold).

## Réseau de cartes qui partagent leur distance {#ble-steami-adv}

Chaque carte mesure une distance avec son capteur VL53L1X, l'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse, écoute les autres cartes STeaMi et affiche sa distance et celles des cartes entendues. Elle alterne écoute et annonce non connectable. La distance part en mm, dans des données fabricant de 2 octets (entier signé de 16 bits, petit-boutiste).

**Matériel** : deux cartes ou plus, V1a, V1b ou V1c. Le mode ÉMETTRE de la [Démo à menus](../apprendre/premiers-programmes.md#demo) parle le même format.

**Ce qu'on observe** : chaque carte affiche sa distance et celles des autres. La console suit les distances reçues, en mm. L'écran montre les quatre cartes entendues le plus récemment.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-2C72 en haut et, en dessous, Moi : 122](/img/software/micropython/activites/ble-steami-adv-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-37DE en haut et, en dessous, Moi : 114](/img/software/micropython/activites/ble-steami-adv-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-steami-adv/main.py

```

**Dossier** : <LienSample id="activites/ble-steami-adv" />.

**En Arduino** : [Réseau de cartes qui partagent leur distance](../../arduino/projets/plusieurs.md#ble-steami-adv).

## Relevé du RSSI dans une salle {#ble-room-mapper}

Une carte scanner et deux ou trois cartes balises, toutes avec le même programme. UP et DOWN parcourent le menu, RIGHT valide :

- BALISE : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ;
- SCANNER : la carte affiche le RSSI de chaque balise. En se déplaçant dans la salle, RIGHT enregistre un point, LEFT arrête.

Les mesures vont dans le fichier `RSSI_MAP.CSV` du disque USB **STeaMi** de la carte, au format `point_id,beacon_name,rssi`, une ligne par balise entendue (voir [Le fichier du disque USB](../explorer/fichiers/disque-usb.md)). Une balise muette depuis 3 s s'affiche « --- » et n'est pas enregistrée. Chaque entrée dans le mode SCANNER renomme le fichier, efface son contenu et écrit la ligne d'en-tête : le relevé précédent est perdu. Quand la flash contient déjà un fichier, le programme demande d'abord de le garder (CONSERVER, retour au menu) ou de l'effacer (EFFACER) : copier `RSSI_MAP.CSV` sur l'ordinateur avant de commencer un nouveau relevé.

**Matériel** : trois ou quatre cartes, V1a, V1b ou V1c. Les balises peuvent aussi venir d'autres activités ou de cartes en Arduino.

**Ce qu'on observe** : le scanner affiche une ligne par balise et le numéro du point ; chaque appui sur RIGHT confirme le point (« Point N OK »). Après LEFT, l'écran affiche « ENREGISTRÉ ! » et le nombre de points. Pour voir le fichier à jour sur l'ordinateur, débrancher puis rebrancher la carte.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CHOIX MODE en haut, SCANNER sélectionné avec une flèche sur une barre grise et BALISE, puis H/B : choix et D : OK en gris](/img/software/micropython/activites/ble-room-mapper-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, SCANNER sélectionné avec une flèche sur une barre grise et BALISE, puis HAUT/BAS : choix et DROITE : OK en gris](/img/software/micropython/activites/ble-room-mapper-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-room-mapper/main.py confirm="Efface le fichier du disque USB STeaMi (flash externe du DAPLink) et y écrit le relevé RSSI_MAP.CSV."

```

**Dossier** : <LienSample id="activites/ble-room-mapper" />.

**En Arduino** : [Relevé du RSSI dans une salle](../../arduino/projets/plusieurs.md#ble-room-mapper).

## Positionnement par trilatération {#ble-trilateration}

Trois cartes balises fixes et une carte mobile, toutes avec le même programme. UP et DOWN parcourent le menu, RIGHT valide :

- BALISE : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ;
- MOBILE : la carte écoute les trois balises, moyenne leur RSSI, le convertit en distance, calcule sa position et la dessine sur un plan.

La distance vient d'un modèle de propagation, d = 10 ^ ((RSSI_ref − RSSI) / (10 × n)), où RSSI_ref est le RSSI mesuré à 1 m et n un exposant de propagation. Les valeurs du programme et les positions des balises viennent de la salle où l'exemple a été écrit : les mesurer de nouveau avec la carte mobile elle-même. Un autre récepteur, comme un téléphone, ne donne pas le même RSSI.

**Matériel** : quatre cartes, V1a, V1b ou V1c, et un mètre pour placer les balises. Les balises peuvent aussi venir d'autres activités ou de cartes en Arduino.

**Ce qu'on observe** : la carte mobile affiche les balises, sa position et les distances.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CHOIX MODE en haut, MOBILE sélectionné avec une flèche sur une barre grise et BALISE, puis H/B : choix et D : OK en gris](/img/software/micropython/activites/ble-trilateration-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, MOBILE sélectionné avec une flèche sur une barre grise et BALISE, puis HAUT/BAS : choix et DROITE : OK en gris](/img/software/micropython/activites/ble-trilateration-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-trilateration/main.py

```

**Dossier** : <LienSample id="activites/ble-trilateration" />.

**Fiche d'activité** : la fiche pour la classe (objectifs, mise en place de la salle, étalonnage, déroulé de 2 h, notions mathématiques) est le fichier `fiche-activite.md` du <LienSample id="activites/ble-trilateration">dossier du programme</LienSample>.

**En Arduino** : [Positionnement par trilatération](../../arduino/projets/plusieurs.md#ble-trilateration).
