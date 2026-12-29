"""Exécuter pour de vrai (bash) les étapes d'un robot, avec un faux `gh` (faux_gh.py) qui
simule les PR du dépôt et note chaque appel."""

import json
import os
import re
import shutil
import stat
import subprocess
import tempfile
from pathlib import Path

import yaml

RACINE = Path(__file__).resolve().parents[2]
FLUX = RACINE / ".github" / "workflows"
FAUX_GH = Path(__file__).resolve().parent / "faux_gh.py"
NOMS_BRANCHE = RACINE / ".validate-branch-namerc.js"
ROBOT = "semantic-release-updater"
# Contenu écrit par le faux curl quand aucun fichier n'est fourni.
TELECHARGE = b"archive"


def etapes(nom):
    return yaml.safe_load((FLUX / nom).read_text(encoding="utf-8"))["jobs"]["suivre"]["steps"]


def etape(nom, titre):
    for e in etapes(nom):
        if e.get("name") == titre:
            return e
    raise AssertionError(f"{nom} : étape « {titre} » introuvable")


def executable(chemin, contenu):
    chemin.write_text(contenu, encoding="utf-8")
    chemin.chmod(chemin.stat().st_mode | stat.S_IEXEC)


def pr(numero, branche, auteur=f"app/{ROBOT}", etat="OPEN", fork=False, mergeable="MERGEABLE",
       commits=None, brouillon=False, fusion_auto=True):
    if commits is None:
        commits = [f"{ROBOT}[bot]"]
    return {
        "number": numero,
        "state": etat,
        "headRefName": branche,
        "isCrossRepository": fork,
        "author": {"login": auteur},
        "mergeable": mergeable,
        "headRefOid": f"tete{numero}",
        "isDraft": brouillon,
        "autoMergeRequest": {"mergeMethod": "SQUASH"} if fusion_auto else None,
        "commits": [{"sha": f"c{numero}{i}", "author": {"login": a} if a else None}
                    for i, a in enumerate(commits)],
    }


class Bac:
    """Répertoire de travail, faux gh/sleep/curl et exécution d'une étape."""

    def __init__(self, test):
        self.dir = Path(tempfile.mkdtemp())
        test.addCleanup(shutil.rmtree, self.dir, True)
        self.bin = self.dir / "bin"
        self.bin.mkdir()
        self.travail = self.dir / "travail"
        self.travail.mkdir()
        executable(self.bin / "gh", f'#!/bin/sh\nexec python3 "{FAUX_GH}" "$@"\n')
        executable(self.bin / "sleep", "#!/bin/sh\nexit 0\n")
        # curl -fL ... -o <fichier> <url> : copie $FAUX_TELECHARGEMENT s'il est
        # donné, sinon écrit un contenu fixe.
        executable(self.bin / "curl", '#!/bin/sh\nwhile [ "$1" != "-o" ]; do shift; done\n'
                                      'if [ -n "$FAUX_TELECHARGEMENT" ]; then\n'
                                      '  cp "$FAUX_TELECHARGEMENT" "$2"\n'
                                      'else\n'
                                      '  printf archive > "$2"\n'
                                      'fi\n')
        self.etat = self.dir / "etat.json"
        self.journal = self.dir / "journal.jsonl"
        self.sortie = self.dir / "sortie.txt"

    def lancer(self, script, env, etat):
        self.etat.write_text(json.dumps(etat), encoding="utf-8")
        self.sortie.write_text("", encoding="utf-8")
        if self.journal.exists():
            self.journal.unlink()
        vide = self.dir / "gitconfig"
        vide.write_text("", encoding="utf-8")
        tout = {
            "PATH": f"{self.bin}:{os.environ['PATH']}",
            "HOME": str(self.dir),
            "GIT_CONFIG_GLOBAL": str(vide),
            "GIT_CONFIG_NOSYSTEM": "1",
            "FAUX_GH": str(self.etat),
            "FAUX_GH_LOG": str(self.journal),
            "GITHUB_OUTPUT": str(self.sortie),
            "GITHUB_REPOSITORY": "steamicc/wiki_steami",
            "RUNNER_TEMP": str(self.dir),
            "GH_TOKEN": "jeton",
            "APP_SLUG": ROBOT,
        }
        tout.update(env)
        res = subprocess.run(["bash", "-e", "-c", script], cwd=self.travail, env=tout,
                             capture_output=True, text=True)
        sorties = {}
        for ligne in self.sortie.read_text(encoding="utf-8").splitlines():
            if "=" in ligne:
                cle, valeur = ligne.split("=", 1)
                sorties[cle] = valeur
        appels = []
        if self.journal.exists():
            appels = [json.loads(l) for l in self.journal.read_text(encoding="utf-8").splitlines()]
        return res, sorties, appels


def regle_de_branche():
    """Motif de .validate-branch-namerc.js, lu par node (None sans node)."""
    node = shutil.which("node")
    if node is None:
        return None
    sortie = subprocess.run(
        [node, "-e", "process.stdout.write(require(process.argv[1]).pattern)", str(NOMS_BRANCHE)],
        capture_output=True, text=True, check=True,
    ).stdout
    return re.compile(sortie)
