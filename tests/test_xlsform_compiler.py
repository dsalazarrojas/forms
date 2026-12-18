"""Tests for the YAML -> XLSForm compiler and scripts/rebuild_all_xlsforms.py.

Run with a Python that has pyxform, openpyxl and pyyaml:
    python -m unittest discover -s tests -p "test_*.py"
JOTFORM_EXTRACT_DIR overrides the compiler location (default: sibling of the repo).
"""
import json
import os
import subprocess
import sys
import tempfile
import time
import unittest
from pathlib import Path

import openpyxl
from pyxform.xls2xform import convert

REPO = Path(__file__).resolve().parents[1]
EXTRACT = Path(os.environ.get("JOTFORM_EXTRACT_DIR") or REPO.parent / "jotformExtract")
sys.path.insert(0, str(EXTRACT / "tools"))
import generate_xlsform_from_inputschema as gen  # noqa: E402

REBUILD = REPO / "scripts" / "rebuild_all_xlsforms.py"


def yaml_form(pages: str, title: str = "T") -> str:
    return f"inputSchema:\n  type: object\n  properties:\n    title: {title}\n    pages:\n{pages}"


def page(name, type_, extra="", label=None):
    return f"    - name: {name}\n      label: {label or name}\n      type: {type_}\n{extra}"


