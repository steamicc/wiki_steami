"""
Croquis Arduino écrits en ligne dans les pages du wiki : repérage des blocs de
code et lecture de leur marquage.

Un bloc en ligne est un bloc de code délimité (``` ou ~~~) dans un langage de
croquis (cpp, c++, ino, arduino) sans `file=` dans sa meta. Il est « complet »
s'il contient `setup(` et `loop(` : c'est alors un croquis qui doit porter dans
sa meta soit `sample=page/exemple` (à reprendre dans arduino-steami-sample), soit
`norun` (fragment pédagogique, src/main.cpp PlatformIO, croquis volontairement
incomplet). Ces marques ne changent pas l'affichage du bloc.

Module commun au lint (check-inline-sketches.py), au robot qui ajoute les
croquis au sample et à la conversion des blocs en inclusions.
"""

import re
from dataclasses import dataclass
from pathlib import Path

# Langages d'un bloc de code tenu pour un croquis Arduino.
LANGAGES_CROQUIS = ("cpp", "c++", "ino", "arduino")
# Ancien format des ids du sample (examples/<GROUPE>/<Nom>/<Nom>.ino), accepté
# tant que les croquis ne sont pas tous renommés ; à retirer ensuite.
GROUPES_ANCIENS = ("CAPTEURS", "ECRAN", "PREMIERS", "CARTE", "BOUTONS", "BUZZER")
MOTIF_ID_ANCIEN = re.compile(r"^[A-Z0-9_-]+/[A-Za-z0-9_]+$")
# Nouveau format des ids du sample : page/exemple en minuscules et tirets
# (examples/<page>/<exemple>/<exemple>.ino), `page` étant le dernier segment
# d'une page de docs/software/arduino/.
MOTIF_ID_SAMPLE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*/[a-z0-9]+(?:-[a-z0-9]+)*$")


def id_sample_valide(ident):
    """L'id a-t-il la forme d'un id de croquis du sample (nouveau ou ancien format) ?"""
    return bool(MOTIF_ID_SAMPLE.match(ident) or MOTIF_ID_ANCIEN.match(ident))


def pages_arduino(racine):
    """Dernier segment (sans .md) de chaque page de docs/software/arduino/ sous
    `racine`, sous-dossiers compris : les valeurs possibles de `page`."""
    dossier = Path(racine) / "docs" / "software" / "arduino"
    if not dossier.is_dir():
        return set()
    return {p.stem for p in dossier.rglob("*.md") if p.is_file()}


def id_sample_connu(ident, pages):
    """Id de forme valide dont le groupe (ancien format) ou la page (nouveau
    format, parmi `pages`) existe."""
    if MOTIF_ID_SAMPLE.match(ident):
        return ident.split("/", 1)[0] in pages
    return bool(MOTIF_ID_ANCIEN.match(ident)) and ident.split("/", 1)[0] in GROUPES_ANCIENS

ECRITURES_DEFAUT = Path(__file__).resolve().parent / "arduino-ecritures.txt"
# Commentaires // et /* */ et chaînes "…" ou '…' d'un code C++ : le plus long
# jeton gagne, donc un « // » dans une chaîne ne commence pas un commentaire.
COMMENTAIRE_OU_CHAINE = re.compile(
    r"""//[^\n]*|/\*.*?\*/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'""", re.DOTALL
)


def lire_ecritures(chemin=ECRITURES_DEFAUT):
    """(accès, appels) de scripts/arduino-ecritures.txt : `accès` associe une
    classe aux méthodes de SteamiBoard qui en rendent un objet ; `appels` est
    la liste des (classe, méthode) qui écrivent un stockage persistant."""
    acces = {}
    appels = []
    for ligne in Path(chemin).read_text(encoding="utf-8").splitlines():
        ligne = ligne.split("#", 1)[0].strip()
        if not ligne:
            continue
        if ligne.startswith("@acces "):
            _, classe, accesseur = ligne.split()
            acces.setdefault(classe, []).append(accesseur)
        else:
            classe, _, methode = ligne.partition("::")
            appels.append((classe, methode))
    return acces, appels


