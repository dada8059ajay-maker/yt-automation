#!/usr/bin/env python3
"""Tests for kc_text_gate.py R21-R27 (dirty-test fixes, 3 Dec 2026).
R21 V5 old cue, R22 V6 banned English word (list empty until the word
is named), R23 P46 owner name / series count in title/screen,
R24 P102 Devanagari short forms in script text, R25 P150 COVERAGE
block required, R26 P157 pace/pause/beat (script-text half),
R27 P169 closing lines outside density windows.
Also: the gate SKIPS test notes / docs (*_TEST.md, README.md — PR #10
fix, 3 Dec 2026) and R25 only counts a "### Q<number>" question block
(a take-filename heading like "### q50_ans.wav" is not a question block).

Run: python3 test_r21_r27.py
Exit 0 = all tests pass, 1 = any test fails.
"""
import os
import subprocess
import sys
import tempfile

GATE = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                    "kc_text_gate.py")

# Every snippet carries a THUMBNAIL (R8) + COVERAGE (R25) so the
# clean cases test only the rule they name, not R8/R25.
HEADER = "THUMBNAIL: हरियाणा GK\nCOVERAGE: Q1 — किताब p.12\n\n"


def run_gate(text):
    """Write text to a temp file, run the gate, return (exit, stdout)."""
    with tempfile.NamedTemporaryFile("w", suffix=".md", delete=False,
                                   encoding="utf-8") as f:
        f.write(text)
        path = f.name
    try:
        r = subprocess.run([sys.executable, GATE, path],
                           capture_output=True, text=True, timeout=60)
        return r.returncode, r.stdout + r.stderr
    finally:
        os.unlink(path)


def run_gate_named(text, filename):
    """Write text to a temp dir under the given filename, run the gate.

    Used for the skip tests: the gate decides script vs test/doc note
    by filename, so the filename itself is part of the test.
    Returns (exit, stdout).
    """
    d = tempfile.mkdtemp()
    path = os.path.join(d, filename)
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)
    try:
        r = subprocess.run([sys.executable, GATE, path],
                           capture_output=True, text=True, timeout=60)
        return r.returncode, r.stdout + r.stderr
    finally:
        os.unlink(path)
        os.rmdir(d)


# Content that FAILS as a real script (R8 no THUMBNAIL, R17 "--" in
# "--script", R25 no COVERAGE on a Title: file) — but must be SKIPPED
# as a test note / README, never scored.
SKIP_CONTENT = ("Title: Test Note\n\n"
                "With `--script /tmp/test-script-q50.md` (2 trap lines): "
                "**PASS**\n")

# (name, filename, text, expect)
# expect "SKIP" = exit 0 + SKIP in output; "FAIL" = exit 1;
# a rule id = that rule must fire; None = must PASS.
NAMED_CASES = [
    ("skip *_TEST.md note",
     "audio_pace_gate_TEST.md", SKIP_CONTENT, "SKIP"),
    ("skip README.md",
     "README.md", SKIP_CONTENT, "SKIP"),
    ("no skip for a real script name",
     "my-script.md", SKIP_CONTENT, "FAIL"),
    ("R25 take-filename heading is not a question block",
     "note.md",
     "THUMBNAIL: हरियाणा GK\n\n### q50_ans.wav — PASS (stable)\nकुछ पाठ।\n",
     None),
    ("R25 control: ### Q1: is a question block",
     "note2.md",
     "THUMBNAIL: हरियाणा GK\n\n### Q1: सवाल?\nकुछ पाठ।\n",
     "R25"),
]


