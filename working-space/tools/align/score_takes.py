#!/usr/bin/env python3
"""Nghe lại từng bản đọc bằng whisper và đếm số tiếng lệch so với lời gốc (render_voice.py --engine vieneu gọi).
Dùng: ~/.venvs/align/bin/python score_takes.py jobs.json out.json
  jobs.json: [{"text", "wav"}, ...]      out.json, cùng thứ tự: [{"wrong": số tiếng lệch, "miss": ["goá→quá", ...]}, ...]
Số này chỉ nói đọc rõ chữ hay không. Đọc có duyên hay không thì vẫn phải nghe bằng tai (luật R8.4)."""
import difflib, json, re, sys, unicodedata

SAME = (('tr', 'ch'), ('gi', 'd'), ('s', 'x'), ('r', 'd'))   # giọng Bắc đọc như nhau, whisper ghi chữ nào cũng được
TONES = '\u0300\u0301\u0303\u0309\u0323'
def sound(w):
    """Chữ viết → âm: bỏ khác biệt kiểu bỏ dấu (goá/góa) và các phụ âm đầu giọng Bắc không phân biệt."""
    d = unicodedata.normalize('NFD', w); tone = ''.join(c for c in d if c in TONES)
    w = unicodedata.normalize('NFC', ''.join(c for c in d if c not in TONES))
    for a, b in SAME:
        if w.startswith(a) and len(w) > len(a): return b + w[len(a):] + tone
    return w + tone
def syllables(t): return re.findall(r'\w+', unicodedata.normalize('NFC', t.lower()))

def compare(text, heard):
    """(số tiếng lệch, các chỗ lệch). Whisper viết số bằng chữ số (hai mươi lăm → 25) thì vẫn tính là khớp."""
    a, b = syllables(text), syllables(heard); wrong, miss = 0, []
    sm = difflib.SequenceMatcher(None, [sound(w) for w in a], [sound(w) for w in b], autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal' or (tag == 'replace' and all(w.isdigit() for w in b[j1:j2])): continue
        miss.append(f"{' '.join(a[i1:i2]) or '(không có)'}→{' '.join(b[j1:j2]) or '(mất)'}"); wrong += max(i2 - i1, j2 - j1)
    return wrong, miss

if __name__ == '__main__':
    import whisper_backend
    out = []
    for j in json.load(open(sys.argv[1], encoding='utf-8')):
        wrong, miss = compare(j['text'], whisper_backend.transcribe(j['wav'])['text'])
        out.append({'wrong': wrong, 'miss': miss})
    json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)
