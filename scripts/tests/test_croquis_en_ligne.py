"""Croquis Arduino écrits en ligne dans les pages : repérage des blocs
(croquis_en_ligne.py) et vérification de leur marquage (check-inline-sketches.py)."""

import contextlib
import importlib.util
import io
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import yaml

SCRIPTS = Path(__file__).resolve().parents[1]
RACINE = SCRIPTS.parent
sys.path.insert(0, str(SCRIPTS))

import croquis_en_ligne

spec = importlib.util.spec_from_file_location(
    "check_inline_sketches", SCRIPTS / "check-inline-sketches.py"
)
check = importlib.util.module_from_spec(spec)
spec.loader.exec_module(check)

PAGE = Path("docs/software/arduino/page.md")
CROQUIS = "void setup() {\n  pinMode(LED_RED, OUTPUT);\n}\n\nvoid loop() {\n  delay(500);\n}\n"


def bloc_md(meta="", code=CROQUIS, langage="cpp", indent="", cloture="```"):
    info = f"{langage} {meta}".rstrip()
    lignes = [f"{cloture}{info}"] + code.splitlines() + [cloture]
    return "".join(f"{indent}{l}\n" if l else "\n" for l in lignes)


def blocs(texte, fichier=PAGE):
    return croquis_en_ligne.blocs_de_texte(texte, fichier)


class TestReperage(unittest.TestCase):
    def test_complete_sketch_found_with_lines_and_code(self):
        texte = "# Titre\n\nTexte.\n\n" + bloc_md() + "\nSuite.\n"
        (b,) = blocs(texte)
        self.assertEqual(b.fichier, PAGE)
        self.assertEqual(b.ligne_debut, 5)
        self.assertEqual(b.ligne_fin, 5 + CROQUIS.count("\n") + 1)
        self.assertEqual(b.code, CROQUIS)
        self.assertEqual(b.meta, "")
        self.assertIsNone(b.id_sample)
        self.assertFalse(b.norun)
        self.assertTrue(b.complet)

    def test_ino_language_is_a_sketch(self):
        (b,) = blocs(bloc_md(langage="ino"))
        self.assertTrue(b.complet)

    def test_fragment_without_loop_is_not_complete(self):
        (b,) = blocs(bloc_md(code="void setup() {\n}\n"))
        self.assertFalse(b.complet)

    def test_file_include_is_not_inline(self):
        texte = "```cpp file=.external/arduino-steami-sample/examples/distance/distance/distance.ino\n```\n"
        self.assertEqual(blocs(texte), [])

    def test_other_languages_ignored_even_with_norun(self):
        texte = bloc_md(langage="python", meta="norun", code="def setup():\n    loop()\n")
        self.assertEqual(blocs(texte), [])

    def test_meta_sample_and_title(self):
        (b,) = blocs(bloc_md(meta='title="Mon croquis" sample=premier-essai/clignoter-led'))
        self.assertEqual(b.id_sample, "premier-essai/clignoter-led")
        self.assertFalse(b.norun)
        self.assertEqual(b.meta, 'title="Mon croquis" sample=premier-essai/clignoter-led')

    def test_meta_without_sample_keeps_the_rest(self):
        m = croquis_en_ligne.meta_sans_sample
        self.assertEqual(m("sample=premier-essai/a"), "")
        self.assertEqual(
            m('title="Mon croquis" showLineNumbers sample=premier-essai/a {1-3}'),
            'title="Mon croquis" showLineNumbers {1-3}',
        )
        self.assertEqual(m('sample="premier-essai/a" title="sample=X/Y"'), 'title="sample=X/Y"')
        self.assertEqual(m('title="a  b"'), 'title="a  b"')

    def test_same_code_ignores_the_sample_header_and_line_endings(self):
        entete_sample = "// Croquis de la page du wiki « T (docs/p.md) ».\n\n"
        self.assertTrue(croquis_en_ligne.meme_code(entete_sample + CROQUIS, CROQUIS))
        self.assertTrue(croquis_en_ligne.meme_code(CROQUIS.replace("\n", "\r\n"), CROQUIS))
        self.assertFalse(croquis_en_ligne.meme_code(entete_sample + "// corrigé\n" + CROQUIS, CROQUIS))

    def test_meta_norun(self):
        (b,) = blocs(bloc_md(meta="norun"))
        self.assertTrue(b.norun)
        self.assertIsNone(b.id_sample)

    def test_norun_inside_title_is_not_a_mark(self):
        (b,) = blocs(bloc_md(meta='title="norun sample=X/Y"'))
        self.assertFalse(b.norun)
        self.assertIsNone(b.id_sample)

    def test_block_inside_longer_fence_is_ignored(self):
        texte = "````md\n" + bloc_md() + "````\n"
        self.assertEqual(blocs(texte), [])

    def test_tilde_fence(self):
        (b,) = blocs(bloc_md(cloture="~~~", meta="norun"))
        self.assertTrue(b.complet and b.norun)

    def test_indented_block_code_is_dedented(self):
        texte = "1. Coller :\n\n" + bloc_md(indent="   ", meta="norun")
        (b,) = blocs(texte)
        self.assertEqual(b.code, CROQUIS)
        self.assertEqual(b.ligne_debut, 3)

    def test_crlf(self):
        (b,) = blocs(bloc_md(meta="sample=premier-essai/nom").replace("\n", "\r\n"))
        self.assertEqual(b.code, CROQUIS)
        self.assertEqual(b.id_sample, "premier-essai/nom")

    def test_unclosed_block_runs_to_end(self):
        texte = "```cpp\n" + CROQUIS
        (b,) = blocs(texte)
        self.assertEqual(b.ligne_fin, texte.count("\n"))
        self.assertTrue(b.complet)

    def test_blocs_walks_docs_recursively(self):
        with tempfile.TemporaryDirectory() as d:
            docs = Path(d) / "docs"
            (docs / "a" / "b").mkdir(parents=True)
            (docs / "a" / "b" / "p.mdx").write_text(bloc_md(meta="norun"), encoding="utf-8")
            (docs / "q.md").write_text(bloc_md(), encoding="utf-8")
            (docs / "r.txt").write_text(bloc_md(), encoding="utf-8")
            trouves = croquis_en_ligne.blocs(docs)
        self.assertEqual(
            [b.fichier for b in trouves], [Path("docs/a/b/p.mdx"), Path("docs/q.md")]
        )


def verifier(texte, au_tag=(), fichier=PAGE):
    return check.verifier(blocs(texte, fichier), set(au_tag))


class TestVerifier(unittest.TestCase):
    def test_unmarked_complete_sketch_fails_and_says_what_to_add(self):
        erreurs, attente = verifier(bloc_md())
        self.assertEqual(len(erreurs), 1)
        self.assertIn(f"{PAGE}:1", erreurs[0])
        self.assertIn("sample=page/exemple", erreurs[0])
        self.assertIn("norun", erreurs[0])
        self.assertEqual(attente, [])

    def test_unmarked_fragment_is_fine(self):
        self.assertEqual(verifier(bloc_md(code="Serial.println(1);\n")), ([], []))

    def test_norun_ok(self):
        self.assertEqual(verifier(bloc_md(meta="norun")), ([], []))

    def test_valid_sample_is_announced(self):
        erreurs, attente = verifier(bloc_md(meta="sample=premier-essai/clignoter-led"))
        self.assertEqual(erreurs, [])
        self.assertEqual(len(attente), 1)
        self.assertEqual(attente[0].id_sample, "premier-essai/clignoter-led")

    def test_new_format_ids_accepted(self):
        for ident in ("ecran/boussole", "premier-essai/led-rouge", "ble/scan-2"):
            with self.subTest(ident=ident):
                erreurs, attente = verifier(bloc_md(meta=f"sample={ident}"))
                self.assertEqual(erreurs, [])
                self.assertEqual(len(attente), 1)

    def test_new_format_malformed_ids(self):
        for ident in ("ecran/Boussole", "ecran/boussole_2", "Ecran/boussole", "ecran/-a", "ecran/a--b"):
            with self.subTest(ident=ident):
                erreurs, attente = verifier(bloc_md(meta=f"sample={ident}"))
                self.assertEqual(len(erreurs), 1, erreurs)
                self.assertIn("mal formé", erreurs[0])
                self.assertEqual(attente, [])

    def test_new_format_unknown_page(self):
        erreurs, attente = verifier(bloc_md(meta="sample=inconnue/x"))
        self.assertEqual(len(erreurs), 1)
        self.assertIn("page « inconnue » inconnue", erreurs[0])
        self.assertEqual(attente, [])

    def test_sample_block_starting_with_robot_header_fails(self):
        code = "// Croquis de la page du wiki « Premiers programmes (docs/x.md) ».\n\n" + CROQUIS
        erreurs, attente = verifier(bloc_md(meta="sample=premier-essai/led", code=code))
        self.assertEqual(len(erreurs), 1, erreurs)
        self.assertIn("Croquis de la page du wiki", erreurs[0])
        self.assertIn("le robot l'ajoute", erreurs[0])
        self.assertEqual(attente, [])

    def test_header_like_comment_not_at_start_is_fine(self):
        code = "// autre commentaire\n" + CROQUIS
        erreurs, attente = verifier(bloc_md(meta="sample=premier-essai/led", code=code))
        self.assertEqual(erreurs, [])
        self.assertEqual(len(attente), 1)

    def test_pages_arduino_lists_last_segment_of_every_page(self):
        pages = croquis_en_ligne.pages_arduino(RACINE)
        self.assertTrue({"ecran", "boussole", "ble", "premier-essai"} <= pages)
        self.assertNotIn("index.md", pages)

    def test_pages_arduino_names_an_index_page_after_its_folder(self):
        # docs/software/arduino/ecran/index.md is the page « ecran », as its URL.
        with tempfile.TemporaryDirectory() as d:
            arduino = Path(d) / "docs" / "software" / "arduino"
            (arduino / "ecran" / "widgets").mkdir(parents=True)
            (arduino / "ecran" / "index.md").write_text("# Écran\n", encoding="utf-8")
            (arduino / "ecran" / "widgets" / "index.md").write_text("# W\n", encoding="utf-8")
            (arduino / "ecran" / "widgets" / "jauge.md").write_text("# J\n", encoding="utf-8")
            pages = croquis_en_ligne.pages_arduino(d)
        self.assertEqual(pages, {"ecran", "widgets", "jauge"})

    def test_id_sample_valide_refuses_old_format(self):
        v = croquis_en_ligne.id_sample_valide
        self.assertTrue(v("ecran/jauge"))
        self.assertFalse(v("ECRAN/EcranJauge"))
        self.assertFalse(v("PREMIERS/ClignoterLed"))
        self.assertFalse(v("ecran/Jauge"))
        self.assertFalse(v("ecran"))
        self.assertFalse(hasattr(croquis_en_ligne, "GROUPES_ANCIENS"))
        self.assertFalse(hasattr(croquis_en_ligne, "MOTIF_ID_ANCIEN"))

    def test_old_format_sample_refused(self):
        for ident in ("ECRAN/EcranJauge", "PREMIERS/ClignoterLed", "CARTE/Serie"):
            with self.subTest(ident=ident):
                erreurs, attente = verifier(bloc_md(meta=f"sample={ident}"))
                self.assertEqual(len(erreurs), 1, erreurs)
                self.assertIn("mal formé", erreurs[0])
                self.assertNotIn("GROUPE", erreurs[0])
                self.assertEqual(attente, [])

    def test_malformed_ids(self):
        for ident in ("", "premier-essai", "premier-essai/Nom", "premier-essai/nom_2", "premier-essai/a/b", "premier-essai/"):
            with self.subTest(ident=ident):
                erreurs, attente = verifier(bloc_md(meta=f"sample={ident}"))
                self.assertEqual(len(erreurs), 1, erreurs)
                self.assertIn("page/exemple", erreurs[0])
                self.assertEqual(attente, [])

    def test_same_id_twice(self):
        texte = bloc_md(meta="sample=carte/double") + "\n" + bloc_md(meta="sample=carte/double")
        erreurs, attente = verifier(texte)
        self.assertEqual(len(erreurs), 1)
        self.assertIn("carte/double", erreurs[0])
        self.assertIn(f"{PAGE}:1", erreurs[0])
        self.assertIn(f"{PAGE}:11", erreurs[0])
        self.assertEqual(len(attente), 1)

    def test_same_id_on_two_pages(self):
        b = blocs(bloc_md(meta="sample=carte/double"), Path("docs/a.md")) + blocs(
            bloc_md(meta="sample=carte/double"), Path("docs/b.md")
        )
        erreurs, _ = check.verifier(b, set())
        self.assertEqual(len(erreurs), 1)
        self.assertIn("docs/a.md:1", erreurs[0])
        self.assertIn("docs/b.md:1", erreurs[0])

    def test_id_already_in_sample_at_pinned_tag(self):
        erreurs, attente = verifier(bloc_md(meta="sample=distance/distance"), au_tag={"distance/distance"})
        self.assertEqual(len(erreurs), 1)
        self.assertIn("distance/distance", erreurs[0])
        self.assertIn("file=.external/arduino-steami-sample/examples/distance/distance/distance.ino", erreurs[0])
        self.assertIn("https://github.com/steamicc/arduino-steami-sample", erreurs[0])
        self.assertEqual(attente, [])

    def test_sample_and_norun_together(self):
        erreurs, attente = verifier(bloc_md(meta="sample=premier-essai/nom norun"))
        self.assertEqual(len(erreurs), 1)
        self.assertIn("norun", erreurs[0])
        self.assertEqual(attente, [])

    def test_sample_on_incomplete_block(self):
        erreurs, attente = verifier(bloc_md(meta="sample=premier-essai/nom", code="Serial.println(1);\n"))
        self.assertEqual(len(erreurs), 1)
        self.assertIn("setup(", erreurs[0])
        self.assertEqual(attente, [])


