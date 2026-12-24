---
title: Chien de garde (watchdog)
sidebar_position: 6
description: 'Redémarrer la carte quand le programme ne répond plus.'
---

<!-- cspell:ignore lightsleep -->

# Chien de garde (watchdog)

Le chien de garde redémarre la carte si le programme ne le « nourrit » pas à temps : il sert à relancer un programme bloqué (bus qui ne répond plus, boucle infinie), par exemple sur une station de mesure laissée seule.

```python norun
from time import sleep

from machine import WDT

wdt = WDT(timeout=5000)  # redémarre la carte après 5 s sans feed()
while True:
    # ... mesure, envoi ...
    wdt.feed()
    sleep(1)
```

Le firmware utilise le chien de garde indépendant (IWDG) du microcontrôleur ([machine_wdt.c](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/machine_wdt.c)) :

- `timeout` va de 1 à 32 767 ms (5 000 ms par défaut) ; au-delà, `WDT()` lève `ValueError` ;
- une fois lancé, il **ne s'arrête plus** jusqu'au redémarrage de la carte : ni `del wdt`, ni Ctrl-C, ni un redémarrage logiciel (Ctrl-D, **Arrêter** sur le wiki) ne l'arrêtent. C'est pourquoi ce programme n'a pas de bouton **Essayer** : après l'arrêt du programme, la carte redémarrerait toute seule ;
- après un redémarrage par le chien de garde, `machine.reset_cause()` vaut `machine.WDT_RESET` ;
- ne pas mettre la carte en veille plus longtemps que le délai : nourrir le chien de garde avant chaque `lightsleep()`, et garder des veilles plus courtes que `timeout`.

## Voir le chien de garde agir

Tant que tout va bien, la boucle de ce programme nourrit le chien de garde. Un appui sur A imite un blocage : cinq secondes plus tard, la carte redémarre.

```python file=.external/micropython-steami-sample/examples/avance/chien-de-garde/main.py confirm="La carte redémarre 5 secondes après l'arrêt du programme"

```

**Arrêter** ne suffit pas à éteindre le chien de garde : la carte redémarre aussi après l'arrêt du programme. C'est normal.

### Lire la cause du redémarrage

Au lancement suivant, le programme peut annoncer « Redémarrage par le chien de garde ». Mais **Essayer sur la carte** et `mpremote mount` commencent par un redémarrage logiciel, et la carte oublie alors la cause précédente : le programme écrit « Démarrage ».

Pour voir le message, lancer le programme avec [mpremote](../../outils/mpremote/index.md), depuis son dossier. Après le redémarrage de la carte, quitter avec Ctrl-], puis ajouter `resume`, qui évite le redémarrage logiciel :

```bash
mpremote resume mount . repl
```

```text
>>> import main
Redémarrage par le chien de garde
```
