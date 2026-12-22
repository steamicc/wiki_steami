import importlib.util
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "validate-code-examples.py"
spec = importlib.util.spec_from_file_location("validate_code_examples", SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def erreurs(markdown):
    with tempfile.TemporaryDirectory() as dossier:
        page = Path(dossier) / "page.md"
        page.write_text(markdown, encoding="utf-8")
        return [
            e
            for code, ligne in module.extract_python_blocks(page)
            for e in module.check_syntax(code, page.name, ligne)
        ]


class Fragments(unittest.TestCase):
    def test_un_fragment_garde_son_indentation(self):
        self.assertEqual(
            erreurs("```python norun\n    ecran.show()\n    sleep(1)\n```\n"), []
        )

    def test_une_indentation_fausse_reste_une_erreur(self):
        self.assertEqual(
            len(erreurs("```python norun\necran.show()\n    sleep(1)\n```\n")), 1
        )


if __name__ == "__main__":
    unittest.main()