def git(dossier, *args):
    subprocess.run(
        ["git", "-c", "user.name=t", "-c", "user.email=t@example.com",
         "-c", "commit.gpgsign=false", "-c", "tag.gpgsign=false", "-C", str(dossier), *args],
        check=True, capture_output=True,
    )


class TestMain(unittest.TestCase):
    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.dossier = Path(self._tmp.name)
        self.docs = self.dossier / "docs"
        (self.docs / "software" / "arduino").mkdir(parents=True)
        for page in ("premier-essai", "distance", "carte"):
            (self.docs / "software" / "arduino" / f"{page}.md").write_text("# P\n", encoding="utf-8")
        self.sample = self.dossier / "sample"
        (self.sample / "examples" / "distance" / "distance").mkdir(parents=True)
        (self.sample / "examples" / "distance" / "distance" / "distance.ino").write_text(
            CROQUIS, encoding="utf-8"
        )
        git(self.sample, "init", "-q")
        git(self.sample, "add", ".")
        git(self.sample, "commit", "-q", "-m", "init")
        git(self.sample, "tag", "v1.0.1")
        self.epingle = self.dossier / "epingle.json"
        self.epingle.write_text(json.dumps({"version": "v1.0.1"}), encoding="utf-8")

    def tearDown(self):
        self._tmp.cleanup()

    def page(self, texte):
        (self.docs / "page.md").write_text(texte, encoding="utf-8")

    def lancer(self, *extra, env=None):
        sortie, erreur = io.StringIO(), io.StringIO()
        argv = ["--pages", str(self.docs), "--sample", str(self.sample),
                "--epingle-sample", str(self.epingle), *extra]
        with (
            mock.patch.dict(os.environ, env or {"GITHUB_ACTIONS": ""}),
            contextlib.redirect_stdout(sortie),
            contextlib.redirect_stderr(erreur),
        ):
            code = check.main(argv)
        return code, sortie.getvalue(), erreur.getvalue()

    def test_ok_and_pending_counted(self):
        self.page(bloc_md(meta="sample=premier-essai/un") + "\n" + bloc_md(meta="sample=premier-essai/deux")
                  + "\n" + bloc_md(meta="norun"))
        code, sortie, erreur = self.lancer()
        self.assertEqual(code, 0, erreur)
        self.assertIn("premier-essai/un", sortie)
        self.assertIn("premier-essai/deux", sortie)
        self.assertIn("2 en attente", sortie)

    def test_new_format_page_read_from_the_pages_folder(self):
        arduino = self.docs / "software" / "arduino"
        (arduino / "ecran.md").write_text("# Écran\n", encoding="utf-8")
        self.page(bloc_md(meta="sample=ecran/boussole") + "\n" + bloc_md(meta="sample=radio/balise"))
        code, sortie, erreur = self.lancer()
        self.assertEqual(code, 1)
        self.assertIn("page « radio » inconnue", erreur)
        self.assertNotIn("ecran/boussole", erreur)

    def test_github_notice_annotation(self):
        self.page(bloc_md(meta="sample=premier-essai/un"))
        code, sortie, _ = self.lancer(env={"GITHUB_ACTIONS": "true"})
        self.assertEqual(code, 0)
        self.assertIn("::notice file=docs/page.md,line=1::", sortie)

    def test_unmarked_fails(self):
        self.page(bloc_md())
        code, _, erreur = self.lancer()
        self.assertEqual(code, 1)
        self.assertIn("sample=page/exemple", erreur)

    def test_github_error_annotation(self):
        self.page(bloc_md())
        code, sortie, _ = self.lancer(env={"GITHUB_ACTIONS": "true"})
        self.assertEqual(code, 1)
        self.assertIn("::error file=docs/page.md,line=1::", sortie)

    def test_id_present_in_sample_clone_fails(self):
        self.page(bloc_md(meta="sample=distance/distance"))
        code, _, erreur = self.lancer()
        self.assertEqual(code, 1)
        self.assertIn("v1.0.1", erreur)

    def test_clone_at_another_tag_fails(self):
        self.epingle.write_text(json.dumps({"version": "v1.0.2"}), encoding="utf-8")
        self.page(bloc_md(meta="norun"))
        code, _, erreur = self.lancer()
        self.assertEqual(code, 1)
        self.assertIn("npm run prebuild", erreur)

    def test_missing_clone_fails(self):
        self.page(bloc_md(meta="norun"))
        code, _, erreur = self.lancer("--sample", str(self.dossier / "absent"))
        self.assertEqual(code, 1)
        self.assertIn("npm run prebuild", erreur)

    def test_not_pinned_skips_sample(self):
        self.page(bloc_md(meta="sample=distance/distance"))
        code, sortie, erreur = self.lancer("--epingle-sample", str(self.dossier / "absent.json"),
                                           "--sample", str(self.dossier / "absent"))
        self.assertEqual(code, 0, erreur)
        self.assertIn("non épinglé", sortie)


class TestDepot(unittest.TestCase):
    def test_npm_script(self):
        scripts = json.loads((RACINE / "package.json").read_text(encoding="utf-8"))["scripts"]
        self.assertEqual(scripts["lint:inline-sketches"], "python3 scripts/check-inline-sketches.py")

    def test_ci_runs_the_lint(self):
        flux = yaml.safe_load((RACINE / ".github/workflows/build.yml").read_text(encoding="utf-8"))
        etapes = flux["jobs"]["build"]["steps"]
        noms = [e.get("run", "") for e in etapes]
        self.assertIn("npm run lint:inline-sketches", noms)
        # Après le build, dont le prebuild clone le sample au tag épinglé.
        self.assertGreater(
            noms.index("npm run lint:inline-sketches"),
            next(i for i, e in enumerate(etapes) if e.get("id") == "build"),
        )

    def test_wiki_pages_pass(self):
        """Les pages du dépôt n'ont aucun croquis complet non marqué ni marque invalide
        (sans le contrôle du tag, qui demande le prebuild)."""
        erreurs, _ = check.verifier(croquis_en_ligne.blocs(RACINE / "docs"), set())
        self.assertEqual(erreurs, [])


# --- Robot page → sample (croquis-vers-sample.py et croquis-vers-sample.yml) ---

FLUX_ROBOT = RACINE / ".github" / "workflows" / "croquis-vers-sample.yml"
BRANCHE_ROBOT = "wiki/croquis"
PAGE_ROBOT = "docs/software/arduino/premiers.md"
CROQUIS_2 = "void setup() {\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  Serial.println(1);\n}\n"


def charger_robot():
    """Chargé à la demande : son absence ne casse que les tests du robot."""
    spec_robot = importlib.util.spec_from_file_location(
        "croquis_vers_sample", SCRIPTS / "croquis-vers-sample.py"
    )
    module = importlib.util.module_from_spec(spec_robot)
    spec_robot.loader.exec_module(module)
    return module


def git_sortie(dossier, *args):
    return subprocess.run(
        ["git", "-C", str(dossier), *args], check=True, capture_output=True, text=True
    ).stdout


def entete(titre="Premiers programmes", chemin=PAGE_ROBOT):
    return f"// Croquis de la page du wiki « {titre} ({chemin}) ».\n\n"