class Base(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.dir = Path(self.tmp.name)

    def tearDown(self):
        self.tmp.cleanup()

    def compile(self, text, stem="form_one"):
        path = self.dir / f"{stem}.yaml"
        path.write_text(text, encoding="utf-8")
        g = gen.XLSFormGenerator()
        data = g.yaml_to_xlsform(str(path))
        out = self.dir / f"{stem}.xlsx"
        g.create_xlsx(data, str(out))
        return data, out

    def validate(self, xlsx):
        return convert(xlsform=str(xlsx), validate=False, warnings=[])

    def sheet(self, xlsx, name):
        wb = openpyxl.load_workbook(xlsx)
        return [list(r) for r in wb[name].iter_rows(values_only=True)]


class TypeTests(Base):
    def test_every_type_validates_and_maps(self):
        cases = {
            "text": "text", "date": "date", "time": "time", "datetime": "datetime",
            "integer": "integer", "decimal": "decimal", "note": "note", "geopoint": "geopoint",
            "image": "image", "audio": "audio", "video": "video", "barcode": "barcode",
            "number": "decimal", "email": "text", "phone": "text", "tel": "text",
            "textarea": "text", "string": "text", "  NUMBER ": "decimal", "Text": "text",
        }
        pages = "".join(page(f"q{i}", f"'{t}'") for i, t in enumerate(cases))
        data, out = self.compile(yaml_form(pages))
        self.validate(out)
        rows = {r["name"]: r["type"] for r in data["survey"]}
        for i, expected in enumerate(cases.values()):
            self.assertEqual(rows[f"q{i}"], expected)

    def test_select_types_have_list_names(self):
        opts = "      options:\n      - A\n      - B\n"
        pages = page("one", "select_one", opts) + page("many", "select_multiple", opts) + \
            page("rad", "radio", opts) + page("chk", "checkbox", opts)
        data, out = self.compile(yaml_form(pages))
        self.validate(out)
        types = {r["name"]: r["type"] for r in data["survey"]}
        self.assertEqual(types["one"], "select_one one_choices")
        self.assertEqual(types["many"], "select_multiple many_choices")
        self.assertEqual(types["rad"], "select_one rad_choices")
        self.assertEqual(types["chk"], "select_multiple chk_choices")

    def test_missing_type_is_text(self):
        data, out = self.compile(yaml_form("    - name: a\n      label: A\n"))
        self.validate(out)
        self.assertEqual(data["survey"][2]["type"], "text")

    def test_unknown_type_is_compile_error(self):
        with self.assertRaises(gen.CompileError) as cm:
            self.compile(yaml_form(page("weird", "hologram")))
        err = cm.exception
        self.assertEqual(err.question, "weird")
        self.assertIn("hologram", err.reason)
        self.assertTrue(err.file.endswith("form_one.yaml"))

    def test_select_without_options_is_compile_error(self):
        with self.assertRaises(gen.CompileError):
            self.compile(yaml_form(page("s", "select_one", "      options: []\n")))

    def test_checkbox_without_options_is_yes_no(self):
        data, out = self.compile(yaml_form(page("agree", "checkbox") + page("r", "radio")))
        self.validate(out)
        self.assertEqual(data["survey"][2]["type"], "select_one agree_choices")
        labels = [c["label"] for c in data["choices"] if c["list_name"] == "agree_choices"]
        self.assertEqual(labels, ["Yes", "No"])

    def test_submit_dropped_with_warning(self):
        data, out = self.compile(yaml_form(page("a", "text") + page("go", "submit")))
        self.validate(out)
        self.assertEqual([r["name"] for r in data["survey"]], ["start", "end", "a"])
        self.assertTrue(any("submit" in w for w in data["warnings"]))


class ChoiceTests(Base):
    def choices(self, options):
        opts = "      options:\n" + "".join(f"      - {o}\n" for o in options)
        data, out = self.compile(yaml_form(page("s", "select_one", opts)))
        self.validate(out)
        return [(c["name"], c["label"]) for c in data["choices"]]

    def test_duplicate_and_clashing_names(self):
        names = [n for n, _ in self.choices(["A", "a", "A", "a_2", "'A!'"])]
        self.assertEqual(len(names), len(set(names)))
        self.assertEqual(names[:3], ["a", "a_2", "a_3"])

    def test_slash_vs_space(self):
        got = self.choices(["a/b", "a b"])
        self.assertEqual(got, [("a_b", "a/b"), ("a_b_2", "a b")])

    def test_non_latin_options_keep_text(self):
        got = self.choices(["日本語", "Ñandú", "Привет мир"])
        self.assertEqual([n for n, _ in got], ["日本語", "ñandú", "привет_мир"])

    def test_empty_name_becomes_option(self):
        got = self.choices(["'!!!'", "'???'"])
        self.assertEqual([n for n, _ in got], ["option", "option_2"])

    def test_yaml_bool_options_are_yes_no(self):
        got = self.choices(["Yes", "No"])
        self.assertEqual([l for _, l in got], ["Yes", "No"])


class NameAndRequiredTests(Base):
    def test_bad_and_duplicate_question_names(self):
        pages = page("'Full Name'", "text") + page("'Full Name'", "text") + page("'1st'", "text") + \
            page("start", "text") + page("'a$b'", "select_one", "      options: [x]\n")
        data, out = self.compile(yaml_form(pages))
        self.validate(out)
        names = [r["name"] for r in data["survey"]]
        self.assertEqual(len(names), len({n.lower() for n in names}))
        self.assertIn("Full_Name", names)
        self.assertIn("Full_Name_2", names)
        self.assertIn("q_1st", names)
        self.assertIn("start_2", names)
        # list name follows the final question name
        self.assertIn("select_one a_b_choices", [r["type"] for r in data["survey"]])
        self.assertTrue(data["warnings"])

    def test_required_values(self):
        pages = ""
        for i, v in enumerate(["true", "'true'", "'Yes'", "'false'", "false", "'no'", "'TRUE'"]):
            pages += page(f"r{i}", "text", f"      required: {v}\n")
        data, out = self.compile(yaml_form(pages))
        self.validate(out)
        req = {r["name"]: r["required"] for r in data["survey"] if r["name"].startswith("r")}
        self.assertEqual([req[f"r{i}"] for i in range(7)], ["yes", "yes", "yes", "no", "no", "no", "yes"])

    def test_required_note_becomes_optional(self):
        data, out = self.compile(yaml_form(page("n", "note", "      required: true\n")))
        self.validate(out)
        self.assertEqual(data["survey"][2]["required"], "no")
        self.assertTrue(any("note" in w for w in data["warnings"]))


class StructureTests(Base):
    def test_settings_layout_horizontal(self):
        data, out = self.compile(yaml_form(page("a", "text"), title="My Form"), stem="001_My-Form")
        rows = self.sheet(out, "settings")
        self.assertEqual(rows[0][:3], ["form_title", "form_id", "version"])
        self.assertEqual(rows[1][0], "My Form")
        self.assertEqual(rows[1][1], "f_001_my_form")
        self.assertEqual(len(rows), 2)

    def test_title_falls_back_to_file_name(self):
        data, _ = self.compile("inputSchema:\n  properties:\n    pages:\n    - {name: a, label: A, type: text}\n",
                               stem="plain_name")
        self.assertEqual(data["title"], "plain_name")

    def test_repeat_group_and_relevant(self):
        pages = (page("agree", "select_one", "      options: [Yes, No]\n") +
                 page("people", "begin_repeat", "      relevant: \"${agree} = 'yes'\"\n") +
                 page("pname", "text") + page("people_end", "end_repeat") +
                 page("g", "begin_group") + page("gq", "text") + page("g_end", "end_group"))
        data, out = self.compile(yaml_form(pages))
        self.validate(out)
        rows = self.sheet(out, "survey")
        self.assertEqual(rows[0][5], "relevant")
        by_name = {r[1]: r for r in rows[1:] if r[1]}
        self.assertEqual(by_name["people"][5], "${agree} = 'yes'")

    def test_unbalanced_repeat_is_compile_error(self):
        with self.assertRaises(gen.CompileError):
            self.compile(yaml_form(page("people", "begin_repeat")))
        with self.assertRaises(gen.CompileError):
            self.compile(yaml_form(page("x", "end_group")))

    def test_formula_like_label_stays_text(self):
        data, out = self.compile(yaml_form(page("a", "text", label="'=1+1'")))
        self.validate(out)
        self.assertEqual(self.sheet(out, "survey")[3][2], "=1+1")

    def test_determinism(self):
        text = yaml_form(page("a", "text") + page("s", "select_one", "      options: [A, B]\n"))
        _, out1 = self.compile(text)
        first = out1.read_bytes()
        time.sleep(2.1)
        _, out2 = self.compile(text)
        self.assertEqual(first, out2.read_bytes())

    def test_yaml_to_xlsform_matches_from_data(self):
        text = yaml_form(page("a", "number"))
        path = self.dir / "f.yaml"
        path.write_text(text)
        from_file = gen.XLSFormGenerator().yaml_to_xlsform(str(path))
        from_data = gen.XLSFormGenerator().yaml_to_xlsform_from_data(
            gen.yaml_io.load_text(text), form_id="f", source=path)
        self.assertEqual(from_file, from_data)


class RebuildScriptTests(Base):
    def run_script(self, *args, env=None):
        e = dict(os.environ)
        e["JOTFORM_EXTRACT_DIR"] = str(EXTRACT)
        e.update(env or {})
        return subprocess.run([sys.executable, str(REBUILD), *args], capture_output=True, text=True, env=e)

    def make_repo(self):
        repo = self.dir / "repo"
        (repo / "cat_forms").mkdir(parents=True)
        (repo / "docs").mkdir()
        good = yaml_form(page("a", "number"))
        bad = yaml_form(page("a", "hologram"))
        (repo / "cat_forms" / "good.yaml").write_text(good)
        (repo / "cat_forms" / "bad.yaml").write_text(bad)
        (repo / "cat_forms" / "meta.yaml").write_text("inputSchema: {pages: []}\n")
        (repo / "docs" / "skip.yaml").write_text(good)
        (repo / "cat_forms" / "bad.xlsx").write_bytes(b"OLD-BAD")
        (repo / "cat_forms" / "good.xlsx").write_bytes(b"OLD-GOOD")
        for cmd in (["init", "-q"], ["add", "-A"], ["-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "x"]):
            subprocess.run(["git", "-C", str(repo), *cmd], check=True, capture_output=True)
        return repo

    def test_check_writes_nothing(self):
        repo = self.make_repo()
        r = self.run_script("--root", str(repo), "--check", "--jobs", "2")
        self.assertNotEqual(r.returncode, 0)
        self.assertEqual((repo / "cat_forms" / "good.xlsx").read_bytes(), b"OLD-GOOD")
        self.assertIn("attempted: 2", r.stdout)

    def test_failed_form_keeps_old_file_and_good_form_is_replaced(self):
        repo = self.make_repo()
        report = self.dir / "r.json"
        r = self.run_script("--root", str(repo), "--jobs", "2", "--report", str(report))
        self.assertEqual(r.returncode, 1, r.stdout + r.stderr)
        self.assertEqual((repo / "cat_forms" / "bad.xlsx").read_bytes(), b"OLD-BAD")
        good = repo / "cat_forms" / "good.xlsx"
        self.assertNotEqual(good.read_bytes(), b"OLD-GOOD")
        convert(xlsform=str(good), validate=False, warnings=[])
        rep = json.loads(report.read_text())
        self.assertEqual((rep["attempted"], rep["built"], rep["failed"], rep["unchanged"]), (2, 1, 1, 0))
        self.assertEqual(rep["failures"][0]["path"], "cat_forms/bad.yaml")
        self.assertEqual([p.name for p in (repo / "cat_forms").iterdir() if p.name.endswith(".tmp")], [])
        # second run: the good form is now unchanged
        r2 = self.run_script("--root", str(repo), "--jobs", "2")
        self.assertIn("unchanged: 1", r2.stdout)

    def test_all_good_exits_zero(self):
        repo = self.make_repo()
        (repo / "cat_forms" / "bad.yaml").write_text(yaml_form(page("a", "text")))
        subprocess.run(["git", "-C", str(repo), "commit", "-qam", "fix"], check=True, capture_output=True,
                       env={**os.environ, "GIT_AUTHOR_NAME": "t", "GIT_AUTHOR_EMAIL": "t@t",
                            "GIT_COMMITTER_NAME": "t", "GIT_COMMITTER_EMAIL": "t@t"})
        r = self.run_script("--root", str(repo), "--jobs", "2")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)

    def test_missing_pyxform_refuses_to_start(self):
        repo = self.make_repo()
        stub = self.dir / "stub"
        stub.mkdir()
        (stub / "pyxform.py").write_text("raise ImportError('pyxform is not installed')\n")
        r = self.run_script("--root", str(repo), env={"PYTHONPATH": str(stub)})
        self.assertEqual(r.returncode, 2)
        self.assertIn("pyxform", r.stderr)
        self.assertEqual((repo / "cat_forms" / "good.xlsx").read_bytes(), b"OLD-GOOD")



class HandTunedTests(unittest.TestCase):
    def test_hand_tuned_templates_are_not_rebuilt(self):
        import importlib.util
        root = Path(__file__).resolve().parents[1]
        spec = importlib.util.spec_from_file_location("rebuild_all", root / "scripts" / "rebuild_all_xlsforms.py")
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        paths = module.hand_tuned(root)
        self.assertEqual(23, len(paths))
        self.assertTrue(all((root / path).exists() for path in paths))


if __name__ == "__main__":
    unittest.main()
