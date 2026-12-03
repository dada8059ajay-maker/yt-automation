#!/usr/bin/env python3
"""Tests for kc_text_gate.py R17-R20 + R6 "म्हं" (3 Dec 2026, P147/P158/
P161/P163/P165). Each rule gets one dirty line that MUST fail with the
right R-number, and one clean line that MUST pass. A clean excerpt of
real M03 script lines must NOT trip any new rule (no false positives
on the live script).

Run: python3 test_r17_r20.py
Exit 0 = all tests pass, 1 = any test fails.
"""
import subprocess
import sys
import tempfile
import os

GATE = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                    "kc_text_gate.py")

HEADER = "THUMBNAIL: test thumbnail\n\n"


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


CASES = [
    # (name, text, expect_fail_rule or None)
    # --- R17 hyphen (P147) ---
    ("R17 dirty spaced hyphen",
     HEADER + "पहला सवाल यह है - और उत्तर यह है।\n",
     "R17"),
    ("R17 dirty double hyphen",
     HEADER + "पहला सवाल यह है--और उत्तर यह है।\n",
     "R17"),
    ("R17 dirty trailing hyphen",
     HEADER + "पहला सवाल यह है-\n",
     "R17"),
    ("R17 clean compound गैर-कांग्रेसी",
     HEADER + "हरियाणा के पहले गैर-कांग्रेसी मुख्यमंत्री कौन थे?\n",
     None),
    ("R17 clean compound दक्षिण-पश्चिम",
     HEADER + "दक्षिण-पश्चिम मानसून से वर्षा होती है।\n",
     None),
    ("R17 clean year range 2021-22",
     HEADER + "2021-22 में हरियाणा चौथे स्थान पर था।\n",
     None),
    ("R17 clean markdown bullet",
     HEADER + "- A. पहला विकल्प\n- B. दूसरा विकल्प\n",
     None),
    ("R17 clean फ़ज़ल-ए-हुसैन",
     HEADER + "फ़ज़ल-ए-हुसैन ने 1923 में यूनियनिस्ट पार्टी बनाई।\n",
     None),
    # --- R18 creator names (P158) ---
    ("R18 dirty सर",
     HEADER + "सर, यह सवाल देखिए।\n",
     "R18"),
    ("R18 dirty सर।",
     HEADER + "यह उत्तर सर।\n",
     "R18"),
    ("R18 dirty दादा",
     HEADER + "दादा ने यह सवाल पूछा।\n",
     "R18"),
    ("R18 dirty सरकारी",
     HEADER + "यह सरकारी स्कूल की बात है।\n",
     "R18"),
    ("R18 clean सरस्वती",
     HEADER + "सरस्वती नदी हरियाणा से होकर बहती थी।\n",
     None),
    ("R18 clean सरकार",
     HEADER + "हरियाणा सरकार ने यह योजना बनाई।\n",
     None),
    ("R18 clean सर छोटू राम (historical title)",
     HEADER + "सर छोटू राम को दीनबंधु कहा जाता है।\n",
     None),
    ("R18 clean दादाजी",
     HEADER + "दादाजी ने यह कहानी सुनाई थी।\n",
     None),
    # --- R19 comment answer (P161) ---
    ("R19 dirty उत्तर कमेंट में बताओ",
     HEADER + "उत्तर कमेंट में बताओ।\n",
     "R19"),
    ("R19 dirty जवाब कमेंट में लिखो",
     HEADER + "जवाब कमेंट में लिखो।\n",
     "R19"),
    ("R19 clean standard playlist phrasing",
     HEADER + "पूरा वीडियो प्लेलिस्ट में है, सब्सक्राइब कर लो।\n",
     None),
    # --- R20 consent announcements (P163) ---
    ("R20 dirty हमने अनुमति ली",
     HEADER + "हमने अनुमति ली है इस वीडियो के लिए।\n",
     "R20"),
    ("R20 dirty हमें मंजूरी मिली",
     HEADER + "हमें मंजूरी मिली है।\n",
     "R20"),
    ("R20 dirty निजी अनुमति",
     HEADER + "यह निजी अनुमति से बनाया गया है।\n",
     "R20"),
    ("R20 clean अनुमति as a fact",
     HEADER + "बिना अनुमति के यह काम नहीं हो सकता।\n",
     None),
    # --- R6 म्हं (P165) ---
    ("R6 dirty म्हं",
     HEADER + "म्हं यह सवाल पूछूँगा।\n",
     "R6"),
    ("R6 clean standard Hindi",
     HEADER + "मैं यह सवाल पूछूँगा।\n",
     None),
]

# Real lines from the live M03 script (must NOT trip any new rule).
M03_CLEAN = HEADER + """
### Q1: हरियाणा का सबसे बड़ा राष्ट्रीय उद्यान कौन सा है?
**Answer:** सुल्तानपुर राष्ट्रीय उद्यान हरियाणा का सबसे बड़ा राष्ट्रीय उद्यान है।
### Q7: हरियाणा के पहले गैर-कांग्रेसी मुख्यमंत्री कौन थे?
**Answer:** राव बीरेंद्र सिंह हरियाणा के पहले गैर-कांग्रेसी मुख्यमंत्री थे।
### Q32: हरियाणा में मशरूम उत्पादन में कौन सा राज्य पहले स्थान पर है?
**Answer:** 2021-22 में बिहार पहले स्थान पर था और हरियाणा चौथे स्थान पर था।
### Q44: यूनियनिस्ट पार्टी किसने बनाई?
**Answer:** फ़ज़ल-ए-हुसैन ने 1923 में यूनियनिस्ट पार्टी बनाई।
सरस्वती नदी का उल्लेख ऋग्वेद में मिलता है।
सर छोटू राम को दीनबंधु कहा जाता है।
दिल्ली-रेवाड़ी रेल लाइन 1873 में शुरू हुई।
कालका-शिमला रेल लाइन पहाड़ी क्षेत्र से जाती है।
गुरुग्राम-रेवाड़ी मार्ग पर यातायात बढ़ा है।
दक्षिण-पश्चिम मानसून जून में आता है।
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

    # Live M03 lines: no new-rule failure allowed.
    code, out = run_gate(M03_CLEAN)
    bad = [r for r in ("R17", "R18", "R19", "R20")
           if r in out]
    if bad:
        print(f"FAIL M03 clean excerpt: new rules fired: {bad}\n{out}")
        failures += 1
    else:
        print("pass M03 clean excerpt (no R17/R18/R19/R20 fires)")

    print(f"test_r17_r20: {len(CASES) + 1 - failures}/{len(CASES) + 1} pass")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
