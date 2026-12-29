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

Le VL53L1X est monté sur la **V1c** comme sur les **V1a et V1b** (voir [Révisions de la carte](/docs/hardware/revisions)) : les trois exemples de cette page marchent sur toutes les cartes. Il se trouve sur la face avant, sur le bord de la partie ronde, juste à droite de l'écran : c'est le petit boîtier à deux fenêtres marqué U11, l'une pour l'émetteur, l'autre pour le récepteur. À travers une webcam, on voit son émetteur infrarouge briller pendant les mesures, alors qu'il reste invisible à l'œil nu.

Ces exemples, `distance.py`, `object_counter.py` et `gesture_detection.py`, sont ceux de la bibliothèque micropython-steami-lib, dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/vl53l1x/examples`}><code>lib/vl53l1x/examples</code></a> ; ils écrivent leurs messages en anglais. Ils n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne. La page [Distance](../../explorer/distance/index.md) donne la façon la plus simple de lire la distance, avec la classe `Distance` de la couche `steami` ; ici, les exemples utilisent directement le driver du composant.

Chaque exemple a un bouton **Essayer sur la carte** (voir [Premier essai pas à pas](../../demarrer/premier-essai.md)). Aucun ne modifie la carte. Aucun ne s'arrête de lui-même, sauf quand le capteur ne répond pas, sur une erreur ou, pour `object_counter.py`, quand la calibration échoue : ils tournent jusqu'à un clic sur **Arrêter**. Ce bouton interrompt le programme comme un Ctrl-C, par une exception `KeyboardInterrupt` : `gesture_detection.py` éteint d'abord la LED, dans son bloc `finally`. Le capteur, lui, continue de mesurer tout seul : le redémarrage de MicroPython qui suit ne le touche pas, et c'est la création du driver, au lancement suivant, qui le redémarre.

## Le pilote en bref {#le-driver-en-bref}

Les trois exemples suivent le même schéma et n'utilisent que quelques fonctions du driver `VL53L1X` :

- `VL53L1X(I2C("I2CINT"))` crée le driver sur le [bus I²C interne](../../explorer/broches/i2c/index.md#bus-interne-i2c1) de la carte, où le capteur répond à l'adresse `0x29`. La création redémarre le capteur, vérifie qu'il répond avec son identifiant (`0xEACC`), puis lui envoie la configuration par défaut fournie par STMicroelectronics : mode longue distance et toute la surface du récepteur. Cette configuration se termine par l'ordre de démarrer les mesures. La création dure environ 0,3 s ; une fois le driver créé, le capteur mesure déjà. Si le capteur ne répond pas, la création lève une `OSError` ; s'il répond avec un autre identifiant, une `OSError` aussi, avec le message `VL53L1X not found: wrong model ID, check wiring`. `object_counter.py` et `gesture_detection.py` l'interceptent, écrivent `VL53L1X not detected. Check the internal I2C bus.` puis s'arrêtent ; `distance.py` s'arrête sur l'erreur.
- `start_ranging()` demande des mesures en continu. Juste après la création, il ne change rien, puisque le capteur mesure déjà : il rend ce démarrage explicite dans le programme, et sert surtout à relancer les mesures après un `stop_ranging()`. Le capteur mesure ensuite tout seul, à son propre rythme : environ cinq mesures par seconde avec cette configuration.
- `data_ready()` demande au capteur si une nouvelle mesure est prête depuis la dernière lecture.
- `distance_mm()` lit la dernière mesure, en millimètres, puis l'acquitte : `data_ready()` reste faux jusqu'à la mesure suivante. Si aucune mesure n'est prête, la fonction relance d'abord les mesures, comme `start_ranging()`, puis en attend une, jusqu'à une seconde environ. Si rien n'arrive, elle ne renvoie pas de valeur : elle lève une `OSError`, avec le message `VL53L1X data ready timeout`. `read()` fait exactement la même chose que `distance_mm()`.

Le driver propose aussi `stop_ranging()`, `device_id()`, `reset()`, `power_off()` et `power_on()`, que les exemples n'utilisent pas.

Avec chaque distance, le capteur fournit un état de la mesure, qui dit si elle est valable. `distance_mm()` lit cet état avec la distance et renvoie `0` quand la mesure n'est pas valable, par exemple quand rien n'est à portée ou que le signal renvoyé est trop faible. `range_status()` donne l'état de la dernière mesure, numéroté comme dans le driver de STMicroelectronics : `0` pour une mesure valable, `1` quand l'incertitude estimée de la mesure est trop grande, `2` quand le signal renvoyé est trop faible, `7` quand la cible est trop loin pour que la distance soit certaine, `255` avant toute mesure ou quand l'attente expire (`distance_mm()` lève alors une `OSError`). Les exemples traitent tout `0` comme une absence de mesure, et `read()` de la classe `Distance` le renvoie sous la forme −1.

Les exemples gardent les réglages de la configuration par défaut. Pour suivre un objet qui bouge, `set_continuous(budget_ms, period_ms, mode)` change trois réglages, tous facultatifs :

- `budget_ms`, la durée d'une mesure : 20, 33, 50, 100 (la valeur par défaut), 200 ou 500 ms, et 15 ms en mode court seulement. Une mesure plus longue est plus stable et porte plus loin.
- `period_ms`, le temps entre deux mesures, de `budget_ms` à 1000 ms. Par défaut, c'est `budget_ms` plus 5 ms.
- `mode`, le mode de distance : `"long"` (par défaut), ou `"short"`, qui voit jusqu'à 1,3 m environ mais supporte mieux une lumière vive.

Une autre valeur lève une `ValueError`. Par exemple, `set_continuous(200, 500)` donne deux mesures par seconde, et `set_continuous(33, mode="short")` environ 25 : c'est le réglage de `set_fast()` dans la classe `Distance` (voir [Mesurer la distance](../../explorer/distance/mesurer.md#suivre-un-objet-qui-bouge)). De près, préférer le mode court : en mode long, une mesure de 20 ms sous-estime la distance (66 à 82 mm pour un objet à 120 mm, sur une V1c). Ces réglages durent jusqu'à `reset()` ou `power_off()` ; il faut ensuite créer un nouvel objet `VL53L1X` avant de rappeler `set_continuous()`.

Le driver ne permet pas de choisir la partie du récepteur utilisée.

Le capteur signale aussi chaque nouvelle mesure sur une ligne d'interruption reliée au microcontrôleur (broche PB12). Le driver ne s'en sert pas : `data_ready()` lit l'état de cette ligne dans un registre du capteur, par le bus I²C.

## `distance.py` {#basicdistance}

**Ce qu'on observe** : la console écrit la distance à chaque nouvelle mesure, plusieurs fois par seconde, par exemple `range: 182 mm`. Quand la main s'approche puis s'éloigne du capteur, la valeur suit. Si rien n'est à portée, la mesure n'est pas valable et la console écrit `range: 0 mm`.

[![La main à 45 cm : range: 452 mm. La main plus près : range: 182 mm. Rien en face : range: 0 mm.](/img/diagrams/pilote-vl53l1x-distance.svg)](pathname:///img/diagrams/pilote-vl53l1x-distance.svg)

```python file=.external/micropython-steami-lib/lib/vl53l1x/examples/distance.py

