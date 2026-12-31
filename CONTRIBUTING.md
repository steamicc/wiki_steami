# Contribuer au Wiki STeaMi

Merci de contribuer au wiki technique de la carte STeaMi ! Ce guide décrit les conventions et le workflow à suivre.

## Prérequis

- Node.js >= 20.17
- npm
- Docker (optionnel, pour la vérification des liens externes)

## Installation

```bash
git clone https://github.com/steamicc/wiki_steami.git
cd wiki_steami
npm ci
```

Les hooks Git (husky) sont installés automatiquement via `npm ci`.

## Commandes utiles

| Commande                  | Description                                                              |
| ------------------------- | ------------------------------------------------------------------------ |
| `npm start`               | Lancer le serveur de développement (localhost:3000)                      |
| `npm run build`           | Builder le site en production                                            |
| `npm run format`          | Formater tous les fichiers (Prettier)                                    |
| `npm run format:check`    | Vérifier le formatage                                                    |
| `npm run lint:md`         | Vérifier le Markdown sous `docs/` (markdownlint)                         |
| `npm run lint:md:fix`     | Corriger automatiquement le Markdown sous `docs/`                        |
| `npm run lint:js`         | Vérifier le JavaScript (ESLint)                                          |
| `npm run lint:js:fix`     | Corriger automatiquement le JavaScript                                   |
| `npm run test:simuler`    | Essayer les programmes à simuler, après un build                         |
| `npm run lint:links`      | Vérifier les liens externes (Docker requis)                              |
| `npm run lint:file-sizes` | Vérifier la taille des fichiers ajoutés ou modifiés depuis `origin/main` |
| `npm run optimize:image`  | Réduire le poids d'une image, format et nom conservés                    |

## Conventions de branche

Les noms de branche sont validés automatiquement au commit (`validate-branch-name`).

| Format                   | Exemple                         |
| ------------------------ | ------------------------------- |
| `feat/<description>`     | `feat/software-getting-started` |
| `fix/<description>`      | `fix/broken-wurth-links`        |
| `docs/<description>`     | `docs/contributing`             |
| `ci/<description>`       | `ci/eslint`                     |
| `chore/<description>`    | `chore/cleanup-old-files`       |
| `refactor/<description>` | `refactor/move-components`      |
| `release/vX.Y.Z`         | `release/v1.0.0`                |

La description est en **kebab-case** (minuscules, mots séparés par des tirets).

## Conventions de commit