class TestRobotSample(unittest.TestCase):
    """Dépôt sample simulé : un dépôt nu (le GitHub du sample) et des clones
    (le runner), comme le workflow qui clone, lance le script puis pousse."""

    def setUp(self):
        self.robot = charger_robot()
        self._tmp = tempfile.TemporaryDirectory()
        self.dossier = Path(self._tmp.name)
        self.origine = self.dossier / "origine.git"
        git(self.dossier, "init", "-q", "--bare", "-b", "main", str(self.origine))
        graine = self.dossier / "graine"
        git(self.dossier, "clone", "-q", str(self.origine), str(graine))
        self.ecrire(graine, "examples/distance/distance/distance.ino", CROQUIS)
        git(graine, "add", ".")
        git(graine, "commit", "-q", "-m", "init")
        git(graine, "tag", "v1.0.1")
        git(graine, "push", "-q", "origin", "HEAD:refs/heads/main", "--tags")
        self.graine = graine
        self.docs = self.dossier / "docs"
        (self.docs / "software" / "arduino").mkdir(parents=True)
        self.epingle = self.dossier / "epingle.json"
        self.epingle.write_text(json.dumps({"version": "v1.0.1"}), encoding="utf-8")
        self.n = 0

    def tearDown(self):
        self._tmp.cleanup()

    @staticmethod
    def ecrire(depot, chemin, texte):
        (depot / chemin).parent.mkdir(parents=True, exist_ok=True)
        (depot / chemin).write_text(texte, encoding="utf-8")

    def page(self, *blocs_md, titre="title: Premiers programmes", chemin=PAGE_ROBOT):
        entete_page = f"---\n{titre}\nsidebar_position: 3\n---\n\n" if titre else ""
        texte = entete_page + "# Premiers pas\n\nTexte.\n\n" + "\nSuite.\n\n".join(blocs_md)
        (self.dossier / chemin).write_text(texte, encoding="utf-8")

    def cloner(self):
        """Clone neuf, comme sur le runner : origin/main, origin/wiki/croquis, tags."""
        self.n += 1
        clone = self.dossier / f"clone{self.n}"
        git(self.dossier, "clone", "-q", str(self.origine), str(clone))
        git(clone, "config", "user.name", "robot")
        git(clone, "config", "user.email", "robot@example.com")
        git(clone, "config", "commit.gpgsign", "false")
        return clone

    def lancer(self, clone, *extra):
        sortie_gh = self.dossier / f"sortie{self.n}.txt"
        corps = self.dossier / f"corps{self.n}.md"
        sortie_gh.write_text("", encoding="utf-8")
        argv = ["--pages", str(self.docs), "--sample", str(clone),
                "--epingle-sample", str(self.epingle),
                "--sortie-github", str(sortie_gh), "--corps", str(corps), *extra]
        out, err = io.StringIO(), io.StringIO()
        with (
            mock.patch.dict(os.environ, {"GITHUB_ACTIONS": ""}),
            contextlib.redirect_stdout(out),
            contextlib.redirect_stderr(err),
        ):
            code = self.robot.main(argv)
        sorties = dict(
            ligne.split("=", 1) for ligne in sortie_gh.read_text(encoding="utf-8").splitlines() if "=" in ligne
        )
        self.corps = corps.read_text(encoding="utf-8") if corps.exists() else ""
        return code, out.getvalue(), err.getvalue(), sorties

    def pousser(self, clone):
        """Ce que fait le workflow quand le script annonce pousser=true."""
        git(clone, "push", "-q", "-f", "origin", f"HEAD:refs/heads/{BRANCHE_ROBOT}")

    def sujets(self, clone, plage):
        return git_sortie(clone, "log", "--reverse", "--format=%s", plage).splitlines()

    def fichier(self, clone, ident, ref="HEAD"):
        groupe, nom = ident.split("/")
        return git_sortie(clone, "show", f"{ref}:examples/{groupe}/{nom}/{nom}.ino")

    # Ajout

    def test_one_commit_per_sketch_with_wiki_header(self):
        self.page(bloc_md("sample=premier-essai/clignoter-led"), bloc_md("sample=carte/serie", CROQUIS_2))
        clone = self.cloner()
        code, out, err, sorties = self.lancer(clone)
        self.assertEqual(code, 0, err)
        self.assertEqual(git_sortie(clone, "branch", "--show-current").strip(), BRANCHE_ROBOT)
        self.assertEqual(
            self.sujets(clone, "origin/main..HEAD"),
            ["feat(premier-essai): Add clignoter-led from the wiki.", "feat(carte): Add serie from the wiki."],
        )
        self.assertEqual(self.fichier(clone, "premier-essai/clignoter-led"), entete() + CROQUIS)
        self.assertEqual(self.fichier(clone, "carte/serie"), entete() + CROQUIS_2)
        self.assertEqual(sorties["pousser"], "true")
        self.assertEqual(sorties["croquis"], "premier-essai/clignoter-led carte/serie")
        self.assertIn("premier-essai/clignoter-led", out)

    def test_header_format_matches_published_sketches(self):
        """Même en-tête que les croquis déjà publiés (retiré à l'affichage par remark-code-file)."""
        publie = (RACINE / ".external/arduino-steami-sample/examples/distance/distance/distance.ino")
        if not publie.is_file():
            self.skipTest("clone du sample absent : lancer npm run prebuild")
        premiere = publie.read_text(encoding="utf-8").split("\n", 2)
        self.assertEqual(premiere[0] + "\n" + premiere[1] + "\n",
                         entete("Capteurs", "docs/software/arduino/capteurs.md"))
        self.assertEqual(
            self.robot.entete("Capteurs", "docs/software/arduino/capteurs.md"),
            premiere[0] + "\n\n",
        )

    def test_title_falls_back_to_first_heading(self):
        self.page(bloc_md("sample=premier-essai/clignoter-led"), titre=None)
        clone = self.cloner()
        code, _, err, _ = self.lancer(clone)
        self.assertEqual(code, 0, err)
        self.assertEqual(self.fichier(clone, "premier-essai/clignoter-led"), entete("Premiers pas") + CROQUIS)

    def test_quoted_title(self):
        self.page(bloc_md("sample=premier-essai/clignoter-led"), titre="title: 'Écran : jauge'")
        clone = self.cloner()
        self.assertEqual(self.lancer(clone)[0], 0)
        self.assertEqual(self.fichier(clone, "premier-essai/clignoter-led"), entete("Écran : jauge") + CROQUIS)

    def test_pr_body_lists_sketches_and_pages(self):
        self.page(bloc_md("sample=premier-essai/clignoter-led"))
        clone = self.cloner()
        self.lancer(clone)
        self.assertIn("`premier-essai/clignoter-led`", self.corps)
        self.assertIn(f"https://github.com/steamicc/wiki_steami/blob/main/{PAGE_ROBOT}", self.corps)
        self.assertIn("norun", self.corps)

    # Rien à faire

    def test_nothing_pending(self):
        self.page(bloc_md("norun"))
        clone = self.cloner()
        code, out, err, sorties = self.lancer(clone)
        self.assertEqual(code, 0, err)
        self.assertEqual(sorties["pousser"], "false")
        self.assertEqual(git_sortie(clone, "rev-parse", "HEAD"), git_sortie(clone, "rev-parse", "origin/main"))

    def test_sketch_already_on_sample_main_is_ignored(self):
        # Fusionné dans le sample après le tag épinglé : en attente de la release.
        self.ecrire(self.graine, "examples/premier-essai/clignoter-led/clignoter-led.ino", "// corrigé\n" + CROQUIS)
        git(self.graine, "add", ".")
        git(self.graine, "commit", "-q", "-m", "feat(premier-essai): Add clignoter-led from the wiki. (#9)")
        git(self.graine, "push", "-q", "origin", "HEAD:refs/heads/main")
        self.page(bloc_md("sample=premier-essai/clignoter-led"), bloc_md("sample=premier-essai/serie", CROQUIS_2))
        clone = self.cloner()
        code, out, err, sorties = self.lancer(clone)
        self.assertEqual(code, 0, err)
        self.assertEqual(self.sujets(clone, "origin/main..HEAD"), ["feat(premier-essai): Add serie from the wiki."])
        self.assertEqual(sorties["croquis"], "premier-essai/serie")
        # Le croquis de main n'est pas remplacé.
        self.assertEqual(self.fichier(clone, "premier-essai/clignoter-led"), "// corrigé\n" + CROQUIS)

    def test_block_changed_after_merge_into_sample_main_is_reported(self):
        # PR du robot fusionnée dans le sample, pas encore publiée ; le bloc du
        # wiki change ensuite : le robot ne remplace pas le croquis de main,
        # mais signale l'écart (sinon la PR d'épinglage efface la modification).
        self.ecrire(self.graine, "examples/premier-essai/clignoter-led/clignoter-led.ino", entete() + CROQUIS)
        git(self.graine, "add", ".")
        git(self.graine, "commit", "-q", "-m", "feat(examples): Add the wiki sketches. (#9)")
        git(self.graine, "push", "-q", "origin", "HEAD:refs/heads/main")
        self.page(bloc_md("sample=premier-essai/clignoter-led", CROQUIS.replace("500", "250")))
        clone = self.cloner()
        code, out, err, sorties = self.lancer(clone)
        self.assertEqual(code, 0, err)
        self.assertEqual(sorties["pousser"], "false")
        (avertissement,) = [l for l in out.splitlines() if l.startswith("Attention")]
        self.assertIn("premier-essai/clignoter-led", avertissement)
        self.assertIn(f"{PAGE_ROBOT}:", avertissement)
        self.assertIn("arduino-steami-sample", avertissement)
        # Sous GitHub Actions : annotation.
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}):
            out2 = io.StringIO()
            with contextlib.redirect_stdout(out2), contextlib.redirect_stderr(io.StringIO()):
                self.robot.main(["--pages", str(self.docs), "--sample", str(self.cloner()),
                                 "--epingle-sample", str(self.epingle)])
        self.assertIn("::warning::", out2.getvalue())
        self.assertIn("premier-essai/clignoter-led", out2.getvalue())

    def test_same_block_on_sample_main_is_not_reported(self):
        self.ecrire(self.graine, "examples/premier-essai/clignoter-led/clignoter-led.ino", entete() + CROQUIS)
        git(self.graine, "add", ".")
        git(self.graine, "commit", "-q", "-m", "x")
        git(self.graine, "push", "-q", "origin", "HEAD:refs/heads/main")
        self.page(bloc_md("sample=premier-essai/clignoter-led"))
        code, out, err, _ = self.lancer(self.cloner())
        self.assertEqual(code, 0, err)
        self.assertNotIn("Attention", out)

    def test_all_on_main_means_nothing_to_push(self):
        self.ecrire(self.graine, "examples/premier-essai/clignoter-led/clignoter-led.ino", CROQUIS)
        git(self.graine, "add", ".")
        git(self.graine, "commit", "-q", "-m", "x")
        git(self.graine, "push", "-q", "origin", "HEAD:refs/heads/main")
        self.page(bloc_md("sample=premier-essai/clignoter-led"))
        code, _, err, sorties = self.lancer(self.cloner())
        self.assertEqual(code, 0, err)
        self.assertEqual(sorties["pousser"], "false")

    def test_invalid_pages_fail_without_commit(self):
        # Id déjà publié au tag épinglé : le lint du wiki le refuse, le robot aussi.
        self.page(bloc_md("sample=distance/distance"), bloc_md("sample=premier-essai/serie", CROQUIS_2))
        clone = self.cloner()
        code, _, err, sorties = self.lancer(clone)
        self.assertEqual(code, 1)
        self.assertIn("distance/distance", err)
        self.assertIn("lint:inline-sketches", err)
        self.assertNotEqual(sorties.get("pousser"), "true")
        self.assertEqual(git_sortie(clone, "rev-parse", "HEAD"), git_sortie(clone, "rev-parse", "origin/main"))

    def test_pinned_tag_missing_from_clone_fails(self):
        self.epingle.write_text(json.dumps({"version": "v9.9.9"}), encoding="utf-8")
        self.page(bloc_md("sample=premier-essai/serie"))
        code, _, err, _ = self.lancer(self.cloner())
        self.assertEqual(code, 1)
        self.assertIn("v9.9.9", err)

    # Rejeu (Review Focus 5)

    def test_replay_with_open_pr_adds_nothing(self):
        self.page(bloc_md("sample=premier-essai/clignoter-led"))
        premier = self.cloner()
        self.lancer(premier)
        self.pousser(premier)
        avant = git_sortie(self.origine, "rev-parse", BRANCHE_ROBOT)
        second = self.cloner()
        code, _, err, sorties = self.lancer(second, "--reprendre")
        self.assertEqual(code, 0, err)
        self.assertEqual(sorties["pousser"], "false")
        self.assertEqual(git_sortie(second, "rev-parse", "HEAD"), avant)
        self.assertEqual(self.sujets(second, "origin/main..HEAD"),
                         ["feat(premier-essai): Add clignoter-led from the wiki."])
        # Toujours la liste complète pour le corps de la PR.
        self.assertEqual(sorties["croquis"], "premier-essai/clignoter-led")

    def test_open_pr_updated_when_page_changes(self):
        self.page(bloc_md("sample=premier-essai/clignoter-led"))
        premier = self.cloner()
        self.lancer(premier)
        self.pousser(premier)
        avant = git_sortie(self.origine, "rev-parse", BRANCHE_ROBOT).strip()
        # La page change pendant que la PR est ouverte, et un croquis s'ajoute.
        self.page(bloc_md("sample=premier-essai/clignoter-led", CROQUIS_2), bloc_md("sample=premier-essai/autre"))
        second = self.cloner()
        code, _, err, sorties = self.lancer(second, "--reprendre")
        self.assertEqual(code, 0, err)
        self.assertEqual(sorties["pousser"], "true")
        # Commits ajoutés sur la branche existante (avance rapide, pas de doublon).
        self.assertEqual(git_sortie(second, "merge-base", "--is-ancestor", avant, "HEAD"), "")
        self.assertEqual(
            self.sujets(second, f"{avant}..HEAD"),
            ["feat(premier-essai): Update clignoter-led from the wiki.", "feat(premier-essai): Add autre from the wiki."],
        )
        self.assertEqual(self.fichier(second, "premier-essai/clignoter-led"), entete() + CROQUIS_2)
        self.assertEqual(sorties["croquis"], "premier-essai/clignoter-led premier-essai/autre")
        # Rejouer encore : rien de plus.
        self.pousser(second)
        troisieme = self.cloner()
        self.assertEqual(self.lancer(troisieme, "--reprendre")[3]["pousser"], "false")

    def test_human_fix_on_the_pr_is_kept(self):
        self.page(bloc_md("sample=premier-essai/clignoter-led"))
        premier = self.cloner()
        self.lancer(premier)
        corrige = entete() + "// corrigé dans la PR\n" + CROQUIS
        self.ecrire(premier, "examples/premier-essai/clignoter-led/clignoter-led.ino", corrige)
        git(premier, "commit", "-q", "-am", "fix(premier-essai): Compile clignoter-led.")
        self.pousser(premier)
        # Autre modification de docs/ : la page de ce croquis n'a pas changé.
        second = self.cloner()
        code, _, err, sorties = self.lancer(second, "--reprendre")
        self.assertEqual(code, 0, err)
        self.assertEqual(sorties["pousser"], "false")
        self.assertEqual(self.fichier(second, "premier-essai/clignoter-led"), corrige)

    def test_reprendre_needs_the_remote_branch(self):
        self.page(bloc_md("sample=premier-essai/clignoter-led"))
        code, _, err, _ = self.lancer(self.cloner(), "--reprendre")
        self.assertEqual(code, 1)
        self.assertIn(BRANCHE_ROBOT, err)

    def test_without_open_pr_starts_again_from_main(self):
        # Ancienne branche d'une PR fusionnée (squash) ou fermée : on repart de main.
        self.page(bloc_md("sample=premier-essai/clignoter-led"))
        premier = self.cloner()
        self.lancer(premier)
        self.pousser(premier)
        self.page(bloc_md("sample=premier-essai/autre"))
        second = self.cloner()
        code, _, err, sorties = self.lancer(second)
        self.assertEqual(code, 0, err)
        self.assertEqual(sorties["pousser"], "true")
        self.assertEqual(git_sortie(second, "merge-base", "HEAD", "origin/main"),
                         git_sortie(second, "rev-parse", "origin/main"))
        self.assertEqual(self.sujets(second, "origin/main..HEAD"), ["feat(premier-essai): Add autre from the wiki."])

    def test_sketch_no_longer_marked_is_reported(self):
        self.page(bloc_md("sample=premier-essai/clignoter-led"), bloc_md("sample=premier-essai/autre", CROQUIS_2))
        premier = self.cloner()
        self.lancer(premier)
        self.pousser(premier)
        self.page(bloc_md("sample=premier-essai/autre", CROQUIS_2), bloc_md("norun"))
        code, out, err, sorties = self.lancer(self.cloner(), "--reprendre")
        self.assertEqual(code, 0, err)
        self.assertIn("premier-essai/clignoter-led", out)
        self.assertIn("plus marqué", out)
        self.assertEqual(sorties["croquis"], "premier-essai/clignoter-led premier-essai/autre")
        # Aucun commit, mais le corps change : le workflow doit quand même
        # mettre à jour la PR (voir test_open_pr_body_updated_without_push).
        self.assertEqual(sorties["pousser"], "false")
        self.assertIn("| `premier-essai/clignoter-led` | no longer marked `sample=` in the wiki |", self.corps)

    # Boucle wiki -> sample -> wiki

    def test_page_converted_by_the_pin_opens_nothing(self):
        # Le croquis est publié au tag v1.0.2 et la page d'épinglage l'inclut :
        # le push de cette page sur main relance le robot, qui ne doit rien ouvrir.
        self.ecrire(self.graine, "examples/premier-essai/clignoter-led/clignoter-led.ino", entete() + CROQUIS)
        git(self.graine, "add", ".")
        git(self.graine, "commit", "-q", "-m", "feat(examples): Add the wiki sketches. (#9)")
        git(self.graine, "tag", "v1.0.2")
        git(self.graine, "push", "-q", "origin", "HEAD:refs/heads/main", "--tags")
        self.epingle.write_text(json.dumps({"version": "v1.0.2"}), encoding="utf-8")
        texte = ENTETE_PAGE + "# Premiers pas\n\n" + bloc_md("sample=premier-essai/clignoter-led")
        convertie = charger_conversion().convertir_texte(texte, {"premier-essai/clignoter-led"})[0]
        (self.dossier / PAGE_ROBOT).write_text(convertie, encoding="utf-8")
        clone = self.cloner()
        code, out, err, sorties = self.lancer(clone)
        self.assertEqual(code, 0, err)
        self.assertEqual(sorties["pousser"], "false")
        self.assertEqual(sorties.get("croquis", ""), "")
        self.assertEqual(git_sortie(clone, "rev-parse", "HEAD"), git_sortie(clone, "rev-parse", "origin/main"))


