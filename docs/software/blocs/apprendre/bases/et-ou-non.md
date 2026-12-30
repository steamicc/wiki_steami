---
title: Et, ou, non
sidebar_position: 5
description: 'Combiner deux boutons.'
---

# Et, ou, non

Les blocs **et**, **ou** et **non** combinent des conditions. La LED est verte quand A et B sont appuyés ensemble, bleue quand un seul l'est.

![La LED de la carte STeaMi V1c allumée en vert](/img/software/micropython/bases/booleens.webp)

<Blocs sample="bases/et-ou-non" alt="Programme en blocs : répéter indéfiniment : affecter à a la valeur le bouton A est appuyé, à b la valeur le bouton B est appuyé, éteindre toutes les LED ; si a et b alors allumer la LED verte, sinon si a ou b alors allumer la LED bleue ; attendre 50 millisecondes" />

| A      | B      | a **et** b | a **ou** b | **non** a |
| ------ | ------ | ---------- | ---------- | --------- |
| lâché  | lâché  | faux       | faux       | vrai      |
| appuyé | lâché  | faux       | vrai       | faux      |
| lâché  | appuyé | faux       | vrai       | vrai      |
| appuyé | appuyé | vrai       | vrai       | faux      |

L'ordre des questions compte. **a ou b** est vrai aussi quand les deux boutons sont appuyés : poser cette question en premier empêcherait la LED de devenir verte.

**Défi** : allumer la LED en rouge quand aucun bouton n'est appuyé.

<details>
<summary>Une solution</summary>

Ajouter une branche **sinon** à la fin, avec le bouton **+**, et y placer <Selon vittascience="[LED] allumer la LED rouge" makecode="mettre la LED rouge à ON" />. Quand les deux premières conditions sont fausses, aucun bouton n'est appuyé.

</details>

**La suite** : [Compter avec une boucle](/docs/software/blocs/apprendre/bases/boucle-for)