CASES = [
    # (name, text, expect_fail_rule or None)
    # --- R21 V5 old cue ---
    ("R21 dirty रुको, विरोधाभास",
     "रुको, विरोधाभास। यह गलत है।\n",
     "R21"),
    ("R21 dirty रुको विरोधाभास (no comma)",
     "रुको विरोधाभास, ऐसा कैसे?\n",
     "R21"),
    ("R21 clean simple question",
     HEADER + "लेकिन कैसे? यह सवाल पूछना चाहिए।\n",
     None),
    # --- R22 V6 banned English word (list empty until named) ---
    ("R22 empty list, English word passes for now",
     HEADER + "यह actually बहुत आसान है।\n",
     None),
    # --- R23 P46 owner name / series count in title/screen ---
    ("R23 dirty title owner name + series count",
     "Title: दादा की सीरीज़ भाग 5 — हरियाणा GK\n",
     "R23"),
    ("R23 dirty title Part 3",
     "Title: हरियाणा GK Part 3\n",
     "R23"),
    ("R23 dirty thumbnail owner name",
     "THUMBNAIL: अजय की कहानी\n",
     "R23"),
    ("R23 clean Marathon 03 title (no part word, no name)",
     HEADER + "Title: हरियाणा GK मैराथन 03\n",
     None),
    ("R23 clean thumbnail",
     HEADER + "THUMBNAIL: मशरूम No.1 कौन?\n",
     None),
    # --- R24 P102 Devanagari short forms ---
    ("R24 dirty जीके",
     "हरियाणा जीके में 23 जिले हैं।\n",
     "R24"),
    ("R24 dirty एचएसएससी",
     "एचएसएससी की परीक्षा कठिन है।\n",
     "R24"),
    ("R24 clean Roman GK",
     HEADER + "HSSC CET की तैयारी करें।\n",
     None),
    ("R24 clean सरस्वती (not a short form)",
     HEADER + "सरस्वती नदी का उल्लेख ऋग्वेद में मिलता है।\n",
     None),
    # --- R25 P150 COVERAGE block ---
    ("R25 dirty no coverage block",
     "Title: हरियाणा GK\nTHUMBNAIL: हरियाणा GK\n"
     "### Q1: हरियाणा का सबसे बड़ा राष्ट्रीय उद्यान कौन सा है?\n"
     "**Answer:** सुल्तानपुर राष्ट्रीय उद्यान हरियाणा का सबसे बड़ा "
     "राष्ट्रीय उद्यान है।\n",
     "R25"),
    ("R25 clean coverage block present",
     "Title: हरियाणा GK\nTHUMBNAIL: हरियाणा GK\n"
     "COVERAGE: Q1 — किताब p.12\n"
     "### Q1: हरियाणा का सबसे बड़ा राष्ट्रीय उद्यान कौन सा है?\n"
     "**Answer:** सुल्तानपुर राष्ट्रीय उद्यान हरियाणा का सबसे बड़ा "
     "राष्ट्रीय उद्यान है।\n",
     None),
    # --- R26 P157 pace/pause/beat (script-text half) ---
    ("R26 dirty Pace 90 wpm",
     "Pace: 90 wpm, pause 2s, 8 words/beat\n",
     "R26"),
    ("R26 dirty Pace pause 2s",
     "Pace: 160 wpm, pause 2s, 3 words/beat\n",
     "R26"),
    ("R26 dirty Pace 8 words/beat",
     "Pace: 160 wpm, pause 0.5s, 8 words/beat\n",
     "R26"),
    ("R26 dirty thumbnail 7 words",
     "THUMBNAIL: हरियाणा जीके — दादा की सीरीज़ भाग 5\n",
     "R26"),
    ("R26 dirty screen 7 words",
     "[SCREEN: ऊँचाई 1467 मीटर और चौड़ाई 500 मीटर]\n",
     "R26"),
    ("R26 clean Pace in spec",
     HEADER + "Pace: 160 wpm, pause 0.5s, 3 words/beat\n",
     None),
    ("R26 clean screen 1 word",
     HEADER + "[SCREEN: मुख्यमंत्री]\n",
     None),
    ("R26 clean thumbnail 3 words",
     HEADER + "THUMBNAIL: मशरूम No.1 कौन?\n",
     None),
    # --- R27 P169 closing lines outside density windows ---
    ("R27 dirty CTA mid-script",
     "Title: हरियाणा GK\nTHUMBNAIL: हरियाणा GK\n"
     "COVERAGE: Q1 — किताब p.12\n"
     "### Q1: हरियाणा का सबसे बड़ा राष्ट्रीय उद्यान कौन सा है?\n"
     "**Answer:** सुल्तानपुर राष्ट्रीय उद्यान हरियाणा का सबसे बड़ा "
     "राष्ट्रीय उद्यान है।\n"
     "वीडियो अच्छा लग रहा है तो subscribe करो।\n"
     "### Q2: हरियाणा का सबसे छोटा जिला कौन सा है?\n"
     "**Answer:** फरीदाबाद हरियाणा का सबसे छोटा जिला है।\n",
     "R27"),
    ("R27 dirty CTA at end but no break before it",
     "Title: हरियाणा GK\nTHUMBNAIL: हरियाणा GK\n"
     "COVERAGE: Q1 — किताब p.12\n"
     "### Q1: हरियाणा का सबसे बड़ा राष्ट्रीय उद्यान कौन सा है?\n"
     "**Answer:** सुल्तानपुर राष्ट्रीय उद्यान हरियाणा का सबसे बड़ा "
     "राष्ट्रीय उद्यान है।\n"
     "वीडियो पसंद आया तो चैनल हरियाणा GK को सब्सक्राइब करो,\n"
     "और कमेंट में बताओ, कौन सा हिस्सा अच्छा लगा।\n",
     "R27"),
    ("R27 clean CTA at end with blank line before it",
     "Title: हरियाणा GK\nTHUMBNAIL: हरियाणा GK\n"
     "COVERAGE: Q1 — किताब p.12\n"
     "### Q1: हरियाणा का सबसे बड़ा राष्ट्रीय उद्यान कौन सा है?\n"
     "**Answer:** सुल्तानपुर राष्ट्रीय उद्यान हरियाणा का सबसे बड़ा "
     "राष्ट्रीय उद्यान है।\n"
     "\n"
     "वीडियो पसंद आया तो चैनल हरियाणा GK को सब्सक्राइब करो,\n"
     "और कमेंट में बताओ, कौन सा हिस्सा अच्छा लगा।\n",
     None),
]