Les messages de commit suivent les [Conventional Commits](https://www.conventionalcommits.org/) et sont validés automatiquement au commit (`commitlint`).

### Format

```text
<type>(<scope>): <description>

<body optionnel>

<footer optionnel>
```

### Types

| Type       | Usage                                            |
| ---------- | ------------------------------------------------ |
| `feat`     | Nouvelle fonctionnalité, nouveau contenu         |
| `fix`      | Correction de bug, lien cassé, erreur de contenu |
| `docs`     | Documentation uniquement (README, CONTRIBUTING)  |
| `ci`       | Configuration CI/CD, workflows, hooks            |
| `chore`    | Maintenance, nettoyage, dépendances              |
| `refactor` | Réorganisation sans changement fonctionnel       |
| `style`    | Formatage, espaces, points-virgules              |

### Scopes (optionnels)

`wip`, `configs`, `formatting`, `code`, `ci`, `docs`, `hardware`, `software`, `design`, `blocs`

### Exemples

```text
feat: add ISM330DLC sensor sub-page
fix: correct Wurth WSEN-PADS URL (append _1)
ci: add markdownlint with CI integration
docs: add CONTRIBUTING.md
refactor: move components/ under hardware/
chore: remove old requirements section
```

### Règles

- Le sujet est en **minuscules** (lower-case)
- Pas de point à la fin du sujet
- Le body est limité à 100 caractères par ligne (warning)
- Le titre de la PR suit le même format : il devient le message du commit fusionné

## Workflow de contribution

1. **Créer une issue** décrivant le changement
2. **Créer une branche** depuis `main` (format : `feat/description`)
3. **Développer** en commitant régulièrement (conventional commits)
4. **Vérifier localement** :

   ```bash
   npm run format:check
   npm run lint:md
   npm run lint:js
   pipx run ruff==0.17.6 check .  # si un script Python change
   npm run build
   ```

5. **Ouvrir une Pull Request** avec une description du changement
6. **Attendre la CI** : commitlint (commits et titre de la PR) + taille des fichiers + format + lint:md + lint:js + ruff + build + broken links check
7. **Merge** : squash merge sur main (historique linéaire), une fois la PR relue et la CI verte ; aucune approbation n'est exigée

## Rendre un programme MicroPython exécutable

<!-- cspell:ignore activites bibliotheques generer jacdac -->

Le bouton **Essayer sur la carte** lance un programme MicroPython d'une page sur la carte branchée (voir [Premier essai pas à pas](https://wiki.steami.cc/docs/software/micropython/demarrer/premier-essai)). Un bloc de code Python d'une page reçoit le bouton s'il est marqué `run` après le nom du langage :

````markdown
```python run
from machine import I2C

i2c = I2C("I2CINT")
print(i2c.scan())
```
````

Ne marquer que des programmes complets, qui tournent seuls sur la carte : pas d'extrait, pas de session du REPL (`>>>`). Juste après une étape qui ouvre `mpremote repl`, prévenir le lecteur de quitter `mpremote` avant d'utiliser le bouton, ou ne pas marquer le bloc.

Les autres marques possibles, après `python` :

| Marque            | Effet                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `run confirm="…"` | Le clic ouvre d'abord un encart avec ce texte, et le programme n'est lancé qu'après **Lancer quand même**. Obligatoire pour un programme qui modifie la carte de façon durable. Le texte dit précisément ce qui sera modifié, par exemple `confirm="Efface toute la flash externe de la carte."`.                                                                                                                                     |
| `run files=…`     | Fichiers annexes déposés dans `/ram` avant le lancement, séparés par des virgules, sans espace, par exemple `files=.external/micropython-steami-lib/lib/a.py,.external/b/pins.py`. Chemins sous `.external/` uniquement ; deux fichiers ne peuvent pas avoir le même nom. Taille totale limitée par le disque en RAM de la carte (32 ko, moins la place du système de fichiers) : le CI ne la vérifie pas. Se combine avec `confirm`. |
| `norun`           | Jamais de bouton, même pour un exemple inclus avec `file=` : l'emporte sur tout le reste.                                                                                                                                                                                                                                                                                                                                             |

Un exemple de la bibliothèque inclus avec `file=.external/micropython-steami-lib/lib/<driver>/examples/<nom>.py` reçoit le bouton sans marque `run`, sauf s'il importe un driver absent du firmware. S'il modifie la carte de façon durable, il porte aussi `confirm="…"`.

Le CI vérifie les blocs qui reçoivent le bouton : programme Python valide, aucun driver absent du firmware, fichiers annexes présents, `confirm` sur les programmes qui modifient la carte, et les `<LienSample>`, qui doivent désigner un dossier existant du dépôt. Pour lancer la vérification avant de proposer une modification :

```bash
npm run lint:micropython-blocks
```

### Programmes du dépôt micropython-steami-sample

Les programmes du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample) sont des dossiers `examples/<page>/<exemple>/` qui contiennent un `main.py` et ses modules d'aide. Le programme s'inclut avec `file=`, suivi d'un lien vers son dossier :

````markdown
```python file=.external/micropython-steami-sample/examples/activites/led-blink/main.py

```

<LienSample id="activites/led-blink" />
````

Ce bloc :

- reçoit le bouton sans marque `run`, sauf avec `norun` ;
- dépose avec le programme les autres fichiers `.py` du dossier, qui deviennent ses annexes : `files=` est interdit sur ce bloc ;
- n'affiche pas la docstring de tête du programme ;
- installe d'abord les bibliothèques que le programme déclare dans le `package.json` de son dossier, au format de `mip` : `{ "deps": [["github:steamicc/micropython-steami-lib/lib/jacdac", "latest"]] }`, et rien d'autre. Le wiki sert les bibliothèques nommées dans `plugins/bibliotheques.js`, à la version du firmware qu'il installe. Une bibliothèque inconnue, importée sans être déclarée ou déclarée sans être importée fait échouer le build, sauf avec `norun` ;
- est refusé au-delà de 24 ko sur `/ram` (programme et annexes, en blocs de 512 octets), sauf avec `norun` : la démo à menus (`activites/demo`) porte `norun`, et la page explique qu'il faut copier ses fichiers sur la carte avec `mpremote`.

