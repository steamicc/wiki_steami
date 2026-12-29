"""scripts/epingler.sh et .github/epinglages.json, que lit le moteur d'épinglage."""

import json
import os
import re
import subprocess
import tempfile
import unittest
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
SCRIPT = RACINE / "scripts" / "epingler.sh"
SOURCES = json.loads((RACINE / ".github" / "epinglages.json").read_text(encoding="utf-8"))["sources"]


class TestConfiguration(unittest.TestCase):
    def test_chaque_commande_est_connue_du_script(self):
        connues = set(re.findall(r"^  ([a-z-]+)\)$", SCRIPT.read_text(encoding="utf-8"), re.M))
        for nom, source in SOURCES.items():
            for cle in ("apres", "verifier", "appliquer"):
                if cle in source:
                    with self.subTest(nom=nom, cle=cle):
                        self.assertIn(source[cle].removeprefix("bash scripts/epingler.sh "), connues)

    def test_chaque_fichier_epingle_existe(self):
        for nom, source in SOURCES.items():
            if "fichier" in source:
                with self.subTest(nom=nom):
                    contenu = json.loads((RACINE / source["fichier"]).read_text(encoding="utf-8"))
                    self.assertIn(source.get("cle", "version"), contenu)


class TestCroquisDuSample(unittest.TestCase):
    """L'archive et le clone viennent de faux outils ; la conversion est remplacée."""

    def lancer(self, sorties):
        with tempfile.TemporaryDirectory() as d:
            d = Path(d)
            (d / "note").touch()
            for nom, corps in (
                ("git", "exit 0"),
                ("unzip", "echo '{}'"),
                ("python3", 'for a; do [ "$p" = --sortie-github ] && printf "%s\\n" "$SORTIES" > "$a"; p=$a; done'),
            ):
                (d / nom).write_text(f"#!/bin/bash\n{corps}\n", encoding="utf-8")
                (d / nom).chmod(0o755)
            env = {**os.environ, "PATH": f"{d}:{os.environ['PATH']}", "SORTIES": sorties,
                   "EPINGLAGE_VERSION": "v1.0.0", "EPINGLAGE_FICHIER": "a.zip", "EPINGLAGE_NOTE": str(d / "note")}
            r = subprocess.run(["bash", str(SCRIPT), "croquis-sample"], cwd=d, env=env,
                               capture_output=True, text=True, check=False)
            return r, (d / "note").read_text(encoding="utf-8")

    def test_croquis_different_de_la_page_refuse(self):
        r, _ = self.lancer("differents=G/N")
        self.assertEqual(r.returncode, 1)
        self.assertIn("G/N", r.stderr)

    def test_croquis_convertis_et_ajoutes_cites_dans_la_pr(self):
        r, note = self.lancer("convertis=G/N\najoutes=G/M")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("remplacés par celui du sample : G/N", note)
        self.assertIn("ajoutés à `scripts/exemples-arduino-sample-a-documenter.txt` : G/M", note)


if __name__ == "__main__":
    unittest.main()