def ecritures_du_code(code, regles):
    """Appels `Classe::méthode` d'écriture persistante du code d'un croquis, dans
    l'ordre de la liste. Détection : voir l'en-tête de arduino-ecritures.txt
    (l'appel doit partir d'une variable de la classe ou de son accesseur)."""
    acces, appels = regles
    code = COMMENTAIRE_OU_CHAINE.sub(" ", code)
    trouves = []
    for classe in dict.fromkeys(c for c, _ in appels):
        # Variables déclarées « Classe [&*] nom », ou initialisées par l'accesseur.
        noms = set(re.findall(rf"\b{classe}\s*[&*]?\s*(\w+)", code))
        accesseurs = "|".join(re.escape(a) for a in acces.get(classe, []))
        if accesseurs:
            noms |= set(re.findall(rf"\b(\w+)\s*=[^;=]*\b(?:{accesseurs})\s*\(\s*\)", code))
        departs = [rf"\b(?:{'|'.join(map(re.escape, sorted(noms)))})"] if noms else []
        if accesseurs:
            departs.append(rf"\b(?:{accesseurs})\s*\(\s*\)")
        for _, methode in (a for a in appels if a[0] == classe):
            if any(re.search(rf"{d}\s*(?:\.|->)\s*{methode}\s*\(", code) for d in departs):
                trouves.append(f"{classe}::{methode}")
    return trouves


# Délimiteur de bloc de code : au moins trois ` ou trois ~ (CommonMark).
CLOTURE = re.compile(r"^(`{3,}|~{3,})(.*)$")
# Jetons de la meta : clé=valeur (valeur entre guillemets possible), texte
# entre guillemets ou mot seul. Un `norun` dans un titre n'est pas une marque.
JETON = re.compile(r"""([\w-]+)=(?:"([^"]*)"|'([^']*)'|(\S*))|"[^"]*"|'[^']*'|(\S+)""")
SETUP = re.compile(r"\bsetup\s*\(")
LOOP = re.compile(r"\bloop\s*\(")
# En-tête des croquis du wiki dans le sample, comme dans plugins/remark-code-file.js.
ENTETE_SAMPLE = re.compile(r"^// Croquis de la page du wiki[^\n]*\n(?://[^\n]*\n)*\n*")


def code_sans_entete(texte):
    """Code d'un croquis du sample sans son en-tête « // Croquis de la page du
    wiki … », fins de ligne en \\n : comparable au `code` d'un Bloc."""
    return ENTETE_SAMPLE.sub("", texte.replace("\r\n", "\n"), count=1)


def meme_code(publie, code):
    """Le croquis publié (en-tête compris) a-t-il le code du bloc ?"""
    return code_sans_entete(publie).strip("\n") == code.strip("\n")


def meta_sans_sample(meta):
    """Meta d'un bloc sans ses jetons `sample=…` et `confirm=…` (qui ne servent
    qu'à la conversion), le reste (title=, {1-3}, showLineNumbers…) tel quel,
    une seule espace à la place de chaque jeton."""
    morceaux = []
    debut = 0
    for m in JETON.finditer(meta):
        if m.group(1) in ("sample", "confirm"):
            morceaux.append(meta[debut : m.start()].strip())
            debut = m.end()
    morceaux.append(meta[debut:].strip())
    return " ".join(m for m in morceaux if m)


@dataclass(frozen=True)
class Bloc:
    """Bloc de croquis en ligne.

    fichier : chemin de la page (relatif à la racine du dépôt pour blocs()) ;
    ligne_debut, ligne_fin : lignes (à partir de 1) des délimiteurs ouvrant et
    fermant (dernière ligne de la page pour un bloc non fermé) ;
    meta : texte qui suit le langage sur la ligne ouvrante ;
    code : contenu du bloc, indentation du délimiteur retirée, lignes en \\n
    et \\n final ;
    id_sample : valeur de `sample=` (telle quelle, éventuellement vide), sinon None ;
    norun : marque `norun` présente ;
    confirm : valeur de `confirm="…"` (ce que le croquis modifie durablement,
    à recopier en `confirmation=` sur le bouton Téléverser), sinon None.
    """

    fichier: Path
    ligne_debut: int
    ligne_fin: int
    meta: str
    code: str
    id_sample: str | None
    norun: bool
    langage: str = "cpp"
    confirm: str | None = None

    @property
    def complet(self):
        return bool(SETUP.search(self.code) and LOOP.search(self.code))


