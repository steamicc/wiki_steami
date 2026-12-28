---
title: 'Écrire une valeur dans un texte'
sidebar_position: 11
description: 'Une phrase avec une mesure dedans.'
---

# Écrire une valeur dans un texte

« Il fait 21.5 °C, avec 48 % d'humidité. » : une phrase se lit mieux qu'un nombre seul. Le programme y place deux mesures, toutes les deux secondes.

<Vittascience>

![La console, sous les blocs, où le programme écrit ses phrases](/img/software/blocs/outils-console.webp)

</Vittascience>

<MakeCode>

Les phrases s'écrivent dans la console : cliquer sur **Afficher données**, sous la carte simulée, pour les lire.

</MakeCode>

<Blocs sample="bases/texte-formate" alt="Programme en blocs : répéter indéfiniment : affecter à temperature la température arrondie avec 1 décimale, à humidite l'humidité arrondie, écrire dans la console un texte créé avec Il fait, temperature, °C, avec, humidite et % d'humidité, attendre 2 secondes" />

<Selon vittascience="créer le texte" makecode="concaténation" /> met bout à bout des textes et des nombres. Son bouton **+** ajoute un morceau. Penser aux espaces : ils se tapent dans les morceaux de texte.

<Selon vittascience="arrondir … avec 1 décimale(s)" makecode="arrondir … à 1 décimales" /> évite d'écrire 21.4837.

**Défi** : ajouter la pression à la phrase.

<details>
<summary>Une solution</summary>

Cliquer deux fois sur le **+** de <Selon vittascience="créer le texte" makecode="concaténation" />. Placer <Selon vittascience="[BME280] pression" makecode="pression (hPa)" />, arrondie, dans le premier emplacement et le texte « hPa » dans le second. Compléter le texte qui précède, par exemple avec « , et une pression de ».

</details>

**La suite** : [Les fonctions](/docs/software/blocs/apprendre/bases/fonctions)
