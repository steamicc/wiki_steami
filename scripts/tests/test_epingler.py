"""scripts/epingler.sh et .github/epinglages.json, que lit le moteur d'épinglage."""

import json
import os
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
SCRIPT = RACINE / "scripts" / "epingler.sh"
SOURCES = json.loads((RACINE / ".github" / "epinglages.json").read_text(encoding="utf-8"))["sources"]


class TestConfiguration(unittest.TestCase):
    def test_chaque_commande_est_connue_du_script(self):
        connues = set(re.findall(r"^  ([a-z-]+)\)$", SCRIPT.read_text(encoding="utf-8"), re.MULTILINE))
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


class AvecFauxOutils(unittest.TestCase):
    """Les commandes appelées par le script sont remplacées par de faux outils."""

    def lancer(self, source, outils, **env):
        with tempfile.TemporaryDirectory() as d:
            d = Path(d)
            (d / "note").touch()
            (d / "outils-arduino.json").write_text('{"image": "2026.12.116"}', encoding="utf-8")
            for nom, corps in outils.items():
                (d / nom).write_text(f"#!/bin/bash\n{corps}\n", encoding="utf-8")
                (d / nom).chmod(0o755)
            env = {**os.environ, "PATH": f"{d}:{os.environ['PATH']}", "EPINGLAGE_VERSION": "v1.0.0",
                   "EPINGLAGE_FICHIER": "a.zip", "EPINGLAGE_NOTE": str(d / "note"), **env}
            r = subprocess.run(["bash", str(SCRIPT), source], cwd=d, env=env,
                               capture_output=True, text=True, check=False)
            return r, (d / "note").read_text(encoding="utf-8")


ECRIT_LES_SORTIES = 'for a; do [ "$p" = --sortie-github ] && printf "%s\\n" "$SORTIES" > "$a"; p=$a; done; true'


class TestCroquisDuSample(AvecFauxOutils):
    def croquis(self, sorties):
        r, note = self.lancer("croquis-sample", {"git": "exit 0", "unzip": "echo '{}'",
                                                 "python3": ECRIT_LES_SORTIES}, SORTIES=sorties)
        self.assertEqual(r.returncode, 0, r.stderr)
        return note

    def test_croquis_different_de_la_page_cite_sans_bloquer(self):
        self.assertIn("remplacé par celui du sample", self.croquis("differents=G/N"))

    def test_croquis_convertis_et_ajoutes_cites_dans_la_pr(self):
        note = self.croquis("convertis=G/N\najoutes=G/M")
        self.assertIn("remplacés par celui du sample : G/N", note)
        self.assertIn("ajoutés à `scripts/exemples-arduino-sample-a-documenter.txt` : G/M", note)


class TestOutilsArduino(AvecFauxOutils):
    def verifier(self, image):
        vrai = f'exec {sys.executable} {RACINE}/scripts/suivre-outils-arduino.py "${{@:2}}"'
        gh = 'echo \'"image": "ghcr.io/steamicc/arduino-steami-devcontainer:\'"$IMAGE"\'"\''
        if not image:
            gh = "echo 'HTTP 503' >&2; exit 1"
        return self.lancer("outils-arduino-verifier", {"python3": vrai, "gh": gh}, IMAGE=image)[0]

    def test_image_plus_recente(self):
        self.assertEqual(json.loads(self.verifier("2026.12.117").stdout)["nouvelle"], "2026.12.117")

    def test_image_plus_ancienne_ignoree(self):
        self.assertEqual(json.loads(self.verifier("2026.12.100").stdout)["nouvelle"], "2026.12.116")

    def test_panne_de_gh_n_est_pas_une_version(self):
        r = self.verifier("")
        self.assertNotEqual(r.returncode, 0)
        self.assertNotIn("nouvelle", r.stdout)

    def test_rappels_dans_la_pr(self):
        def note(avant, apres):
            sorties = f"stm32duino_avant={avant}\nstm32duino_apres={apres}\ncarte_changee=false\nsans_outils=false"
            r, note = self.lancer("outils-arduino", {"python3": ECRIT_LES_SORTIES}, SORTIES=sorties)
            self.assertEqual(r.returncode, 0, r.stderr)
            return note
        self.assertIn("refaire la capture", note("3.1.0", "3.2.0"))
        self.assertEqual(note("3.1.0", "3.1.0"), "")


if __name__ == "__main__":
    unittest.main()