def lire_meta(meta):
    """(id_sample, norun, file présent, confirm) d'une meta de bloc."""
    id_sample = None
    norun = False
    fichier = False
    confirm = None
    for m in JETON.finditer(meta):
        cle, mot = m.group(1), m.group(5)
        if cle == "sample" and id_sample is None:
            id_sample = next((g for g in m.group(2, 3, 4) if g is not None), "")
        elif cle == "confirm" and confirm is None:
            confirm = next((g for g in m.group(2, 3, 4) if g is not None), "")
        elif cle == "file":
            fichier = True
        elif mot == "norun":
            norun = True
    return id_sample, norun, fichier, confirm


def _desindenter(ligne, indent):
    """Retire au plus `indent` espaces en tête de ligne."""
    retrait = len(ligne) - len(ligne.lstrip(" "))
    return ligne[min(retrait, indent):]


def blocs_de_texte(texte, fichier):
    """Blocs de croquis en ligne d'une page, dans l'ordre."""
    resultat = []
    lignes = texte.splitlines()
    ouvert = None  # (délimiteur, indentation, ligne, langage, meta, lignes de code)
    for numero, ligne in enumerate(lignes, start=1):
        m = CLOTURE.match(ligne.lstrip())
        if ouvert is None:
            # Un délimiteur ``` ouvrant ne peut pas contenir de ` dans son info.
            if m and not (m.group(1)[0] == "`" and "`" in m.group(2)):
                info = m.group(2).strip()
                langage, _, meta = info.partition(" ")
                indent = len(ligne) - len(ligne.lstrip(" "))
                ouvert = (m.group(1), indent, numero, langage.lower(), meta.strip(), [])
            continue
        cloture, indent, debut, langage, meta, code = ouvert
        # Le bloc ne se ferme que sur le même caractère, au moins aussi long,
        # sans rien après : un ```` peut contenir des lignes ```.
        if (
            m
            and m.group(1)[0] == cloture[0]
            and len(m.group(1)) >= len(cloture)
            and not m.group(2).strip()
        ):
            _ajouter(resultat, fichier, debut, numero, langage, meta, code)
            ouvert = None
        else:
            code.append(_desindenter(ligne, indent))
    if ouvert is not None:
        _, _, debut, langage, meta, code = ouvert
        _ajouter(resultat, fichier, debut, len(lignes), langage, meta, code)
    return resultat


def _ajouter(resultat, fichier, debut, fin, langage, meta, code):
    if langage not in LANGAGES_CROQUIS:
        return
    id_sample, norun, inclusion, confirm = lire_meta(meta)
    if inclusion:
        return
    texte = "".join(f"{l}\n" for l in code)
    resultat.append(Bloc(Path(fichier), debut, fin, meta, texte, id_sample, norun, langage, confirm))


def lister_pages(dossier):
    """Pages *.md et *.mdx du dossier et de ses sous-dossiers, triées."""
    dossier = Path(dossier)
    if not dossier.is_dir():
        return []
    return sorted(p for p in dossier.rglob("*") if p.suffix in (".md", ".mdx") and p.is_file())


def blocs(docs_dir, racine=None):
    """Blocs de croquis en ligne de toutes les pages de docs_dir.

    Le chemin de chaque page est relatif à `racine` (par défaut le parent de
    docs_dir, la racine du dépôt pour docs/).
    """
    docs_dir = Path(docs_dir)
    racine = Path(racine) if racine is not None else docs_dir.parent
    resultat = []
    for page in lister_pages(docs_dir):
        texte = page.read_text(encoding="utf-8")
        resultat += blocs_de_texte(texte, page.relative_to(racine))
    return resultat