class TestTitreDePage(unittest.TestCase):
    def setUp(self):
        self.titre = charger_robot().titre_de_page

    def test_frontmatter_title_wins(self):
        self.assertEqual(self.titre('---\ntitle: "Écran"\n---\n\n# Autre\n', "x"), "Écran")

    def test_heading_inside_code_block_is_skipped(self):
        texte = "---\nsidebar_position: 3\n---\n\n```bash\n# commentaire\n```\n\n# Vrai titre #\n"
        self.assertEqual(self.titre(texte, "x"), "Vrai titre")

    def test_default_without_title(self):
        self.assertEqual(self.titre("Texte.\n\n## Section\n", "page"), "page")


def flux_robot():
    return yaml.safe_load(FLUX_ROBOT.read_text(encoding="utf-8"))


def code_robot():
    """Scripts, conditions et paramètres des étapes, sans les commentaires."""
    job = flux_robot()["jobs"]["croquis"]
    morceaux = [str(job.get("if", "")), str(job.get("env", ""))]
    for etape in job["steps"]:
        morceaux.append(str(etape.get("if", "")))
        morceaux.append(str(etape.get("with", "")))
        morceaux.append(str(etape.get("env", "")))
        for ligne in etape.get("run", "").splitlines():
            if not ligne.lstrip().startswith("#"):
                morceaux.append(ligne)
    return "\n".join(morceaux)


class TestFluxRobot(unittest.TestCase):
    def test_triggers(self):
        f = flux_robot()
        self.assertEqual(f["name"], "croquis-vers-sample")
        declencheurs = f[True]  # PyYAML lit « on » comme True.
        self.assertEqual(declencheurs["push"]["branches"], ["main"])
        self.assertEqual(declencheurs["push"]["paths"], ["docs/**"])
        self.assertIn("workflow_dispatch", declencheurs)
        self.assertNotIn("pull_request", declencheurs)
        self.assertNotIn("pull_request_target", declencheurs)

    def test_app_token_limited_to_sample(self):
        etapes = flux_robot()["jobs"]["croquis"]["steps"]
        (app,) = [e for e in etapes if "create-github-app-token" in e.get("uses", "")]
        self.assertEqual(app["with"]["repositories"], "arduino-steami-sample")
        self.assertEqual(app["with"]["client-id"], "${{ secrets.RELEASE_APP_ID }}")
        self.assertEqual(app["with"]["private-key"], "${{ secrets.RELEASE_APP_SECRET }}")
        self.assertEqual(flux_robot()["permissions"], {"contents": "read"})

    def test_never_github_token(self):
        t = code_robot()
        self.assertNotIn("GITHUB_TOKEN", t)
        self.assertNotIn("github.token", t)

    def test_auto_merge_guarded(self):
        etapes = {e.get("name"): e for e in flux_robot()["jobs"]["croquis"]["steps"]}
        noms = list(etapes)
        self.assertEqual(etapes["Ouvre ou met à jour la PR"]["id"], "ouverture")
        fusion = etapes["Active la fusion automatique"]
        self.assertEqual(fusion["if"], etapes["Ouvre ou met à jour la PR"]["if"])
        self.assertGreater(noms.index("Active la fusion automatique"), noms.index("Ouvre ou met à jour la PR"))
        self.assertEqual(fusion["env"]["PR"], "${{ steps.ouverture.outputs.pr }}")
        # Garde commune (fork, auteur, « compile » exigé sur le sample sans
        # contournement, brouillon) : voir test_garde_fusion_auto.
        self.assertEqual(
            fusion["run"].strip(),
            'bash .github/scripts/garde-fusion-auto.sh steamicc/arduino-steami-sample "$PR" "$APP_SLUG" compile',
        )

    def test_single_branch_and_pr(self):
        t = code_robot()
        self.assertIn("wiki/croquis", t)
        self.assertIn('--title "feat(examples): Add the wiki sketches."', t)
        self.assertIn("--repo steamicc/arduino-steami-sample", t)
        self.assertIn("gh pr list", t)
        self.assertIn("gh pr create", t)
        self.assertIn("gh pr edit", t)
        self.assertIn("isCrossRepository", t)
        self.assertIn("--force-with-lease", t)
        self.assertIn("scripts/croquis-vers-sample.py", t)
        self.assertIn("--reprendre", t)

    def test_open_pr_body_updated_without_push(self):
        # Un croquis passé en norun ne crée aucun commit (pousser=false) mais
        # change le corps : la PR ouverte est mise à jour quand même.
        etapes = {e.get("name"): e for e in flux_robot()["jobs"]["croquis"]["steps"]}
        pousse = str(etapes["Pousse la branche"]["if"])
        self.assertIn("steps.preparation.outputs.pousser == 'true'", pousse)
        self.assertNotIn("steps.pr.outputs.pr", pousse)
        pr = str(etapes["Ouvre ou met à jour la PR"]["if"])
        self.assertIn("!inputs.essai", pr)
        self.assertIn("steps.preparation.outputs.pousser == 'true' || steps.pr.outputs.pr != ''", pr)
        essai = str(etapes["Affiche l'essai à blanc"]["if"])
        self.assertIn("steps.preparation.outputs.pousser == 'true' || steps.pr.outputs.pr != ''", essai)

    def test_not_in_forks_and_serialized(self):
        f = flux_robot()
        self.assertIn("github.repository == 'steamicc/wiki_steami'", str(f["jobs"]["croquis"]["if"]))
        self.assertIs(f["concurrency"]["cancel-in-progress"], False)

    def test_outside_main_only_the_dry_run(self):
        # Lancé à la main depuis une autre branche, essai décoché : le robot
        # porterait dans le sample des pages ni relues ni fusionnées.
        condition = str(flux_robot()["jobs"]["croquis"]["if"])
        self.assertIn("&& (github.ref == 'refs/heads/main' || inputs.essai)", condition)


