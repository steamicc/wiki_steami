---
title: Les lettres sont des nombres
sidebar_position: 18
description: 'Chiffrer un message.'
---

<!-- cspell:ignore bases ERQMRXU VWHDPL ellimac formate prenom planetes -->

# Les lettres sont des nombres

Pour la carte, chaque lettre est un nombre : 65 pour A, 66 pour B. `ord()` donne le nombre d'une lettre, `chr()` la lettre d'un nombre. Le programme décale chaque lettre de trois rangs, comme le faisait Jules César, puis fait le décalage inverse pour retrouver le message.

```python file=.external/micropython-steami-sample/examples/bases/code-secret/main.py simuler consigne="Lire le texte affiché par le programme : le message, puis chiffré, puis déchiffré."

```

La console affiche :

```text
Message : BONJOUR STEAMI
Chiffré : ERQMRXU VWHDPL
Déchiffré : BONJOUR STEAMI
```

![Le mot BONJOUR devient ERQMRXU : B, le nombre 66, devient E, le nombre 69, et ainsi de suite, trois rangs plus loin. Après Z, on revient à A : X devient A, Y devient B, Z devient C.](/img/diagrams/bases-code-secret.svg)

`% 26` fait revenir à A après Z. Les espaces ne sont pas des lettres de A à Z : le `if` les laisse passer sans les changer.

**Défi** : retrouver le message sans connaître la clé, en essayant les 25 possibles.

<details>
<summary>Une solution</summary>

Une boucle suffit, et une seule ligne a un sens, celle de la clé 3 :

```python norun
for cle in range(1, 26):
    print(cle, decaler(secret, -cle))
```

Un code qui n'a que 25 clés ne protège rien.

</details>

**Dossier** : <LienSample id="bases/code-secret" />.

**La suite** : [Cosinus et sinus](/docs/software/micropython/apprendre/bases/trigonometrie)