```

**Comment ça marche** : c'est le plus court des trois exemples, l'équivalent du croquis Arduino [BasicDistance](../../../arduino/reference/exemples/vl53l1x.md#basicdistance), mais sans le test `data_ready()`. La variable `distance` désigne ici le driver, pas une distance. Dans la boucle, `read()` trouve presque toujours la mesure précédente déjà lue et acquittée : il relance les mesures et attend la suivante. Le programme passe donc l'essentiel de son temps dans cette attente, à l'intérieur du driver, et chaque ligne affichée est une nouvelle mesure. Ce n'est pas gênant ici, puisque le programme n'a rien d'autre à faire ; les exemples suivants testent `data_ready()` pour rester libres entre deux mesures.

Le programme n'intercepte aucune erreur : un capteur absent, ou une mesure qui n'arrive pas dans la seconde, l'arrête sur une `OSError`.

## `object_counter.py` {#objectcounter}

**Ce qu'on observe** : poser la carte face à un mur ou à un meuble, à quelques dizaines de centimètres, et ne rien passer devant le capteur au démarrage, jusqu'à ce que la console affiche la distance du fond, par exemple `Background: 640 mm. Counting objects...` (quelques secondes). Ensuite, chaque passage de la main, ou d'un objet, entre le capteur et le fond ajoute 1 au compteur, `Object detected! Count: 3`.

[![La carte vise un mur à 640 mm : c'est le fond. Un objet passe entre les deux, la distance devient plus courte et le compteur augmente.](/img/diagrams/pilote-vl53l1x-compteur.svg)](pathname:///img/diagrams/pilote-vl53l1x-compteur.svg)

Si le fond est trop proche (50 mm ou moins) ou n'a pas pu être mesuré, l'exemple écrit `Background too close or not measured: clear the field of view and reset.` et s'arrête : dégager le champ devant le capteur et relancer l'exemple.

```python file=.external/micropython-steami-lib/lib/vl53l1x/examples/object_counter.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [ObjectCounter](../../../arduino/reference/exemples/vl53l1x.md#objectcounter). Le programme ne cherche pas un objet à une distance fixe, mais quelque chose de plus proche que le fond. Il commence par une **calibration** : `measure_background()` fait la moyenne de 20 mesures, en ignorant les `0`. Cette fonction appelle `distance_mm()` sans tester `data_ready()` : ici, c'est voulu, car quand aucune mesure n'est prête, `distance_mm()` relance les mesures puis attend elle-même la suivante. Si cette attente échoue, l'`OSError` est interceptée et la mesure comptée comme un `0`, ignoré. Le comptage s'adapte ainsi à la pièce : il marche aussi bien face à un mur proche que face à un meuble plus loin. Le commentaire en tête du programme parle de la première seconde ; les 20 mesures de la calibration, au rythme du capteur, en prennent plutôt quelques-unes.

Un objet est compté quand la distance passe sous `fond - 50 mm` (`ENTER_MARGIN_MM`), et il n'est considéré comme reparti que quand elle remonte au-dessus de `fond - 30 mm` (`LEAVE_MARGIN_MM`). Ces deux seuils différents forment une **hystérésis** : entre les deux, rien ne change. Avec un seul seuil, un objet tout juste à la limite ferait varier la mesure de quelques millimètres d'une lecture à l'autre, et serait compté plusieurs fois. La variable `object_present` fait que l'objet n'est compté qu'à son arrivée, pas à chaque mesure tant qu'il reste devant.

Comme le capteur voit un cône et non un fin faisceau, un objet peut être compté en passant sur le côté, sans couper l'axe du capteur : ce n'est pas une barrière lumineuse précise. Le programme n'a pas de bloc `finally` : **Arrêter** l'interrompt simplement, et le compte est perdu.

## `gesture_detection.py` {#gesturedetection}

**Ce qu'on observe** : la console écrit `VL53L1X gesture example: wave a hand to toggle the LED`. Quand la main passe devant le capteur, à moins de 15 cm, et se retire aussitôt, la LED RGB s'allume en bleu et la console écrit `Wave: LED on`. Un deuxième passage l'éteint, `Wave: LED off`. Une main qui reste devant le capteur ne fait rien : il faut la retirer au-delà de 25 cm moins de 0,6 s après l'avoir approchée.

[![La main descend à moins de 15 cm puis remonte : la LED s'allume en bleu et la console écrit Wave: LED on. Le même geste l'éteint : Wave: LED off.](/img/diagrams/pilote-vl53l1x-geste.svg)](pathname:///img/diagrams/pilote-vl53l1x-geste.svg)

```python file=.external/micropython-steami-lib/lib/vl53l1x/examples/gesture_detection.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [GestureDetection](../../../arduino/reference/exemples/vl53l1x.md#gesturedetection), avec les mêmes messages. Le capteur ne reconnaît pas de geste, il ne donne qu'une distance. C'est le programme qui reconnaît le passage de la main dans la suite des distances, avec deux états : main proche (`hand_near` vrai) ou non.

- Proche veut dire moins de 150 mm (`NEAR_MM`) sur deux mesures de suite (`NEAR_READINGS`) : une seule mesure aberrante ne déclenche rien.
- Loin veut dire plus de 250 mm (`FAR_MM`), ou une lecture à `0`, comptée comme une absence de mesure. De 150 à 250 mm, l'état ne change pas : c'est la même hystérésis que dans [`object_counter.py`](#objectcounter).
- Le passage de proche à loin bascule la LED seulement s'il arrive au plus 600 ms (`WAVE_MAX_MS`) après la première mesure proche. Au-delà, la main est considérée comme posée devant le capteur, pas comme un geste.

À environ cinq mesures par seconde, les deux mesures proches et la mesure loin occupent déjà 0,4 s environ : la fenêtre de 600 ms laisse peu de marge, et un geste trop rapide passe entre deux mesures sans être vu. C'est pourquoi le programme lit chaque mesure dès qu'elle est prête : il n'attend 10 ms que quand aucune mesure n'est disponible. `Pin("LED_BLUE", Pin.OUT)` commande le canal bleu de la LED RGB (voir [LEDs](../../explorer/led-boutons/leds.md)). Après **Arrêter**, le bloc `finally` éteint la LED.

## Pour aller plus loin

D'autres programmes, plus complets, se servent de ce composant :

- [Une alarme de proximité](/docs/software/micropython/explorer/distance/alarme) : le buzzer sonne quand la main s'approche ;
- [Une jauge de distance à l'écran](/docs/software/micropython/explorer/distance/jauge) : la distance en grands chiffres, avec un anneau qui se remplit ;
- [Le radar de recul](/docs/software/micropython/projets/instruments/parking-sensor) : des bips de plus en plus rapides à mesure que la main se rapproche.
