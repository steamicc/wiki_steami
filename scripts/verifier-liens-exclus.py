#!/usr/bin/env python3
"""Vérifier au curl les liens des sites de fabricants que lychee exclut (wiki#98).

Depuis les runners GitHub, www.st.com, wiki.st.com, www.molex.com, www.tdk.com et
www.te.com bloquent le HTTP/1.1 (délai ou 403) et lychee y échoue, même avec des
en-têtes de navigateur : « HTTP/2 protocol error » pour www.st.com, wiki.st.com et
www.molex.com ; 403 pour www.tdk.com et www.te.com, même sur une page inventée,
donc sans distinguer un lien cassé. curl en HTTP/2,
avec les mêmes en-têtes, y obtient les vrais codes (200 sur une page qui existe, 404
sur une page inventée) : run https://github.com/steamicc/wiki_steami/actions/runs/46846039472.

Une seule source de vérité, .lychee.toml :
  - les domaines vérifiés ici sont les motifs de `exclude` placés entre les lignes
    DEBUT et FIN ci-dessous ;
  - user_agent, header, timeout et max_retries sont ceux de lychee.

Usage :
  verifier-liens-exclus.py [--rapport F] [--temoins-ok F] [--temoins-ko F] [CHEMIN...]

CHEMIN : fichiers Markdown ou dossiers (fichiers *.md, récursivement), comme
'docs/**/*.md' 'README.md' pour lychee. Les URL des domaines vérifiés y sont
extraites (hors blocs de code et code en ligne, que lychee ignore aussi).

Un lien passe si la réponse finale (redirections suivies) est 2xx ; 404 et 410
sont des liens cassés ; tout le reste (délai, erreur réseau, 403, 429, 5xx) est
réessayé puis compté comme échec. Un témoin OK doit passer ; un témoin KO (page
inventée) doit répondre 404 ou 410, sinon le script ne détecte plus les liens
cassés de ce site.

Sortie : 0 si tout passe, 1 si un lien ou un témoin échoue, 2 si la configuration
est invalide.
"""

import argparse
import re
import shlex
import subprocess
import sys
import time
import tomllib
from pathlib import Path

RACINE = Path(__file__).resolve().parents[1]
CONFIG_DEFAUT = RACINE / ".lychee.toml"
DEBUT = "# >>> vérifiés par scripts/verifier-liens-exclus.py"
FIN = "# <<< vérifiés par scripts/verifier-liens-exclus.py"

# Une URL peut contenir des parenthèses équilibrées (…/a_(b).html) ; une
# parenthèse seule la termine, comme dans [texte](https://…).
MOTIF_URL = re.compile(r"https?://(?:[^\s<>()\[\]\"'`]|\([^\s<>()\[\]\"'`]*\))+")
PONCTUATION_FINALE = ".,;:!?*_"
# Blocs de code clôturés, indentés compris (bloc dans une liste).
BLOC_DE_CODE = re.compile(
    r"^[ \t]*(`{3,}|~{3,}).*?^[ \t]*\1[ \t]*$", re.MULTILINE | re.DOTALL
)
CODE_EN_LIGNE = re.compile(r"`[^`\n]+`")
CODES_CASSES = {404, 410}


class ConfigInvalide(Exception):
    pass


def lire_config(texte):
    """Motifs vérifiés au curl, en-têtes, délai et nombre de réessais de .lychee.toml."""
    try:
        donnees = tomllib.loads(texte)
    except tomllib.TOMLDecodeError as e:
        raise ConfigInvalide(f"TOML illisible : {e}") from None
    if not isinstance(donnees.get("user_agent"), str):
        raise ConfigInvalide("user_agent absent")
    lignes = texte.splitlines()
    try:
        debut = next(i for i, l in enumerate(lignes) if l.strip() == DEBUT)
        fin = next(i for i, l in enumerate(lignes) if l.strip() == FIN and i > debut)
    except StopIteration:
        raise ConfigInvalide(f"marqueurs « {DEBUT} » et « {FIN} » absents") from None
    motifs = []
    for ligne in lignes[debut + 1 : fin]:
        ligne = ligne.strip()
        if not ligne or ligne.startswith("#"):
            continue
        litteral = ligne.rstrip(",").strip()
        try:
            motifs.append(tomllib.loads(f"m = {litteral}")["m"])
        except tomllib.TOMLDecodeError:
            raise ConfigInvalide(f"motif illisible entre les marqueurs : {ligne}") from None
    if not motifs:
        raise ConfigInvalide("aucun motif entre les marqueurs")
    exclus = donnees.get("exclude", [])
    for motif in motifs:
        if motif not in exclus:
            raise ConfigInvalide(f"motif hors de la liste exclude de lychee : {motif}")
    return {
        "motifs": [re.compile(m) for m in motifs],
        "user_agent": donnees["user_agent"],
        "entetes": donnees.get("header", {}),
        "delai": int(donnees.get("timeout", 30)),
        "reessais": int(donnees.get("max_retries", 3)),
    }


def extraire_urls(texte):
    """URL d'un texte Markdown, dans l'ordre, sans doublon, hors code."""
    texte = BLOC_DE_CODE.sub("", texte)
    texte = CODE_EN_LIGNE.sub("", texte)
    vues = []
    for url in MOTIF_URL.findall(texte):
        url = url.rstrip(PONCTUATION_FINALE)
        if url not in vues:
            vues.append(url)
    return vues


def concernee(url, motifs):
    return any(m.search(url) for m in motifs)


def fichiers_markdown(chemins):
    for chemin in chemins:
        chemin = Path(chemin)
        if chemin.is_dir():
            yield from sorted(chemin.rglob("*.md"))
        else:
            yield chemin


