---
title: Exemples VL53L1X
sidebar_label: VL53L1X (distance)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore proximite Proximité  frequence -->

# Exemples VL53L1X : capteur de distance

Le VL53L1X mesure la distance de ce qui se trouve devant lui par **temps de vol** (_time of flight_, ToF) : il envoie de brèves impulsions de lumière infrarouge invisible et chronomètre le temps qu'elles mettent à revenir après s'être réfléchies sur l'objet. La lumière parcourt 30 cm par nanoseconde : pour un objet à 15 cm, l'aller-retour dure une nanoseconde. Le capteur fait ce calcul lui-même et donne directement une distance en millimètres.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Sa portée va jusqu'à 4 m dans de bonnes conditions. Elle diminue avec un objet sombre ou en plein soleil (le soleil contient aussi de l'infrarouge), mais la distance mesurée dépend peu de la couleur de l'objet. Le capteur ne vise pas un point : il voit un cône d'environ 27°, et la distance donnée est celle de ce qui occupe ce cône. Ses caractéristiques, sa fiche technique et son schéma sont sur la page [Capteur de distance VL53L1X](/docs/hardware/main-components/sensors/vl53l1x).

Le VL53L1X est monté sur la **V1c** comme sur les **V1a et V1b** (voir [Révisions de la carte](/docs/hardware/revisions)) : les six exemples de cette page marchent sur toutes les cartes. Il se trouve sur la face avant, sur le bord de la partie ronde, juste à droite de l'écran : c'est le petit boîtier à deux fenêtres marqué U11, l'une pour l'émetteur, l'autre pour le récepteur. À travers une webcam, on voit son émetteur infrarouge briller pendant les mesures, alors qu'il reste invisible à l'œil nu.

