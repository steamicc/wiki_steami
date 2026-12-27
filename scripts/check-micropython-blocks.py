#!/usr/bin/env python3
"""
Vérifie les blocs MicroPython exécutables des pages du wiki : ceux qui reçoivent
le bouton « Essayer sur la carte » du greffon remark/micropython-run de @steamicc/docusaurus-steami.

Les blocs sont listés par scripts/blocs-micropython.mjs, qui analyse les pages
comme le build (même analyse Markdown/MDX, mêmes plugins remark) et rapporte la
décision du plugin : le CI vérifie exactement les blocs qui ont un bouton, y
compris dans une citation, une liste ou avec un meta séparé par une tabulation.
Une page que le plugin refuse (fichier annexe absent, hors de .external/, deux
fichiers de même nom…) est une erreur.

Pour chaque bloc exécutable :
1. le programme est du Python valide (ast.parse) ;
2. il n'importe aucun driver non gelé dans le firmware (sinon l'essai échoue sur
   la carte : cas d'un `run` explicite) ;
3. s'il est destructif, il porte `confirm="…"`. Destructif : il appelle une
   opération qui écrit ou efface un stockage persistant de la carte (voir
   ECRITURES), quelle que soit l'origine du bloc (en ligne, `file=`) ; ou c'est
   un exemple de la bibliothèque listé dans scripts/micropython-exemples-destructifs.txt
   (ajouts explicites pour ce que la détection manquerait).

Chaque ligne de cette liste doit désigner au moins un exemple de la bibliothèque.

Un bloc `file=` vers un main.py de micropython-steami-sample
(.external/micropython-steami-sample/examples/<page>/<exemple>/main.py) est
vérifié avec ses annexes, les autres .py de son dossier : chacun doit être du
Python valide, n'importer aucun driver non gelé (un module fourni par une
annexe est accepté, comme ceux d'une bibliothèque que le package.json du dossier
déclare et que le bouton installe), et le programme entier porte `confirm=` s'il est
destructif. Le plugin refuse un package.json qui n'a pas la forme attendue, et un
programme qui importe une de ces bibliothèques sans la déclarer, ou l'inverse ;
l'accord est revérifié ici par ast. Les balises <LienSample id="…" /> des pages doivent désigner un
dossier examples/<id> de ce dépôt.

Avec --non-listes, le script ne vérifie pas les pages : il écrit les exemples de
la bibliothèque détectés comme destructifs mais absents de la liste, un par
ligne (« <driver>/examples/<nom>.py<TAB><première opération> », triés), et sort
avec le code 0, liste vide comprise. Le robot suivre-micropython.yml s'en sert
pour signaler ces exemples dans sa PR : ils ne bloquent pas le build tant
qu'aucune page ne les lance sans confirm.

Usage :
    python3 scripts/check-micropython-blocks.py [--racine DIR] [--pages DIR]
                                                [--destructifs PATH]
    python3 scripts/check-micropython-blocks.py --non-listes [--racine DIR | --lib DIR]
                                                [--destructifs PATH]
"""

import argparse
import ast
import json
import re
import subprocess
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
DESTRUCTIFS_DEFAUT = Path(__file__).resolve().parent / "micropython-exemples-destructifs.txt"
LISTEUR = Path(__file__).resolve().parent / "blocs-micropython.mjs"
BIBLIOTHEQUES_JS = (
    Path(__file__).resolve().parent.parent
    / "node_modules/@steamicc/docusaurus-steami/src/greffon/bibliotheques.cjs"
)
DOSSIER_LIB = ".external/micropython-steami-lib/lib"
EXEMPLE_LIB = re.compile(r"^\.external/micropython-steami-lib/lib/([^/]+/examples/[^/]+\.py)$")
DOSSIER_SAMPLE = ".external/micropython-steami-sample"
PROGRAMME_SAMPLE = re.compile(
    r"^\.external/micropython-steami-sample/examples/[^/]+/[^/]+/main\.py$"
)
LIEN_SAMPLE = re.compile(r"<LienSample\b[^>]*?\bid=(?:\"([^\"]*)\"|'([^']*)'|\{\"([^\"]*)\"\})", re.S)
ID_SAMPLE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*/[a-z0-9]+(?:-[a-z0-9]+)*$")

def blocs_publies(pages, racine):
    """Blocs python des pages, avec la décision du plugin (voir scripts/blocs-micropython.mjs)."""
    entree = json.dumps(
        {"racine": str(racine), "pages": [{"chemin": str(c), "texte": t} for c, t in pages.items()]}
    )
    sortie = subprocess.run(
        ["node", str(LISTEUR)], input=entree, capture_output=True, text=True, encoding="utf-8"
    )
    if sortie.returncode != 0:
        raise RuntimeError(f"{LISTEUR.name} a échoué :\n{sortie.stderr}")
    return json.loads(sortie.stdout)


