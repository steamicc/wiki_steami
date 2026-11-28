# Bascule MicroPython / Arduino et rapport de parité : conception

Date : 2026-11-28. Statut : en attente d'approbation.

## Intention

Le wiki documente la carte STeaMi dans deux langages, MicroPython (`docs/software/micropython/`) et Arduino (`docs/software/arduino/`). Les deux bibliothèques visent la même API, fonction par fonction. Aujourd'hui, comparer une page MicroPython à son équivalent Arduino demande de chercher la page dans l'autre arbre, puis la section.

Le mainteneur veut deux choses :

- passer en un clic d'une page à la même page dans l'autre langage, pour comparer exemples et syntaxe ;
- savoir si la parité entre les deux bibliothèques est réelle, sans dépendre de ce qu'on remarque en naviguant.

## Objectifs

1. Sur toute page qui a une jumelle dans l'autre langage, un sélecteur « MicroPython | Arduino » en haut de page mène à la jumelle.
2. Le sélecteur conserve la section : depuis `…/boussole#carte-tenue-inclinée`, il mène à la même ancre dans la jumelle si elle existe, sinon en haut de la jumelle.
3. Un rapport de parité, calculé à chaque build, liste :
   - les pages sans jumelle ;
   - pour chaque paire, les sections présentes d'un seul côté ;
   - pour chaque paire, les fonctions citées dans le code d'un seul côté, en rapprochant les conventions de nommage (`heading_tilt_compensated` et `headingTiltCompensated`).
4. Le rapport est publié comme page du wiki (« Parité MicroPython / Arduino ») et en résumé dans la CI.

## Non-objectifs

- Fusionner les deux arbres en un seul. (Des pages changent d'adresse pour converger, voir plus bas, mais chaque ancienne adresse redirige vers la nouvelle.)
- Traduire ou réécrire des pages pour les aligner : le rapport signale les écarts, il ne les comble pas.
- Comparer les bibliothèques elles-mêmes (leur code) : seul le contenu du wiki est comparé.

## Anti-objectifs

- Un rapport qui bloque le build : un écart de parité n'est jamais une erreur de build.
- Un sélecteur qui mène à une page inexistante ou à une ancre morte.
- Un rapport bruité au point d'être ignoré, par exemple un faux écart pour chaque titre qui diffère d'un mot entre les deux langues de programmation.

## Contraintes

- Docusaurus 3.9 ; le thème n'est enveloppé que pour `MDXComponents` (`src/theme/MDXComponents.js`). Le build échoue sur un lien ou une ancre cassés (`onBrokenLinks` et `onBrokenAnchors` à `throw`).
- Pages en français, ton neutre (infinitif, ni « tu » ni « vous ») ; le texte du rapport aussi.
- Tests JS avec `node --test` (`npm run test:js`), lint markdownlint, prettier, cspell, eslint ; titres de commit de 100 caractères au plus.
- Le découpage des pages Capteurs en sous-pages (`capteurs/` en dossier, mêmes noms de sous-pages des deux côtés, et `io`, `stockage`, `communication` côté Arduino) doit être fusionné avant : il crée l'essentiel des paires.

## Approches

1. **Jumelles trouvées par le chemin, avec un champ pour les exceptions (retenue).** Deux pages sont jumelles si elles ont le même chemin relatif sous `micropython/` et sous `arduino/`. Un champ de front matter `jumelle:` déclare une jumelle de nom différent. Rien à annoter pour les pages déjà en miroir ; toute nouvelle page en miroir est appariée d'office.
2. Jumelles déclarées page par page (`jumelle:` partout). Écartée : une vingtaine de pages à annoter, et un champ oublié cache une paire manquante au rapport.
3. Une page par sujet avec des onglets MicroPython / Arduino. Écartée : fusionne les arbres, change toutes les URL, et masque ce qui manque d'un côté.

## Ce qui est décidé

- **Appariement.** Par chemin relatif (`micropython/X.md` ↔ `arduino/X.md`, `index.md` compris), une fois les arbres réorganisés pour converger (voir « Décidé après relecture »). `jumelle: aucune` marque une page volontairement sans jumelle : elle sort de la liste des pages sans jumelle, mais reste comptée à part.
- **Sélecteur.** Un composant React affiché en haut du contenu des pages de `docs/software/micropython/` et `docs/software/arduino/` qui ont une jumelle, par une enveloppe du composant de thème qui affiche le contenu d'une page de doc. Il montre les deux langages, celui de la page courante actif. Le lien vers la jumelle est calculé au build (pas de requête à l'exécution).
- **Conservation de l'ancre.** Si l'ancre courante existe dans la jumelle (même identifiant de titre), le lien la garde ; sinon il mène en haut de la jumelle. Le calcul se fait côté navigateur au clic, à partir de la liste des ancres de la jumelle fournie au build.
- **Rapport.** Un script lancé avant le build (comme les autres étapes de `prebuild`) parcourt les deux arbres et écrit :
  - une page `docs/software/parite.md`, hors menu (voir plus bas), générée, ignorée par git ou régénérée à chaque build, au choix du constructeur, mais jamais modifiée à la main ;
  - un résumé Markdown pour la CI (`$GITHUB_STEP_SUMMARY` quand la variable existe).