Cette page présente deux familles d'exemples. `distance.py`, `object_counter.py` et `gesture_detection.py` sont ceux de la bibliothèque micropython-steami-lib, dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/vl53l1x/examples`}><code>lib/vl53l1x/examples</code></a> ; ils écrivent leurs messages en anglais. `proximity_alert.py`, `parking_sensor.py` et `radar_screen.py` sont des programmes du dépôt d'exemples [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), chacun dans son dossier, que le lien **Dossier** sous son code ouvre (les dossiers portent les mêmes noms avec des tirets, par exemple `parking-sensor`) ; ils écrivent leurs messages en français. Seul [`radar_screen.py`](#radarscreen) utilise l'écran ; les autres n'y touchent pas : il garde l'image laissée par le programme précédent, ce n'est pas une panne. La page [Distance](../../explorer/distance.md) donne la façon la plus simple de lire la distance, avec la classe `Distance` de la couche `steami`, que `proximity_alert.py` et `radar_screen.py` utilisent ; les autres exemples utilisent directement le driver du composant.

Chaque exemple a un bouton **Essayer sur la carte** (voir [Premier essai pas à pas](../../demarrer/premier-essai.md)). Aucun ne modifie la carte. Aucun ne s'arrête de lui-même, sauf quand le capteur ne répond pas, sur une erreur ou, pour `object_counter.py`, quand la calibration échoue : ils tournent jusqu'à un clic sur **Arrêter**. Ce bouton interrompt le programme comme un Ctrl-C, par une exception `KeyboardInterrupt` : les exemples qui ont un bloc `finally` y coupent d'abord le buzzer, éteignent la LED ou effacent l'écran. Le capteur, lui, continue de mesurer tout seul : le redémarrage de MicroPython qui suit ne le touche pas, et c'est la création du driver, au lancement suivant, qui le redémarre.

## Le driver en bref

Les six exemples suivent le même schéma et n'utilisent que quelques fonctions du driver `VL53L1X` :

- `VL53L1X(I2C("I2CINT"))` (`VL53L1X(Steami.i2c())` dans `parking_sensor.py`) crée le driver sur le [bus I²C interne](../../explorer/broches/i2c.md#bus-interne-i2c1) de la carte, où le capteur répond à l'adresse `0x29`. La création redémarre le capteur, vérifie qu'il répond avec son identifiant (`0xEACC`), puis lui envoie la configuration par défaut fournie par STMicroelectronics : mode longue distance et toute la surface du récepteur. Cette configuration se termine par l'ordre de démarrer les mesures. La création dure environ 0,3 s ; une fois le driver créé, le capteur mesure déjà. Si le capteur ne répond pas, la création lève une `OSError` ; s'il répond avec un autre identifiant, une `OSError` aussi, avec le message `VL53L1X not found: wrong model ID, check wiring`. `parking_sensor.py`, `object_counter.py` et `gesture_detection.py` l'interceptent et écrivent un message d'absence (`VL53L1X absent. Vérifier le bus I2C interne.` pour `parking_sensor.py`, `VL53L1X not detected. Check the internal I2C bus.` pour les deux autres) puis s'arrêtent ; `proximity_alert.py` et `radar_screen.py` passent par `Distance.begin()` et écrivent `VL53L1X absent :` suivi de la raison ; `distance.py` s'arrête sur l'erreur.
- `start_ranging()` demande des mesures en continu. Juste après la création, il ne change rien, puisque le capteur mesure déjà : il rend ce démarrage explicite dans le programme, et sert surtout à relancer les mesures après un `stop_ranging()`. Le capteur mesure ensuite tout seul, à son propre rythme : environ cinq mesures par seconde avec cette configuration.
- `data_ready()` demande au capteur si une nouvelle mesure est prête depuis la dernière lecture.
- `distance_mm()` lit la dernière mesure, en millimètres, puis l'acquitte : `data_ready()` reste faux jusqu'à la mesure suivante. Si aucune mesure n'est prête, la fonction relance d'abord les mesures, comme `start_ranging()`, puis en attend une, jusqu'à une seconde environ. Si rien n'arrive, elle ne renvoie pas de valeur : elle lève une `OSError`, avec le message `VL53L1X data ready timeout`. `read()` fait exactement la même chose que `distance_mm()`.

Le driver propose aussi `stop_ranging()`, `device_id()`, `reset()`, `power_off()` et `power_on()`, que les exemples n'utilisent pas.

Avec chaque distance, le capteur fournit un état de la mesure, qui dit si elle est valable. `distance_mm()` lit cet état avec la distance et renvoie `0` quand la mesure n'est pas valable, par exemple quand rien n'est à portée ou que le signal renvoyé est trop faible. `range_status()` donne l'état de la dernière mesure, numéroté comme dans le driver de STMicroelectronics : `0` pour une mesure valable, `1` quand l'incertitude estimée de la mesure est trop grande, `2` quand le signal renvoyé est trop faible, `7` quand la cible est trop loin pour que la distance soit certaine, `255` avant toute mesure ou quand l'attente expire (`distance_mm()` lève alors une `OSError`). Les exemples traitent tout `0` comme une absence de mesure, et `read()` de la classe `Distance` le renvoie sous la forme −1.

Une limite du driver compte aussi pour comprendre les exemples : il ne permet pas de changer le mode de distance, la durée de chaque mesure ni la partie du récepteur utilisée, et garde les réglages de la configuration par défaut.

Le capteur signale aussi chaque nouvelle mesure sur une ligne d'interruption reliée au microcontrôleur (broche PB12). Le driver ne s'en sert pas : `data_ready()` lit l'état de cette ligne dans un registre du capteur, par le bus I²C.

## `distance.py` {#basicdistance}

**Ce qu'on observe** : la console écrit la distance à chaque nouvelle mesure, plusieurs fois par seconde, par exemple `range: 182 mm`. Quand la main s'approche puis s'éloigne du capteur, la valeur suit. Si rien n'est à portée, la mesure n'est pas valable et la console écrit `range: 0 mm`.

```python file=.external/micropython-steami-lib/lib/vl53l1x/examples/distance.py

```

**Comment ça marche** : c'est le plus court des six exemples, l'équivalent du croquis Arduino [BasicDistance](../../../arduino/reference/exemples/vl53l1x.md#basicdistance), mais sans le test `data_ready()`. La variable `distance` désigne ici le driver, pas une distance. Dans la boucle, `read()` trouve presque toujours la mesure précédente déjà lue et acquittée : il relance les mesures et attend la suivante. Le programme passe donc l'essentiel de son temps dans cette attente, à l'intérieur du driver, et chaque ligne affichée est une nouvelle mesure. Ce n'est pas gênant ici, puisque le programme n'a rien d'autre à faire ; les exemples suivants testent `data_ready()` pour rester libres entre deux mesures.

Le programme n'intercepte aucune erreur : un capteur absent, ou une mesure qui n'arrive pas dans la seconde, l'arrête sur une `OSError`.

## `proximity_alert.py` {#proximityalarm}

**Ce qu'on observe** : la console affiche les distances mesurées, par exemple `Distance : 182 mm`. Quand la main s'approche à moins de 20 cm du capteur, le buzzer sonne en continu, et le son devient plus aigu à mesure que la main se rapproche. Il se tait dès qu'elle repasse au-delà de 20 cm.

```python file=.external/micropython-steami-sample/examples/vl53l1x/proximity-alert/main.py

```

**Dossier** : <LienSample id="vl53l1x/proximity-alert" />.

**Comment ça marche** : l'idée est celle du croquis Arduino [ProximityAlarm](../../../arduino/reference/exemples/vl53l1x.md#proximityalarm), une alarme qui sonne quand un objet est proche, mais les deux programmes diffèrent. ProximityAlarm sonne à une seule fréquence, à 30 mm ou moins ; `proximity_alert.py` sonne dès que la distance est inférieure à 200 mm (`SEUIL_MM`), et change de fréquence avec la distance.

La fréquence vaut `1500 - 5 × mesure` hertz : 1500 Hz contre le capteur, 1000 Hz à 100 mm, 505 Hz à 199 mm. `max(500, min(1500, frequence))` la garde entre 500 et 1500 Hz. `tone(frequence)`, sans durée, fait sonner le buzzer jusqu'au `tone()` ou au `no_tone()` suivant (voir [Buzzer](../../explorer/son/buzzer.md)) : chaque mesure change la fréquence, sans interrompre le son.

Le programme lit avec `read()` de la classe `Distance`, qui ne laisse pas tester `data_ready()` : chaque tour de boucle attend une nouvelle mesure. `Distance.read()` renvoie −1 quand le capteur ne voit rien (mesure de 0) : le test `0 < mesure < SEUIL_MM` laisse alors le buzzer muet. Il n'intercepte que `KeyboardInterrupt`, c'est-à-dire le clic sur **Arrêter** : le bloc `finally` coupe alors le buzzer. Une `OSError`, capteur absent ou mesure qui n'arrive pas, arrête aussi le programme, sur un message d'erreur.

Attention aux distances extrêmes : ST ne garantit ses mesures qu'à partir de 4 cm environ.

## `parking_sensor.py` {#parkingsensor}

**Ce qu'on observe** : la console écrit `VL53L1X : radar de recul`, puis chaque distance mesurée, sous la forme `Distance : 87 mm`. Quand la main est à 20 cm ou moins du capteur, le buzzer bipe, de plus en plus vite à mesure que la main se rapproche, comme le radar de recul d'une voiture. Au-delà, il se tait.

```python file=.external/micropython-steami-sample/examples/vl53l1x/parking-sensor/main.py

```

**Dossier** : <LienSample id="vl53l1x/parking-sensor" />.

**Comment ça marche** : c'est l'équivalent du croquis Arduino [ParkingSensor](../../../arduino/reference/exemples/vl53l1x.md#parkingsensor), avec les mêmes messages. Là où `proximity_alert.py` change la hauteur du son, `parking_sensor.py` transforme la distance en rythme. `pause_entre_bips_ms()` ramène d'abord la distance entre 10 et 200 mm, puis la convertit en pause entre deux bips, proportionnellement : 10 ms à 10 mm, 700 ms à 200 mm, et par exemple 355 ms à mi-chemin, comme le `map()` de l'Arduino.

Le programme ne s'arrête jamais avec `sleep_ms()` pour attendre le bip suivant. Il note l'heure du dernier bip avec `ticks_ms()` et, à chaque mesure, regarde avec `ticks_diff()` si la pause est écoulée. `tone(FREQUENCE_BIP_HZ, DUREE_BIP_MS)` joue un bip de 20 ms à 1600 Hz qui s'arrête tout seul, sans bloquer le programme (voir [Buzzer](../../explorer/son/buzzer.md)) : la lecture du capteur continue pendant le bip et pendant la pause. Au départ, `ticks_add(ticks_ms(), -PAUSE_MAX_MS)` fait comme si le dernier bip datait de 700 ms : le premier bip part dès la première mesure proche.

Une distance de `0`, ou supérieure à 200 mm, coupe le son avec `no_tone()`. Comme la décision de biper est prise à l'arrivée de chaque mesure, les bips ne peuvent pas être plus rapprochés que les mesures du capteur, environ 200 ms. En dessous de 6 cm environ, la pause calculée devient plus courte que cet intervalle, et le buzzer bipe alors à chaque mesure, environ cinq fois par seconde. Après **Arrêter**, le bloc `finally` coupe le buzzer.

## `object_counter.py` {#objectcounter}

**Ce qu'on observe** : poser la carte face à un mur ou à un meuble, à quelques dizaines de centimètres, et ne rien passer devant le capteur au démarrage, jusqu'à ce que la console affiche la distance du fond, par exemple `Background: 640 mm. Counting objects...` (quelques secondes). Ensuite, chaque passage de la main, ou d'un objet, entre le capteur et le fond ajoute 1 au compteur, `Object detected! Count: 3`.

Si le fond est trop proche (50 mm ou moins) ou n'a pas pu être mesuré, l'exemple écrit `Background too close or not measured: clear the field of view and reset.` et s'arrête : dégager le champ devant le capteur et relancer l'exemple.

```python file=.external/micropython-steami-lib/lib/vl53l1x/examples/object_counter.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [ObjectCounter](../../../arduino/reference/exemples/vl53l1x.md#objectcounter). Le programme ne cherche pas un objet à une distance fixe, mais quelque chose de plus proche que le fond. Il commence par une **calibration** : `measure_background()` fait la moyenne de 20 mesures, en ignorant les `0`. Cette fonction appelle `distance_mm()` sans tester `data_ready()` : ici, c'est voulu, car quand aucune mesure n'est prête, `distance_mm()` relance les mesures puis attend elle-même la suivante. Si cette attente échoue, l'`OSError` est interceptée et la mesure comptée comme un `0`, ignoré. Le comptage s'adapte ainsi à la pièce : il marche aussi bien face à un mur proche que face à un meuble plus loin. Le commentaire en tête du programme parle de la première seconde ; les 20 mesures de la calibration, au rythme du capteur, en prennent plutôt quelques-unes.

Un objet est compté quand la distance passe sous `fond - 50 mm` (`ENTER_MARGIN_MM`), et il n'est considéré comme reparti que quand elle remonte au-dessus de `fond - 30 mm` (`LEAVE_MARGIN_MM`). Ces deux seuils différents forment une **hystérésis** : entre les deux, rien ne change. Avec un seul seuil, un objet tout juste à la limite ferait varier la mesure de quelques millimètres d'une lecture à l'autre, et serait compté plusieurs fois. La variable `object_present` fait que l'objet n'est compté qu'à son arrivée, pas à chaque mesure tant qu'il reste devant.

Comme le capteur voit un cône et non un fin faisceau, un objet peut être compté en passant sur le côté, sans couper l'axe du capteur : ce n'est pas une barrière lumineuse précise. Le programme n'a pas de bloc `finally` : **Arrêter** l'interrompt simplement, et le compte est perdu.

## `gesture_detection.py` {#gesturedetection}

**Ce qu'on observe** : la console écrit `VL53L1X gesture example: wave a hand to toggle the LED`. Quand la main passe devant le capteur, à moins de 15 cm, et se retire aussitôt, la LED RGB s'allume en bleu et la console écrit `Wave: LED on`. Un deuxième passage l'éteint, `Wave: LED off`. Une main qui reste devant le capteur ne fait rien : il faut la retirer au-delà de 25 cm moins de 0,6 s après l'avoir approchée.

```python file=.external/micropython-steami-lib/lib/vl53l1x/examples/gesture_detection.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [GestureDetection](../../../arduino/reference/exemples/vl53l1x.md#gesturedetection), avec les mêmes messages. Le capteur ne reconnaît pas de geste, il ne donne qu'une distance. C'est le programme qui reconnaît le passage de la main dans la suite des distances, avec deux états : main proche (`hand_near` vrai) ou non.

- Proche veut dire moins de 150 mm (`NEAR_MM`) sur deux mesures de suite (`NEAR_READINGS`) : une seule mesure aberrante ne déclenche rien.
- Loin veut dire plus de 250 mm (`FAR_MM`), ou une lecture à `0`, comptée comme une absence de mesure. De 150 à 250 mm, l'état ne change pas : c'est la même hystérésis que dans [`object_counter.py`](#objectcounter).
- Le passage de proche à loin bascule la LED seulement s'il arrive au plus 600 ms (`WAVE_MAX_MS`) après la première mesure proche. Au-delà, la main est considérée comme posée devant le capteur, pas comme un geste.

À environ cinq mesures par seconde, les deux mesures proches et la mesure loin occupent déjà 0,4 s environ : la fenêtre de 600 ms laisse peu de marge, et un geste trop rapide passe entre deux mesures sans être vu. C'est pourquoi le programme lit chaque mesure dès qu'elle est prête : il n'attend 10 ms que quand aucune mesure n'est disponible. `Pin("LED_BLUE", Pin.OUT)` commande le canal bleu de la LED RGB (voir [LEDs](../../explorer/led-boutons/leds.md)). Après **Arrêter**, le bloc `finally` éteint la LED.

## `radar_screen.py` {#radarscreen}

**Ce qu'on observe** : un radar de recul sur l'écran. `RADAR` s'écrit en gris en haut, la distance en grands chiffres blancs au centre, par exemple `412`, avec `mm` en gris clair en dessous, et `Proximité` en gris foncé en bas. Un anneau gris foncé, ouvert en bas, suit le bord de l'écran : il se remplit depuis le bas à gauche, dans le sens des aiguilles d'une montre, à mesure que la main s'approche du capteur. Il est vide à 1 m et se remplit presque entièrement quand la main arrive tout contre le capteur. Sa couleur suit la proximité : gris de 1 m à 600 mm, gris clair de 599 à 300 mm, rouge en dessous de 300 mm. Au-delà de 1 m, l'anneau reste vide et l'écran affiche `----` au-dessus de `mm`, puis `Hors de portée` en bas. L'image est refaite à chaque nouvelle mesure.

`0` et `1000` s'écrivent en petits chiffres gris aux deux bouts de l'anneau : ce sont les bornes de la proximité, pas celles de la distance. `0`, au bout où l'anneau commence, correspond à un objet à 1 m ; `1000`, au bout où il finit, à un objet contre le capteur.

Sur une V1c, l'écran est l'écran rond en couleur. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels. Les trois couleurs de l'anneau s'y distinguent à peine : le gris et le rouge y deviennent le même gris, et le gris clair n'a qu'un niveau de plus, sur 16. La longueur de l'anneau reste alors le seul repère.

La console n'écrit rien : les distances ne s'affichent que sur l'écran. Après **Arrêter**, l'écran est effacé. Si le capteur ne répond pas, le programme écrit `VL53L1X absent :` suivi de la raison et s'arrête avant son premier dessin.

```python file=.external/micropython-steami-sample/examples/vl53l1x/radar-screen/main.py

```

**Dossier** : <LienSample id="vl53l1x/radar-screen" />.

**Comment ça marche** : c'est l'équivalent du croquis Arduino [RadarScreen](../../../arduino/reference/exemples/vl53l1x.md#radarscreen), avec le même dessin. Le dessin utilise la classe `Screen` de la couche `steami` (voir [Écran](../../explorer/ecran/index.md#premier-programme)), qui choisit l'écran de la release : chaque mesure refait toute l'image, de `clear()` à `show()`, puis le programme fait une pause de 50 ms. `begin()` de l'écran vient en premier, avant la création du capteur : l'image de l'écran occupe 28 800 octets d'un seul bloc sur une V1c, 8 192 sur une V1a ou une V1b, plus faciles à trouver tant que la mémoire est encore libre. L'exemple ne teste pas ce que renvoie `begin()` de l'écran. Le capteur est lu avec la classe `Distance` : `read()` attend chaque nouvelle mesure.

- `calculer_affichage()` calcule `proximite = DISTANCE_MAX_MM - mesure`, qui retourne la distance : la proximité vaut 0 pour un objet à 1 m et grandit quand il s'approche. Elle choisit aussi la couleur du remplissage : `RED` quand la proximité dépasse 700 mm, `LIGHT` quand elle dépasse 400 mm, `GRAY` sinon. Au-delà de 1 m, elle renvoie `(None, None)`.
- `gauge(proximite, min_val=0, max_val=DISTANCE_MAX_MM, color=couleur)` trace l'anneau (voir [Jauge](../../explorer/ecran/widgets/jauge.md)) et en remplit la fraction `proximity / 1000`. Sur l'écran en niveaux de gris, la partie remplie est éclaircie au besoin pour rester au moins 4 niveaux au-dessus du fond gris foncé : c'est ce qui rend le gris et le rouge identiques sur une V1a ou une V1b.
- Hors de portée, l'anneau est tracé avec une valeur de 0 : il reste vide, et sa couleur, `DARK`, ne se voit pas. `value("----", unit="mm")` écrit le texte tel quel à la place du nombre ; `value(str(mesure), unit="mm")` écrit la distance, un entier, sans décimale.
- La jauge vient juste après `clear()` : le titre, la valeur et le sous-titre s'écrivent ensuite par-dessus l'anneau.

Quand rien n'est à portée, la mesure n'est pas valable et le driver donne une distance de `0` (voir [Le driver en bref](#le-driver-en-bref)) : `Distance.read()` la renvoie sous la forme −1, et le programme affiche alors `----` et `Hors de portée`, comme le croquis Arduino.
