#!/usr/bin/env python3
"""KC TEXT GATE — deterministic rule check for KC book scripts.

Runs the KC lane's text rules over exported script files (.md / .txt).
Every rule below is a FAIL (exit 1) when violated; a PASS prints 0.
This is the script the `kc-gate` CI job runs. It implements the rules
in code — no agent judgement, no skipping.

Rules enforced (all from the board orders):
  R1  Word count: whole-doc Python split count <= 1,000 words (15 min cap).
  R2  Voice tags: NO [happy: ...] / [whisper: ...] tag ANYWHERE in the
      file — spoken text AND shot table (Orders 324(f), 328(c), 329(d)).
      Bare [किताब] tags are also banned.
  R3  "।," punctuation: zero occurrences in spoken text or shot table.
  R4  Doubled words: no two identical adjacent words in spoken lines
      (Devanagari-aware split; Order 327(f), 328(h), 329(g)).
  R5  Leaked-note language in spoken lines: "शब्द बॉडी में नहीं",
      "बॉडी में नहीं", "कीं,", any "प्रश्न N की" fragment.
  R6  Banned Haryanvi words in AUTHORED text (सै / तै / अर / कोन्या)
      with Devanagari-aware word boundaries (Order 329(g) — the check
      must NOT fire on अरुण / सैयद / अर्थ). EXEMPT per Order 327(k):
      the book's printed लोकोक्ति lines, quoted titles and quoted
      कहावत — spoken as printed. Disclaimer PHRASES are banned
      (Order 327(h) R8 = phrase-only): "जैसा छपा", "जैसी छपी",
      "PYQ key जैसी छपी", "काल्पनिक कहानी".
  R7  Devanagari digits: no ०-९ in spoken lines (P31 / P40).
  R8  Thumbnail entry: every script file must carry a THUMBNAIL: line
      (thumbnails are the backbone — every video gets one).

Spoken vs internal notes: everything after a READER NOTES or
INTERNAL NOTES heading is internal notes and is SKIPPED for the
spoken-only rules (R4–R7). R1–R3 run over the whole file.

Usage:
    python3 kc_text_gate.py <file-or-dir>... [--quiet]
Exit code 0 = all files pass, 1 = any file fails, 2 = usage error.
Stdlib only.
"""
import os
import re
import sys

MAX_WORDS = 1000

# Devanagari Unicode block, for word boundaries (\b fails on Devanagari).
DEV = r"\u0900-\u097f"
NOT_DEV = rf"[^{DEV}]"
# A banned word counts only when NOT glued to another Devanagari letter.
BANNED_HARYANVI = ["सै", "तै", "अर", "कोन्या"]
BANNED_PHRASES = ["जैसा छपा", "जैसी छपी", "PYQ key जैसी छपी",
                  "काल्पनिक कहानी", "जैसा किताब में छपा"]
LEAKED_NOTE = ["शब्द बॉडी में नहीं", "बॉडी में नहीं", "कीं,"]
VOICE_TAG_RE = re.compile(r"\[(happy|whisper)[^\]]*\]")
BARE_KITAB_RE = re.compile(r"\[किताब\]")
DEVANAGARI_DIGIT_RE = re.compile(r"[०-९]")
LEAKED_Q_RE = re.compile(r"प्रश्न\s*\d+\s*की")
NOTES_HEADING_RE = re.compile(
    r"^\s*(READER NOTES|INTERNAL NOTES|आंतरिक नोट्स)", re.IGNORECASE)
# Lines that are the book's printed proverb text / quoted titles — exempt
# from the authored-language ban (Order 327(k)).
EXEMPT_LINE_RE = re.compile(
    r"(लोकोक्ति|कहावत|^\s*L\d+\s*[:\.])")


def split_spoken(text):
    """Return (spoken_text, notes_text). Notes start at the first
    READER NOTES / INTERNAL NOTES heading; everything after is internal."""
    lines = text.split("\n")
    for i, line in enumerate(lines):
        if NOTES_HEADING_RE.search(line):
            return "\n".join(lines[:i]), "\n".join(lines[i:])
    return text, ""