def modules_du_driver(dossier):
    """Noms importables d'un driver lib/<driver>/ ; à défaut, le nom du dossier (comme le plugin)."""
    dossier = Path(dossier)
    entrees = list(dossier.iterdir()) if dossier.is_dir() else []
    noms = {e.name for e in entrees if e.is_dir() and (e / "__init__.py").exists()} | {
        e.stem for e in entrees if e.is_file() and e.suffix == ".py" and e.name != "manifest.py"
    }
    return noms or {dossier.name.replace("-", "_")}


def dossiers_pilotes_v1ab():
    """Dossiers de lib/ des pilotes V1a/V1b, lus dans le greffon bibliotheques du paquet commun."""
    code = "process.stdout.write(JSON.stringify(require(process.argv[1]).PILOTES_V1AB.map((p) => p.dossier)))"
    sortie = subprocess.run(
        ["node", "-e", code, str(BIBLIOTHEQUES_JS)], capture_output=True, text=True, check=True
    )
    return set(json.loads(sortie.stdout))


def modules_non_geles(lib):
    """Noms importables des drivers marqués .not-frozen, hors pilotes V1a/V1b que le
    bouton installe sur ces cartes (comme le plugin)."""
    pilotes = dossiers_pilotes_v1ab()
    modules = set()
    for driver in sorted(Path(lib).iterdir()):
        if driver.is_dir() and (driver / ".not-frozen").exists() and driver.name not in pilotes:
            modules |= modules_du_driver(driver)
    return modules


def modules_importes(arbre):
    modules = set()
    for noeud in ast.walk(arbre):
        if isinstance(noeud, ast.Import):
            modules.update(alias.name.split(".")[0] for alias in noeud.names)
        elif isinstance(noeud, ast.ImportFrom) and noeud.level == 0 and noeud.module:
            modules.add(noeud.module.split(".")[0])
    return modules


def _motif(glob):
    return re.compile(
        "^" + "".join("[^/]*" if c == "*" else "[^/]" if c == "?" else re.escape(c) for c in glob) + "$"
    )


# Opérations qui écrivent ou effacent un stockage persistant de la carte
# (API de la bibliothèque au tag épinglé) :
# - DaplinkFlash (flash externe du DAPLink) : write, write_line, clear_flash ;
# - DaplinkBridge (zone de configuration du DAPLink) : write_config, clear_config ;
# - SteamiConfig : save (les set_* ne modifient que la copie en RAM) ;
# - UsbFile de la couche steami (fichier du disque USB) : set_name, write_line, clear.
# S'y ajoute calibrate(…, save=True) de Compass et Magnetometer, qui écrit la
# zone de configuration (voir _calibration_enregistree).
ECRITURES = {
    "DaplinkFlash": {"write", "write_line", "clear_flash"},
    "DaplinkBridge": {"write_config", "clear_config"},
    "SteamiConfig": {"save"},
    "UsbFile": {"set_name", "write_line", "clear"},
}
# Noms propres à ces opérations : détectés quel que soit l'objet, et aussi
# comme fonctions (config_zone.py les réécrit en I2C brut).
NOMS_SANS_AMBIGUITE = {"write_line", "clear_flash", "write_config", "clear_config"}


def _type_de(expression, types):
    """Classe de stockage d'une expression (variable typée, constructeur, .config), ou None."""
    if isinstance(expression, ast.Name):
        return types.get(expression.id)
    if isinstance(expression, ast.Call):
        fonction = expression.func
        nom = fonction.id if isinstance(fonction, ast.Name) else getattr(fonction, "attr", None)
        if nom == "config":
            return "SteamiConfig"  # Steami().config() rend la SteamiConfig de la carte
        return nom if nom in ECRITURES else None
    return None


def _calibration_enregistree(appel):
    """`x.calibrate(…, save=True)` ou `x.calibrate(12, True)` : la calibration de
    Compass ou de Magnetometer est écrite dans la zone de configuration. Seule une
    constante vraie compte : `save=False`, ou une variable, n'est pas signalée."""
    fonction = appel.func
    if not (isinstance(fonction, ast.Attribute) and fonction.attr == "calibrate"):
        return False
    valeurs = [mot.value for mot in appel.keywords if mot.arg == "save"]
    if len(appel.args) >= 2:
        valeurs.append(appel.args[1])
    return any(isinstance(v, ast.Constant) and v.value is True for v in valeurs)


