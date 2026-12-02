"""Tests de scripts/verifier-liens-exclus.py (faux_curl.py, sans réseau)."""

import contextlib
import importlib.util
import io
import json
import os
import re
import sys
import tempfile
import tomllib
import unittest
from pathlib import Path
from unittest import mock

import yaml

RACINE = Path(__file__).resolve().parents[2]
SCRIPT = RACINE / "scripts" / "verifier-liens-exclus.py"
FAUX_CURL = Path(__file__).resolve().parent / "faux_curl.py"
LYCHEE = RACINE / ".lychee.toml"
FLUX = RACINE / ".github" / "workflows" / "links.yml"

spec = importlib.util.spec_from_file_location("verifier_liens_exclus", SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

CONFIG = """\
user_agent = "Mozilla/5.0 Navigateur"
header = { "Accept" = "text/html", "Sec-Fetch-Mode" = "navigate" }
timeout = 12
max_retries = 2
exclude = [
  "localhost",
  # >>> vérifiés par scripts/verifier-liens-exclus.py
  "www\\\\.st\\\\.com",
  "www\\\\.te\\\\.com",
  # <<< vérifiés par scripts/verifier-liens-exclus.py
  "industrial\\\\.panasonic\\\\.com",
]
"""


class TestLireConfig(unittest.TestCase):
    def test_motifs_entre_les_marqueurs(self):
        config = module.lire_config(CONFIG)
        self.assertEqual([m.pattern for m in config["motifs"]], [r"www\.st\.com", r"www\.te\.com"])
        self.assertEqual(config["user_agent"], "Mozilla/5.0 Navigateur")
        self.assertEqual(config["entetes"], {"Accept": "text/html", "Sec-Fetch-Mode": "navigate"})
        self.assertEqual((config["delai"], config["reessais"]), (12, 2))

    def test_marqueurs_absents(self):
        texte = CONFIG.replace(module.DEBUT, "# autre commentaire")
        with self.assertRaisesRegex(module.ConfigInvalide, "marqueurs"):
            module.lire_config(texte)

    def test_aucun_motif(self):
        texte = re.sub(r'  "www.*\n', "", CONFIG)
        with self.assertRaisesRegex(module.ConfigInvalide, "aucun motif"):
            module.lire_config(texte)

    def test_motif_hors_de_exclude(self):
        # Les marqueurs entourent une autre liste : lychee vérifierait aussi ces
        # domaines, en double et en échec.
        texte = CONFIG.replace("exclude = [", "autre = [")
        with self.assertRaisesRegex(module.ConfigInvalide, "hors de la liste exclude"):
            module.lire_config(texte)

    def test_toml_illisible(self):
        with self.assertRaisesRegex(module.ConfigInvalide, "TOML illisible"):
            module.lire_config(CONFIG + "timeout = \n")

    def test_user_agent_absent(self):
        texte = CONFIG.replace('user_agent = "Mozilla/5.0 Navigateur"\n', "")
        with self.assertRaisesRegex(module.ConfigInvalide, "user_agent absent"):
            module.lire_config(texte)

    def test_config_du_depot(self):
        config = module.lire_config(LYCHEE.read_text(encoding="utf-8"))
        motifs = [m.pattern for m in config["motifs"]]
        for domaine in ["www.st.com", "wiki.st.com", "www.molex.com", "www.tdk.com", "www.te.com"]:
            self.assertIn(re.escape(domaine), motifs)
        # Panasonic ne répond pas au curl depuis les runners : exclu sans vérification.
        self.assertNotIn(r"industrial\.panasonic\.com", motifs)
        self.assertIn(r"industrial\.panasonic\.com", tomllib.loads(LYCHEE.read_text())["exclude"])
        self.assertIn("Sec-Fetch-Mode", config["entetes"])
        self.assertIn("Chrome/", config["user_agent"])


class TestExtraireUrls(unittest.TestCase):
    def test_liens_autoliens_et_ponctuation(self):
        texte = (
            "Voir [la fiche](https://www.st.com/a.html), puis <https://www.te.com/>.\n"
            "Encore https://www.st.com/b.pdf. Et https://www.st.com/a.html\n"
        )
        self.assertEqual(
            module.extraire_urls(texte),
            ["https://www.st.com/a.html", "https://www.te.com/", "https://www.st.com/b.pdf"],
        )

    def test_code_ignore(self):
        texte = (
            "`https://www.st.com/en-ligne.html`\n"
            "```\nhttps://www.st.com/bloc.html\n```\n"
            "https://www.st.com/texte.html\n"
        )
        self.assertEqual(module.extraire_urls(texte), ["https://www.st.com/texte.html"])

    def test_bloc_de_code_indente_ignore(self):
        # Bloc de code dans une liste : lychee l'ignore aussi.
        texte = (
            "1. Étape :\n\n"
            "   ```bash\n   curl https://www.st.com/indente.html\n   ```\n\n"
            "   ~~~~\n   https://www.st.com/tildes.html\n   ~~~~\n"
            "2. https://www.st.com/texte.html\n"
        )
        self.assertEqual(module.extraire_urls(texte), ["https://www.st.com/texte.html"])

    def test_parentheses_dans_l_url(self):
        texte = (
            "[lien](https://www.st.com/a_(b).html) "
            "(voir https://www.st.com/c.html) [d](https://www.st.com/d)\n"
        )
        self.assertEqual(
            module.extraire_urls(texte),
            ["https://www.st.com/a_(b).html", "https://www.st.com/c.html",
             "https://www.st.com/d"],
        )


class TestAvecFauxCurl(unittest.TestCase):
    def setUp(self):
        self.dossier = Path(tempfile.mkdtemp())
        (self.dossier / "lychee.toml").write_text(CONFIG, encoding="utf-8")
        self.journal = self.dossier / "appels.jsonl"
        self.docs = self.dossier / "docs"
        (self.docs / "sous").mkdir(parents=True)

    def lancer(self, reponses, *args):
        faux = self.dossier / "reponses.json"
        faux.write_text(json.dumps(reponses), encoding="utf-8")
        env = {"FAUX_CURL": str(faux), "FAUX_CURL_LOG": str(self.journal)}
        sortie = io.StringIO()
        with mock.patch.dict(os.environ, env), contextlib.redirect_stdout(sortie):
            code = module.main([
                "--config", str(self.dossier / "lychee.toml"),
                "--pause", "0",
                "--curl", f"{sys.executable} {FAUX_CURL}",
                *args,
            ])
        return code, sortie.getvalue()

    def appels(self):
        if not self.journal.exists():
            return []
        return [json.loads(l) for l in self.journal.read_text().splitlines()]

    def test_seuls_les_domaines_verifies_sont_interroges(self):
        (self.docs / "a.md").write_text(
            "[ST](https://www.st.com/ok.html) [P](https://industrial.panasonic.com/x) "
            "[G](https://github.com/steamicc)\n", encoding="utf-8")
        (self.docs / "sous" / "b.md").write_text("<https://www.te.com/>\n", encoding="utf-8")
        code, _ = self.lancer(
            {"https://www.st.com/ok.html": [200], "https://www.te.com/": [200]}, str(self.docs))
        self.assertEqual(code, 0)
        self.assertEqual(sorted(a[-1] for a in self.appels()),
                         ["https://www.st.com/ok.html", "https://www.te.com/"])

    def test_en_tetes_de_lychee_transmis_a_curl(self):
        (self.docs / "a.md").write_text("https://www.st.com/ok.html\n", encoding="utf-8")
        self.lancer({"https://www.st.com/ok.html": [200]}, str(self.docs))
        appel = self.appels()[0]
        self.assertIn("--http2", appel)
        self.assertIn("-L", appel)
        self.assertEqual(appel[appel.index("-A") + 1], "Mozilla/5.0 Navigateur")
        self.assertEqual(appel[appel.index("--max-time") + 1], "12")
        self.assertIn("Sec-Fetch-Mode: navigate", appel)
        self.assertIn("Accept: text/html", appel)

    def test_lien_casse_en_echec_avec_rapport(self):
        (self.docs / "a.md").write_text("https://www.st.com/disparu.html\n", encoding="utf-8")
        rapport = self.dossier / "rapport" / "curl.md"
        code, sortie = self.lancer(
            {"https://www.st.com/disparu.html": [404]}, "--rapport", str(rapport), str(self.docs))
        self.assertEqual(code, 1)
        self.assertEqual(len(self.appels()), 1)  # 404 : pas de réessai
        self.assertIn("::error::Lien en échec (HTTP 404)", sortie)
        texte = rapport.read_text(encoding="utf-8")
        self.assertIn("1 liens vérifiés, 1 en échec.", texte)
        self.assertIn("| <https://www.st.com/disparu.html> | HTTP 404 |", texte)
        self.assertIn(str(self.docs / "a.md"), texte)

    def test_410_en_echec_sans_reessai(self):
        (self.docs / "a.md").write_text("https://www.st.com/retire.html\n", encoding="utf-8")
        code, sortie = self.lancer({"https://www.st.com/retire.html": [410]}, str(self.docs))
        self.assertEqual(code, 1)
        self.assertEqual(len(self.appels()), 1)
        self.assertIn("::error::Lien en échec (HTTP 410)", sortie)

    def test_config_illisible_sortie_2(self):
        (self.dossier / "lychee.toml").write_text(CONFIG + "timeout = \n", encoding="utf-8")
        code, sortie = self.lancer({}, str(self.docs))
        self.assertEqual(code, 2)
        self.assertIn("::error::Configuration invalide : TOML illisible", sortie)
        self.assertEqual(self.appels(), [])

    def test_delai_reessaye_puis_echec(self):
        (self.docs / "a.md").write_text("https://www.st.com/lent.html\n", encoding="utf-8")
        code, sortie = self.lancer(
            {"https://www.st.com/lent.html": [{"code": 0, "erreur": "Operation timed out"}]},
            str(self.docs))
        self.assertEqual(code, 1)
        self.assertEqual(len(self.appels()), 3)  # 1 essai + max_retries = 2
        self.assertIn("aucune réponse", sortie)

    def test_erreur_passagere_puis_succes(self):
        (self.docs / "a.md").write_text("https://www.st.com/ok.html\n", encoding="utf-8")
        code, _ = self.lancer({"https://www.st.com/ok.html": [503, 403, 200]}, str(self.docs))
        self.assertEqual(code, 0)
        self.assertEqual(len(self.appels()), 3)

    def test_403_persistant_en_echec(self):
        (self.docs / "a.md").write_text("https://www.te.com/\n", encoding="utf-8")
        code, _ = self.lancer({"https://www.te.com/": [403]}, str(self.docs))
        self.assertEqual(code, 1)

    def test_temoins(self):
        ok = self.dossier / "ok.md"
        ok.write_text("- <https://www.st.com/ok.html>\n", encoding="utf-8")
        ko = self.dossier / "ko.md"
        ko.write_text("- <https://www.st.com/inventee.html>\n", encoding="utf-8")
        args = ("--temoins-ok", str(ok), "--temoins-ko", str(ko))
        code, _ = self.lancer(
            {"https://www.st.com/ok.html": [200], "https://www.st.com/inventee.html": [404]}, *args)
        self.assertEqual(code, 0)

    def test_temoin_casse_qui_repond_200_en_echec(self):
        ko = self.dossier / "ko.md"
        ko.write_text("- <https://www.st.com/inventee.html>\n", encoding="utf-8")
        code, sortie = self.lancer(
            {"https://www.st.com/inventee.html": [200]}, "--temoins-ko", str(ko))
        self.assertEqual(code, 1)
        self.assertIn("devait répondre 404 ou 410", sortie)

    def test_temoin_valide_bloque_en_echec(self):
        ok = self.dossier / "ok.md"
        ok.write_text("- <https://www.st.com/ok.html>\n", encoding="utf-8")
        code, sortie = self.lancer(
            {"https://www.st.com/ok.html": [{"code": 0}]}, "--temoins-ok", str(ok))
        self.assertEqual(code, 1)
        self.assertIn("::error::Témoin en échec", sortie)

    def test_temoin_hors_des_domaines_verifies(self):
        ok = self.dossier / "ok.md"
        ok.write_text("- <https://industrial.panasonic.com/x>\n", encoding="utf-8")
        code, sortie = self.lancer({}, "--temoins-ok", str(ok))
        self.assertEqual(code, 2)
        self.assertIn("hors des domaines vérifiés", sortie)


class TestCoherenceDuDepot(unittest.TestCase):
    def test_temoins_curl_dans_les_domaines_verifies(self):
        motifs = module.lire_config(LYCHEE.read_text(encoding="utf-8"))["motifs"]
        for nom in ["liens-temoins-curl-ok.md", "liens-temoins-curl-ko.md"]:
            urls = module.extraire_urls((RACINE / ".github" / nom).read_text(encoding="utf-8"))
            self.assertTrue(urls, nom)
            for url in urls:
                self.assertTrue(module.concernee(url, motifs), url)

    def test_temoins_lychee_hors_des_exclusions(self):
        # Un témoin exclu de lychee ne serait jamais vérifié par lychee.
        exclus = [re.compile(m) for m in tomllib.loads(LYCHEE.read_text())["exclude"]]
        for nom in ["liens-temoins-ok.md", "liens-temoins-ko.md"]:
            urls = module.extraire_urls((RACINE / ".github" / nom).read_text(encoding="utf-8"))
            self.assertTrue(urls, nom)
            for url in urls:
                self.assertFalse(any(m.search(url) for m in exclus), url)

    def test_workflow_appelle_le_script(self):
        job = yaml.safe_load(FLUX.read_text(encoding="utf-8"))["jobs"]["check-links"]
        scripts = "\n".join(e.get("run", "") for e in job["steps"])
        self.assertIn("scripts/verifier-liens-exclus.py", scripts)
        self.assertIn(".github/liens-temoins-curl-ok.md", scripts)
        self.assertIn(".github/liens-temoins-curl-ko.md", scripts)
        noms = [e.get("name", "") for e in job["steps"]]
        self.assertFalse([n for n in noms if "iagnostic" in n], noms)


if __name__ == "__main__":
    unittest.main()