IMPORT_ESSAYER = "import EssayerExemple from '@site/src/components/EssayerExemple';"
ENTETE_PAGE = "---\ntitle: Premiers programmes\nsidebar_position: 3\n---\n\n"
IMPORTS_TABS = "import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';\n"
IMPORT_TOC = "import TOCInline from '@theme/TOCInline';\n"


def charger_conversion():
    """Chargé à la demande : son absence ne casse que les tests de la conversion."""
    spec_conv = importlib.util.spec_from_file_location(
        "convertir_croquis", SCRIPTS / "convertir-croquis.py"
    )
    module = importlib.util.module_from_spec(spec_conv)
    spec_conv.loader.exec_module(module)
    return module


def inclusion(ident, indent="", eol="\n", meta=""):
    """Bloc converti attendu : inclusion du croquis, puis bouton Téléverser."""
    groupe, nom = ident.split("/")
    reste = f" {meta}" if meta else ""
    return (
        f"{indent}```cpp file=.external/arduino-steami-sample/examples/{groupe}/{nom}/{nom}.ino{reste}{eol}"
        f"{eol}"
        f"{indent}```{eol}"
        f"{eol}"
        f'{indent}<EssayerExemple id="{ident}" source="sample" />{eol}'
    )


class TestConversion(unittest.TestCase):
    """convertir-croquis.py : un bloc `sample=G/N` publié dans le sample devient
    son inclusion ; le reste de la page est identique octet pour octet."""

    def setUp(self):
        self.conv = charger_conversion()

    def convertir(self, texte, publies):
        return self.conv.convertir_texte(texte, set(publies))

    def test_block_replaced_and_import_added_after_frontmatter(self):
        avant = "# Premiers programmes\n\nIntro.\n\n## LED\n\nTexte avant.\n\n"
        apres = "\nTexte après.\n"
        texte = ENTETE_PAGE + avant + bloc_md("sample=premier-essai/clignoter-led") + apres
        nouveau, convertis = self.convertir(texte, {"premier-essai/clignoter-led"})
        self.assertEqual(
            nouveau,
            ENTETE_PAGE + IMPORT_ESSAYER + "\n\n" + avant + inclusion("premier-essai/clignoter-led") + apres,
        )
        self.assertEqual(convertis, ["premier-essai/clignoter-led"])

    def test_new_format_block_replaced_by_its_inclusion(self):
        texte = ENTETE_PAGE + "# T\n\n" + bloc_md("sample=ecran/boussole")
        nouveau, convertis = self.convertir(texte, {"ecran/boussole"})
        self.assertEqual(convertis, ["ecran/boussole"])
        self.assertEqual(
            nouveau, ENTETE_PAGE + IMPORT_ESSAYER + "\n\n# T\n\n" + inclusion("ecran/boussole")
        )
        self.assertIn(
            "file=.external/arduino-steami-sample/examples/ecran/boussole/boussole.ino", nouveau
        )
        self.assertIn('<EssayerExemple id="ecran/boussole" source="sample" />', nouveau)

    def test_new_format_with_unknown_page_left_untouched(self):
        texte = ENTETE_PAGE + "# T\n\n" + bloc_md("sample=inconnue/x")
        self.assertEqual(self.convertir(texte, {"inconnue/x"}), (texte, []))

    def test_unpublished_block_left_untouched(self):
        texte = ENTETE_PAGE + "# T\n\n" + bloc_md("sample=premier-essai/clignoter-led") + "\nFin.\n"
        nouveau, convertis = self.convertir(texte, {"premier-essai/autre"})
        self.assertEqual(nouveau, texte)
        self.assertEqual(convertis, [])

    def test_several_blocks_in_one_section_only_published_ones(self):
        b1 = bloc_md("sample=carte/toutes-les-cartes")
        b2 = bloc_md("sample=carte/pas-encore", code=CROQUIS_2)
        b3 = bloc_md("sample=carte/mes-drivers", code=CROQUIS_2)
        texte = (
            ENTETE_PAGE + "# Carte\n\n## Section\n\nUn.\n\n" + b1 + "\nDeux.\n\n" + b2
            + "\nTrois.\n\n" + b3 + "\nQuatre.\n"
        )
        nouveau, convertis = self.convertir(texte, {"carte/toutes-les-cartes", "carte/mes-drivers"})
        self.assertEqual(
            nouveau,
            ENTETE_PAGE + IMPORT_ESSAYER + "\n\n# Carte\n\n## Section\n\nUn.\n\n"
            + inclusion("carte/toutes-les-cartes") + "\nDeux.\n\n" + b2 + "\nTrois.\n\n"
            + inclusion("carte/mes-drivers") + "\nQuatre.\n",
        )
        self.assertEqual(convertis, ["carte/toutes-les-cartes", "carte/mes-drivers"])
        self.assertEqual(nouveau.count(IMPORT_ESSAYER), 1)

    def test_blocks_in_release_tabs_keep_their_indentation(self):
        entete = "---\ntitle: Écran\n---\n\n" + IMPORTS_TABS + IMPORT_TOC + "\n# Écran\n\n## Jauge\n\n"
        onglet_1 = '<ReleaseTabs>\n<Release releases="v1a v1b">\n\nTexte V1a.\n\n'
        b1 = bloc_md("sample=ecran/ecran-jauge", indent="  ")
        onglet_2 = '\n  Suite V1a.\n\n</Release>\n<Release releases="v1c">\n\n'
        b2 = bloc_md("sample=ecran/ecran-graphe", code=CROQUIS_2)
        fin = "\n</Release>\n</ReleaseTabs>\n\nAprès les onglets.\n"
        texte = entete + onglet_1 + b1 + onglet_2 + b2 + fin
        nouveau, _ = self.convertir(texte, {"ecran/ecran-jauge", "ecran/ecran-graphe"})
        self.assertEqual(
            nouveau,
            "---\ntitle: Écran\n---\n\n" + IMPORTS_TABS + IMPORT_TOC + IMPORT_ESSAYER + "\n"
            + "\n# Écran\n\n## Jauge\n\n" + onglet_1 + inclusion("ecran/ecran-jauge", indent="  ")
            + onglet_2 + inclusion("ecran/ecran-graphe") + fin,
        )

    def test_block_directly_followed_by_text_gets_a_blank_line(self):
        # Sans ligne vide, MDX lirait la balise et le texte comme un même paragraphe.
        texte = ENTETE_PAGE + "# T\n\nTexte collé.\n" + bloc_md("sample=premier-essai/jouer-son") + "Texte qui suit.\n"
        nouveau, _ = self.convertir(texte, {"premier-essai/jouer-son"})
        self.assertEqual(
            nouveau,
            ENTETE_PAGE + IMPORT_ESSAYER + "\n\n# T\n\nTexte collé.\n"
            + inclusion("premier-essai/jouer-son") + "\nTexte qui suit.\n",
        )

    def test_block_at_end_of_page_without_final_newline(self):
        texte = ENTETE_PAGE + "# T\n\n" + bloc_md("sample=premier-essai/jouer-son").rstrip("\n")
        nouveau, _ = self.convertir(texte, {"premier-essai/jouer-son"})
        self.assertEqual(
            nouveau,
            ENTETE_PAGE + IMPORT_ESSAYER + "\n\n# T\n\n" + inclusion("premier-essai/jouer-son").rstrip("\n"),
        )

    def test_crlf_page_keeps_crlf_everywhere(self):
        lf = ENTETE_PAGE + "# T\n\nAvant.\n\n" + bloc_md("sample=premier-essai/lire-boutons") + "\nAprès.\n"
        texte = lf.replace("\n", "\r\n")
        nouveau, convertis = self.convertir(texte, {"premier-essai/lire-boutons"})
        attendu = (
            ENTETE_PAGE + IMPORT_ESSAYER + "\n\n# T\n\nAvant.\n\n"
            + inclusion("premier-essai/lire-boutons") + "\nAprès.\n"
        ).replace("\n", "\r\n")
        self.assertEqual(nouveau, attendu)
        self.assertEqual(nouveau.count("\n"), nouveau.count("\r\n"))
        self.assertEqual(convertis, ["premier-essai/lire-boutons"])

    def test_mixed_line_endings_outside_the_block_are_kept(self):
        texte = (
            ENTETE_PAGE + "# T\r\n\r\nAvant.\n\n" + bloc_md("sample=premier-essai/lire-boutons")
            + "\r\nAprès.\r\n"
        )
        nouveau, _ = self.convertir(texte, {"premier-essai/lire-boutons"})
        self.assertTrue(nouveau.endswith("\n" + '<EssayerExemple id="premier-essai/lire-boutons" source="sample" />\n\r\nAprès.\r\n'))
        self.assertIn("# T\r\n\r\nAvant.\n\n```cpp file=", nouveau)

    def test_import_added_once_with_existing_imports(self):
        texte = (
            "---\ntitle: T\n---\n\n" + IMPORTS_TABS + IMPORT_TOC + "\n<!-- cspell:ignore x -->\n\n# T\n\n"
            + bloc_md("sample=carte/a") + "\n" + bloc_md("sample=carte/b", code=CROQUIS_2)
        )
        nouveau, _ = self.convertir(texte, {"carte/a", "carte/b"})
        self.assertTrue(
            nouveau.startswith(
                "---\ntitle: T\n---\n\n" + IMPORTS_TABS + IMPORT_TOC + IMPORT_ESSAYER
                + "\n\n<!-- cspell:ignore x -->\n\n# T\n\n"
            )
        )
        self.assertEqual(nouveau.count(IMPORT_ESSAYER), 1)

    def test_existing_import_not_duplicated(self):
        texte = (
            "---\ntitle: T\n---\n\n" + IMPORT_ESSAYER + "\n\n# T\n\n"
            + bloc_md("sample=carte/a") + "\nFin.\n"
        )
        nouveau, _ = self.convertir(texte, {"carte/a"})
        self.assertEqual(
            nouveau,
            "---\ntitle: T\n---\n\n" + IMPORT_ESSAYER + "\n\n# T\n\n" + inclusion("carte/a") + "\nFin.\n",
        )

    def test_import_without_frontmatter_goes_first(self):
        texte = "# T\n\n" + bloc_md("sample=carte/a")
        nouveau, _ = self.convertir(texte, {"carte/a"})
        self.assertEqual(nouveau, IMPORT_ESSAYER + "\n\n# T\n\n" + inclusion("carte/a"))

    def test_frontmatter_after_byte_order_mark(self):
        texte = "﻿---\ntitle: T\n---\n\n# T\n\n" + bloc_md("sample=carte/a")
        nouveau, _ = self.convertir(texte, {"carte/a"})
        self.assertEqual(
            nouveau, "﻿---\ntitle: T\n---\n\n" + IMPORT_ESSAYER + "\n\n# T\n\n" + inclusion("carte/a")
        )

    def test_frontmatter_not_followed_by_blank_line(self):
        texte = "---\ntitle: T\n---\n# T\n\n" + bloc_md("sample=carte/a")
        nouveau, _ = self.convertir(texte, {"carte/a"})
        self.assertEqual(
            nouveau, "---\ntitle: T\n---\n\n" + IMPORT_ESSAYER + "\n\n# T\n\n" + inclusion("carte/a")
        )

    def test_nothing_converted_leaves_page_and_imports_alone(self):
        texte = ENTETE_PAGE + "# T\n\n" + bloc_md("norun") + "\n" + bloc_md()
        self.assertEqual(self.convertir(texte, {"carte/a"}), (texte, []))

    def test_second_pass_changes_nothing(self):
        texte = (
            ENTETE_PAGE + "# T\n\n" + bloc_md("sample=carte/a") + "\nEntre.\n\n"
            + bloc_md("sample=carte/b", code=CROQUIS_2) + "\nFin.\n"
        )
        une_fois, _ = self.convertir(texte, {"carte/a", "carte/b"})
        deux_fois, convertis = self.convertir(une_fois, {"carte/a", "carte/b"})
        self.assertEqual(deux_fois, une_fois)
        self.assertEqual(convertis, [])

    def test_norun_unclosed_invalid_and_duplicate_blocks_untouched(self):
        norun = bloc_md("sample=carte/a norun")
        invalide = bloc_md("sample=carte/a_b")
        premier = bloc_md("sample=carte/b")
        doublon = bloc_md("sample=carte/b", code=CROQUIS_2)
        non_ferme = "```cpp sample=carte/c\n" + CROQUIS
        texte = ENTETE_PAGE + "# T\n\n" + norun + "\n" + invalide + "\n" + premier + "\n" + doublon + "\n" + non_ferme
        nouveau, convertis = self.convertir(texte, {"carte/a", "carte/a_b", "carte/b", "carte/c"})
        self.assertEqual(convertis, ["carte/b"])
        self.assertEqual(
            nouveau,
            ENTETE_PAGE + IMPORT_ESSAYER + "\n\n# T\n\n" + norun + "\n" + invalide + "\n"
            + inclusion("carte/b") + "\n" + doublon + "\n" + non_ferme,
        )

    def test_other_meta_and_fence_forms(self):
        # ~~~ et ```` sont des délimiteurs aussi ; le bloc converti prend la forme ```cpp.
        tilde = bloc_md("sample=carte/a", langage="ino", cloture="~~~")
        quatre = bloc_md('title="Mon croquis" sample=carte/b', cloture="````")
        texte = "# T\n\n" + tilde + "\n" + quatre
        nouveau, _ = self.convertir(texte, {"carte/a", "carte/b"})
        self.assertEqual(
            nouveau,
            IMPORT_ESSAYER + "\n\n# T\n\n" + inclusion("carte/a") + "\n"
            + inclusion("carte/b", meta='title="Mon croquis"'),
        )

    def test_title_line_numbers_and_highlights_kept_after_file(self):
        # La marque sample= ne change pas l'affichage : la conversion non plus.
        meta = 'title="Clignoter" showLineNumbers {1-3}'
        texte = "# T\n\n" + bloc_md('title="Clignoter" showLineNumbers sample=premier-essai/clignoter {1-3}')
        nouveau, _ = self.convertir(texte, {"premier-essai/clignoter"})
        self.assertEqual(nouveau, IMPORT_ESSAYER + "\n\n# T\n\n" + inclusion("premier-essai/clignoter", meta=meta))
        # remark-code-file.js lit file= puis garde le reste de la meta.
        (ligne,) = [l for l in nouveau.splitlines() if "file=" in l]
        self.assertTrue(ligne.startswith("```cpp file=.external/arduino-steami-sample/examples/premier-essai/"))
        self.assertTrue(ligne.endswith(" " + meta))

    def test_converted_page_passes_both_lints(self):
        texte = (
            ENTETE_PAGE + "# T\n\n## Clignoter\n\n" + bloc_md("sample=premier-essai/clignoter-led")
            + "\n## Sons\n\n" + bloc_md("sample=premier-essai/jouer-son", code=CROQUIS_2) + "\nFin.\n"
        )
        nouveau, _ = self.convertir(texte, {"premier-essai/clignoter-led", "premier-essai/jouer-son"})
        # Plus aucun croquis en ligne : rien à marquer ni en attente.
        self.assertEqual(blocs(nouveau), [])
        spec_ex = importlib.util.spec_from_file_location(
            "check_arduino_examples", SCRIPTS / "check-arduino-examples.py"
        )
        exemples = importlib.util.module_from_spec(spec_ex)
        spec_ex.loader.exec_module(exemples)
        ids = {"premier-essai/clignoter-led", "premier-essai/jouer-son"}
        self.assertEqual(exemples.verifier_sample(ids, {PAGE: nouveau}, []), [])


