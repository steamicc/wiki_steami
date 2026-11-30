"""scripts/check-versions-outils.py : aucune page de docs/ n'écrit en dur une
version d'outil Arduino (ststm32, framework-arduinoststm32, platformio,
STM32duinoBLE) ni la définition de la carte (bloc json avec "f_cpu"). Ces
valeurs viennent de outils-arduino.json et carte-steami.json, tenus à jour
par le robot suivre-outils-arduino.

Seuls les noms de paquets comptent : « depuis la version 0.38 » de la
bibliothèque ne déclenche rien."""

import contextlib
import importlib.util
import io
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
SCRIPT = RACINE / "scripts" / "check-versions-outils.py"

spec = importlib.util.spec_from_file_location("check_versions_outils", SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

CARTE_EN_DUR = """Texte.

```json
{
  "build": {
    "f_cpu": "64000000L"
  }
}
```
"""


class Bac:
    def __init__(self, test, pages):
        self.dir = Path(tempfile.mkdtemp())
        test.addCleanup(shutil.rmtree, self.dir, True)
        for chemin, texte in pages.items():
            p = self.dir / chemin
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(texte, encoding="utf-8")

    def lancer(self):
        out = io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            code = module.main([str(self.dir)])
        return code, out.getvalue()


class TestVersionsEnDur(unittest.TestCase):
    def test_version_ecrite_en_dur_refusee(self):
        for ligne in (
            "platform = ststm32@20.0.0",
            "platform = ststm32@~19.0.0",
            "  platformio/framework-arduinoststm32@4.30100.0",
            'python -m pip install "platformio==6.1.19"',
            "lib_deps = arduino-libraries/STM32duinoBLE@1.5.0",
        ):
            with self.subTest(ligne):
                bac = Bac(self, {"a/page.md": f"# Titre\n\n```ini\n{ligne}\n```\n"})
                code, sortie = bac.lancer()
                self.assertNotEqual(code, 0)
                self.assertIn("page.md:4", sortie)

    def test_motifs_du_brief(self):
        for texte in ("ststm32@20", "framework-arduinoststm32@4", "platformio==6",
                      "STM32duinoBLE@1"):
            with self.subTest(texte):
                self.assertTrue(module.verifier(f"x {texte} y\n"))

    def test_carte_en_dur_refusee(self):
        bac = Bac(self, {"page.md": CARTE_EN_DUR})
        code, sortie = bac.lancer()
        self.assertNotEqual(code, 0)
        self.assertIn("f_cpu", sortie)
        self.assertIn("page.md:3", sortie)

    def test_carte_en_dur_avec_titre_de_bloc(self):
        texte = CARTE_EN_DUR.replace("```json", '```json title="boards/steami.json"')
        self.assertTrue(module.verifier(texte))

    def test_page_mdx_aussi(self):
        bac = Bac(self, {"page.mdx": "platform = ststm32@20.0.0\n"})
        self.assertNotEqual(bac.lancer()[0], 0)

    def test_valeurs_lues_dans_les_fichiers_json(self):
        texte = (
            "<CodeBlock language=\"ini\">{`platform = ststm32@${outils.ststm32}\n"
            "  platformio/framework-arduinoststm32@${outils['framework-arduinoststm32']}\n"
            "lib_deps = https://github.com/steamicc/arduino-steami.git#${outils.STeaMi}`}"
            "</CodeBlock>\n\n"
            "<CodeBlock language=\"bash\">{`python -m pip install "
            "\"platformio==${outils['platformio-core']}\"`}</CodeBlock>\n\n"
            "<CodeBlock language=\"json\">{JSON.stringify(carte, null, 2)}</CodeBlock>\n"
        )
        bac = Bac(self, {"page.md": texte})
        self.assertEqual(bac.lancer(), (0, ""))

    def test_versions_de_la_bibliotheque_et_autres_blocs_acceptes(self):
        texte = (
            "Disponible depuis la version 0.38 de la bibliothèque STeaMi.\n\n"
            "La bibliothèque STM32duinoBLE est installée avec le paquet.\n\n"
            "```ini\nboard_build.f_cpu = 64000000L\n```\n\n"
            "```json\n{\"name\": \"STeaMi\"}\n```\n\n"
            "Le paquet ststm32 et platformio sont cités sans version.\n"
        )
        bac = Bac(self, {"page.md": texte})
        self.assertEqual(bac.lancer(), (0, ""))

    def test_autres_fichiers_ignores(self):
        bac = Bac(self, {"image.txt": "ststm32@20.0.0\n", "page.md": "Rien.\n"})
        self.assertEqual(bac.lancer()[0], 0)

    def test_dossier_absent(self):
        out = io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            code = module.main(["/dossier/qui/n/existe/pas"])
        self.assertNotEqual(code, 0)


class TestDocsDuWiki(unittest.TestCase):
    """Les pages actuelles du wiki passent le contrôle (étape de build.yml)."""

    def test_docs_passe(self):
        res = subprocess.run([sys.executable, str(SCRIPT), "docs"], cwd=RACINE,
                             capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, res.stdout + res.stderr)


if __name__ == "__main__":
    unittest.main()
