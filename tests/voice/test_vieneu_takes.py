import os, sys, unittest
TOOLS = os.path.join(os.path.dirname(__file__), "..", "..", "working-space", "tools")
sys.path[:0] = [os.path.join(TOOLS, "voice"), os.path.join(TOOLS, "align")]
import render_voice as rv
import score_takes as st

SCRIPT = """# ghi chú, không đọc
Narrator: [wry] Thế là rớt hạng. Xuân thì đi tìm ông thầy bói.

Narrator: [serious] Đoạn này mình không đùa. [beat]
Narrator: [steady] Donzé kể lại.
"""


def line(*takes):
    """takes: số tiếng lệch, hoặc (số tiếng lệch, 'bỏ') khi chủ kênh đã loại bản đó."""
    out = {}
    for n, t in enumerate(takes, 1):
        out[str(n)] = {"wrong": t[0], "miss": [], "rejected": True} if isinstance(t, tuple) else {"wrong": t, "miss": []}
    return {"voice": "Phạm Tuyên", "text": "x", "takes": out}


class Script(unittest.TestCase):
    def test_one_line_is_one_take_and_beat_is_counted_not_spoken(self):
        rows = rv.parse_takes(SCRIPT, [(rv.re.compile("Donzé"), "Đôn-zê")])
        self.assertEqual(rows, [("Thế là rớt hạng. Xuân thì đi tìm ông thầy bói.", 0), ("Đoạn này mình không đùa.", 1), ("Đôn-zê kể lại.", 0)])

    def test_beat_never_reaches_another_engine(self):
        for keep in (False, True):   # True: ElevenLabs v3 đọc thẻ cảm xúc
            text = " ".join(rv.parse_paragraphs(SCRIPT, keep_tags=keep))
            self.assertNotIn("beat", text)
            self.assertEqual("[wry]" in text, keep)

    def test_empty_script_stops(self):
        with self.assertRaises(SystemExit):
            rv.parse_takes("# chỉ có ghi chú\n\nNarrator: [beat]\n")


class Takes(unittest.TestCase):
    def test_reads_again_until_the_line_is_settled(self):
        book = {"moi": line(), "dung": line(0), "lech": line(1), "lech_1_sau_3": line(2, 1, 1),
                "lech_2_sau_3": line(2, 3, 2), "het_luot": line(2, 3, 2, 4, 2, 2)}
        self.assertEqual(rv.takes_to_read(book), [("moi", "1"), ("lech", "2"), ("lech_2_sau_3", "4")])

    def test_rejected_take_is_replaced_by_a_new_number(self):
        self.assertEqual(rv.takes_to_read({"k": line((0, "bỏ"))}), [("k", "2")])
        self.assertEqual(rv.takes_to_read({"k": line(2, 1, (0, "bỏ"))}), [("k", "4")])

    def test_best_take_is_clearest_then_earliest_and_never_rejected(self):
        self.assertEqual(rv.best_take(line(2, 1, 1)), "2")
        self.assertEqual(rv.best_take(line((0, "bỏ"), 3)), "2")
        self.assertIsNone(rv.best_take(line()))

    def test_key_depends_on_voice_and_text(self):
        self.assertNotEqual(rv.take_key("Phạm Tuyên", "a"), rv.take_key("Trúc Ly", "a"))
        self.assertNotEqual(rv.take_key("Phạm Tuyên", "a"), rv.take_key("Phạm Tuyên", "b"))


class Score(unittest.TestCase):
    def test_digits_and_northern_homophones_are_not_mistakes(self):
        self.assertEqual(st.compare("Hai mươi lăm tuổi, trong truyện có chín xu.", "25 tuổi trong chuyện có 9 su"), (0, []))

    def test_two_ways_to_place_the_tone_mark_are_one_word(self):
        self.assertEqual(st.compare("bà goá, hoà thuận, thuý, uỷ", "bà góa hòa thuận thúy ủy"), (0, []))
        self.assertEqual(st.compare("nghĩ", "nghỉ"), (1, ["nghĩ→nghỉ"]))   # khác thanh thì vẫn là lệch

    def test_wrong_missing_and_added_words_all_count(self):
        self.assertEqual(st.compare("bà goá chồng", "bà quá chồng"), (1, ["goá→quá"]))
        self.assertEqual(st.compare("một hai ba bốn", "một hai bốn"), (1, ["ba→(mất)"]))
        self.assertEqual(st.compare("một hai", "một hai hai"), (1, ["(không có)→hai"]))

    def test_silence_counts_every_word(self):
        self.assertEqual(st.compare("một hai", "")[0], 2)


if __name__ == "__main__":
    unittest.main()