def operations_persistantes(arbre):
    """Appels qui écrivent ou effacent un stockage persistant, « texte() (ligne N) », dans l'ordre."""
    types = {}
    for noeud in ast.walk(arbre):
        if isinstance(noeud, ast.Assign):
            genre = _type_de(noeud.value, types)
            if genre:
                for cible in noeud.targets:
                    if isinstance(cible, ast.Name):
                        types[cible.id] = genre
    operations = []
    for noeud in ast.walk(arbre):
        if not isinstance(noeud, ast.Call):
            continue
        fonction = noeud.func
        if isinstance(fonction, ast.Name):
            trouve = fonction.id in NOMS_SANS_AMBIGUITE
        elif isinstance(fonction, ast.Attribute):
            genre = _type_de(fonction.value, types)
            trouve = fonction.attr in NOMS_SANS_AMBIGUITE or (
                genre is not None and fonction.attr in ECRITURES[genre]
            )
        else:
            trouve = False
        if trouve or _calibration_enregistree(noeud):
            operations.append((noeud.lineno, f"{ast.unparse(fonction)}() (ligne {noeud.lineno})"))
    return [texte for _, texte in sorted(operations)]


def exemples_destructifs_detectes(lib):
    """{"<driver>/examples/<nom>.py": première opération persistante} pour les exemples de la lib."""
    resultat = {}
    for exemple in sorted(Path(lib).glob("*/examples/*.py")):
        try:
            operations = operations_persistantes(ast.parse(exemple.read_text(encoding="utf-8")))
        except SyntaxError:
            continue
        if operations:
            resultat[str(exemple.relative_to(lib))] = operations[0]
    return resultat


def destructifs_sans_exemple(motifs, lib):
    """Lignes de la liste des destructifs qui ne désignent aucun exemple (renommé, retiré)."""
    return [motif for motif in motifs if not any(Path(lib).glob(motif))]


def destructifs_non_listes(lib, motifs):
    """Exemples détectés comme destructifs qu'aucune ligne de la liste ne désigne,
    {"<driver>/examples/<nom>.py": première opération persistante}, triés par chemin."""
    compiles = [_motif(glob) for glob in motifs]
    return {
        exemple: operation
        for exemple, operation in sorted(exemples_destructifs_detectes(lib).items())
        if not any(motif.match(exemple) for motif in compiles)
    }


def lire_destructifs(chemin):
    lignes = Path(chemin).read_text(encoding="utf-8").splitlines()
    return [ligne.strip() for ligne in lignes if ligne.strip() and not ligne.strip().startswith("#")]


def annexes_du_sample(source, racine):
    """{nom: texte} des .py du dossier d'un main.py du sample, triés par nom, hors main.py
    et hors main-vittascience.py (variante pour les blocs, jamais jointe)."""
    dossier = Path(racine) / Path(source).parent
    return {
        f.name: f.read_text(encoding="utf-8")
        for f in sorted(dossier.glob("*.py"))
        if f.name not in ("main.py", "main-vittascience.py")
    }


def liens_sample_invalides(pages, racine):
    """Erreurs des <LienSample id="…" /> des pages : id mal formé ou dossier absent du sample."""
    exemples = Path(racine) / DOSSIER_SAMPLE / "examples"
    erreurs = []
    for page, texte in pages.items():
        for m in LIEN_SAMPLE.finditer(texte):
            id_ = next(g for g in m.groups() if g is not None)
            ou = f"{page}:{texte.count(chr(10), 0, m.start()) + 1}"
            if not ID_SAMPLE.match(id_):
                erreurs.append(f"{ou} : <LienSample id=\"{id_}\"> : id attendu <page>/<exemple> (minuscules et tirets)")
            elif not exemples.is_dir():
                erreurs.append(f"{ou} : <LienSample id=\"{id_}\"> : {DOSSIER_SAMPLE} absent, lancer « npm run prebuild »")
            elif not (exemples / id_).is_dir():
                erreurs.append(
                    f"{ou} : <LienSample id=\"{id_}\"> : aucun dossier examples/{id_} dans micropython-steami-sample"
                )
    return erreurs