def check_file(path):
    """Return a list of failure strings (empty = PASS)."""
    with open(path, encoding="utf-8") as f:
        text = f.read()
    spoken, _notes = split_spoken(text)
    fails = []

    # R1 — word count (whole doc, Python split — never wc -w).
    words = len(text.split())
    if words > MAX_WORDS:
        fails.append(f"R1 word count {words} > {MAX_WORDS} "
                     f"({words / 68:.1f} min)")

    # R2 — voice tags anywhere (whole file: spoken + shot table).
    tags = VOICE_TAG_RE.findall(text)
    if tags:
        fails.append(f"R2 voice tag(s) present: {sorted(set(tags))} "
                     f"({len(VOICE_TAG_RE.findall(text))} total)")
    if BARE_KITAB_RE.search(text):
        fails.append("R2 bare [किताब] tag(s) present")

    # R3 — "।," anywhere in spoken text or shot table (whole file
    # except internal notes).
    n_danda = spoken.count("।,")
    if n_danda:
        fails.append(f'R3 "।," found {n_danda}x')

    # R4 — doubled adjacent words in spoken lines.
    s_words = spoken.split()
    dups = sorted({s_words[i] for i in range(len(s_words) - 1)
                   if s_words[i] == s_words[i + 1] and len(s_words[i]) > 1})
    if dups:
        fails.append(f"R4 doubled word(s): {dups[:5]}")

    # R5 — leaked-note language in spoken lines.
    for phrase in LEAKED_NOTE:
        if phrase in spoken:
            fails.append(f'R5 leaked-note language: "{phrase}"')
    if LEAKED_Q_RE.search(spoken):
        fails.append('R5 leaked-note fragment: "प्रश्न N की"')

    # R6 — banned Haryanvi words in authored text (Devanagari-aware
    # boundaries) + banned disclaimer phrases. Proverb/quoted lines exempt.
    authored_lines = [ln for ln in spoken.split("\n")
                      if not EXEMPT_LINE_RE.search(ln)]
    authored = "\n".join(authored_lines)
    for w in BANNED_HARYANVI:
        pat = re.compile(rf"(?:^|{NOT_DEV}){re.escape(w)}(?:{NOT_DEV}|$)")
        if pat.search(authored):
            fails.append(f'R6 banned Haryanvi word in authored text: "{w}"')
    for phrase in BANNED_PHRASES:
        if phrase in spoken:
            fails.append(f'R6 banned disclaimer phrase: "{phrase}"')

    # R7 — Devanagari digits in spoken lines.
    if DEVANAGARI_DIGIT_RE.search(spoken):
        fails.append("R7 Devanagari digit(s) ०-९ in spoken text")

    # R8 — thumbnail entry.
    if not re.search(r"THUMBNAIL\s*:", text, re.IGNORECASE):
        fails.append("R8 no THUMBNAIL: entry in file")

    return fails, words


def collect_files(targets):
    files = []
    for t in targets:
        if os.path.isfile(t):
            files.append(t)
        elif os.path.isdir(t):
            for root, _dirs, names in os.walk(t):
                for n in sorted(names):
                    if n.lower().endswith((".md", ".txt")):
                        files.append(os.path.join(root, n))
        else:
            print(f"kc_text_gate: not found: {t}", file=sys.stderr)
            sys.exit(2)
    return files


def main(argv):
    args = [a for a in argv[1:] if a != "--quiet"]
    quiet = "--quiet" in argv[1:]
    if not args:
        print("usage: kc_text_gate.py <file-or-dir>... [--quiet]",
              file=sys.stderr)
        return 2
    files = collect_files(args)
    if not files:
        print("kc_text_gate: no .md/.txt files found — PASS (nothing to check)")
        return 0
    total_fail = 0
    for path in files:
        fails, words = check_file(path)
        if fails:
            total_fail += 1
            print(f"FAIL {path} ({words}w)")
            for f in fails:
                print(f"  - {f}")
        elif not quiet:
            print(f"PASS {path} ({words}w)")
    print(f"kc_text_gate: {len(files) - total_fail}/{len(files)} files pass")
    return 1 if total_fail else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
