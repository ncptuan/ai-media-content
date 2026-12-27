import importlib.util
import tempfile
import unittest
from pathlib import Path

SCRIPT = (
    Path(__file__).resolve().parents[2]
    / ".agents/skills"
    / "channel-slate-research"
    / "scripts"
    / "check_research.py"
)


def load_checker():
    spec = importlib.util.spec_from_file_location("check_research", SCRIPT)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


GOOD = """
| id | chi tiết | nhãn | chỗ trong nguồn | trích ngắn |
|---|---|---|---|---|
| c01 | Đồn phạt một đồng tám. | theo truyện | chương 2 | "một đồng tám" |
"""

BAD_LABEL = """
| id | chi tiết | nhãn | chỗ trong nguồn | trích ngắn |
|---|---|---|---|---|
| c01 | Một câu. | theo truyện (chắc) | chương 2 | "câu" |
"""


class CheckResearchTest(unittest.TestCase):
    def setUp(self):
        self.mod = load_checker()

    def test_good_table_exits_zero(self):
        with tempfile.NamedTemporaryFile("w", suffix=".md", encoding="utf-8", delete=False) as handle:
            handle.write(GOOD)
            path = handle.name
        self.assertEqual(self.mod.main(["check_research.py", path]), 0)

    def test_parenthetical_label_exits_one(self):
        with tempfile.NamedTemporaryFile("w", suffix=".md", encoding="utf-8", delete=False) as handle:
            handle.write(BAD_LABEL)
            path = handle.name
        self.assertEqual(self.mod.main(["check_research.py", path]), 1)

    def test_missing_file_exits_two(self):
        self.assertEqual(self.mod.main(["check_research.py", "/tmp/no-such-research.md"]), 2)


if __name__ == "__main__":
    unittest.main()