La balise `LienSample`, avec l'attribut `id` de la forme `<page>/<exemple>`, disponible dans toutes les pages sans import, fait un lien vers le dossier du programme, à la version du dépôt suivie par le wiki, pour montrer les fichiers annexes. Son texte par défaut est le chemin `examples/<page>/<exemple>` ; un texte entre les deux balises le remplace. `confirm="…"` s'ajoute aux marques du bloc quand le programme modifie la carte de façon durable, comme pour les exemples de la bibliothèque.

## Écrire une page de blocs pour deux éditeurs

Une page de `docs/software/blocs` convient à Vittascience et à MakeCode. Le choix fait au-dessus d'un programme (`<Blocs sample="…" />`) change aussi les explications, grâce à ces composants, disponibles sans import :

| Composant                                                              | Usage                                                                                    |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `<Selon vittascience="attendre 1 seconde" makecode="pause 1000 ms" />` | Le nom d'un bloc dans une phrase, en gras. Texte simple, sans lien ni Markdown.          |
| `<Vittascience>…</Vittascience>`, `<MakeCode>…</MakeCode>`             | Des paragraphes, une liste, un tableau ou une image, avec une ligne vide avant et après. |
| `<ChoixEditeur />`                                                     | Les boutons du choix, pour une page qui a ces composants mais aucun programme.           |

- Ne pas mettre de titre dans `<Vittascience>` ni `<MakeCode>` : le sommaire de la page le montrerait toujours.
- Écrire une seule fois ce qui vaut pour les deux éditeurs.
- Reprendre le nom exact des blocs. Ceux de MakeCode se lisent sur l'image du programme, dans `static/blocs/makecode/`.
- Ne pas retoucher `static/blocs/makecode/` à la main : le robot `suivre-makecode.yml` le refait depuis l'éditeur en ligne et ouvre une PR quand un programme change. Pour un programme cité pour la première fois, lancer `node node_modules/@steamicc/docusaurus-steami/src/outils/makecode/generer.mjs <page>/<exemple>`.
- Une page de `outils/vittascience` ou de `outils/makecode` ne parle que de son éditeur.

## Simuler un programme

Le mot `simuler` et une consigne, sur un bloc qui a déjà le bouton **Essayer sur la carte**, ajoutent le bouton **Simuler** : le programme tourne dans une carte simulée, au-dessus du code.

````markdown
```python file=.external/micropython-steami-sample/examples/inovmicro/i03-boutons/main.py simuler consigne="Garder le doigt sur A (LED rouge) ou sur B (LED bleue), puis relâcher."

```
````

- La **consigne** dit quoi faire et ce qu'on doit voir, en une ou deux phrases, avec les mots de la carte (A, B, MENU, Température). Elle est obligatoire.
- Un programme écrit dans la page porte aussi `run`. `norun` et `simuler` ne vont pas ensemble.
- Chaque bloc a un **scénario** dans `e2e/scenarios.mjs` : l'action du lecteur et l'effet attendu. Sans scénario, le contrôle échoue. `finit: true` pour un programme qui se termine seul.

Essayer avant de proposer la modification, dans la page et avec le contrôle de la CI (au premier usage : `npx playwright install chromium`) :

```bash
npm run build
npm run test:simuler   # NAVIGATEUR=firefox ou webkit pour les autres
npm run serve
```

**Si une démo bloque une PR**, par exemple celle d'un robot qui met à jour les programmes ou le simulateur : le journal nomme la page et le programme. Retirer le mot `simuler` et la consigne du bloc débloque la PR ; le programme et ses autres boutons restent. Remettre le mot une fois la démo réparée. Un scénario devenu inutile n'est qu'un avertissement.

## Taille des fichiers

La CI refuse, dans une PR, un fichier ajouté ou modifié trop volumineux (`scripts/check-file-sizes.py`, 1 Ko = 1024 octets) :

| Fichiers                                         | Avertissement | Erreur |
| ------------------------------------------------ | ------------- | ------ |
| Images (`.png`, `.jpg`, `.gif`, `.webp`, `.svg`) | > 500 Ko      | > 2 Mo |
| PDF                                              | > 1 Mo        | > 2 Mo |
| Autres fichiers                                  | —             | > 1 Mo |