class TestConversionFichiers(unittest.TestCase):
    """main() de convertir-croquis.py sur un dossier de pages et un sample simulés."""

    def setUp(self):
        self.conv = charger_conversion()
        dossier = tempfile.TemporaryDirectory()
        self.addCleanup(dossier.cleanup)
        self.tmp = Path(dossier.name)
        self.pages = self.tmp / "docs"
        self.sample = self.tmp / "sample"
        self.attente = self.tmp / "a-documenter.txt"
        self.sortie = self.tmp / "sortie"
        (self.pages / "arduino").mkdir(parents=True)
        (self.pages / "software" / "arduino").mkdir(parents=True)
        for page in ("premier-essai", "distance"):
            (self.pages / "software" / "arduino" / f"{page}.md").write_text("# P\n", encoding="utf-8")
        for ident in ("premier-essai/clignoter-led", "distance/distance"):
            groupe, nom = ident.split("/")
            dossier = self.sample / "examples" / groupe / nom
            dossier.mkdir(parents=True)
            (dossier / f"{nom}.ino").write_text(entete() + CROQUIS, encoding="utf-8")

    def lancer(self, *extra):
        sortie = io.StringIO()
        with contextlib.redirect_stdout(sortie), contextlib.redirect_stderr(sortie):
            code = self.conv.main(
                [str(self.sample), "--pages", str(self.pages), "--attente-sample", str(self.attente),
                 "--sortie-github", str(self.sortie), *extra]
            )
        return code, sortie.getvalue()

    def test_converts_pages_and_cleans_waiting_list(self):
        page = self.pages / "arduino" / "premiers.md"
        contenu = (ENTETE_PAGE + "# T\r\n\r\n" + bloc_md("sample=premier-essai/clignoter-led")).encode("utf-8")
        page.write_bytes(contenu)
        autre = self.pages / "arduino" / "autre.mdx"
        autre_octets = ("# Autre\r\n\r\n" + bloc_md("sample=premier-essai/pas-encore")).encode("utf-8")
        autre.write_bytes(autre_octets)
        self.attente.write_bytes(b"io/leds-boutons\r\npremier-essai/clignoter-led\r\nio/melodie\r\n")
        code, sortie = self.lancer()
        self.assertEqual(code, 0, sortie)
        self.assertIn(inclusion("premier-essai/clignoter-led").encode("utf-8"), page.read_bytes())
        self.assertIn(IMPORT_ESSAYER.encode("utf-8"), page.read_bytes())
        # Fins de ligne et page non concernée intactes.
        self.assertTrue(page.read_bytes().startswith(ENTETE_PAGE.encode("utf-8")))
        self.assertEqual(autre.read_bytes(), autre_octets)
        self.assertEqual(self.attente.read_bytes(), b"io/leds-boutons\r\nio/melodie\r\n")
        self.assertEqual(
            self.sortie.read_text(encoding="utf-8"), "convertis=premier-essai/clignoter-led\ndifferents=\n"
        )
        self.assertIn("premier-essai/clignoter-led", sortie)
        self.assertIn("premiers.md", sortie)
        # Deuxième passage : aucun changement.
        octets = page.read_bytes()
        self.sortie.unlink()
        code, _ = self.lancer()
        self.assertEqual(code, 0)
        self.assertEqual(page.read_bytes(), octets)
        self.assertEqual(self.sortie.read_text(encoding="utf-8"), "convertis=\ndifferents=\n")

    def test_waiting_list_untouched_when_not_listed_or_absent(self):
        (self.pages / "arduino" / "p.md").write_text("# P\n\n" + bloc_md("sample=distance/distance"), encoding="utf-8")
        code, sortie = self.lancer()
        self.assertEqual(code, 0, sortie)
        self.assertFalse(self.attente.exists())
        self.attente.write_bytes(b"io/melodie")
        (self.pages / "arduino" / "q.md").write_text("# Q\n\n" + bloc_md("sample=premier-essai/clignoter-led"), encoding="utf-8")
        code, sortie = self.lancer()
        self.assertEqual(code, 0, sortie)
        self.assertEqual(self.attente.read_bytes(), b"io/melodie")

    def test_missing_sample_examples_is_an_error(self):
        code, sortie = self.lancer_sur(self.tmp / "absent")
        self.assertEqual(code, 2)
        self.assertIn("examples", sortie)

    def lancer_sur(self, sample):
        self.sample = sample
        return self.lancer()

    def test_unpublished_block_announced_not_converted(self):
        page = self.pages / "arduino" / "p.md"
        page.write_text("# P\n\n" + bloc_md("sample=carte/pas-encore"), encoding="utf-8")
        avant = page.read_bytes()
        code, sortie = self.lancer()
        self.assertEqual(code, 0, sortie)
        self.assertEqual(page.read_bytes(), avant)
        self.assertIn("carte/pas-encore", sortie)

    def test_published_sketch_different_from_page_is_announced(self):
        # Croquis corrigé dans la PR du sample (ou nom déjà pris) : converti
        # quand même, mais signalé pour la relecture du diff.
        (self.pages / "arduino" / "p.md").write_text(
            "# P\n\n" + bloc_md("sample=premier-essai/clignoter-led") + "\n"
            + bloc_md("sample=distance/distance", code=CROQUIS_2),
            encoding="utf-8",
        )
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}):
            code, sortie = self.lancer()
        self.assertEqual(code, 0, sortie)
        self.assertIn("::warning", sortie)
        self.assertIn("distance/distance", sortie)
        avertissements = [l for l in sortie.splitlines() if "diffère" in l]
        self.assertEqual(len(avertissements), 2)  # texte et annotation, pour Distance seulement
        self.assertTrue(all("distance/distance" in l for l in avertissements))
        # Écrit aussi pour le workflow, qui ouvre alors la PR en brouillon.
        self.assertEqual(
            self.sortie.read_text(encoding="utf-8"),
            "convertis=premier-essai/clignoter-led distance/distance\ndifferents=distance/distance\n",
        )

    def test_page_edited_after_the_sample_merge_is_reported(self):
        # Bloc modifié dans le wiki après la fusion de la PR du robot dans le
        # sample : la conversion remet le croquis publié, l'écart est nommé.
        page = self.pages / "arduino" / "p.md"
        page.write_text(
            "# P\n\n" + bloc_md("sample=premier-essai/clignoter-led", code="// commentaire corrigé\n" + CROQUIS),
            encoding="utf-8",
        )
        code, sortie = self.lancer()
        self.assertEqual(code, 0, sortie)
        self.assertIn("differents=premier-essai/clignoter-led\n", self.sortie.read_text(encoding="utf-8"))
        self.assertNotIn("commentaire corrigé", page.read_text(encoding="utf-8"))
        self.assertIn("perdue", sortie)

    def test_command_line_runs(self):
        (self.pages / "arduino" / "p.md").write_text("# P\n\n" + bloc_md("sample=distance/distance"), encoding="utf-8")
        r = subprocess.run(
            [sys.executable, str(SCRIPTS / "convertir-croquis.py"), str(self.sample),
             "--pages", str(self.pages), "--attente-sample", str(self.attente)],
            capture_output=True, text=True, check=False,
        )
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn('<EssayerExemple id="distance/distance" source="sample" />',
                      (self.pages / "arduino" / "p.md").read_text(encoding="utf-8"))