- **Sections comparées.** Les titres de niveau 2 et 3, normalisés (minuscules, accents et ponctuation retirés). Deux sections se correspondent si leurs titres normalisés sont égaux.
- **Fonctions comparées.** Les identifiants appelés dans les blocs de code (`nom(`), normalisés en retirant `_` et la casse, pour que `heading_tilt_compensated` et `headingTiltCompensated` se correspondent. Une liste d'exclusions (mots du langage, fonctions de la bibliothèque standard comme `print`, `delay`, `Serial`) évite le bruit.
- **Non bloquant.** Le script sort toujours en 0 ; un écart ne fait jamais échouer le build ni la CI.

## Décidé après relecture

**Par le mainteneur :**

- **Arborescences qui convergent** plutôt que des paires déclarées. Les pages similaires prennent le même nom et la même place des deux côtés :

  | Sujet                             | MicroPython                                                                      | Arduino                                                                             |
  | --------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
  | Premier essai pas à pas           | `premier-essai` (reste)                                                          | `exemples/premier-essai` → `premier-essai`                                          |
  | Installer le logiciel de la carte | `install` → `installation`                                                       | `bibliotheques` → `installation`                                                    |
  | Reconnaître la carte              | section « Reconnaître la carte » de `capteurs/index` → `carte`                   | `carte` (reste)                                                                     |
  | Outils                            | `thonny`, `mpremote`, `vittascience` → `outils/…`, plus un court `outils/index`  | `arduino-ide`, `platformio`, `codespace` → `outils/…`, plus un court `outils/index` |
  | Déjà en miroir                    | `index`, `conventions`, `capteurs/…`, `ecran`, `io`, `stockage`, `communication` | idem                                                                                |

- **Redirections** : chaque adresse déplacée redirige vers la nouvelle (`@docusaurus/plugin-client-redirects`). Les liens des autres dépôts (starter : 15, devcontainer : 3) sont ensuite mis à jour pour ne plus passer par une redirection. Le robot `suivre-exemples-arduino.yml` et son test écrivent `arduino/platformio.md` en dur : ils suivent le déplacement dans la même PR, relue par la session qui porte la CI.
- **Redirections permanentes, ancre comprise.** Certaines anciennes adresses sont figées hors du dépôt et ne seront jamais mises à jour : le flasher de chaque image publiée du Codespace pointe vers `arduino/codespace#le-bouton-redémarrer-la-carte-ne-fonctionne-pas`, et les dépôts d'élèves gardent leur image. Les redirections ne se retirent donc jamais. La page de redirection doit recopier l'ancre (`location.hash`) : à vérifier dans le plugin et par un essai sur le build (ouvrir l'ancienne adresse avec une ancre et constater l'arrivée sur la bonne section), sinon fournir sa propre page de redirection. Les titres qui portent une ancre citée de l'extérieur gardent exactement leur texte dans la nouvelle page.
- **Liens à mettre à jour hors du wiki**, une fois les nouvelles adresses fixées (fusion du wiki d'abord) : le tuteur IA d'arduino-steami-starter (`AGENTS.md`, `.github/copilot-instructions.md`, qui doivent rester identiques, et `.agents/skills/approfondir-une-notion/SKILL.md`) et le lien du flasher d'arduino-steami-devcontainer (`.devcontainer/source/flasher/index.html`, une nouvelle image en découle ; la session « Petites corrections » s'en charge). Dans le wiki, `src/components/EssayerExemple/EtapesDaplink.js` contient un lien vers `arduino/codespace#…` : le build l'attrapera.
- **Le champ `jumelle:` pour des noms différents disparaît.** Il ne reste que `jumelle: aucune`, pour une page volontairement seule : côté MicroPython `essayer` et `avance` ; côté Arduino `premiers-programmes` et `contribuer`. Le dossier `arduino/exemples/` sort de l'appariement par règle ; le rapport le mentionne en une ligne.
- **Page de rapport hors menu** : accessible par son adresse et par un lien en bas des deux index, absente de la barre latérale.

