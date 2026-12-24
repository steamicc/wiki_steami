"""Tests de fetch-demo.sh sans réseau : un faux curl copie une archive de test."""

import io
import json
import os
import shutil
import subprocess
import tempfile
import time
import unittest
import zipfile
from pathlib import Path

from test_fetch_micropython_sample import FAUX_CURL, archive_de_test, lien_symbolique, sha

SCRIPT = Path(__file__).resolve().parents[1] / "fetch-demo.sh"
VERSION = "9.8.7"
DOSSIER = "9-8-7"
SERVIS = "static/demo"
OUTILS = ".external/steami-demo"

CONTENU = {
    "LICENSE": "GPL\n",
    "demo/index.html": "<html></html>\n",
    "demo/assets/index-a.js": "1\n",
    "demo/simulateur/micropython.wasm": "wasm\n",
    "licences/npm/@codemirror/view.txt": "MIT\n",
    "outils/lecture.mjs": "export const lireProgramme = () => ({});\n",
}


@unittest.skipUnless(shutil.which("flock") and shutil.which("unzip"), "flock et unzip requis")
class TestFetchDemo(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.tmp, ignore_errors=True)
        self.work = self.tmp / "work"
        (self.work / "scripts").mkdir(parents=True)
        (self.work / "static").mkdir()
        shutil.copy(SCRIPT, self.work / "scripts" / SCRIPT.name)
        self.bin = self.tmp / "bin"
        self.bin.mkdir()
        (self.bin / "curl").write_text(FAUX_CURL)
        (self.bin / "curl").chmod(0o755)
        self.journal = self.tmp / "curl.log"
        self.archive = self.tmp / "archive.zip"
        self.deposer(archive_de_test(CONTENU))

    def epingler(self, version, sha256):
        (self.work / "demo.json").write_text(json.dumps({"version": version, "sha256": sha256}))

    def deposer(self, donnees, sha256=None, version=VERSION):
        self.archive.write_bytes(donnees)
        self.epingler(version, sha256 or sha(donnees))

    def executer(self, **extra):
        env = {k: v for k, v in os.environ.items() if k not in ("CI", "DEMO_ARCHIVE")}
        env.update(
            PATH=f"{self.bin}{os.pathsep}{os.environ['PATH']}",
            FAUX_CURL_JOURNAL=str(self.journal),
            FAUX_CURL_ARCHIVE=str(self.archive),
            **extra,
        )
        p = subprocess.run(["bash", f"scripts/{SCRIPT.name}"], cwd=self.work, env=env,
                           capture_output=True, text=True, timeout=60)
        return p.returncode, p.stdout, p.stderr

    def telechargements(self):
        return len(self.journal.read_text().splitlines()) if self.journal.exists() else 0

    def fichiers(self, dossier):
        racine = self.work / dossier
        return sorted(str(f.relative_to(racine)) for f in racine.rglob("*") if f.is_file())

    def rien_d_installe(self):
        self.assertFalse((self.work / SERVIS).exists())
        self.assertFalse((self.work / OUTILS).exists())
        self.assertEqual([n for n in os.listdir(self.work / ".external") if n.startswith(".fetch-")], [])

    def test_installe_la_page_servie_et_l_outil_a_part(self):
        code, _, err = self.executer()
        self.assertEqual(code, 0, err)
        # Servis : la page, à son numéro de version, avec les licences de ce qu'elle contient.
        self.assertEqual(self.fichiers(SERVIS), [
            f"{DOSSIER}/LICENSE",
            f"{DOSSIER}/assets/index-a.js",
            f"{DOSSIER}/index.html",
            f"{DOSSIER}/licences/npm/@codemirror/view.txt",
            f"{DOSSIER}/simulateur/micropython.wasm",
        ])
        self.assertEqual(self.fichiers(OUTILS), [".sha256", "SHA256SUMS", "outils/lecture.mjs"])
        self.assertEqual([n for n in os.listdir(self.work / ".external") if n.startswith(".fetch-")], [])

    def test_date_de_l_installation(self):
        # L'archive date tout de 1980 : Docusaurus, qui compare dates et tailles, garderait dans build/
        # la page d'une archive locale précédente, sous la même version.
        datee = io.BytesIO()
        with zipfile.ZipFile(io.BytesIO(archive_de_test(CONTENU))) as source, zipfile.ZipFile(datee, "w") as z:
            for nom in source.namelist():
                z.writestr(zipfile.ZipInfo(nom, (1980, 1, 1, 0, 0, 0)), source.read(nom))
        self.deposer(datee.getvalue())
        debut = time.time() - 5
        code, _, err = self.executer()
        self.assertEqual(code, 0, err)
        for fichier in (self.work / SERVIS).rglob("*"):
            if fichier.is_file():
                self.assertGreater(fichier.stat().st_mtime, debut, fichier)

    def test_deja_present(self):
        self.assertEqual(self.executer()[0], 0)
        code, out, _ = self.executer()
        self.assertEqual(code, 0)
        self.assertIn("déjà présent", out)
        self.assertEqual(self.telechargements(), 1)
        self.assertEqual(self.executer(FORCER_DEMO="1")[0], 0)
        self.assertEqual(self.telechargements(), 2)

    def test_page_effacee_refaite(self):
        self.assertEqual(self.executer()[0], 0)
        shutil.rmtree(self.work / SERVIS)
        self.assertEqual(self.executer()[0], 0)
        self.assertTrue((self.work / SERVIS / DOSSIER / "index.html").is_file())

    def test_nouvelle_version_remplace_tout_le_dossier(self):
        self.assertEqual(self.executer()[0], 0)
        self.deposer(archive_de_test({**CONTENU, "demo/index.html": "neuf\n"}), version="9.9.0")
        self.assertEqual(self.executer()[0], 0)
        self.assertEqual(os.listdir(self.work / SERVIS), ["9-9-0"])

    def test_meme_archive_sous_une_autre_version(self):
        self.assertEqual(self.executer()[0], 0)
        self.epingler("9.9.0", sha(self.archive.read_bytes()))
        self.assertEqual(self.executer()[0], 0)
        self.assertEqual(os.listdir(self.work / SERVIS), ["9-9-0"])

    def test_archive_locale_pour_un_essai(self):
        locale = self.tmp / "steami-demo.zip"
        locale.write_bytes(archive_de_test({**CONTENU, "demo/index.html": "locale\n"}))
        self.epingler("0.0.0", "0" * 64)
        code, out, err = self.executer(DEMO_ARCHIVE=str(locale))
        self.assertEqual(code, 0, err)
        self.assertIn("DEMO_ARCHIVE", out)
        self.assertEqual(self.telechargements(), 0)
        self.assertEqual((self.work / SERVIS / "0-0-0" / "index.html").read_text(), "locale\n")
        # L'archive a été reconstruite depuis : la nouvelle est prise.
        locale.write_bytes(archive_de_test({**CONTENU, "demo/index.html": "refaite\n"}))
        self.assertEqual(self.executer(DEMO_ARCHIVE=str(locale))[0], 0)
        self.assertEqual((self.work / SERVIS / "0-0-0" / "index.html").read_text(), "refaite\n")

    def test_archive_locale_remplacee_par_celle_epinglee_ensuite(self):
        locale = self.tmp / "steami-demo.zip"
        locale.write_bytes(archive_de_test({**CONTENU, "demo/index.html": "locale\n"}))
        self.assertEqual(self.executer(DEMO_ARCHIVE=str(locale))[0], 0)
        self.assertEqual(self.executer()[0], 0)
        self.assertEqual(self.telechargements(), 1)
        self.assertEqual((self.work / SERVIS / DOSSIER / "index.html").read_text(), "<html></html>\n")

    def test_archive_locale_refusee_en_ci_ou_absente(self):
        code, _, err = self.executer(DEMO_ARCHIVE=str(self.archive), CI="true")
        self.assertEqual(code, 1)
        self.assertIn("DEMO_ARCHIVE", err)
        self.assertFalse((self.work / SERVIS).exists())
        code, _, err = self.executer(DEMO_ARCHIVE=str(self.tmp / "absente.zip"))
        self.assertEqual(code, 1)
        self.assertIn("absente.zip", err)

    def test_epinglage_provisoire_refuse_sans_archive_locale(self):
        self.epingler("0.0.0", "0" * 64)
        code, _, err = self.executer()
        self.assertEqual(code, 1)
        self.assertIn("provisoire", err)
        self.assertIn("DEMO_ARCHIVE", err)
        self.assertEqual(self.telechargements(), 0)

    def test_epinglage_absent_ou_mal_forme(self):
        for version in ("v9.8.7", "../9.8.7", "9.8"):
            with self.subTest(version):
                self.epingler(version, "a" * 64)
                code, _, err = self.executer()
                self.assertEqual(code, 1)
                self.assertIn("demo.json", err)
        (self.work / "demo.json").unlink()
        code, _, err = self.executer()
        self.assertEqual(code, 1)
        self.assertIn("demo.json", err)

    def test_mauvais_sha256(self):
        self.deposer(archive_de_test(CONTENU), sha256="1" * 64)
        code, _, err = self.executer()
        self.assertEqual(code, 1)
        self.assertIn("sha256", err)
        self.rien_d_installe()

    def test_mauvais_sha256_laisse_l_existant(self):
        self.assertEqual(self.executer()[0], 0)
        self.deposer(archive_de_test(CONTENU), sha256="1" * 64)
        self.assertEqual(self.executer()[0], 1)
        self.assertTrue((self.work / SERVIS / DOSSIER / "index.html").is_file())
        self.assertTrue((self.work / OUTILS / "outils/lecture.mjs").is_file())

    def test_archive_douteuse_refusee(self):
        for extra, attendu in (
            ([("demo/../../evil.js", "x")], "hors du dossier"),
            ([("/tmp/evil.js", "x")], "hors du dossier"),
            ([lien_symbolique("demo/lien.js", "/etc/passwd")], "liens symboliques"),
        ):
            with self.subTest(attendu):
                self.deposer(archive_de_test(CONTENU, extra=extra))
                code, _, err = self.executer()
                self.assertEqual(code, 1)
                self.assertIn(attendu, err)
                self.rien_d_installe()

    def test_sha256sums_faux_refuse(self):
        self.deposer(archive_de_test(CONTENU, sha256sums=f"{'0' * 64}  demo/index.html\n"))
        code, _, err = self.executer()
        self.assertEqual(code, 1)
        self.assertIn("SHA256SUMS", err)
        self.rien_d_installe()

    def test_archive_incomplete_refusee(self):
        for absent in ("demo/index.html", "outils/lecture.mjs", "LICENSE",
                       "demo/simulateur/micropython.wasm"):
            with self.subTest(absent):
                self.deposer(archive_de_test({n: c for n, c in CONTENU.items() if n != absent}))
                code, _, err = self.executer()
                self.assertEqual(code, 1)
                self.assertIn(absent, err)
                self.rien_d_installe()


if __name__ == "__main__":
    unittest.main()
