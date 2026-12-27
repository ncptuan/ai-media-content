import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[2] / "working-space" / "tools" / "auto" / "select_episode.py"
ROOT = Path(__file__).resolve().parents[2]


def load():
    spec = importlib.util.spec_from_file_location("select_episode", SCRIPT)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


TABLE = """# Kế hoạch

Văn bản trước bảng.

| ID | # | Điểm | Câu chuyện | Status | Link |
|---|---|---|---|---|---|
| PS-01 | 1 | 19 | **Swatch** | ✍️ có kịch bản | x |
| PS-02 | 2 | 18 | **Lange** | 🎬 đang dựng | |
| PS-03 | 3 | 18 | **Zenith** | ⏸ tạm hoãn | |
| PS-06 | 6 | 17 | **ETA vs COMCO** | ⬜ chưa làm | |
| PS-10 | 10 | 15 | **Rolex** | ⬜ chưa làm | |
"""


class SelectEpisodeTest(unittest.TestCase):
    def setUp(self):
        self.m = load()
        self.tmp = tempfile.TemporaryDirectory()
        self.dir = Path(self.tmp.name)
        self.f1 = self.dir / "phrase_01.md"
        self.f1.write_text(TABLE, encoding="utf-8")

    def tearDown(self):
        self.tmp.cleanup()

    def test_parses_rows_and_strips_markup(self):
        rows = self.m.parse_table(TABLE)
        self.assertEqual([r["id"] for r in rows], ["PS-01", "PS-02", "PS-03", "PS-06", "PS-10"])
        self.assertEqual(rows[3]["title"], "ETA vs COMCO")

    def test_picks_first_available_and_skips_deferred(self):
        code, res = self.m.select([self.f1])
        self.assertEqual(code, 0)
        self.assertEqual(res["id"], "PS-06")
        self.assertFalse(res["forced"])

    def test_moves_to_next_file_when_first_is_exhausted(self):
        done = TABLE.replace("⬜ chưa làm", "✅ xong")
        self.f1.write_text(done, encoding="utf-8")
        f2 = self.dir / "phrase_02.md"
        f2.write_text(TABLE.replace("PS-", "PX-"), encoding="utf-8")
        code, res = self.m.select([self.f1, f2])
        self.assertEqual((code, res["id"]), (0, "PX-06"))

    def test_none_available(self):
        self.f1.write_text(TABLE.replace("⬜ chưa làm", "⏸ tạm hoãn"), encoding="utf-8")
        code, msg = self.m.select([self.f1])
        self.assertEqual(code, 3)
        self.assertIn("hết tập", msg)

    def test_forced_episode_ignores_deferred_status(self):
        code, res = self.m.select([self.f1], episode="PS-03")
        self.assertEqual(code, 0)
        self.assertTrue(res["forced"])
        self.assertTrue(res["status_before"].startswith("⏸"))

    def test_forced_unknown_episode_is_an_error(self):
        code, msg = self.m.select([self.f1], episode="PS-99")
        self.assertEqual(code, 2)

    def test_missing_file_raises(self):
        with self.assertRaises(FileNotFoundError):
            self.m.select([self.dir / "nope.md"])

    def test_real_planning_file_picks_first_open_row_or_reports_none(self):
        """Bảng thật có thể không còn dòng ⬜ (đợt thử 8 tập làm tay, 2026-12-26): khi đó phải báo hết tập, không tự chọn."""
        cfg = json.loads((ROOT / "working-space/channel_planning/auto-workflow.config.json").read_text(encoding="utf-8"))
        files = [ROOT / f for f in cfg["planning_files"]]
        rows = [r for f in files for r in self.m.read_rows(f)]
        self.assertTrue(rows)
        for r in rows:
            self.assertRegex(r["id"], r"^TP-\d+$")
        opened = [r["id"] for r in rows if r["status"].startswith("⬜")]
        code, res = self.m.select(files)
        if opened:
            self.assertEqual((code, res["id"]), (0, opened[0]))
        else:
            self.assertEqual(code, 3)


if __name__ == "__main__":
    unittest.main()
