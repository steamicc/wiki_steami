---
title: 'Écrire une valeur dans un texte'
sidebar_position: 11
description: 'Une phrase avec une mesure dedans.'
---

# Écrire une valeur dans un texte

« Il fait 21.5 °C, avec 48 % d'humidité. » : une phrase se lit mieux qu'un nombre seul. Le programme y place deux mesures, toutes les deux secondes.

![La console, sous les blocs, où le programme écrit ses phrases](/img/software/blocs/outils-console.webp)

<Blocs sample="bases/texte-formate" alt="Programme en blocs : répéter indéfiniment : affecter à temperature la température arrondie avec 1 décimale, à humidite l'humidité arrondie, écrire dans la console un texte créé avec Il fait, temperature, °C, avec, humidite et % d'humidité, attendre 2 secondes" />

**créer le texte** met bout à bout des textes et des nombres. Son bouton **+** ajoute un morceau. Penser aux espaces : ils se tapent dans les morceaux de texte.

**arrondir … avec 1 décimale(s)** évite d'écrire 21.4837.

**Défi** : ajouter la pression à la phrase.

<details>
<summary>Une solution</summary>

Cliquer deux fois sur le **+** de **créer le texte**. Placer **[BME280] pression**, arrondie, dans le premier emplacement et le texte « hPa » dans le second. Compléter le texte qui précède, par exemple avec « , et une pression de ».

</details>

**La suite** : [Les fonctions](/docs/software/blocs/apprendre/bases/fonctions)
