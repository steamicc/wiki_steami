import contextlib
import importlib.util
import io
import os
import tempfile
import unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1]


def charger(nom, fichier):
    spec = importlib.util.spec_from_file_location(nom, SCRIPTS / fichier)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


check = charger("check_micropython_blocks", "check-micropython-blocks.py")
validate = charger("validate_code_examples", "validate-code-examples.py")

LIB = ".external/micropython-steami-lib/lib"
PAGE = Path("docs/software/essai.md")
DESTRUCTIFS = ["steami_config/examples/calibrate_*.py", "daplink_flash/examples/erase_flash.py"]


def bloc(meta, code=""):
    return f"Texte.\n\n```python {meta}\n{code}```\n"


class Racine:
    """Petite copie de la bibliothèque dans un dossier temporaire."""

    def __enter__(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.racine = Path(self._tmp.name)
        self.ecrire(f"{LIB}/hts221/.not-frozen", "Not frozen.\n")
        self.ecrire(f"{LIB}/hts221/hts221/__init__.py", "")
        self.ecrire(f"{LIB}/hts221/examples/humidity.py", "from hts221 import HTS221\n")
        self.ecrire(f"{LIB}/gc9a01/.not-frozen", "Not frozen.\n")
        self.ecrire(f"{LIB}/ism330dl/ism330dl/__init__.py", "")
        self.ecrire(f"{LIB}/ism330dl/examples/basic_read.py", "from ism330dl import ISM330DL\n")
        self.ecrire(f"{LIB}/wsen-pads/wsen_pads/__init__.py", "")
        self.ecrire(
            f"{LIB}/wsen-pads/examples/station_env.py",
            "from wsen_pads import WSEN_PADS\nfrom hts221 import (\n    HTS221,\n)\n",
        )
        self.ecrire(f"{LIB}/steami_config/steami_config/__init__.py", "")
        self.ecrire(
            f"{LIB}/steami_config/examples/calibrate_magnetometer.py",
            "from steami_config import SteamiConfig\n",
        )
        self.ecrire(
            f"{LIB}/steami_config/examples/calibrate_temperature.py",
            "from hts221 import HTS221\n",
        )
        self.ecrire(".external/samples/pins.py", "LED = 1\n")
        return self

    def __exit__(self, *exc):
        self._tmp.cleanup()

    def ecrire(self, relatif, contenu):
        chemin = self.racine / relatif
        chemin.parent.mkdir(parents=True, exist_ok=True)
        chemin.write_text(contenu, encoding="utf-8")

    def verifier(self, texte):
        non_geles = check.modules_non_geles(self.racine / LIB)
        return check.verifier({PAGE: texte}, self.racine, non_geles, DESTRUCTIFS)


class TestVerifier(unittest.TestCase):
    def test_bloc_valide(self):
        with Racine() as r:
            self.assertEqual(r.verifier(bloc("run", "print(1)\n")), [])

    def test_syntaxe_invalide_signalee(self):
        with Racine() as r:
            erreurs = r.verifier(bloc("run", "print(1\n"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("essai.md:3", erreurs[0])
            self.assertIn("syntaxe", erreurs[0])

    def test_bloc_sans_marque_ignore(self):
        with Racine() as r:
            self.assertEqual(r.verifier(bloc("", "print(1\n")), [])

    def test_norun_ignore(self):
        with Racine() as r:
            self.assertEqual(r.verifier(bloc("run norun", "print(1\n")), [])

    def test_fichier_annexe_absent_signale(self):
        with Racine() as r:
            erreurs = r.verifier(bloc("run files=.external/samples/pins.py,.external/samples/mesh.py", "x = 1\n"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn(".external/samples/mesh.py", erreurs[0])

    def test_fichier_annexe_hors_external_signale(self):
        with Racine() as r:
            for chemin in ("docs/x.py", "/etc/passwd", ".external/../x.py"):
                erreurs = r.verifier(bloc(f"run files={chemin}", "x = 1\n"))
                self.assertEqual(len(erreurs), 1, chemin)

    def test_fichiers_annexes_de_meme_nom_signales(self):
        with Racine() as r:
            r.ecrire(".external/autre/pins.py", "")
            erreurs = r.verifier(bloc("run files=.external/samples/pins.py,.external/autre/pins.py", "x = 1\n"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("pins.py", erreurs[0])

    def test_exemple_destructif_sans_confirm_signale(self):
        with Racine() as r:
            erreurs = r.verifier(bloc(f"file={LIB}/steami_config/examples/calibrate_magnetometer.py"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("confirm", erreurs[0])
            self.assertIn("calibrate_magnetometer.py", erreurs[0])

    def test_exemple_destructif_avec_confirm_ok(self):
        with Racine() as r:
            meta = f'file={LIB}/steami_config/examples/calibrate_magnetometer.py confirm="Écrit la calibration"'
            self.assertEqual(r.verifier(bloc(meta)), [])

    def test_exemple_destructif_sans_bouton_ok(self):
        with Racine() as r:
            meta = f"file={LIB}/steami_config/examples/calibrate_magnetometer.py norun"
            self.assertEqual(r.verifier(bloc(meta)), [])
            # Sans bouton (hts221 non gelé) : pas de confirm demandé.
            self.assertEqual(r.verifier(bloc(f"file={LIB}/steami_config/examples/calibrate_temperature.py")), [])

    def test_exemple_non_gele_sans_bouton_ok(self):
        with Racine() as r:
            for exemple in ("hts221/examples/humidity.py", "wsen-pads/examples/station_env.py"):
                self.assertEqual(r.verifier(bloc(f"file={LIB}/{exemple}")), [], exemple)

    def test_import_non_gele_dans_un_bloc_run_signale(self):
        with Racine() as r:
            erreurs = r.verifier(bloc(f"run file={LIB}/hts221/examples/humidity.py"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("hts221", erreurs[0])
            erreurs = r.verifier(bloc("run", "import gc9a01.device\n"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("gc9a01", erreurs[0])

    def test_pilote_v1ab_non_gele_garde_son_bouton(self):
        # Le bouton installe les pilotes V1a/V1b : leur .not-frozen ne bloque rien.
        with Racine() as r:
            r.ecrire(f"{LIB}/wsen-pads/.not-frozen", "Not frozen.\n")
            r.ecrire(f"{LIB}/wsen-pads/examples/pression.py", "from wsen_pads import WSEN_PADS\n")
            self.assertEqual(r.verifier(bloc(f"run file={LIB}/wsen-pads/examples/pression.py")), [])
            self.assertNotIn("wsen_pads", check.modules_non_geles(r.racine / LIB))

    def test_exemple_gele_ok(self):
        with Racine() as r:
            self.assertEqual(r.verifier(bloc(f"file={LIB}/ism330dl/examples/basic_read.py")), [])

    def test_fichier_inclus_absent_signale(self):
        with Racine() as r:
            erreurs = r.verifier(bloc(f"file={LIB}/ism330dl/examples/absent.py"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("absent.py", erreurs[0])

    def test_modules_non_geles(self):
        with Racine() as r:
            self.assertEqual(check.modules_non_geles(r.racine / LIB), {"hts221", "gc9a01"})


class TestDestructifs(unittest.TestCase):
    """Détection des exemples qui écrivent ou effacent un stockage persistant de la carte."""

    ENTETE = (
        "from machine import I2C\n"
        "from daplink_bridge import DaplinkBridge\n"
        "from daplink_flash import DaplinkFlash\n"
        "from steami_config import SteamiConfig\n"
        "from steami import Steami\n"
        "i2c = I2C(1)\n"
        "bridge = DaplinkBridge(i2c)\n"
        "flash = DaplinkFlash(bridge)\n"
        "config = SteamiConfig(bridge)\n"
    )

    def detecter(self, code):
        import ast

        return check.operations_persistantes(ast.parse(self.ENTETE + code))

    def test_ecritures_detectees(self):
        cas = {
            'flash.set_filename("A", "CSV")\nflash.write("x")\n': "flash.write",
            'flash.write_line("x")\n': "flash.write_line",
            "flash.clear_flash()\n": "flash.clear_flash",
            'DaplinkFlash(bridge).write("x")\n': "DaplinkFlash(bridge).write",
            "bridge.clear_config()\n": "bridge.clear_config",
            'bridge.write_config(b"x")\n': "bridge.write_config",
            'config.set_temperature_calibration("x", gain=1.0)\nconfig.save()\n': "config.save",
            # Steami.config() : méthode qui rend la SteamiConfig de la carte (v0.29.0).
            "Steami().config().save()\n": "Steami().config().save",
            "cfg = Steami().config()\ncfg.save()\n": "cfg.save",
            "board = Steami()\ncfg = board.config()\ncfg.save()\n": "cfg.save",
            # config_zone.py : fonctions locales qui parlent au DAPLink en I2C brut.
            "def clear_config():\n    i2c.writeto(0x3B, bytearray([0x32]))\nclear_config()\n": "clear_config",
            # UsbFile de la couche steami : le fichier du disque USB.
            'fichier = UsbFile()\nfichier.set_name("TEMP")\n': "fichier.set_name",
            "fichier = UsbFile()\nfichier.clear()\n": "fichier.clear",
            # calibrate(…, save=True) de Compass et Magnetometer : la zone de configuration.
            "Compass().calibrate(12, save=True)\n": "Compass().calibrate",
            "boussole.calibrate(12, True)\n": "boussole.calibrate",
        }
        for code, appel in cas.items():
            operations = self.detecter(code)
            self.assertTrue(operations, code)
            self.assertIn(f"{appel}()", operations[0], code)

    def test_lectures_non_detectees(self):
        code = (
            "config.load()\n"
            'print(config.board_name, config.get_temperature_calibration("hts221"))\n'
            'config.set_boot_count(3)  # en RAM seulement, sans save()\n'
            "print(bridge.read_config(), bridge.device_id())\n"
            "print(flash.get_filename(), flash.read(), flash.read_sector(0))\n"
            "from machine import UART\n"
            'UART(1).write(b"x")\n'
            "screen.save()\n"
            "boussole.calibrate(12)\n"
            "boussole.calibrate(12, save=False)\n"
            "liste.clear()\n"
        )
        self.assertEqual(self.detecter(code), [])

    def test_exemple_detecte_sans_confirm_signale(self):
        with Racine() as r:
            r.ecrire(f"{LIB}/daplink_flash/daplink_flash/__init__.py", "")
            r.ecrire(
                f"{LIB}/daplink_flash/examples/logger.py",
                "from daplink_flash import DaplinkFlash\nflash = DaplinkFlash(None)\nflash.write_line('x')\n",
            )
            erreurs = r.verifier(bloc(f"file={LIB}/daplink_flash/examples/logger.py"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("flash.write_line()", erreurs[0])
            self.assertIn("confirm", erreurs[0])
            meta = f'file={LIB}/daplink_flash/examples/logger.py confirm="Efface la flash externe"'
            self.assertEqual(r.verifier(bloc(meta)), [])

    def test_ligne_de_liste_sans_exemple_signalee(self):
        with Racine() as r:
            erreurs = check.destructifs_sans_exemple(["daplink_flash/examples/disparu.py"], r.racine / LIB)
            self.assertEqual(erreurs, ["daplink_flash/examples/disparu.py"])
            self.assertEqual(
                check.destructifs_sans_exemple(["steami_config/examples/calibrate_*.py"], r.racine / LIB), []
            )


CLONE = SCRIPTS.parent / LIB
# Exemples destructifs connus : la détection doit toujours les trouver, et la liste
# scripts/micropython-exemples-destructifs.txt les nommer. Un exemple destructif
# ajouté par la bibliothèque n'y est pas encore : il ne fait pas échouer le build
# (le robot suivre-micropython.yml le signale dans sa PR, voir --non-listes) ; une
# fois vérifié, l'ajouter ici et à la liste.
ATTENDUS_AU_TAG_EPINGLE = {
    "daplink_flash/examples/data_logger.py",
    "daplink_flash/examples/erase_flash.py",
    "daplink_flash/examples/write_csv.py",
    "steami_config/examples/boot_counter.py",
    "steami_config/examples/calibrate_accelerometer.py",
    "steami_config/examples/calibrate_microphone.py",
    "steami_config/examples/calibrate_temperature.py",
    "steami_config/examples/erase_config.py",
    "steami_config/examples/populate_demo_config.py",
    "steami/examples/compass_calibration.py",
    "steami/examples/usb_file.py",
}


def connus_non_detectes(lib, attendus):
    """Exemples connus que la détection ne trouve plus (régression, ou exemple retiré)."""
    return sorted(set(attendus) - set(check.exemples_destructifs_detectes(lib)))


def connus_non_listes(motifs, attendus):
    """Exemples connus qu'aucune ligne de la liste des destructifs ne désigne."""
    compiles = [check._motif(glob) for glob in motifs]
    return sorted(e for e in attendus if not any(m.match(e) for m in compiles))


def decrire(lib, exemples):
    return ", ".join(e if (Path(lib) / e).exists() else f"{e} (absent : renommé ou retiré ?)" for e in exemples)


class TestInclusionsDesDestructifs(unittest.TestCase):
    """Sur une petite bibliothèque : un exemple destructif ajouté ne fait rien échouer,
    une détection qui régresse ou une ligne de liste orpheline, si."""

    CONNUS = {"steami_config/examples/calibrate_magnetometer.py", "daplink_flash/examples/logger.py"}
    MOTIFS = ["steami_config/examples/calibrate_*.py", "daplink_flash/examples/logger.py"]
    ECRIT = "from daplink_flash import DaplinkFlash\nflash = DaplinkFlash(None)\nflash.write_line('x')\n"

    def bibliotheque(self, r):
        r.ecrire(f"{LIB}/steami_config/examples/calibrate_magnetometer.py",
                 "from steami import Steami\nSteami().config().save()\n")
        r.ecrire(f"{LIB}/daplink_flash/examples/logger.py", self.ECRIT)
        return r.racine / LIB

    def test_exemple_destructif_ajoute_par_la_lib_sans_echec(self):
        with Racine() as r:
            lib = self.bibliotheque(r)
            r.ecrire(f"{LIB}/bme280/examples/nouveau_logger.py", self.ECRIT)
            self.assertEqual(connus_non_detectes(lib, self.CONNUS), [])
            self.assertEqual(connus_non_listes(self.MOTIFS, self.CONNUS), [])
            self.assertEqual(check.destructifs_sans_exemple(self.MOTIFS, lib), [])
            self.assertEqual(
                check.destructifs_non_listes(lib, self.MOTIFS),
                {"bme280/examples/nouveau_logger.py": "flash.write_line() (ligne 3)"},
            )

    def test_detection_qui_regresse_signalee(self):
        with Racine() as r:
            lib = self.bibliotheque(r)
            r.ecrire(f"{LIB}/daplink_flash/examples/logger.py", "print('plus rien')\n")
            self.assertEqual(connus_non_detectes(lib, self.CONNUS), ["daplink_flash/examples/logger.py"])
            self.assertEqual(decrire(lib, ["daplink_flash/examples/logger.py"]), "daplink_flash/examples/logger.py")

    def test_exemple_connu_retire_signale(self):
        with Racine() as r:
            lib = self.bibliotheque(r)
            (lib / "daplink_flash/examples/logger.py").unlink()
            self.assertEqual(connus_non_detectes(lib, self.CONNUS), ["daplink_flash/examples/logger.py"])
            self.assertEqual(check.destructifs_sans_exemple(self.MOTIFS, lib), ["daplink_flash/examples/logger.py"])
            self.assertIn("absent", decrire(lib, ["daplink_flash/examples/logger.py"]))

    def test_exemple_connu_absent_de_la_liste_signale(self):
        self.assertEqual(
            connus_non_listes(["steami_config/examples/calibrate_*.py"], self.CONNUS),
            ["daplink_flash/examples/logger.py"],
        )

    def test_exemple_liste_mais_non_detecte_n_est_pas_non_liste(self):
        with Racine() as r:
            lib = self.bibliotheque(r)
            # calibrate_temperature.py (de Racine) ne fait aucune écriture détectée :
            # la liste peut nommer ce que la détection manque.
            self.assertNotIn("steami_config/examples/calibrate_temperature.py",
                             check.destructifs_non_listes(lib, self.MOTIFS))
            self.assertEqual(check.destructifs_non_listes(lib, self.MOTIFS), {})


# Sauté sans le clone du prebuild, sauf avec EXIGER_CLONE=1 (étape « Test des exemples
# destructifs » de build.yml, après le prebuild) : l'absence du clone y fait échouer.
@unittest.skipUnless(
    (CLONE / "steami_config").is_dir() or os.environ.get("EXIGER_CLONE") == "1",
    "bibliothèque non clonée (npm run prebuild)",
)
class TestDestructifsDuClone(unittest.TestCase):
    """Au tag épinglé : la détection trouve encore tous les exemples destructifs connus,
    la liste les nomme et chacune de ses lignes désigne un exemple. Un exemple destructif
    que la bibliothèque ajoute ne fait pas échouer : le robot le signale dans sa PR."""

    def setUp(self):
        if not (CLONE / "steami_config").is_dir():
            self.fail(f"clone {CLONE} absent : le prebuild ne l'a pas créé")

    def test_detection_trouve_tous_les_destructifs_connus(self):
        perdus = connus_non_detectes(CLONE, ATTENDUS_AU_TAG_EPINGLE)
        self.assertEqual(perdus, [], f"destructifs connus que la détection ne trouve plus : {decrire(CLONE, perdus)}")

    def test_liste_nomme_tous_les_destructifs_connus(self):
        motifs = check.lire_destructifs(check.DESTRUCTIFS_DEFAUT)
        self.assertEqual(connus_non_listes(motifs, ATTENDUS_AU_TAG_EPINGLE), [])

    def test_chaque_ligne_de_la_liste_designe_un_exemple(self):
        motifs = check.lire_destructifs(check.DESTRUCTIFS_DEFAUT)
        self.assertEqual(check.destructifs_sans_exemple(motifs, CLONE), [])

    def test_destructifs_non_listes_signales_sans_echec(self):
        motifs = check.lire_destructifs(check.DESTRUCTIFS_DEFAUT)
        nouveaux = check.destructifs_non_listes(CLONE, motifs)
        for exemple, operation in nouveaux.items():
            print(f"\nÀ vérifier (destructif, absent de la liste) : {exemple} : {operation}")
        self.assertIsInstance(nouveaux, dict)


class TestBlocsExecutablesHorsBibliotheque(unittest.TestCase):
    """Tout bloc exécutable qui modifie la carte durablement demande confirm, quelle que soit son origine."""

    def test_bloc_run_destructif_sans_confirm_signale(self):
        with Racine() as r:
            code = "from daplink_flash import DaplinkFlash\nflash = DaplinkFlash(None)\nflash.clear_flash()\n"
            erreurs = r.verifier(bloc("run", code))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("flash.clear_flash()", erreurs[0])
            self.assertIn("confirm", erreurs[0])
            self.assertEqual(r.verifier(bloc('run confirm="Efface la flash externe"', code)), [])

    def test_bloc_file_hors_lib_destructif_sans_confirm_signale(self):
        with Racine() as r:
            r.ecrire(
                ".external/samples/logger.py",
                "from steami import Steami\nSteami().config().save()\n",
            )
            erreurs = r.verifier(bloc("run file=.external/samples/logger.py"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("save()", erreurs[0])

    def test_bloc_non_executable_destructif_ignore(self):
        with Racine() as r:
            self.assertEqual(r.verifier(bloc("", "flash.clear_flash()\n")), [])


SAMPLE = ".external/micropython-steami-sample/examples"


class RacineSample(Racine):
    """Racine avec des programmes du sample (fixtures)."""

    def __enter__(self):
        super().__enter__()
        self.ecrire(f"{SAMPLE}/activites/seul/main.py", '"""Doc."""\n\nprint(1)\n')
        self.ecrire(
            f"{SAMPLE}/activites/avec-annexe/main.py",
            '"""Doc."""\n\nimport led\nfrom ism330dl import ISM330DL\nled.on()\n',
        )
        self.ecrire(f"{SAMPLE}/activites/avec-annexe/led.py", "def on():\n    pass\n")
        self.ecrire(f"{SAMPLE}/activites/annexe-cassee/main.py", "import led\n")
        self.ecrire(f"{SAMPLE}/activites/annexe-cassee/led.py", "def on(:\n")
        self.ecrire(f"{SAMPLE}/activites/annexe-driver/main.py", "import led\n")
        self.ecrire(f"{SAMPLE}/activites/annexe-driver/led.py", "from hts221 import HTS221\n")
        self.ecrire(f"{SAMPLE}/activites/main-driver/main.py", "from hts221 import HTS221\n")
        self.ecrire(f"{SAMPLE}/activites/annexe-fournit-hts221/main.py", "import hts221\n")
        self.ecrire(f"{SAMPLE}/activites/annexe-fournit-hts221/hts221.py", "class HTS221: pass\n")
        self.ecrire(f"{SAMPLE}/activites/destructif/main.py", "import outils\n")
        self.ecrire(
            f"{SAMPLE}/activites/destructif/outils.py",
            "def vider(flash):\n    flash.clear_flash()\n",
        )
        self.ecrire(f"{SAMPLE}/activites/main-destructif/main.py", "import config\nfrom steami_config import SteamiConfig\nc = SteamiConfig()\nc.save()\n")
        self.ecrire(f"{SAMPLE}/activites/main-destructif/config.py", "x = 1\n")
        # Variante pour les blocs : jamais jointe (ici invalide, elle serait signalée).
        self.ecrire(f"{SAMPLE}/activites/avec-variante/main.py", "print(1)\n")
        self.ecrire(f"{SAMPLE}/activites/avec-variante/main-vittascience.py", "def on(:\n")
        return self


class TestProgrammesDuSample(unittest.TestCase):
    def fichier(self, id_, extra=""):
        return bloc(f"file={SAMPLE}/{id_}/main.py{extra}")

    def test_programme_sans_annexe_ok(self):
        with RacineSample() as r:
            self.assertEqual(r.verifier(self.fichier("activites/seul")), [])

    def test_variante_main_vittascience_pas_une_annexe(self):
        with RacineSample() as r:
            self.assertEqual(r.verifier(self.fichier("activites/avec-variante")), [])
            source = f"{SAMPLE}/activites/avec-variante/main.py"
            self.assertEqual(check.annexes_du_sample(source, r.racine), {})

    def test_bouton_sans_run_donc_verifie(self):
        with RacineSample() as r:
            erreurs = r.verifier(self.fichier("activites/main-driver"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("hts221", erreurs[0])
            self.assertIn("norun", erreurs[0])

    def test_norun_ignore(self):
        with RacineSample() as r:
            self.assertEqual(r.verifier(self.fichier("activites/main-driver", " norun")), [])
            self.assertEqual(r.verifier(self.fichier("activites/annexe-cassee", " norun")), [])

    def test_import_d_un_module_gele_et_d_une_annexe_accepte(self):
        with RacineSample() as r:
            self.assertEqual(r.verifier(self.fichier("activites/avec-annexe")), [])

    def test_annexe_qui_fournit_un_module_du_meme_nom_qu_un_driver_accepte(self):
        with RacineSample() as r:
            self.assertEqual(r.verifier(self.fichier("activites/annexe-fournit-hts221")), [])

    def test_annexe_de_syntaxe_invalide_signalee(self):
        with RacineSample() as r:
            erreurs = r.verifier(self.fichier("activites/annexe-cassee"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("annexe led.py", erreurs[0])
            self.assertIn("syntaxe", erreurs[0])

    def test_annexe_qui_importe_un_driver_non_gele_signalee(self):
        with RacineSample() as r:
            erreurs = r.verifier(self.fichier("activites/annexe-driver"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("annexe led.py", erreurs[0])
            self.assertIn("hts221", erreurs[0])

    def test_annexe_destructive_sans_confirm_signalee(self):
        with RacineSample() as r:
            erreurs = r.verifier(self.fichier("activites/destructif"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("confirm", erreurs[0])
            self.assertIn("annexe outils.py", erreurs[0])

    def test_annexe_destructive_avec_confirm_ok(self):
        with RacineSample() as r:
            self.assertEqual(
                r.verifier(self.fichier("activites/destructif", ' confirm="Efface la flash"')), []
            )

    def test_programme_destructif_sans_confirm_signale(self):
        with RacineSample() as r:
            erreurs = r.verifier(self.fichier("activites/main-destructif"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("save()", erreurs[0])

    def test_files_explicite_est_une_erreur_de_build(self):
        with RacineSample() as r:
            erreurs = r.verifier(self.fichier("activites/seul", " files=.external/samples/pins.py"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("files=", erreurs[0])


class TestBibliothequesDuSample(unittest.TestCase):
    """Un programme qui déclare une bibliothèque servie : le bouton l'installe."""

    DECLARATION = '{ "deps": [["github:steamicc/micropython-steami-lib/lib/jacdac", "latest"]] }'

    def verifier(self, code, declaration=DECLARATION, extra="", **annexes):
        with RacineSample() as r:
            r.ecrire(f"{LIB}/jacdac/.not-frozen", "")
            r.ecrire(f"{LIB}/jacdac/jacdac.py", "")
            r.ecrire(f"{LIB}/jacdac/jacdac_slider.py", "")
            r.ecrire(f"{SAMPLE}/activites/bus/main.py", code)
            for nom, texte in annexes.items():
                r.ecrire(f"{SAMPLE}/activites/bus/{nom}.py", texte)
            if declaration:
                r.ecrire(f"{SAMPLE}/activites/bus/package.json", declaration)
            return r.verifier(bloc(f"file={SAMPLE}/activites/bus/main.py{extra}"))

    def test_declaree_et_importee_ok(self):
        self.assertEqual(self.verifier("from jacdac import Slider\n"), [])
        self.assertEqual(self.verifier("import aide\n", aide="import jacdac_slider\n"), [])

    def test_importee_sans_declaration_signalee(self):
        erreurs = self.verifier("import jacdac\n", declaration=None)
        self.assertEqual(len(erreurs), 1)
        self.assertIn("sans la déclarer", erreurs[0])

    def test_declaree_sans_import_signalee(self):
        erreurs = self.verifier("print(1)\n")
        self.assertEqual(len(erreurs), 1)
        self.assertIn("jacdac", erreurs[0])

    def test_declaration_inconnue_signalee(self):
        erreurs = self.verifier("import jacdac\n", declaration='{"deps": [["jacdac", "latest"]]}')
        self.assertEqual(len(erreurs), 1)
        self.assertIn("dépendance inconnue", erreurs[0])

    def test_autre_driver_non_gele_toujours_signale(self):
        erreurs = self.verifier("import jacdac\nimport hts221\n")
        self.assertEqual(len(erreurs), 1)
        self.assertIn("hts221", erreurs[0])
        self.assertNotIn("jacdac,", erreurs[0])

    def test_norun_l_emporte(self):
        self.assertEqual(self.verifier("import jacdac\n", declaration=None, extra=" norun"), [])


class TestLienSample(unittest.TestCase):
    def verifier(self, r, texte):
        return r.verifier(f"Texte.\n\n{texte}\n")

    def test_id_existant_ok(self):
        with RacineSample() as r:
            self.assertEqual(self.verifier(r, '<LienSample id="activites/seul" />'), [])
            self.assertEqual(self.verifier(r, "<LienSample id='activites/seul'>Le programme</LienSample>"), [])

    def test_id_inconnu_signale(self):
        with RacineSample() as r:
            erreurs = self.verifier(r, '<LienSample id="activites/inconnu" />')
            self.assertEqual(len(erreurs), 1)
            self.assertIn("essai.md:3", erreurs[0])
            self.assertIn("activites/inconnu", erreurs[0])

    def test_id_mal_forme_signale(self):
        with RacineSample() as r:
            for id_ in ("activites", "../x/y", "A/b", "a/b/c", ""):
                erreurs = self.verifier(r, f'<LienSample id="{id_}" />')
                self.assertEqual(len(erreurs), 1, id_)

    def test_sample_absent_signale(self):
        with Racine() as r:
            erreurs = self.verifier(r, '<LienSample id="activites/seul" />')
            self.assertEqual(len(erreurs), 1)
            self.assertIn("prebuild", erreurs[0])

    def test_page_sans_lien_ne_demande_pas_le_sample(self):
        with Racine() as r:
            self.assertEqual(self.verifier(r, "Rien."), [])


class TestMemesBlocsQueLePlugin(unittest.TestCase):
    """Le CI voit les blocs que le plugin munit d'un bouton, où qu'ils soient dans la page."""

    def test_bloc_dans_une_citation(self):
        with Racine() as r:
            erreurs = r.verifier("Texte.\n\n> ```python run\n> print(1\n> ```\n")
            self.assertEqual(len(erreurs), 1)
            self.assertIn("essai.md:3", erreurs[0])

    def test_meta_separe_par_une_tabulation(self):
        with Racine() as r:
            erreurs = r.verifier("Texte.\n\n```python\trun\nprint(1\n```\n")
            self.assertEqual(len(erreurs), 1)

    def test_bloc_sur_la_ligne_d_un_element_de_liste(self):
        with Racine() as r:
            erreurs = r.verifier("Texte.\n\n1. ```python run\n   print(1\n   ```\n")
            self.assertEqual(len(erreurs), 1)

    def test_bloc_dans_une_liste_indentee(self):
        with Racine() as r:
            erreurs = r.verifier("1. Lancer :\n\n   ```python run\n   print(1\n   ```\n")
            self.assertEqual(len(erreurs), 1)
            self.assertIn("essai.md:3", erreurs[0])

    def test_bloc_cite_dans_un_autre_bloc_ignore(self):
        with Racine() as r:
            self.assertEqual(r.verifier("````md\n```python run\nprint(1\n```\n````\n"), [])

    def test_page_refusee_par_le_plugin_signalee(self):
        with Racine() as r:
            erreurs = r.verifier(bloc("run files=docs/x.py", "x = 1\n"))
            self.assertEqual(len(erreurs), 1)
            self.assertIn("docs/x.py", erreurs[0])

    def test_exemple_destructif_dans_une_citation(self):
        with Racine() as r:
            meta = f"file={LIB}/steami_config/examples/calibrate_magnetometer.py"
            erreurs = r.verifier(f"Texte.\n\n> ```python {meta}\n>\n> ```\n")
            self.assertEqual(len(erreurs), 1)
            self.assertIn("confirm", erreurs[0])
            meta += ' confirm="Écrit la calibration"'
            self.assertEqual(r.verifier(f"Texte.\n\n> ```python {meta}\n>\n> ```\n"), [])


class TestMain(unittest.TestCase):
    def test_bibliotheque_absente(self):
        with tempfile.TemporaryDirectory() as tmp:
            sortie = io.StringIO()
            with contextlib.redirect_stdout(sortie), contextlib.redirect_stderr(sortie):
                code = check.main(["--racine", tmp])
            self.assertEqual(code, 1)
            self.assertIn("npm run prebuild", sortie.getvalue())

    def non_listes(self, *args):
        sortie = io.StringIO()
        with contextlib.redirect_stdout(sortie):
            code = check.main([*args, "--non-listes"])
        return code, sortie.getvalue()

    def test_non_listes_triees_code_0(self):
        with Racine() as r:
            ecrit = "from daplink_flash import DaplinkFlash\nflash = DaplinkFlash(None)\nflash.clear_flash()\n"
            r.ecrire(f"{LIB}/wsen-hids/examples/zz_logger.py", ecrit)
            r.ecrire(f"{LIB}/bme280/examples/aa_logger.py", "x = 1\n" + ecrit)
            r.ecrire(f"{LIB}/daplink_flash/examples/erase_flash.py", ecrit)
            liste = r.racine / "destructifs.txt"
            liste.write_text("# commentaire\n" + "\n".join(DESTRUCTIFS) + "\n", encoding="utf-8")
            attendu = (
                "bme280/examples/aa_logger.py\tflash.clear_flash() (ligne 4)\n"
                "wsen-hids/examples/zz_logger.py\tflash.clear_flash() (ligne 3)\n"
            )
            self.assertEqual(self.non_listes("--racine", str(r.racine), "--destructifs", str(liste)), (0, attendu))
            # --lib désigne directement le dossier lib/ d'un autre clone.
            self.assertEqual(self.non_listes("--lib", str(r.racine / LIB), "--destructifs", str(liste)), (0, attendu))

    def test_non_listes_vide_code_0(self):
        with Racine() as r:
            liste = r.racine / "destructifs.txt"
            liste.write_text("\n".join(DESTRUCTIFS) + "\n", encoding="utf-8")
            self.assertEqual(self.non_listes("--racine", str(r.racine), "--destructifs", str(liste)), (0, ""))

    def test_non_listes_bibliotheque_absente(self):
        with tempfile.TemporaryDirectory() as tmp:
            code, sortie = self.non_listes("--lib", str(Path(tmp) / "absente"))
            self.assertEqual(code, 1)
            self.assertIn("absente", sortie)


class TestValidateCodeExamples(unittest.TestCase):
    def test_bloc_python_run_reconnu(self):
        with tempfile.TemporaryDirectory() as tmp:
            page = Path(tmp) / "page.md"
            page.write_text(
                "```python run\nprint(1)\n```\n\n"
                '```python title="essai.py"\nprint(2)\n```\n\n'
                "```python file=.external/x.py\n\n```\n",
                encoding="utf-8",
            )
            blocs = validate.extract_python_blocks(page)
            self.assertEqual([code for code, _ in blocs], ["print(1)", "print(2)"])
            self.assertEqual([ligne for _, ligne in blocs], [1, 5])


if __name__ == "__main__":
    unittest.main()
