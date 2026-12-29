# Wiki STeaMi

Documentation technique de la carte **STeaMi**, une carte éducative IoT basée sur un STM32WB55 (MCU principal) et un STM32F103 (interface DAPLink).

**Site :** [wiki.steami.cc](https://wiki.steami.cc)

## Contenu

| Section                                     | Description                                                                              |
| ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [**Premiers pas**](docs/premiers-pas.md)    | Choisir un parcours et lancer un premier programme sur la carte ou dans le simulateur.   |
| [**Programmation**](docs/software/index.md) | Guides, exemples et activités en blocs, en MicroPython et en Arduino.                    |
| [**Matériel**](docs/overview/index.md)      | Vue d'ensemble, brochage, composants, schémas, conception, fabrication et qualification. |

## Développement local

### Prérequis

- Node.js >= 20

### Installation

```bash
npm install
```

### Lancer le serveur de développement

```bash
npm start
```

Le site est accessible sur [localhost:3000](http://localhost:3000). Les modifications sont rechargées automatiquement.

`npm start` lance d'abord le prebuild (exemples, firmwares, rapport de parité). `npx docusaurus start` seul reprend ce qu'un prebuild précédent a écrit : sans `src/data/jumelles.json`, le sélecteur MicroPython | Arduino | Blocs ne s'affiche pas, et le site se lance quand même.

La recherche (`src/components/Recherche`) s'appuie sur un index que Pagefind écrit à la fin du build : pour l'essayer en local, lancer `npm run build` puis `npm run serve`.

### Build de production

```bash
npm run build
```

Les fichiers statiques sont générés dans `build/`.

## Structure du projet

```text
./
├── docs/                  # Contenu Markdown du wiki
│   ├── overview/          # Vue d'ensemble et pinout
│   ├── hardware/          # Blocs fonctionnels hardware
│   ├── pin-mapping/       # Mapping des broches
│   ├── components/        # BOM et composants
│   ├── requirements/      # Exigences techniques
│   └── manufacturing/     # Fabrication : préparation et qualification des cartes
├── src/
│   ├── pages/             # Pages custom (homepage)
│   └── css/               # Styles custom
├── static/img/            # Images et SVG (pinout, etc.)
├── docusaurus.config.js   # Configuration Docusaurus
└── sidebars.js            # Configuration des sidebars
```

## Déploiement

Le site est déployé automatiquement sur **GitHub Pages** à chaque push sur `main` via le workflow [deploy.yml](.github/workflows/deploy.yml).

## Simulateur

<!-- cspell:ignore recuperer epinglages -->

Le bouton **Simuler** de certains programmes MicroPython les lance dans une carte simulée, sans quitter la page. Cette carte est une page construite par l'[éditeur en ligne](https://github.com/steamicc/micropython-steami-editor), livrée dans l'archive `steami-demo-<version>.zip` de ses releases.

- `demo.json` épingle la version et le sha256 de l'archive ; le moteur `epinglages.yml` les met à jour.
- `steami-recuperer-demo` (prebuild) installe la page dans `static/demo/<version>/`, et l'outil qui lit un programme dans `.external/steami-demo/`.
- Le paquet [`@steamicc/docusaurus-steami`](https://github.com/steamicc/micropython-steami-editor/tree/main/packages/docusaurus-steami), partagé avec le wiki du LAB, affiche le bouton et le cadre, et contient cette commande. Marquer un programme : « Simuler un programme » dans [CONTRIBUTING.md](CONTRIBUTING.md).
- `e2e/` essaie chaque démo dans un navigateur : `npm run build`, puis `npm run test:simuler`. La CI le fait aussi, avant chaque fusion et avant chaque mise en ligne.

Pour essayer en local une version de l'éditeur qui n'est pas publiée, construire l'archive dans son dépôt (`npm run archive:demo -w apps/editor`), puis donner son chemin à chaque commande du wiki qui lance le prebuild. La CI refuse cette variable.

```bash
DEMO_ARCHIVE=/chemin/vers/steami-demo.zip npm run build
```

## Isolation des pages

Le simulateur a besoin d'une page isolée, donc de deux en-têtes que GitHub Pages ne peut pas envoyer. Un service worker, `static/isolation.js`, les ajoute aux pages, aux cadres et aux workers du wiki. Il ne garde rien en cache. Le premier clic sur **Simuler** l'enregistre (`simuler/isolation.mjs` du paquet) puis recharge la page une fois. Il reste ensuite dans le navigateur, y compris pour `localhost`, et toutes les pages du wiki sont isolées. Une page isolée n'affiche ni `<object>`, ni contenu d'un autre site (même contrôle).

**Ne jamais supprimer ni déplacer `static/isolation.js`** : les navigateurs qui l'ont reçu le garderaient, et tout le wiki y resterait isolé. Le build échoue s'il manque (contrôle `site.mjs` du paquet, lancé par `npm run test:js` et après le build).

### Retirer l'isolation

Le retrait se fait en deux temps. En un seul, les cadres, schémas cliquables compris, resteraient vides pendant la première visite d'un lecteur déjà isolé.

1. Dans une même PR :
   - copier `node_modules/@steamicc/docusaurus-steami/src/service-worker/isolation-retrait-1.js` à la place de `static/isolation.js` : les pages ne sont plus isolées, et les cadres passent encore ;
   - retirer le bouton **Simuler** et les mots `simuler` des blocs de code : un clic rechargerait la page sans effet ;
   - supprimer la source `demo` de `.github/epinglages.json` ;
   - dans `package.json`, mettre `"fichier": "isolation-retrait-1"` dans `steami.isolation` : le contrôle compare alors à cette version.
2. Quelques semaines plus tard, dans une autre PR, copier `isolation-retrait-2.js`, du même dossier, à la place de `static/isolation.js` (et `"fichier": "isolation-retrait-2"`) : il se désinstalle des navigateurs. Laisser ce fichier en ligne pour toujours, car un navigateur peut revenir des mois après.

Un navigateur reçoit la nouvelle version à sa visite suivante, qui est encore isolée ; celle d'après ne l'est plus. Compter 10 minutes pour les caches de GitHub Pages. Un lecteur qui n'est pas revenu entre les deux temps peut voir des cadres vides pendant une visite ; recharger la page suffit.

Pour revenir sur le premier temps, remettre l'ancien `static/isolation.js`. Le second se défait de la même façon.

## Contribuer

1. Créer une branche depuis `main`
2. Ajouter ou modifier les pages Markdown dans `docs/`
3. Vérifier le rendu avec `npm start`
4. Ouvrir une Pull Request avec une description du changement

Le déploiement est automatique après merge sur `main`.

## Repos liés

- [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) — Drivers MicroPython pour les capteurs et périphériques de la carte
- [DAPLink](https://github.com/steamicc/DAPLink) — Firmware du STM32F103 (branche `release_letssteam`)

## Financement

Le développement de ce projet a été financé dans le cadre du projet I-NOVMICRO #2.

> Opération soutenue par l'État dans le cadre de l'AMI Compétences et Métiers d'Avenir du Programme France 2030, opéré par la Caisse des Dépôts, avec le soutien de la Région Sud.

<p>
  <img src="https://raw.githubusercontent.com/steamicc/assets/main/financeurs/france-2030.png" alt="France 2030" height="80">
  <img src="https://raw.githubusercontent.com/steamicc/assets/main/financeurs/banque-des-territoires-caisse-des-depots.png" alt="Banque des Territoires – Caisse des Dépôts" height="80">
  <img src="https://raw.githubusercontent.com/steamicc/assets/main/financeurs/region-sud.png" alt="Région Sud" height="80">
  <img src="https://raw.githubusercontent.com/steamicc/assets/main/financeurs/campus-excellence-industrie-du-futur.png" alt="Campus d'excellence Industrie du Futur Sud" height="80">
</p>

## Licence

Ce contenu est distribué sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Voir le fichier [LICENSE](LICENSE) pour les détails.

Wiki STeaMi © STeaMi