def collecter(chemins, motifs):
    """{url: [fichiers où elle apparaît]} pour les URL des domaines vérifiés."""
    pages = {}
    for fichier in fichiers_markdown(chemins):
        for url in extraire_urls(fichier.read_text(encoding="utf-8")):
            if concernee(url, motifs):
                pages.setdefault(url, []).append(str(fichier))
    return pages


def interroger(url, config, curl):
    """Code HTTP final (0 si aucune réponse) et message d'erreur de curl."""
    commande = list(curl) + [
        "-sS", "-o", "/dev/null", "-L", "--max-redirs", "10", "--http2",
        "--max-time", str(config["delai"]),
        "-A", config["user_agent"],
    ]
    for nom, valeur in config["entetes"].items():
        commande += ["-H", f"{nom}: {valeur}"]
    commande += ["-w", "%{http_code}", url]
    res = subprocess.run(commande, capture_output=True, text=True)
    sortie = res.stdout.strip()
    code = int(sortie) if sortie.isdigit() else 0
    return code, res.stderr.strip()


def verifier(url, config, curl, pause):
    """(code, erreur) final après les réessais ; 2xx, 404 et 410 ne sont pas réessayés."""
    for essai in range(config["reessais"] + 1):
        if essai:
            time.sleep(pause * essai)
        code, erreur = interroger(url, config, curl)
        if 200 <= code < 300 or code in CODES_CASSES:
            break
    return code, erreur


def decrire(code, erreur):
    if code == 0:
        return f"aucune réponse ({erreur or 'délai dépassé'})"
    return f"HTTP {code}"


def lire_temoins(fichier, motifs):
    urls = extraire_urls(Path(fichier).read_text(encoding="utf-8"))
    hors = [u for u in urls if not concernee(u, motifs)]
    if hors:
        raise ConfigInvalide(f"témoins hors des domaines vérifiés dans {fichier} : {', '.join(hors)}")
    return urls


def rapport_markdown(domaines, nb_liens, echecs, temoins_echoues):
    lignes = ["## Sites exclus de lychee, vérifiés au curl", ""]
    lignes.append(f"Domaines : {', '.join(f'`{d}`' for d in domaines)} (wiki#98).")
    lignes.append(f"{nb_liens} liens vérifiés, {len(echecs)} en échec.")
    if echecs:
        lignes += ["", "| Lien | Résultat | Pages |", "| --- | --- | --- |"]
        for url, resultat, pages in echecs:
            lignes.append(f"| <{url}> | {resultat} | {', '.join(pages)} |")
    if temoins_echoues:
        lignes += ["", "### Témoins en échec", ""]
        lignes += [f"- {t}" for t in temoins_echoues]
    return "\n".join(lignes) + "\n"


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("chemins", nargs="*", help="fichiers ou dossiers Markdown à vérifier")
    p.add_argument("--config", default=str(CONFIG_DEFAUT))
    p.add_argument("--rapport", help="fichier Markdown du rapport")
    p.add_argument("--temoins-ok", help="URL qui doivent passer")
    p.add_argument("--temoins-ko", help="URL inventées qui doivent répondre 404 ou 410")
    p.add_argument("--pause", type=float, default=5.0, help="pause de base entre deux essais (s)")
    p.add_argument("--curl", default="curl", help="commande curl")
    args = p.parse_args(argv)
    curl = shlex.split(args.curl)

    try:
        config = lire_config(Path(args.config).read_text(encoding="utf-8"))
        temoins_ok = lire_temoins(args.temoins_ok, config["motifs"]) if args.temoins_ok else []
        temoins_ko = lire_temoins(args.temoins_ko, config["motifs"]) if args.temoins_ko else []
    except ConfigInvalide as e:
        print(f"::error::Configuration invalide : {e}")
        return 2
    domaines = [m.pattern.replace("\\", "") for m in config["motifs"]]

    temoins_echoues = []
    for url in temoins_ok:
        code, erreur = verifier(url, config, curl, args.pause)
        print(f"témoin OK {url} -> {decrire(code, erreur)}")
        if not 200 <= code < 300:
            temoins_echoues.append(f"<{url}> devait passer : {decrire(code, erreur)}")
    for url in temoins_ko:
        code, erreur = verifier(url, config, curl, args.pause)
        print(f"témoin KO {url} -> {decrire(code, erreur)}")
        if code not in CODES_CASSES:
            temoins_echoues.append(
                f"<{url}> devait répondre 404 ou 410 : {decrire(code, erreur)}"
            )
    for t in temoins_echoues:
        print(f"::error::Témoin en échec : {t}")

    pages = collecter(args.chemins, config["motifs"])
    echecs = []
    for url, fichiers in pages.items():
        code, erreur = verifier(url, config, curl, args.pause)
        resultat = decrire(code, erreur)
        print(f"{url} -> {resultat}")
        if not 200 <= code < 300:
            echecs.append((url, resultat, fichiers))
            print(f"::error::Lien en échec ({resultat}) : {url} dans {', '.join(fichiers)}")

    if args.rapport:
        Path(args.rapport).parent.mkdir(parents=True, exist_ok=True)
        Path(args.rapport).write_text(
            rapport_markdown(domaines, len(pages), echecs, temoins_echoues), encoding="utf-8"
        )
    print(f"{len(pages)} liens vérifiés au curl, {len(echecs)} en échec, "
          f"{len(temoins_echoues)} témoins en échec.")
    return 1 if echecs or temoins_echoues else 0


if __name__ == "__main__":
    sys.exit(main())