def verifier(pages, racine, non_geles, destructifs, executables=None):
    """Erreurs des blocs exécutables ; `executables` (liste) reçoit leur position."""
    motifs = [(glob, _motif(glob)) for glob in destructifs]
    erreurs = []
    for bloc in blocs_publies(pages, racine):
        if "erreur" in bloc:
            erreurs.append(f"{bloc['page']} : {bloc['erreur']}")
            continue
        if not bloc["bouton"]:
            continue
        ou = f"{bloc['page']}:{bloc['ligne']}"
        m = EXEMPLE_LIB.match(bloc["source"] or "")
        exemple = m.group(1) if m else None
        if executables is not None:
            executables.append(ou + (f" ({exemple})" if exemple else ""))
        try:
            arbre = ast.parse(bloc["code"])
        except SyntaxError as e:
            erreurs.append(f"{ou} : erreur de syntaxe Python ligne {e.lineno} du bloc : {e.msg}")
            continue

        # Programme du sample : ses annexes sont analysées comme lui ; un module
        # qu'une annexe fournit n'est pas un driver du firmware.
        annexes = {}
        sample = bool(PROGRAMME_SAMPLE.match(bloc["source"] or ""))
        if sample:
            for nom, texte in annexes_du_sample(bloc["source"], racine).items():
                try:
                    annexes[nom] = ast.parse(texte)
                except SyntaxError as e:
                    erreurs.append(f"{ou} : annexe {nom} : erreur de syntaxe Python ligne {e.lineno} : {e.msg}")
        fournis = {Path(nom).stem for nom in annexes}
        # Bibliothèques que le bouton installe : leurs modules seront sur la carte.
        installes = set()
        importes = set().union(*(modules_importes(a) for a in (arbre, *annexes.values()))) - fournis
        for bibliotheque in bloc["dependances"]:
            modules = modules_du_driver(Path(racine) / DOSSIER_LIB / bibliotheque)
            installes |= modules
            if not modules & importes:
                erreurs.append(f"{ou} : bibliothèque {bibliotheque} déclarée mais jamais importée")
        for nom, source in [("", arbre), *annexes.items()]:
            non_gele = sorted((modules_importes(source) & non_geles) - fournis - installes)
            if non_gele:
                de = f"annexe {nom} d'un bloc" if nom else "bloc"
                conseil = "ajouter `norun`" if sample else "retirer `run`"
                erreurs.append(
                    f"{ou} : {de} exécutable qui importe un driver non gelé dans le firmware "
                    f"({', '.join(non_gele)}) : {conseil}"
                )

        if not bloc["confirmation"]:
            operations = operations_persistantes(arbre)
            for nom, source in annexes.items():
                operations += [f"{op} dans l'annexe {nom}" for op in operations_persistantes(source)]
            raison = f"appelle {operations[0]}" if operations else None
            if raison is None and exemple:
                raison = next((f"liste : {glob}" for glob, motif in motifs if motif.match(exemple)), None)
            if raison:
                nom = exemple or "bloc"
                erreurs.append(
                    f"{ou} : {nom} modifie la carte durablement ({raison}) : "
                    'porter confirm="<ce qui sera modifié>" (ou norun)'
                )
    erreurs += liens_sample_invalides(pages, racine)
    return erreurs


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[1])
    parser.add_argument("--racine", type=Path, default=RACINE)
    parser.add_argument("--pages", type=Path, default=None, help="dossier des pages (défaut : <racine>/docs)")
    parser.add_argument("--destructifs", type=Path, default=DESTRUCTIFS_DEFAUT)
    parser.add_argument(
        "--lib", type=Path, default=None, help=f"dossier lib/ de la bibliothèque (défaut : <racine>/{DOSSIER_LIB})"
    )
    parser.add_argument(
        "--non-listes",
        action="store_true",
        help="écrire les exemples détectés comme destructifs mais absents de la liste, sans vérifier les pages",
    )
    args = parser.parse_args(argv)

    racine = args.racine
    lib = args.lib or racine / DOSSIER_LIB
    if not lib.is_dir():
        print(f"Bibliothèque absente ({lib}) : lancer « npm run prebuild ».")
        return 1
    if args.non_listes:
        for exemple, operation in destructifs_non_listes(lib, lire_destructifs(args.destructifs)).items():
            print(f"{exemple}\t{operation}")
        return 0
    pages_dir = args.pages or racine / "docs"
    pages = {
        p.relative_to(racine) if p.is_relative_to(racine) else p: p.read_text(encoding="utf-8")
        for p in sorted(pages_dir.rglob("*.md*"))
        if p.suffix in (".md", ".mdx")
    }
    destructifs = lire_destructifs(args.destructifs)
    executables = []
    erreurs = verifier(pages, racine, modules_non_geles(lib), destructifs, executables)
    erreurs += [
        f"{args.destructifs.name} : « {motif} » ne désigne aucun exemple de la bibliothèque"
        for motif in destructifs_sans_exemple(destructifs, lib)
    ]
    print(f"{len(pages)} pages vérifiées, {len(executables)} bloc(s) exécutable(s) :")
    for position in executables:
        print(f"  {position}")
    if erreurs:
        print(f"\n{len(erreurs)} erreur(s) :\n")
        for erreur in erreurs:
            print(f"  {erreur}")
        return 1
    print("Blocs MicroPython exécutables valides.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