**Appels du rédacteur (à corriger si besoin) :**

- **Titres qui diffèrent un peu.** Deux sections se correspondent si leurs titres normalisés sont égaux, ou s'ils ont le même ensemble de mots significatifs (sans « et », « de », « la »…), pour que « Température, humidité, pression » et « Pression, humidité et température » se correspondent. Une section volontairement présente d'un seul côté se déclare dans le front matter (`parite_sections_seules: [« De MicroPython à Arduino »]`), et le rapport la range à part au lieu de la signaler comme un écart. Le sélecteur garde l'ancre seulement quand l'identifiant de titre est identique, sans rapprochement : une ancre approchée risquerait de mener au mauvais endroit.
- **Code des croquis `file=`.** Il compte : c'est l'essentiel des exemples Arduino, et comparer les exemples est le but. Le script résout ces blocs comme `plugins/remark-code-file.js` et tourne après les étapes de `prebuild` qui récupèrent `.external/`. Un fichier absent n'est pas une erreur : le rapport le signale comme « non lu ».
- **Ordre.** Les deux découpages des pages Capteurs sont fusionnés (#392, #394). Ensuite : la réorganisation qui fait converger les arbres (avec redirections), puis le sélecteur et le rapport.
- **Liens du rapport.** Le rapport ne lie que des pages et des ancres qu'il vient lui-même de lire dans les fichiers, pour ne jamais casser le build ; une ancre douteuse est écrite en texte, sans lien.

## Laissé au constructeur

- Le composant de thème à envelopper et la façon de lui passer les données de paires (plugin Docusaurus, données globales ou fichier JSON généré).
- Le format exact de la page de rapport (tableaux par paire, totaux en tête).
- La liste d'exclusions de départ des fonctions, à ajuster en voyant le premier rapport.
- Les tests (`node --test`) du script d'appariement et de comparaison.

## Partie D : adresses cohérentes et préparation d'une version anglaise

Ajouté le 2026-11-28, décidé par le mainteneur.

**Constat.** Les adresses mélangent l'anglais et le français (`/docs/software/arduino/capteurs/`).

**Objectif.** Le français garde des adresses entièrement françaises (`/docs/logiciel/arduino/capteurs/`). Une future version anglaise aura des adresses entièrement anglaises (`/en/docs/software/arduino/sensors/`). Rien n'est traduit dans ce chantier : il pose seulement l'infrastructure.

**Approche retenue : la traduction standard de Docusaurus (i18n).**

- Langues `fr` (par défaut, sans préfixe) et `en` (préfixe `/en/`) dans `docusaurus.config.js`, avec le sélecteur de langue de la barre de navigation.
- Les dossiers et fichiers source prennent des noms anglais (`docs/software/arduino/sensors/…`), ce qui donne les adresses anglaises. Chaque page française porte un `slug` français (`/logiciel/arduino/capteurs/`), produit par un script à partir d'une table de correspondance des segments (`software` → `logiciel`, `hardware` → `materiel`, `sensors` → `capteurs`…), que le mainteneur valide avant la réalisation.
- Une page sans traduction anglaise s'affiche en français sous `/en/` (comportement de Docusaurus).
- Toutes les adresses actuelles redirigent vers les nouvelles adresses françaises, ancre comprise, comme en partie A.

**Écartée : les deux arbres dans le même site sans préfixe** (`/docs/software/…` en anglais, `/docs/logiciel/…` en français). Il aurait fallu un sélecteur de langue maison, et l'interface (menus, boutons) serait restée dans une seule langue.

**Conséquences connues.**

- Le build construit deux langues, et la CI dure environ deux fois plus longtemps.
- Les outils qui citent des chemins de pages (robots, scripts de vérification, rapport de parité de la partie B) travaillent sur les fichiers source, et non sur les adresses publiées. Le rapport et le sélecteur de la partie B lisent les adresses publiées dans les métadonnées de Docusaurus, sans les recalculer à partir du chemin.
- Les liens des autres dépôts (README des bibliothèques, starter, devcontainer, flasher) continuent de fonctionner par les redirections, puis sont mis à jour.