FLUX_EPINGLAGE = RACINE / ".github" / "workflows" / "suivre-croquis-sample.yml"


class TestFluxConversion(unittest.TestCase):
    """Branchement de la conversion dans le robot d'épinglage du sample."""

    def etape(self):
        etapes = yaml.safe_load(FLUX_EPINGLAGE.read_text(encoding="utf-8"))["jobs"]["suivre"]["steps"]
        (e,) = [e for e in etapes if e.get("name") == "Crée la branche et épingle la nouvelle archive"]
        return e

    def code(self):
        return "\n".join(
            l for l in self.etape()["run"].splitlines() if not l.lstrip().startswith("#")
        )

    def test_sources_cloned_at_the_new_tag_outside_the_checkout(self):
        t = self.code()
        self.assertIn('git clone --depth 1 --quiet --branch "$DERNIERE"', t)
        self.assertIn("https://github.com/steamicc/arduino-steami-sample.git", t)
        (clone,) = [l for l in t.splitlines() if "git clone" in l]
        (conversion,) = [l for l in t.splitlines() if "convertir-croquis.py" in l]
        # Hors du dépôt du wiki : git add ne peut pas l'emporter dans le commit.
        self.assertIn('src="$RUNNER_TEMP/', t)
        self.assertTrue(clone.endswith(' "$src"'))
        self.assertIn('convertir-croquis.py "$src"', conversion)

    def test_conversion_between_pin_and_commit(self):
        t = self.code()
        conversion = t.index("python3 scripts/convertir-croquis.py")
        self.assertGreater(conversion, t.index("> exemples-arduino-sample.json"))
        self.assertGreater(conversion, t.index("git clone"))
        self.assertLess(conversion, t.index("git add"))
        self.assertLess(t.index("git add"), t.index("git commit"))

    def test_converted_files_are_committed(self):
        t = self.code()
        ajout = [l for l in t.splitlines() if "git add" in l]
        self.assertEqual(len(ajout), 1)
        for chemin in ("exemples-arduino-sample.json", "docs", "scripts/exemples-arduino-sample-a-documenter.txt"):
            with self.subTest(chemin=chemin):
                self.assertIn(chemin, ajout[0])

    def test_pr_body_mentions_the_conversion(self):
        texte = FLUX_EPINGLAGE.read_text(encoding="utf-8")
        self.assertIn("steps.epinglage.outputs.convertis", texte)
        self.assertIn("--sortie-github", self.code())
        self.assertIn("sample=G/N", texte)
        self.assertNotIn("point d'extension", texte)

    def ouvrir_pr(self, convertis="", differents="", pousse="true", ajoutes=""):
        """Lance le script de l'étape « Ouvre la PR » avec un faux gh ; renvoie
        (arguments de gh pr create, corps de la PR)."""
        etapes = yaml.safe_load(FLUX_EPINGLAGE.read_text(encoding="utf-8"))["jobs"]["suivre"]["steps"]
        (etape,) = [e for e in etapes if e.get("name") == "Ouvre la PR"]
        self.assertEqual(etape["env"]["DIFFERENTS"], "${{ steps.epinglage.outputs.differents }}")
        with tempfile.TemporaryDirectory() as d:
            d = Path(d)
            (d / "bin").mkdir()
            gh = d / "bin" / "gh"
            # Faux gh : note ses arguments et recopie le corps de la PR.
            gh.write_text(
                '#!/bin/bash\nprintf "%s\\n" "$@" > "$RUNNER_TEMP/args"\n'
                'while [ $# -gt 0 ]; do [ "$1" = --body-file ] && cp "$2" "$RUNNER_TEMP/corps-pr"; shift; done\n'
                'echo https://github.com/steamicc/wiki_steami/pull/42\n',
                encoding="utf-8",
            )
            gh.chmod(0o755)
            env = {
                "PATH": f"{d / 'bin'}:{os.environ['PATH']}",
                "RUNNER_TEMP": str(d),
                "GITHUB_OUTPUT": str(d / "sortie"),
                "ACTUEL": "v1.0.1", "DERNIERE": "v1.1.0", "ARCHIVE": "steami-exemples-v1.1.0.zip",
                "BRANCHE": "chore/croquis-sample-v1-1-0", "POUSSE": pousse,
                "CONVERTIS": convertis, "DIFFERENTS": differents, "AJOUTES": ajoutes,
            }
            r = subprocess.run(["bash", "-e", "-c", etape["run"]], env=env,
                               capture_output=True, text=True, check=False)
            self.assertEqual(r.returncode, 0, r.stderr)
            self.assertEqual((d / "sortie").read_text(encoding="utf-8"), "pr=42\n")
            return (d / "args").read_text(encoding="utf-8").splitlines(), (d / "corps-pr").read_text(encoding="utf-8")

    def test_pr_without_difference_is_not_a_draft(self):
        args, corps = self.ouvrir_pr(convertis="premier-essai/lire-boutons")
        self.assertNotIn("--draft", args)
        self.assertIn("`premier-essai/lire-boutons`", corps)
        self.assertNotIn("À vérifier", corps)
        self.assertIn("La fusion automatique (squash) est activée", corps)

    def test_new_sketches_put_on_the_waitlist_are_named_in_the_pr(self):
        # Nouveau croquis du sample ni utilisé ni en attente (BLE/ReferenceXiaomi) :
        # le robot l'a ajouté à la liste d'attente, la PR le dit et reste fusionnable.
        args, corps = self.ouvrir_pr(ajoutes="BLE/ReferenceXiaomi MOTEUR/Nouveau")
        self.assertNotIn("--draft", args)
        self.assertIn("`BLE/ReferenceXiaomi`, `MOTEUR/Nouveau`", corps)
        self.assertIn("sont ajoutés à `scripts/exemples-arduino-sample-a-documenter.txt`", corps)
        self.assertIn("La fusion automatique (squash) est activée", corps)

    def test_no_waitlist_paragraph_without_new_sketches(self):
        _, corps = self.ouvrir_pr()
        self.assertNotIn("sont ajoutés à `scripts/exemples-arduino-sample-a-documenter.txt`", corps)

    def test_published_sketch_different_from_page_opens_a_draft(self):
        # Modification faite dans le wiki après la fusion de la PR du sample :
        # la PR la nomme et n'est pas fusionnée automatiquement.
        args, corps = self.ouvrir_pr(
            convertis="premier-essai/clignoter-led premier-essai/lire-boutons", differents="premier-essai/lire-boutons"
        )
        self.assertIn("--draft", args)
        (ecart,) = [l for l in corps.splitlines() if l.startswith("**À vérifier")]
        self.assertIn("`premier-essai/lire-boutons`", ecart)
        self.assertNotIn("ClignoterLed", ecart)
        self.assertIn("modification du wiki est perdue", ecart)
        self.assertIn("n'est pas activée tant que la PR est en brouillon", corps)
        self.assertNotIn("La fusion automatique (squash) est activée", corps)

    def test_branch_from_a_previous_run_opens_a_draft(self):
        # Écarts de la conversion inconnus : un humain lit le diff d'abord.
        args, corps = self.ouvrir_pr(pousse="false")
        self.assertIn("--draft", args)
        self.assertIn("exécution précédente", corps)

    def test_auto_merge_skipped_for_a_draft(self):
        # La garde commune laisse une PR en brouillon telle quelle
        # (test_garde_fusion_auto.TestGardeExecutee.test_brouillon_laisse_aux_humains).
        etapes = yaml.safe_load(FLUX_EPINGLAGE.read_text(encoding="utf-8"))["jobs"]["suivre"]["steps"]
        (etape,) = [e for e in etapes if e.get("name") == "Active la fusion automatique"]
        self.assertIn("bash .github/scripts/garde-fusion-auto.sh", etape["run"])


if __name__ == "__main__":
    unittest.main()


CROQUIS_ECRITURE = (
    "#include <SteamiDaplinkBridge.h>\n#include <SteamiDaplinkFlash.h>\n\n"
    "SteamiDaplinkBridge pont(Steami.wire());\nSteamiDaplinkFlash fichier(pont);\n\n"
    "void setup() {\n  fichier.begin();\n  fichier.writeLine(\"x\");\n}\n\n"
    "void loop() {\n  delay(500);\n}\n"
)
PAGE_ECRITURE = Path("docs/software/arduino/stockage.md")