# Real lines from the live M03 script (must NOT trip R21-R27).
M03_CLEAN = """Title: हरियाणा GK मैराथन 03
THUMBNAIL: मशरूम No.1 कौन?
COVERAGE: Q1 — किताब p.12; Q7 — किताब p.45
### Q1: हरियाणा का सबसे बड़ा राष्ट्रीय उद्यान कौन सा है?
**Answer:** सुल्तानपुर राष्ट्रीय उद्यान हरियाणा का सबसे बड़ा राष्ट्रीय उद्यान है।
### Q7: हरियाणा के पहले गैर-कांग्रेसी मुख्यमंत्री कौन थे?
**Answer:** राव बीरेंद्र सिंह हरियाणा के पहले गैर-कांग्रेसी मुख्यमंत्री थे।
### Q32: हरियाणा में मशरूम उत्पादन में कौन सा राज्य पहले स्थान पर है?
**Answer:** 2021-22 में बिहार पहले स्थान पर था और हरियाणा चौथे स्थान पर था।
सरस्वती नदी का उल्लेख ऋग्वेद में मिलता है।
सर छोटू राम को दीनबंधु कहा जाता है।
दिल्ली-रेवाड़ी रेल लाइन 1873 में शुरू हुई।
"""


def main():
    failures = 0
    for name, text, expect in CASES:
        code, out = run_gate(text)
        if expect is None:
            # Must PASS (exit 0). If it fails, list the failing rules.
            if code != 0:
                print(f"FAIL {name}: expected PASS, got exit {code}\n{out}")
                failures += 1
            else:
                print(f"pass {name}")
        else:
            if code == 0 or expect not in out:
                print(f"FAIL {name}: expected {expect} failure, "
                      f"got exit {code}\n{out}")
                failures += 1
            else:
                print(f"pass {name}")

    # Named-file cases (skip + R25 tightening): the filename is the test.
    for name, filename, text, expect in NAMED_CASES:
        code, out = run_gate_named(text, filename)
        if expect == "SKIP":
            if code != 0 or "SKIP" not in out:
                print(f"FAIL {name}: expected SKIP exit 0, "
                      f"got exit {code}\n{out}")
                failures += 1
            else:
                print(f"pass {name}")
        elif expect == "FAIL":
            if code == 0 or "FAIL" not in out:
                print(f"FAIL {name}: expected a FAIL, got exit {code}\n{out}")
                failures += 1
            else:
                print(f"pass {name}")
        elif expect is None:
            if code != 0:
                print(f"FAIL {name}: expected PASS, got exit {code}\n{out}")
                failures += 1
            else:
                print(f"pass {name}")
        else:
            if code == 0 or expect not in out:
                print(f"FAIL {name}: expected {expect} failure, "
                      f"got exit {code}\n{out}")
                failures += 1
            else:
                print(f"pass {name}")

    # Live M03 lines: no R21-R27 failure allowed.
    code, out = run_gate(M03_CLEAN)
    bad = [r for r in ("R21", "R22", "R23", "R24", "R25", "R26", "R27")
           if r in out]
    if bad:
        print(f"FAIL M03 clean excerpt: new rules fired: {bad}\n{out}")
        failures += 1
    else:
        print("pass M03 clean excerpt (no R21-R27 fires)")

    total = len(CASES) + len(NAMED_CASES) + 1
    print(f"test_r21_r27: {total - failures}/{total} pass")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
