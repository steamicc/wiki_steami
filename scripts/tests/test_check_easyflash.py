"""scripts/check-easyflash.py : easyflash.json a le bon format ({"release":
"vX.Y[.Z]"}, rien d'autre), et les pages qui disent quelle version de
DapLink-EasyFlash télécharger la lisent dans ce fichier au lieu de l'écrire
en dur. Le robot suivre-easyflash fait avancer ce fichier.

Les passages qui décrivent le code ou les essais d'une version précise
(« Avec la v1.4.1, … », liens blob/v1.4.1/…) restent permis."""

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
SCRIPT = RACINE / "scripts" / "check-easyflash.py"

spec = importlib.util.spec_from_file_location("check_easyflash", SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

IMPORT = "import easyflash from '@site/easyflash.json';\n"
TAG = ("export const easyflashTag = "
       "`https://github.com/steamicc/DapLink-EasyFlash/releases/tag/${easyflash.release}`;\n")
BONNE_PAGE = (
    "---\ntitle: Page\n---\n\n" + IMPORT + "\n" + TAG + "\n# Page\n\n"
    "1. Télécharger l'archive `xpack` de son système. Prendre la dernière version, "
    "<a href={easyflashTag}>{easyflash.release}</a> : c'est la version recommandée. "
    "Les versions antérieures à la v1.3 n'installent pas de pile radio.\n\n"
    "Avec la v1.4.1, `Wireless stack v1.20.0 is now flashed !` marque la fin. D'après le code "
    "([`fus_upgrade.rs`](https://github.com/steamicc/DapLink-EasyFlash/blob/v1.4.1/src/fus_upgrade.rs)), "
    "la v1.4.1 attend 5 s. Les versions v1.4.0 et suivantes présélectionnent BLE HCI Layer.\n\n"
    "| Programme  | Version |\n| ---------- | ------- |\n"
    "| Pile radio | Fournie par DapLink-EasyFlash, dernière version <a href={easyflashTag}>"
    "{easyflash.release}</a> |\n"
)


class Bac:
    """Racine de dépôt factice : easyflash.json et pages de type 1."""

    def __init__(self, test, json_texte='{\n  "release": "v1.4.2"\n}\n', pages=None):
        self.dir = Path(tempfile.mkdtemp())
        test.addCleanup(shutil.rmtree, self.dir, True)
        if json_texte is not None:
            (self.dir / "easyflash.json").write_text(json_texte, encoding="utf-8")
        if pages is None:
            pages = {p: BONNE_PAGE for p in module.PAGES}
        for chemin, texte in pages.items():
            p = self.dir / chemin
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(texte, encoding="utf-8")

    def lancer(self):
        out = io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            code = module.main([str(self.dir)])
        return code, out.getvalue()


class TestFichierJson(unittest.TestCase):
    def test_formats_acceptes(self):
        for release in ("v1.4.2", "v1.3", "v2.0.10"):
            with self.subTest(release):
                self.assertEqual(module.verifier_json(f'{{"release": "{release}"}}'), [])

    def test_formats_refuses(self):
        for texte in (
            "",
            "pas du json",
            "[]",
            "{}",
            '{"release": 1.4}',
            '{"release": "1.4.2"}',
            '{"release": "v1.4.2-rc1"}',
            '{"release": "v1"}',
            '{"release": "v1.4.2.1"}',
            '{"release": "latest"}',
            '{"release": "v1.4.2", "sha256": "abc"}',   # le wiki ne sert pas les archives
            '{"version": "v1.4.2"}',
        ):
            with self.subTest(texte):
                self.assertTrue(module.verifier_json(texte))

    def test_fichier_absent_ou_invalide_fait_echouer(self):
        for json_texte in (None, '{"release": "1.4.2"}\n'):
            with self.subTest(json_texte):
                code, sortie = Bac(self, json_texte=json_texte).lancer()
                self.assertNotEqual(code, 0)
                self.assertIn("easyflash.json", sortie)


class TestPages(unittest.TestCase):
    def test_bonne_page_acceptee(self):
        self.assertEqual(module.verifier_page(BONNE_PAGE), [])
        self.assertEqual(Bac(self).lancer(), (0, ""))

    def test_version_a_telecharger_ecrite_en_dur_refusee(self):
        for phrase in (
            "Prendre la [v1.4.1](https://github.com/steamicc/DapLink-EasyFlash/releases/tag/v1.4.1) "
            "ou plus récente : c'est la version recommandée.",
            "en v1.4.1 ou plus récente (version recommandée), en suivant la page.",
            "Télécharger DapLink-EasyFlash v1.4.2 depuis les releases.",
            "Prendre la v1.4.2.",
            "| Pile radio | Fournie par DapLink-EasyFlash v1.3 ou plus récente, v1.4.1 recommandée |",
            "Utiliser la dernière version, v1.4.2, de l'outil.",
            '<a href="https://github.com/steamicc/DapLink-EasyFlash/releases/tag/v1.4.2">outil</a>',
            "[archive](https://github.com/steamicc/DapLink-EasyFlash/releases/download/v1.4.2/"
            "easy_flash_daplink-v1.4.2-xpack-windows.zip)",
        ):
            with self.subTest(phrase):
                problemes = module.verifier_page(BONNE_PAGE + "\n" + phrase + "\n")
                self.assertTrue(problemes)
                self.assertEqual(problemes[0][0], BONNE_PAGE.count("\n") + 2)

    def test_page_sans_le_fichier_json_refusee(self):
        sans_import = BONNE_PAGE.replace(IMPORT, "")
        self.assertTrue(module.verifier_page(sans_import))
        sans_usage = IMPORT + "\n# Page\n\nTélécharger l'outil depuis les releases.\n"
        self.assertTrue(module.verifier_page(sans_usage))

    def test_passages_sur_une_version_essayee_acceptes(self):
        texte = BONNE_PAGE + (
            "\nLa procédure a été vérifiée sur une V1c avec DapLink-EasyFlash v1.3.\n\n"
            "Avec la v1.4.0 et les versions antérieures, la dernière ligne s'affiche avant la fin.\n\n"
            "Depuis la v1.4.2, l'archive Linux utilise son propre OpenOCD.\n\n"
            "![Onglet Wireless Stack de DapLink-EasyFlash v1.3](/img/x.png)\n"
        )
        self.assertEqual(module.verifier_page(texte), [])

    def test_page_de_type_1_absente(self):
        pages = {p: BONNE_PAGE for p in module.PAGES[1:]}
        code, sortie = Bac(self, pages=pages).lancer()
        self.assertNotEqual(code, 0)
        self.assertIn(module.PAGES[0], sortie)

    def test_lien_en_dur_refuse_dans_toutes_les_pages(self):
        pages = {p: BONNE_PAGE for p in module.PAGES}
        pages["docs/autre/page.md"] = (
            "Voir la [v1.4.1](https://github.com/steamicc/DapLink-EasyFlash/releases/tag/v1.4.1).\n")
        code, sortie = Bac(self, pages=pages).lancer()
        self.assertNotEqual(code, 0)
        self.assertIn("docs/autre/page.md:1", sortie)

    def test_pages_de_type_1(self):
        self.assertEqual(sorted(module.PAGES), sorted([
            "docs/software/preparer/pile-radio/easyflash.md",
            "docs/manufacturing/preparation/pile-radio.md",
            "docs/manufacturing/preparation/bootloader-daplink.md",
            "docs/manufacturing/index.md",
        ]))


class TestDepotDuWiki(unittest.TestCase):
    """easyflash.json et les pages actuelles du wiki passent le contrôle."""

    def test_depot_passe(self):
        res = subprocess.run([sys.executable, str(SCRIPT)], cwd=RACINE,
                             capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, res.stdout + res.stderr)

    def test_release_epinglee(self):
        self.assertEqual(module.verifier_json((RACINE / "easyflash.json").read_text(encoding="utf-8")), [])


if __name__ == "__main__":
    unittest.main()
