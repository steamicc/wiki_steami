---
title: Du bloc au JavaScript
sidebar_position: 7
description: 'Lire et modifier un programme MakeCode en JavaScript, et revenir aux blocs.'
---

# Du bloc au JavaScript

Chaque programme en blocs est aussi un texte en JavaScript. **JavaScript**, en haut de l'éditeur, le montre ; **Blocs** revient aux blocs. Une modification faite d'un côté se retrouve de l'autre.

![L'éditeur en mode JavaScript : le premier programme en sept lignes, à droite de la carte simulée et des catégories](/img/software/makecode/javascript.webp)

## Lire le texte

```typescript
forever(function () {
  if (sensors.temperature() > 25) {
    leds.setLed(LedColor.Red, true);
  } else {
    leds.setLed(LedColor.Red, false);
  }
  pause(1000);
});
```

| Dans le texte                | En blocs                                                     |
| ---------------------------- | ------------------------------------------------------------ |
| `forever(function () { … })` | **répéter indéfiniment**                                     |
| `if (…) { … } else { … }`    | **si … alors … sinon**                                       |
| `sensors.temperature()`      | **température (°C)**, dans la catégorie Capteurs (`sensors`) |
| `{` et `}`                   | le début et la fin des blocs contenus dans un autre          |

Le mot avant le point est la catégorie : `screen` pour l'écran, `leds` pour la LED, `buttons` pour les boutons, `music` pour le son, `radio` pour la radio.

## Écrire sans tout retenir

- Glisser un bloc depuis une catégorie : il s'écrit en texte.
- Taper `sensors.` : l'éditeur propose tout ce qui existe dans cette catégorie, avec une explication.
- Une faute est soulignée en rouge ; poser la souris dessus affiche ce qui ne va pas.

Un morceau de texte que les blocs ne savent pas représenter reste dans un bloc gris. Quand le texte contient une erreur, MakeCode le signale au retour vers les blocs, au lieu de perdre le travail.

## Et Python ?

La petite flèche à côté de **JavaScript** propose aussi **Python**. C'est une autre façon d'écrire le même programme MakeCode, et non du MicroPython : les noms diffèrent de ceux de ce wiki, et le texte ne fonctionne pas dans STeaMi Python. Pour programmer en Python, voir [MicroPython](../../../micropython/index.md).

## Voir aussi

- [Des blocs au code](../../apprendre/des-blocs-au-code.md) : reconnaître les blocs dans un texte, pas à pas