Avant d'ajouter une image, la redimensionner et la compresser (PNG optimisé pour un schéma ou une capture, JPEG pour une photo). Les fichiers déjà présents au-delà d'un seuil d'erreur sont listés, avec une taille plafond, dans `scripts/tailles-fichiers-exceptions.txt`. Pour vérifier localement :

```bash
npm run lint:file-sizes            # fichiers commités depuis origin/main
npm run lint:file-sizes -- --all   # tous les fichiers suivis
```

### Optimiser une image

`npm run optimize:image` (`scripts/optimize-image.py`) réduit le poids d'une image **en gardant son format et son nom** : les liens des pages restent valides.

| Format | Traitement                                                           |
| ------ | -------------------------------------------------------------------- |
| PNG    | palette de 256 couleurs avec tramage (libimagequant, comme pngquant) |
| JPEG   | réencodage progressif, qualité 85, sans métadonnées EXIF             |
| WebP   | réencodage, qualité 85                                               |
| SVG    | images PNG ou JPEG intégrées en base64 traitées comme ci-dessus      |

```bash
# Photo de 3000 px affichée sur 350 px de large : la ramener à 800 px
npm run optimize:image -- --max-width 800 static/img/hardware/ma-photo.png

# Voir le gain sans réécrire le fichier
npm run optimize:image -- --dry-run static/img/pinout/*.png

# Schéma SVG avec une photo intégrée, posée sur un fond opaque #fffffc :
# photo aplatie sur ce fond et intégrée en JPEG
npm run optimize:image -- --svg-jpeg '#fffffc' --quality 80 static/img/pinout/pinout_steami.svg
```

- Viser, avec `--max-width`, environ deux fois la largeur d'affichage réelle (écrans haute densité). Pour la trouver, chercher où l'image est utilisée (`grep -rn nom-image docs src`) : attribut `width` d'une balise `<img>`, règle CSS (vignettes de la page d'accueil dans `src/css/custom.css`), ou largeur de la colonne de texte pour une image Markdown (au plus 950 px environ).
- Pour un SVG, `--svg-jpeg COULEUR` pose les images intégrées sur `COULEUR` et les intègre en JPEG (qualité `--quality`, couleurs non sous-échantillonnées). Une photo pèse alors bien moins qu'en PNG, mais perd sa transparence : réserver cette option à un SVG qui dessine, sous toute la photo, un fond opaque de cette couleur (chercher le `fill` du rectangle de fond dans le fichier). Le nom et le format du SVG ne changent pas.
- Le fichier n'est réécrit que s'il devient plus léger. Un résultat trop dégradé (PSNR sous 32 dB, réglable avec `--min-psnr`) est refusé.
- Ouvrir quand même l'image avant et après, zoomée, pour vérifier qu'aucune différence n'est visible.
- Prérequis : Pillow avec libimagequant (paquet `python3-pil` d'Ubuntu) ou la commande `pngquant`. Sans l'un ni l'autre, `--lossless` recompresse un PNG sans palette, pour un gain faible.

## Hooks automatiques

Les hooks suivants sont exécutés automatiquement à chaque commit :

### Pre-commit (`.husky/pre-commit`)

1. **validate-branch-name** — vérifie le nom de la branche
2. **git-precommit-checks** — détecte FIXME/TODO, marqueurs de conflits, console.log
3. **lint-staged** — exécute sur les fichiers stagés uniquement :
   - `*.md` : markdownlint
   - `*.js/*.jsx` : eslint + prettier --check
   - `*.json/*.css/*.yml` : prettier --check

### Commit-msg (`.husky/commit-msg`)

1. **commitlint** — valide le message de commit (conventional commits)

## Structure du projet

Voir le [README](README.md) pour la structure des dossiers.

## Protection de la branche main

- Push direct interdit — toute modification passe par une PR
- Le build CI doit passer (commitlint + format + lint + build)
- Aucune approbation n'est exigée
- Historique linéaire (squash merge)

## Aide

- [Issues](https://github.com/steamicc/wiki_steami/issues) — signaler un problème ou proposer un changement
- [Site](https://wiki.steami.cc) — le wiki en production
- [MicroPython Drivers](https://github.com/steamicc/micropython-steami-lib) — les drivers STeaMi
