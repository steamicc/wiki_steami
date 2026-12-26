---
title: Une alarme de mouvement
sidebar_position: 6
description: "La carte sonne si quelqu'un la bouge ou s'en approche."
---

<!-- cspell:ignore armee proximite accelerometre Novmicro -->

# Une alarme de mouvement

La porte d'un magasin s'ouvre devant un client, une sirène se déclenche la nuit : un capteur a remarqué un changement. La STeaMi peut faire de même avec deux capteurs. L'**accéléromètre** sent qu'elle bouge. Le **capteur de distance** voit que quelque chose approche.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 10 minutes.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance l'alarme dans la page.

## Le programme

Le bouton MENU arme l'alarme, un second appui la désarme. Une fois armée, elle sonne si un objet passe à moins de 20 cm de l'écran ou si la carte bouge. La console écrit la raison.

```python file=.external/micropython-steami-sample/examples/inovmicro/i12-alarme-mouvement/main.py simuler consigne="Appuyer sur MENU pour armer l'alarme, attendre une seconde, puis baisser Distance sous 200 mm."

```

**Dossier** : <LienSample id="inovmicro/i12-alarme-mouvement" />.

<div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem 0 1.25rem' }}>
  <figure style={{ textAlign: 'center', margin: 0 }}>
    <img src={'/img/software/fiches/accelerometre.webp'} alt="Le dos de la carte STeaMi : un trait part de l'accéléromètre, un petit composant près du centre, vers l'étiquette Accéléromètre" loading="lazy" style={{ width: '300px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}>L'accéléromètre, au dos de la carte</figcaption>
  </figure>
  <figure style={{ textAlign: 'center', margin: 0 }}>
    <img src={'/img/software/fiches/mouvement.webp'} alt="La face avant de la carte STeaMi : un trait part du capteur de distance, à droite de l'écran, vers l'étiquette Capteur de distance" loading="lazy" style={{ width: '300px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}>Le capteur de distance, à côté de l'écran</figcaption>
  </figure>
</div>

## Comment ça marche

- **Armer et désarmer** : `alarme_armee` vaut `True` ou `False`. `not alarme_armee` donne le contraire : chaque appui sur MENU change l'état. La pause d'une seconde laisse le temps de retirer la main.
- **La proximité** : `proximite.is_near(DISTANCE_ALERTE)` répond vrai si un objet est à moins de 200 mm. Si rien n'est devant la carte, la réponse est faux.
- **Le mouvement** : `accelerometre.read()` donne trois nombres, un par direction, en **g**. Le programme les compare à ceux du tour précédent et additionne les trois écarts dans `variation`. `abs()` enlève le signe d'un écart.
- **La première mesure** après un appui sur MENU sert seulement de point de départ : `premiere_mesure` évite une fausse alerte.
- **La fonction `sonner_alarme()`** écrit la raison et joue un son aigu d'une demi-seconde.
- **`finally:`** coupe le son quand le programme est interrompu.

Pourquoi comparer deux mesures ? Même posée sur une table, la carte sent la pesanteur, environ 1 g. Seul un **changement** montre qu'elle a bougé. Un déplacement très lent peut donc passer inaperçu.

## À essayer

1. Rendre l'alarme plus sensible, avec `SEUIL_MOUVEMENT = 0.1`, puis moins sensible, avec `1.0`. Trop sensible, elle peut sonner pour une table qui tremble.
2. Surveiller moins loin : `DISTANCE_ALERTE = 100`.
3. Se donner cinq secondes pour s'éloigner : `DELAI_ARMEMENT_MS = 5000`.
4. Tenter de voler la carte sans la faire sonner.

**Défi** : allumer la LED rouge pendant l'alarme, pour les personnes qui n'entendent pas le son.

<details>
<summary>Une solution</summary>

Importer `Led`, créer l'objet, puis entourer le son dans la fonction :

```python norun
from steami import Accelerometer, Buttons, Led, Proximity, no_tone, tone

led = Led()


def sonner_alarme(raison):
    print(raison)
    led.on(Led.RED)
    tone(FREQUENCE_ALARME, DUREE_ALARME_MS)
    sleep_ms(DUREE_ALARME_MS)
    led.off(Led.RED)
```

Ajouter aussi `led.off()` sous `no_tone()`, à la fin : la LED s'éteint même si le programme est arrêté pendant l'alarme.

</details>

## Pour comprendre

- [Détecteur de mouvement](https://fr.wikipedia.org/wiki/D%C3%A9tecteur_de_mouvement) : les autres façons de repérer un mouvement.
- [Système d'alarme](https://fr.wikipedia.org/wiki/Syst%C3%A8me_d%27alarme) : comment est faite l'alarme d'une maison.
- [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration) : les mesures de l'accéléromètre de la carte.

_D'après la fiche [Créer une alarme de mouvement](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i12-alarme-mouvement) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
