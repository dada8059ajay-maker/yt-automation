#!/usr/bin/env python3
"""KC TEXT GATE — deterministic rule check for KC book scripts.

Runs the KC lane's text rules over exported script files (.md / .txt).
Every rule below is a FAIL (exit 1) when violated; a PASS prints 0.
This is the script the `kc-gate` CI job runs. It implements the rules
in code — no agent judgement, no skipping.
Test notes and docs are NOT scripts and are skipped, not scored:
a file named *_TEST.md / *_test.md / test_*.md / README.md, or one
under a test/ / tests/ / docs/ directory, prints SKIP and never fails
(PR #10, 3 Dec 2026 — the audio pace gate's test note was wrongly
scored as a script). A real script is never named that way.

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
  R6  Banned Haryanvi words in AUTHORED text (सै / तै / अर / कोन्या / म्हं)
      with Devanagari-aware word boundaries (Order 329(g) — the check
      must NOT fire on अरुण / सैयद / अर्थ). EXEMPT per Order 327(k):
      the book's printed लोकोक्ति lines, quoted titles and quoted
      कहावत — spoken as printed. Disclaimer PHRASES are banned
      (Order 327(h) R8 = phrase-only): "जैसा छपा", "जैसी छपी",
      "PYQ key जैसी छपी", "काल्पनिक कहानी".
  R7  Devanagari digits: no ०-९ in spoken lines (P31 / P40).
  R8  Thumbnail entry: every script file must carry a THUMBNAIL: line
      (thumbnails are the backbone — every video gets one).
  R9  P115 — no thinking time before the answer: no "सोचिए"/"सोचो"/
      pause-play symbol (⏸/▶/⏯), countdown, or "समय लीजिए" hold in
      spoken lines (Order 389(a), 390; R25 in the rule-checker).
  R10 P116 — no spoken option list: no run of 3+ option markers
      (a)/(b)/(c) in one spoken line. The on-screen tag "[स्क्रीन पर
      विकल्प, बोले नहीं जाएँगे: ...]" is stripped first; a single
      "विकल्प (x)" mention is an explanation (Rajveer 22) and is
      allowed (Order 389(a), 390; R26 in the rule-checker).
  R11 P117 — no strategy announcement: no "रणनीति"/"strategy"/
      "स्ट्रैटेजी"/"हमारी योजना"/"हमारा तरीका" in spoken lines —
      follow the strategy, do not announce it (Order 389(a); R27
      in the rule-checker).
  R12 V10 — 23 districts, never 22: no "22 जिल" / "बाईस जिल" in
      spoken lines (Hansi is the 23rd district, 22 Dec 2025).
  R13 P75 — banned words: no "बनाम" / "मसौदा" in authored spoken
      lines (auto-filter: बनाम → और). Quoted PYQ question lines
      (containing "प्रश्न" + a number) are exempt — PYQ wording is
      never changed (V9; P21 middle way).
  R14 P23 — no moral/value conclusion in study videos: no
      "सिखाता है"/"सिखाती है"/"सीख मिलती है"/"हमें सिखाता"/
      "हमें सिखाती"/"सिर्फ एक शहर का नाम नहीं" in spoken lines.
      Facts + causes + self-test only, no "this teaches us".
  R15 P63 — no emoji in text fields: no emoji characters anywhere
      in the file (they render as tofu boxes in captions/cards).
      Visual emoji (beep + funny face signal, P34) is an image,
      not a text character — this rule is about text only.
  R16 PERMANENT FACT FIX (3 Dec 2026, Order 398) — known-wrong-facts
      blocklist: a line that names देवीलाल or बंसीलाल as the first
      non-Congress CM of Haryana FAILS. The correct fact is Rao
      Birender Singh, 24 March 1967, Vishal Haryana Party (verified
      The Hindu / Wikipedia / Testbook — the owner caught the error
      himself, 3 Dec 11:27 IST). Every wrong fact the Director
      verifies becomes a new R16 entry, so the same mistake can
      never pass the gate again.
  R17 P147 — no hyphen (-) in TTS scripts: a hyphen used as a
      separator/dash FAILS — spaced " - ", doubled "--", or a hyphen
      at the start/end of a spoken line. INTRA-WORD compound hyphens
      are ALLOWED (गैर-कांग्रेसी, दक्षिण-पश्चिम, दिल्ली-रेवाड़ी,
      कालका-शिमला, फ़ज़ल-ए-हुसैन, year ranges 2021-22) — verified
      against the live M03 script, which uses them. Markdown bullet
      markers ("- A. ...") and markdown table rows are stripped /
      skipped first — they are not spoken text. En/em dashes (–, —)
      are NOT in this rule's scope (M23 says hyphen (-)).
  R18 P158 — no real creator names in voiceover: the words 'दादा' /
      'सर' / 'सरकारी' are banned in voiceover tracks, checked with
      Devanagari-LETTER-aware boundaries (so "सरस्वती" and "सरकार"
      pass, "सर।" fails). EXEMPT: the historical title "सर छोटू राम"
      (a name, not an address). Creator names themselves cannot be
      enumerated — the Director checks them.
  R19 P161 — never "उत्तर कमेंट में बताओ" in teaching formats
      (also "लिखो" and the "जवाब" variants). Playlist redirection
      uses only the standard phrasing.
  R20 P163 — no consent/permission announcements: first-person
      announcements ("हमने अनुमति ली", "हमें मंजूरी मिली", "निजी
      अनुमति" ...) in spoken lines FAIL. Only the clear banned
      phrases are checked; anything unclear goes to the Director.
  R21 V5 — old cue "रुको, विरोधाभास" is banned in spoken lines
      (16 Nov appendix, owner order — supersedes benchmark 3's cue).
      Doubt is expressed with a simple question, not this cue.
  R22 V6 — banned English word in voiceover (16 Nov appendix, owner
      order). The word is named ONLY in the owner's 16 Nov 22:12 IST
      WhatsApp message (wamid.HBgMOTE4OTAxMTYwNzQ5...) — it is NOT
      named in any book or list. BANNED_ENGLISH_WORDS is empty until
      the word is named; adding it here activates the check.
  R23 P46 — no series count number + no owner name in the title or
      on screen (standing order). The title line ("Title:" / first
      "#" heading) and THUMBNAIL:/[SCREEN: lines must not contain
      a series-count pattern (भाग N / Part N / Episode N) or the
      owner's name (दादा / अजय / Ajay / शर्मा / Sharma).
  R24 P102 — Devanagari short forms in script text: all short forms
      in Roman letters (GK, HSSC, SSC, SC). Standalone जीके / एचएसएससी /
      एसएससी / एससी / पीवाईक्यू / सीईटी in script text FAILS (mirrors
      P40 in visual-direction-gate, which checks rendered frames).
  R25 P150 — coverage block required: every script file must carry a
      COVERAGE: block listing each source fact and where it appears
      in the script. A fact dropped is a fact lost; a script without
      a coverage list FAILS. The Director verifies the list against
      the topic source list.
  R26 P157 — pace/pause/beat (script-text half): a "Pace:" metadata
      line must be in spec (155–170 wpm, 0.5s pause, 2–4 words/beat);
      on-screen lines (THUMBNAIL: / [SCREEN: ...]) must have at most
      4 words. The audio half (measured wpm/pause) is checked by
      audio_pace_gate.py on the real narration audio.
  R27 P169 — closing lines outside density windows (Director-proposed
      definition, owner confirmation pending): a density window is a
      20-word span with 4+ NEW facts (V11 threshold). The closing
      subscribe-CTA lines must be the final spoken lines, preceded by
      a break (blank line or [BREAK]/[RECAP] stage direction). A CTA
      embedded in content, or fact lines after the closing lines,
      means the closing lines sit inside a density window — FAIL.
  P118 is R8 (thumbnail). P119 (visuals satisfying) and P120 (flag
  unapproved scheduled publishes at once) are not script-text checks;
  they are checklist items in the visual-direction gate and the daily
  publish check respectively (see gate-build README).

Spoken vs internal notes: everything after a READER NOTES or
INTERNAL NOTES heading is internal notes and is SKIPPED for the
spoken-only rules (R4–R7, R9–R11, R17–R24, R26–R27). R1–R3, R8,
R15, R25 run over the whole file.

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
BANNED_HARYANVI = ["सै", "तै", "अर", "कोन्या", "म्हं"]
BANNED_PHRASES = ["जैसा छपा", "जैसी छपी", "PYQ key जैसी छपी",
                  "काल्पनिक कहानी", "जैसा किताब में छपा"]
LEAKED_NOTE = ["शब्द बॉडी में नहीं", "बॉडी में नहीं", "कीं,"]
# R9 (P115) — thinking-time markers in spoken lines.
THINK_MARKERS = ["सोचिए", "सोचो", "सोचकर", "सोच कर", "सोच लें",
                 "सोच लीजिए", "⏸", "▶", "⏯", "उल्टी गिनती",
                 "countdown", "काउंटडाउन", "समय लीजिए", "समय लें",
                 "थोड़ा रुकिए"]
# R10 (P116) — the on-screen options tag is stripped before checking.
ONSCREEN_TAG_RE = re.compile(r"\[स्क्रीन पर विकल्प, बोले नहीं जाएँगे:[^\]]*\]")
OPTION_RUN_RE = re.compile(
    r"\(a\)[^\\n]{0,120}\(b\)[^\\n]{0,120}\(c\)"
    r"|\(क\)[^\\n]{0,120}\(ख\)[^\\n]{0,120}\(ग\)")
# R11 (P117) — strategy-announcement words in spoken lines.
STRATEGY_WORDS = ["रणनीति", "strategy", "स्ट्रैटेजी",
                  "हमारी योजना", "हमारा तरीका"]
# R12 (V10) — 23 districts, never 22.
DISTRICT_22_RE = re.compile(r"22\s*जिल|बाईस\s*जिल")
# R13 (P75) — banned words (authored lines only; PYQ question lines
# are exempt — PYQ wording is never changed, V9).
BANNED_P75 = ["बनाम", "मसौदा"]
PYQ_LINE_RE = re.compile(r"प्रश्न\s*\d+")
# R14 (P23) — moral/value-conclusion markers in spoken lines.
VALUE_MARKERS = ["सिखाता है", "सिखाती है", "सीख मिलती है",
                 "हमें सिखाता", "हमें सिखाती",
                 "सिर्फ एक शहर का नाम नहीं"]
# R15 (P63) — emoji characters anywhere in the file.
EMOJI_RE = re.compile(
    r"[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200d]")
# R16 (PERMANENT FACT FIX) — known-wrong-facts blocklist. Each entry is
# (regex, correction). A match in ANY spoken line FAILS the gate.
# Entries are added by the Director whenever a wrong fact is verified
# (KC book + internet) — the gate then blocks that mistake forever.
WRONG_FACTS = [
    # First non-Congress CM of Haryana is Rao Birender Singh
    # (24 March 1967, Vishal Haryana Party) — NOT Devi Lal (1977,
    # Janata Party) and NOT Bansi Lal (1968, Congress). Owner caught
    # this in M03 Q6/Q7, 3 Dec 2026 11:27 IST.
    (re.compile(r"(देवीलाल|बंसीलाल)[^\n]{0,80}पहले\s*गैर-?कांग्रेसी"),
     "R16 wrong fact: पहले गैर-कांग्रेसी CM राव बीरेंद्र सिंह हैं "
     "(24 मार्च 1967, विशाल हरियाणा पार्टी) — देवीलाल/बंसीलाल नहीं"),
    (re.compile(r"पहले\s*गैर-?कांग्रेसी[^\n]{0,80}(देवीलाल|बंसीलाल)"),
     "R16 wrong fact: पहले गैर-कांग्रेसी CM राव बीरेंद्र सिंह हैं "
     "(24 मार्च 1967, विशाल हरियाणा पार्टी) — देवीलाल/बंसीलाल नहीं"),
    # Hisar is the FIRST civil airport of Haryana, NOT the only one.
    # (Report 993, Order 398/399, 3 Dec 2026: New Indian Express 16 Aug
    # 2018 + Times of India 27 Jul 2021 say "first"; Pinjore + others
    # exist; Ambala civil enclave exists.)
    (re.compile(r"इकलौता[^\n]{0,80}(सिविल|नागरिक)\s*हवाई\s*अड्डा"),
     "R16 wrong fact: हिसार हरियाणा का पहला नागरिक हवाई अड्डा है, "
     "इकलौता नहीं (पिंजौर + अन्य हैं; अंबाला सिविल एन्क्लेव)"),
    (re.compile(r"(सिविल|नागरिक)\s*हवाई\s*अड्डा[^\n]{0,80}इकलौता"),
     "R16 wrong fact: हिसार हरियाणा का पहला नागरिक हवाई अड्डा है, "
     "इकलौता नहीं (पिंजौर + अन्य हैं; अंबाला सिविल एन्क्लेव)"),
    # Karoh peak height is 1,467 m, NOT 1,514 m. (Report 993, Order
    # 398/399, 3 Dec 2026: Wikipedia + HWRA Atlas 2025 + haryana.com
    # say 1,467; KC scripts Set J Q68, M18 Q68, Script 14 print 1,467;
    # only Adda247 says 1,514.)
    (re.compile(r"करोह[^\n]{0,80}1,?514"),
     "R16 wrong fact: करोह की ऊँचाई 1,467 मीटर है, 1,514 नहीं "
     "(Wikipedia + HWRA Atlas 2025 + KC book)"),
    (re.compile(r"1,?514[^\n]{0,80}करोह"),
     "R16 wrong fact: करोह की ऊँचाई 1,467 मीटर है, 1,514 नहीं "
     "(Wikipedia + HWRA Atlas 2025 + KC book)"),
    # Damdama is a reservoir (man-made), NOT a natural lake. (Report
    # 993, Order 398/399, 3 Dec 2026: Wikipedia Damdama Lake, Type:
    # reservoir — British stone/earthen dam, 1947.) Keep "सबसे बड़ी झील".
    (re.compile(r"दमदमा[^\n]{0,60}प्राकृतिक\s*झील"),
     "R16 wrong fact: दमदमा प्राकृतिक झील नहीं है — यह जलाशय है "
     "(1947 बाँध); सिर्फ 'सबसे बड़ी झील' कहें"),
    (re.compile(r"प्राकृतिक\s*झील[^\n]{0,60}दमदमा"),
     "R16 wrong fact: दमदमा प्राकृतिक झील नहीं है — यह जलाशय है "
     "(1947 बाँध); सिर्फ 'सबसे बड़ी झील' कहें"),
    # Tajewala: do NOT call it the first barrage on the Yamuna.
    # (Report 993, Order 398/399, 3 Dec 2026: 1873 confirmed, but no
    # source says "first barrage on the Yamuna"; Wikipedia's Yamuna
    # article carries a conflicting 1832-33 line.) Say "1873 में बना
    # ताजेवाला बैराज".
    (re.compile(r"ताजेवाला[^\n]{0,60}पहला\s*बैराज"),
     "R16 wrong fact: ताजेवाला को 'यमुना पर पहला बैराज' न कहें "
     "(1873 सही है, 'पहला' का कोई स्रोत नहीं); सिर्फ '1873 में बना "
     "ताजेवाला बैराज' कहें"),
    (re.compile(r"पहला\s*बैराज[^\n]{0,60}ताजेवाला"),
     "R16 wrong fact: ताजेवाला को 'यमुना पर पहला बैराज' न कहें "
     "(1873 सही है, 'पहला' का कोई स्रोत नहीं); सिर्फ '1873 में बना "
     "ताजेवाला बैराज' कहें"),
    # Karnal IS a civil aerodrome — do NOT deny it. (Order 399(c),
    # 3 Dec 2026: the Q55 trap "करनाल में फ्लाइंग क्लब है, सिविल
    # हवाई अड्डा नहीं" is wrong.)
    (re.compile(r"करनाल[^\n]{0,80}सिविल हवाई अड्डा नहीं"),
     "R16 wrong fact: करनाल में सिविल एयरोड्रम है — 'सिविल हवाई "
     "अड्डा नहीं' न कहें"),
    (re.compile(r"सिविल हवाई अड्डा नहीं[^\n]{0,80}करनाल"),
     "R16 wrong fact: करनाल में सिविल एयरोड्रम है — 'सिविल हवाई "
     "अड्डा नहीं' न कहें"),
]
# R17 (P147) — hyphen as a separator/dash in TTS scripts. Intra-word
# compound hyphens are allowed (no space on either side). Markdown
# bullets are stripped first; table rows are skipped (not spoken text).
HYPHEN_SEP_RE = re.compile(r"\s-|-\s|--")
BULLET_RE = re.compile(r"^\s*[-*•]\s+")
NUMBERED_RE = re.compile(r"^\s*\d+[.)]\s+")
# R18 (P158) — banned voiceover words. Letter-aware boundaries: a word
# counts only when NOT glued to another Devanagari LETTER (so "सरस्वती",
# "सरकार", "दादाजी" pass, but "सर।" / "सर," / "सर " fail). The danda
# (।) is punctuation, not a letter — hence NOT_DEV would miss "सर।".
DEV_LETTER = r"[\u0900-\u0939\u093e-\u094f\u0958-\u095f\u0962-\u0963\u0972-\u0977]"
NOT_DEV_LETTER = rf"[^{DEV_LETTER[1:-1]}]"
BANNED_VOICEOVER_WORDS = ["दादा", "सर", "सरकारी"]
# Historical title, exempt from R18 (a name, not an address).
SAR_CHHOTU_RAM = ["सर छोटू राम", "सर छोटूराम"]
# R19 (P161) — "उत्तर कमेंट में बताओ" in teaching formats.
COMMENT_ANSWER_PHRASES = ["उत्तर कमेंट में बताओ", "उत्तर कमेंट में लिखो",
                          "जवाब कमेंट में बताओ", "जवाब कमेंट में लिखो"]
# R20 (P163) — first-person consent/permission announcements. Only the
# clear banned phrases; bare "consent"/"अनुमति" alone is NOT checked
# (it can be a legitimate explanation of the word).
CONSENT_PHRASES = ["हमने अनुमति ली", "मैंने अनुमति ली",
                   "हमें अनुमति मिली", "हमने सहमति ली",
                   "हमें मंजूरी मिली", "निजी अनुमति", "निजी सहमति",
                   "निजी मंजूरी", "permission ली", "permission मिली",
                   "consent ली", "consent मिली", "consent लिया",
                   "consent दिया"]
# R21 (V5) — old cue "रुको, विरोधाभास" (16 Nov appendix, owner
# order — supersedes benchmark 3's cue). Doubt is expressed with a
# simple question, not this cue.
OLD_CUE_RE = re.compile(r"रुको[,\s]*विरोधाभास")
# R22 (V6) — banned English word in voiceover. The word is named ONLY
# in the owner's 16 Nov 22:12 IST WhatsApp message; it is NOT named in
# any book or list. Add the word here once it is named — the check
# below then fires on it. Empty until then (no false positives).
BANNED_ENGLISH_WORDS = []
# R23 (P46) — no series count number + no owner name in title/screen.
SERIES_COUNT_RE = re.compile(
    r"(भाग|Part|Episode|एपिसोड|सीरीज़|Series)\s*\d+", re.IGNORECASE)
OWNER_NAME_DEV = ["दादा", "अजय", "शर्मा"]
OWNER_NAME_ROMAN = ["Ajay", "Sharma"]
# R24 (P102) — Devanagari short forms in script text (Roman only).
DEVANAGARI_SHORT_FORMS = ["जीके", "एचएसएससी", "एसएससी", "एससी",
                          "पीवाईक्यू", "सीईटी"]
# R25 (P150) — coverage block required.
COVERAGE_RE = re.compile(r"^\s*(COVERAGE\s*:|##\s*Coverage\b)",
                         re.IGNORECASE | re.MULTILINE)
# R26 (P157) — pace/pause/beat (script-text half).
PACE_LINE_RE = re.compile(r"^\s*pace\s*:", re.IGNORECASE)
PACE_WPM_RE = re.compile(r"(\d+(?:\.\d+)?)\s*wpm", re.IGNORECASE)
PACE_PAUSE_RE = re.compile(r"pause\s*(\d+(?:\.\d+)?)\s*s", re.IGNORECASE)
PACE_BEAT_RE = re.compile(r"(\d+(?:\.\d+)?)\s*words?\s*/\s*beat",
                          re.IGNORECASE)
SCREEN_BRACKET_RE = re.compile(r"\[SCREEN\s*:\s*([^\]]*)\]")
WORD_TOKEN_RE = re.compile(r"[\w\u0900-\u097f]+")
# R27 (P169) — closing lines outside density windows.
CLOSING_CTA_RE = re.compile(r"(सब्सक्राइब करो|subscribe करो)",
                            re.IGNORECASE)
BREAK_STAGE_RE = re.compile(r"^\s*\[\s*(BREAK|RECAP|PAUSE)\b",
                            re.IGNORECASE)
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

    # R9 (P115) — no thinking time before the answer.
    for m in THINK_MARKERS:
        if m in spoken:
            fails.append(f'R9 thinking-time marker (P115): "{m}"')

    # R10 (P116) — no spoken option list (on-screen tag stripped first).
    spoken_no_tag = ONSCREEN_TAG_RE.sub("", spoken)
    for line in spoken_no_tag.split("\n"):
        if OPTION_RUN_RE.search(line):
            fails.append("R10 spoken option list (P116): "
                         "3+ option markers in one line")
            break

    # R11 (P117) — no strategy announcement.
    for w in STRATEGY_WORDS:
        if w in spoken:
            fails.append(f'R11 strategy announcement (P117): "{w}"')

    # R12 (V10) — 23 districts, never 22.
    if DISTRICT_22_RE.search(spoken):
        fails.append('R12 "22 जिले" (V10): Haryana has 23 districts, '
                     'Hansi is the 23rd (22 Dec 2025)')

    # R13 (P75) — banned words in authored spoken lines. The PYQ
    # question text (from "प्रश्न N" up to "उत्तर") is stripped first —
    # PYQ wording is never changed (V9); only authored text is checked.
    def _strip_pyq_question(line):
        m = PYQ_LINE_RE.search(line)
        if not m:
            return line
        u = line.find("उत्तर", m.end())
        return line[:m.start()] + (line[u:] if u >= 0 else "")
    authored_spoken = [_strip_pyq_question(ln)
                       for ln in spoken.split("\n")]
    for w in BANNED_P75:
        if any(w in ln for ln in authored_spoken):
            fails.append(f'R13 banned word (P75): "{w}" (use "और")')

    # R14 (P23) — no moral/value conclusion in study videos.
    for m in VALUE_MARKERS:
        if m in spoken:
            fails.append(f'R14 moral/value conclusion (P23): "{m}"')

    # R15 (P63) — no emoji in text fields (tofu boxes).
    if EMOJI_RE.search(text):
        fails.append("R15 emoji character(s) in text (P63): "
                     "renders as tofu box in captions/cards")

    # R16 (PERMANENT FACT FIX) — known-wrong-facts blocklist. Every
    # verified wrong fact is an entry here; the gate blocks it forever.
    for pat, msg in WRONG_FACTS:
        if pat.search(spoken):
            fails.append(msg)
            break

    # R17 (P147) — no hyphen (-) as a separator/dash in TTS scripts.
    # Markdown bullets ("- A. ...") are stripped first; markdown table
    # rows ("| ... |") are skipped — neither is spoken text.
    for line in spoken.split("\n"):
        stripped = line.strip()
        if not stripped or stripped.startswith("|"):
            continue
        stripped = BULLET_RE.sub("", stripped)
        stripped = NUMBERED_RE.sub("", stripped)
        if stripped.startswith("-") or stripped.endswith("-"):
            fails.append("R17 hyphen at line start/end (P147): "
                         f'"{stripped[:60]}"')
            break
        if HYPHEN_SEP_RE.search(stripped):
            fails.append("R17 separator hyphen (P147): "
                         f'"{stripped[:60]}"')
            break

    # R18 (P158) — no creator names in voiceover: 'दादा' / 'सर' /
    # 'सरकारी' banned in authored spoken lines (PYQ question text
    # exempt, like R13). "सर छोटू राम" is a historical title, exempt.
    for ln in authored_spoken:
        check_ln = ln
        for title in SAR_CHHOTU_RAM:
            check_ln = check_ln.replace(title, "")
        for w in BANNED_VOICEOVER_WORDS:
            pat = re.compile(
                rf"(?:^|{NOT_DEV_LETTER}){re.escape(w)}"
                rf"(?:{NOT_DEV_LETTER}|$)")
            if pat.search(check_ln):
                fails.append(f'R18 banned voiceover word (P158): "{w}"')
                break
        else:
            continue
        break

    # R19 (P161) — never "उत्तर कमेंट में बताओ" in teaching formats.
    for phrase in COMMENT_ANSWER_PHRASES:
        if any(phrase in ln for ln in authored_spoken):
            fails.append(f'R19 "उत्तर कमेंट में बताओ" (P161): "{phrase}"')
            break

    # R20 (P163) — no consent/permission announcements in spoken lines.
    for phrase in CONSENT_PHRASES:
        if any(phrase in ln for ln in authored_spoken):
            fails.append(f'R20 consent/permission announcement (P163): '
                         f'"{phrase}"')
            break

    # R21 (V5) — old cue "रुको, विरोधाभास" is banned in spoken lines.
    if OLD_CUE_RE.search(spoken):
        fails.append('R21 old cue "रुको, विरोधाभास" (V5): superseded '
                     "16 Nov — express doubt with a simple question")

    # R22 (V6) — banned English word in voiceover. The list is empty
    # until the word is named (owner, 16 Nov 22:12 IST WhatsApp) —
    # adding the word here activates the check.
    for w in BANNED_ENGLISH_WORDS:
        if re.search(rf"\b{re.escape(w)}\b", spoken, re.IGNORECASE):
            fails.append(f'R22 banned English word in voiceover (V6): '
                         f'"{w}"')
            break

    # R23 (P46) — no series count number + no owner name in the title
    # or on screen. Title = a "Title:" line or the first "#" heading;
    # screen = THUMBNAIL: lines and [SCREEN: ...] lines.
    title_screen_lines = []
    for ln in spoken.split("\n"):
        s = ln.strip()
        if re.match(r"(?i)^title\s*:", s) or re.match(r"^#\s+\S", s):
            title_screen_lines.append(s)
        elif re.match(r"(?i)^THUMBNAIL\s*:", s):
            title_screen_lines.append(s)
        elif SCREEN_BRACKET_RE.search(ln):
            title_screen_lines.append(ln)
    for ln in title_screen_lines:
        if SERIES_COUNT_RE.search(ln):
            fails.append("R23 series count number in title/screen (P46): "
                         f'"{ln[:60]}"')
            break
    else:
        for ln in title_screen_lines:
            hit = None
            for w in OWNER_NAME_DEV:
                pat = re.compile(
                    rf"(?:^|{NOT_DEV_LETTER}){re.escape(w)}"
                    rf"(?:{NOT_DEV_LETTER}|$)")
                if pat.search(ln):
                    hit = w
                    break
            if not hit:
                for w in OWNER_NAME_ROMAN:
                    if re.search(rf"\b{re.escape(w)}\b", ln,
                                 re.IGNORECASE):
                        hit = w
                        break
            if hit:
                fails.append("R23 owner name in title/screen (P46): "
                             f'"{hit}" in "{ln[:60]}"')
                break

    # R24 (P102) — Devanagari short forms in script text (Roman only).
    for w in DEVANAGARI_SHORT_FORMS:
        pat = re.compile(
            rf"(?:^|{NOT_DEV_LETTER}){re.escape(w)}"
            rf"(?:{NOT_DEV_LETTER}|$)")
        if pat.search(spoken):
            fails.append(f'R24 Devanagari short form in script text '
                         f'(P102): "{w}" (use Roman: GK/HSSC/SSC/SC)')
            break

    # R25 (P150) — coverage block required, for FULL scripts only
    # (a file with a "Title:" line or a "### Q<number>" question
    # block). A fact dropped is a fact lost; a script without a
    # coverage list FAILS. The Director verifies the list against
    # the topic source list. Fragments / single-line test snippets
    # are not scripts and are not required to carry a coverage block.
    # The "### Q" pattern needs a number + a non-word boundary after
    # it, so a take-filename heading like "### q50_ans.wav" (a test
    # note, not a question block) does NOT count as a full script.
    is_full_script = bool(re.search(
        r"^\s*(Title\s*:|###\s*Q\d+(?:\s|$|[-:—]))", text,
        re.MULTILINE | re.IGNORECASE))
    if is_full_script and not COVERAGE_RE.search(text):
        fails.append("R25 no COVERAGE: block (P150): list every source "
                     "fact and where it appears in the script")

    # R26 (P157) — pace/pause/beat (script-text half).
    for ln in spoken.split("\n"):
        if PACE_LINE_RE.match(ln):
            m = PACE_WPM_RE.search(ln)
            if m:
                wpm = float(m.group(1))
                if wpm < 155 or wpm > 170:
                    fails.append(f"R26 pace out of spec (P157): "
                                 f"{wpm:g} wpm (spec 155–170)")
            m = PACE_PAUSE_RE.search(ln)
            if m:
                pause = float(m.group(1))
                if pause < 0.3 or pause > 0.7:
                    fails.append(f"R26 pause out of spec (P157): "
                                 f"{pause:g}s (spec 0.5s on trap)")
            m = PACE_BEAT_RE.search(ln)
            if m:
                beat = float(m.group(1))
                if beat < 2 or beat > 4:
                    fails.append(f"R26 words/beat out of spec (P157): "
                                 f"{beat:g} (spec 2–4)")
            break
    for ln in spoken.split("\n"):
        s = ln.strip()
        contents = []
        if re.match(r"(?i)^THUMBNAIL\s*:", s):
            contents.append(s.split(":", 1)[1])
        for m in SCREEN_BRACKET_RE.finditer(ln):
            contents.append(m.group(1))
        for c in contents:
            n = len(WORD_TOKEN_RE.findall(c))
            if n > 4:
                fails.append("R26 on-screen line over 4 words (P157): "
                             f'"{c.strip()[:60]}" ({n} words)')
                break
        else:
            continue
        break

    # R27 (P169) — closing lines outside density windows (Director-
    # proposed definition, owner confirmation pending): a density
    # window is a 20-word span with 4+ NEW facts (V11 threshold).
    # The closing subscribe-CTA lines must be the final spoken lines,
    # preceded by a break (blank line or [BREAK]/[RECAP] stage
    # direction). A CTA embedded in content means the closing lines
    # sit inside a density window.
    spoken_lines = spoken.split("\n")
    non_empty = [i for i, ln in enumerate(spoken_lines) if ln.strip()]
    cta_lines = [i for i, ln in enumerate(spoken_lines)
                 if CLOSING_CTA_RE.search(ln)]
    if cta_lines:
        last_two = non_empty[-2:] if len(non_empty) >= 2 else non_empty
        for i in cta_lines:
            if i not in last_two:
                fails.append("R27 closing CTA inside content (P169): "
                             "closing lines must be the final spoken "
                             "lines, outside any density window")
                break
        else:
            first_cta = min(cta_lines)
            prev = (spoken_lines[first_cta - 1]
                    if first_cta > 0 else "")
            if (prev.strip() and not BREAK_STAGE_RE.search(prev)
                    and "सार" not in prev and "समापन" not in prev):
                fails.append("R27 closing lines inside a density window "
                             "(P169): no break (blank line / [BREAK] / "
                             "[RECAP]) before the closing lines")

    return fails, words


# Files the gate must NOT treat as scripts (test notes, docs). A real
# script is never named *_TEST.md, README.md or test_*.md, and never
# lives under a test/ or docs/ directory. Skipping them is NOT a
# bypass: the gate still checks every real script file, and a skipped
# file is printed as SKIP (visible in the CI log). (PR #10, 3 Dec 2026:
# the audio pace gate's test note audio_pace_gate_TEST.md was scored as
# a script and failed R8/R17/R25 — a test note is not a script.)
def is_script_file(path):
    name = os.path.basename(path).lower()
    if name.endswith(("_test.md", "_test.txt")):
        return False
    if name in ("readme.md", "readme.txt"):
        return False
    if name.startswith("test_"):
        return False
    parts = [p.lower() for p in os.path.normpath(path).split(os.sep)]
    if any(p in ("test", "tests", "docs") for p in parts):
        return False
    return True


def collect_files(targets):
    """Return (script_files, skipped_test_doc_files)."""
    files = []
    skipped = []
    for t in targets:
        if os.path.isfile(t):
            if is_script_file(t):
                files.append(t)
            else:
                skipped.append(t)
        elif os.path.isdir(t):
            for root, _dirs, names in os.walk(t):
                for n in sorted(names):
                    if n.lower().endswith((".md", ".txt")):
                        p = os.path.join(root, n)
                        if is_script_file(p):
                            files.append(p)
                        else:
                            skipped.append(p)
        else:
            print(f"kc_text_gate: not found: {t}", file=sys.stderr)
            sys.exit(2)
    return files, skipped


def main(argv):
    args = [a for a in argv[1:] if a != "--quiet"]
    quiet = "--quiet" in argv[1:]
    if not args:
        print("usage: kc_text_gate.py <file-or-dir>... [--quiet]",
              file=sys.stderr)
        return 2
    files, skipped = collect_files(args)
    for p in skipped:
        print(f"SKIP {p} (test/doc note — not a script)")
    if not files:
        print("kc_text_gate: no script files found — PASS (nothing to check)")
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
    print(f"kc_text_gate: {len(files) - total_fail}/{len(files)} files pass"
          + (f", {len(skipped)} skipped" if skipped else ""))
    return 1 if total_fail else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