class TestConfirmMeta(unittest.TestCase):
    """`confirm="…"` dans la meta d'un bloc `sample=` : lu, retiré de la meta
    recopiée après file=, et recopié en `confirmation="…"` sur <EssayerExemple>."""

    def test_lire_meta_reads_confirm_in_double_or_single_quotes(self):
        self.assertEqual(
            croquis_en_ligne.lire_meta('sample=a/b confirm="Écrit dans le fichier."'),
            ("a/b", False, False, "Écrit dans le fichier."),
        )
        self.assertEqual(
            croquis_en_ligne.lire_meta("confirm='Écrit \"x\" < y'")[3], 'Écrit "x" < y'
        )
        self.assertIsNone(croquis_en_ligne.lire_meta("sample=a/b")[3])

    def test_bloc_keeps_confirm(self):
        (b,) = blocs(bloc_md(meta='sample=ecran/jauge confirm="Efface le fichier."'))
        self.assertEqual(b.confirm, "Efface le fichier.")
        (sans,) = blocs(bloc_md(meta="sample=ecran/jauge"))
        self.assertIsNone(sans.confirm)

    def test_meta_sans_sample_drops_confirm_too(self):
        self.assertEqual(
            croquis_en_ligne.meta_sans_sample('title="T" sample=a/b confirm="Efface." {1-3}'),
            'title="T" {1-3}',
        )

    def test_conversion_copies_confirmation_escaped_for_jsx(self):
        conv = charger_conversion()
        meta = "sample=ecran/boussole confirm='Écrit \"x\" < y & z'"
        texte = ENTETE_PAGE + "# T\n\n" + bloc_md(meta)
        nouveau, convertis = conv.convertir_texte(texte, {"ecran/boussole"})
        self.assertEqual(convertis, ["ecran/boussole"])
        self.assertIn(
            '<EssayerExemple id="ecran/boussole" source="sample" '
            'confirmation="Écrit &quot;x&quot; &lt; y &amp; z" />',
            nouveau,
        )
        self.assertNotIn("confirm=", nouveau.replace("confirmation=", ""))

    def test_conversion_without_confirm_is_unchanged(self):
        conv = charger_conversion()
        nouveau, _ = conv.convertir_texte(
            ENTETE_PAGE + "# T\n\n" + bloc_md("sample=ecran/boussole"), {"ecran/boussole"}
        )
        self.assertIn('<EssayerExemple id="ecran/boussole" source="sample" />', nouveau)
        self.assertNotIn("confirmation", nouveau)


class TestEcrituresPersistantes(unittest.TestCase):
    """scripts/arduino-ecritures.txt et sa détection dans un croquis."""

    def regles(self):
        return croquis_en_ligne.lire_ecritures(SCRIPTS / "arduino-ecritures.txt")

    def trouver(self, code):
        return croquis_en_ligne.ecritures_du_code(code, self.regles())

    def test_file_lists_the_persistent_writers_of_the_three_classes(self):
        _, appels = self.regles()
        for attendu in (
            ("SteamiConfig", "save"),
            ("SteamiDaplinkFlash", "writeLine"),
            ("SteamiDaplinkFlash", "clearFlash"),
            ("SteamiDaplinkBridge", "writeConfig"),
            ("SteamiDaplinkBridge", "clearConfig"),
        ):
            self.assertIn(attendu, appels)
        # En mémoire seulement, ou lectures : jamais une écriture persistante.
        for non in ("setBoardName", "load", "getFilename", "readConfig", "begin"):
            self.assertNotIn(non, {m for _, m in appels})

    def test_flash_write_found(self):
        self.assertEqual(self.trouver(CROQUIS_ECRITURE), ["SteamiDaplinkFlash::writeLine"])

    def test_config_save_found_through_declared_variable_and_accessor(self):
        declare = "SteamiConfig cfg(pont);\nvoid setup() { cfg.setBoardName(\"a\"); cfg.save(); }\n"
        self.assertEqual(self.trouver(declare), ["SteamiConfig::save"])
        par_carte = "void setup() { Steami.config()->save(); }\n"
        self.assertEqual(self.trouver(par_carte), ["SteamiConfig::save"])
        alias = "void setup() { auto* c = Steami.config();\n c->save(); }\n"
        self.assertEqual(self.trouver(alias), ["SteamiConfig::save"])

    def test_unrelated_calls_with_same_names_are_not_flagged(self):
        autres = (
            "SteamiDaplinkFlash fichier(pont);\n"
            "void setup() { Serial.write(1); Wire.write(2); sd.save(); "
            "file.writeLine(\"x\"); fichier.begin(); }\n"
        )
        self.assertEqual(self.trouver(autres), [])
        self.assertEqual(self.trouver("void setup() { Serial.write(1); config.save(); }\n"), [])

    def test_comments_and_strings_are_ignored(self):
        code = (
            "SteamiDaplinkFlash fichier(pont);\n"
            '// fichier.writeLine("x");\n/* fichier.clearFlash(); */\n'
            'void setup() { Serial.println("fichier.clearFlash()"); }\n'
        )
        self.assertEqual(self.trouver(code), [])

    def test_read_only_sketch_with_the_classes_is_clean(self):
        lecture = (
            "SteamiDaplinkBridge pont(Steami.wire());\nSteamiDaplinkFlash fichier(pont);\n"
            "void loop() { SteamiDaplinkFlash::Filename nom; fichier.getFilename(nom); }\n"
        )
        self.assertEqual(self.trouver(lecture), [])


class TestEcritureSansConfirmation(unittest.TestCase):
    """Contrôle 8 de check-inline-sketches.py."""

    def test_ecriture_sans_confirmation(self):
        erreurs, _ = check.verifier(
            blocs(bloc_md(meta="sample=stockage/fichier", code=CROQUIS_ECRITURE), PAGE_ECRITURE),
            set(),
            pages={"stockage"},
        )
        self.assertEqual(len(erreurs), 1, erreurs)
        self.assertIn("SteamiDaplinkFlash::writeLine", erreurs[0])
        self.assertIn("confirm=", erreurs[0])
        self.assertIn(f"{PAGE_ECRITURE}:1", erreurs[0])

    def test_ecriture_avec_confirmation_ok(self):
        erreurs, attente = check.verifier(
            blocs(
                bloc_md(
                    meta='sample=stockage/fichier confirm="Écrit dans le fichier."',
                    code=CROQUIS_ECRITURE,
                ),
                PAGE_ECRITURE,
            ),
            set(),
            pages={"stockage"},
        )
        self.assertEqual(erreurs, [])
        self.assertEqual(len(attente), 1)

    def test_empty_confirm_does_not_count(self):
        erreurs, _ = check.verifier(
            blocs(bloc_md(meta='sample=stockage/fichier confirm=""', code=CROQUIS_ECRITURE)),
            set(),
            pages={"stockage"},
        )
        self.assertEqual(len(erreurs), 1)

    def test_sketch_without_write_needs_no_confirmation(self):
        erreurs, _ = check.verifier(
            blocs(bloc_md(meta="sample=stockage/fichier")), set(), pages={"stockage"}
        )
        self.assertEqual(erreurs, [])


class TestEcritureInclusions(unittest.TestCase):
    """Contrôle 8 sur les croquis `file=` du sample inclus par une page."""

    def setUp(self):
        dossier = tempfile.TemporaryDirectory()
        self.addCleanup(dossier.cleanup)
        self.tmp = Path(dossier.name)
        self.docs = self.tmp / "docs"
        self.sample = self.tmp / "sample"
        for groupe, nom, code in (
            ("distance", "fichier-disque-usb", CROQUIS_ECRITURE),
            ("distance", "distance", CROQUIS),
        ):
            d = self.sample / "examples" / groupe / nom
            d.mkdir(parents=True)
            (d / f"{nom}.ino").write_text(code, encoding="utf-8")
        self.docs.mkdir()

    def erreurs(self, texte, bibliotheque=None):
        (self.docs / "stockage.md").write_text(texte, encoding="utf-8")
        return check.verifier_inclusions(self.docs, self.sample, bibliotheque)

    def test_included_sketch_that_writes_needs_confirmation(self):
        erreurs = self.erreurs(
            '<EssayerExemple id="distance/fichier-disque-usb" source="sample" />\n'
        )
        self.assertEqual(len(erreurs), 1, erreurs)
        self.assertIn("stockage.md:1", erreurs[0])
        self.assertIn("distance/fichier-disque-usb", erreurs[0])
        self.assertIn("SteamiDaplinkFlash::writeLine", erreurs[0])
        self.assertIn("confirmation=", erreurs[0])

    def test_confirmation_attribute_satisfies_the_control(self):
        self.assertEqual(
            self.erreurs(
                '<EssayerExemple id="distance/fichier-disque-usb" source="sample"\n'
                '  confirmation="Écrit dans le fichier du disque USB de la carte." />\n'
            ),
            [],
        )

    def test_read_only_sketch_and_unknown_library_example_are_not_checked(self):
        self.assertEqual(
            self.erreurs(
                '<EssayerExemple id="distance/distance" source="sample" />\n'
                '<EssayerExemple id="STEAMI_CONFIG/erase_config" />\n'
                '<EssayerExemple id="distance/absent" source="sample" />\n'
            ),
            [],
        )

    def test_library_example_that_writes_needs_confirmation(self):
        lib = self.tmp / "lib"
        for groupe, nom, code in (
            ("DAPLINK_FLASH", "write_file", CROQUIS_ECRITURE),
            ("VL53L1X", "read", CROQUIS),
        ):
            d = lib / "examples" / groupe / nom
            d.mkdir(parents=True)
            (d / f"{nom}.ino").write_text(code, encoding="utf-8")
        erreurs = self.erreurs(
            '```cpp file=.external/arduino-steami/examples/DAPLINK_FLASH/write_file/write_file.ino\n```\n'
            '<EssayerExemple\n  id="DAPLINK_FLASH/write_file"\n  source="bibliotheque"\n/>\n'
            '<EssayerExemple id="VL53L1X/read" />\n',
            lib,
        )
        self.assertEqual(len(erreurs), 1, erreurs)
        self.assertIn("stockage.md:3", erreurs[0])
        self.assertIn("DAPLINK_FLASH/write_file", erreurs[0])
        self.assertIn("SteamiDaplinkFlash::writeLine", erreurs[0])
        self.assertIn("confirmation=", erreurs[0])
        self.assertEqual(
            self.erreurs(
                '<EssayerExemple id="DAPLINK_FLASH/write_file"\n'
                '  confirmation="Écrit dans le fichier du disque USB de la carte." />\n',
                lib,
            ),
            [],
        )

    def test_library_clone_absent_is_skipped(self):
        self.assertEqual(
            self.erreurs('<EssayerExemple id="DAPLINK_FLASH/write_file" />\n', self.tmp / "absent"),
            [],
        )

    def test_main_reports_it_and_skips_without_clone(self):
        (self.docs / "stockage.md").write_text(
            '<EssayerExemple id="distance/fichier-disque-usb" source="sample" />\n', encoding="utf-8"
        )
        git(self.sample, "init", "-q")
        git(self.sample, "add", ".")
        git(self.sample, "commit", "-q", "-m", "init")
        git(self.sample, "tag", "v1.0.1")
        epingle = self.tmp / "epingle.json"
        epingle.write_text(json.dumps({"version": "v1.0.1"}), encoding="utf-8")
        def lancer(sample, pin):
            sortie, erreur = io.StringIO(), io.StringIO()
            with (
                mock.patch.dict(os.environ, {"GITHUB_ACTIONS": ""}),
                contextlib.redirect_stdout(sortie),
                contextlib.redirect_stderr(erreur),
            ):
                code = check.main(
                    ["--pages", str(self.docs), "--sample", str(sample), "--epingle-sample", str(pin)]
                )
            return code, erreur.getvalue()

        code, erreur = lancer(self.sample, epingle)
        self.assertEqual(code, 1)
        self.assertIn("distance/fichier-disque-usb", erreur)
        self.assertIn("confirmation=", erreur)
        # Sample non épinglé (pas de clone à lire) : contrôle sauté, comme le contrôle 7.
        code, erreur = lancer(self.tmp / "absent", self.tmp / "non-epingle.json")
        self.assertEqual(code, 0, erreur)
