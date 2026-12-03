#!/usr/bin/env python3
# Visual Direction Gate — voice-text-check.py
# FREE tool: ffmpeg + faster-whisper + Tesseract + PIL/numpy. No paid API, no credits.
#
# What it checks (mechanical — no memory needed):
#   (1) SPOKEN vs SCREEN TEXT — for each sampled second, do the words on screen
#       match what the voice is saying? (P47: graphics match speech at the exact second)
#   (2) FROZEN SCREEN — does the picture stay still while the voice moves on? (P24)
#   (3) P31 — Devanagari digits on screen (years/numbers must be Western digits).
#   (3b) P40 — rendered-text check: no Devanagari short forms
#       (जीके/HSSC etc. must be Roman: GK, HSSC, SSC, SC) and no
#       number-words (11–99) on screen — numbers must be digits.
#   (4) P45 — black background (mean brightness; rough proxy, reported as WARN).
#   (5) VISUAL SYNC per take — does the frame carry the visual type the decision
#       table (visual-type-rules.json) requires for that take? (P47)
#
# FAIL if: mismatch_ratio > 0.30, or any Devanagari digit on screen, or any
# P40 rendered-text violation, or any frozen stretch > 30 s, or stale-take
# fraction > 0.30. (Thresholds justified in README.md.) Exit 0 = PASS, 1 = FAIL.
#
# Usage:
#   ~/vdg-venv/bin/python voice-text-check.py --video V.mp4 --script lines.json \
#       [--timeline takes.txt] [--model small] [--frame-step 5] --out report
# Needs: ffmpeg + tesseract (hin+eng) on PATH; faster-whisper + pillow + numpy
# in the venv. Model downloads once from HuggingFace (free) into ~/.cache.
import argparse, json, math, os, re, subprocess, sys, unicodedata
from pathlib import Path

# ---------------- constants ----------------
DEVANAGARI_DIGITS = set("०१२३४५६७८९")
# Latin <-> Devanagari aliases for the same word (Whisper writes Devanagari,
# screen often writes Latin, and vice versa). Extend per video; the list is
# deliberately small — the metric must catch systematic divergence, not be a
# full transliterator.
ALIASES = {
    "khari": "खरी", "boli": "बोली", "bangaru": "बंगरू", "bangru": "बंगरू",
    "haryanvi": "हरियाणवी", "ahirwati": "अहीरवाटी", "mewati": "मेवाती",
    "bagar": "बागड़", "bagri": "बागड़ी", "braj": "ब्रज", "khadar": "खादर",
    "bangar": "बांगर", "grierson": "ग्रियर्सन", "haryana": "हरियाणा",
    "hindi": "हिन्दी", "urdu": "उर्दू", "punjabi": "पंजाबी",
    "delhi": "दिल्ली", "rohtak": "रोहतक", "hisar": "हिसार",
    "kaithal": "कैथल", "karnal": "करनाल", "sirsa": "सिरसा",
    "fatehabad": "फतेहाबाद", "kurukshetra": "कुरुक्षेत्र",
    "yamunanagar": "यमुनानगर", "panchkula": "पंचकूला",
    "ambala": "अंबाला", "gurugram": "गुरुग्राम", "faridabad": "फरीदाबाद",
}
STOPWORDS = set("""है हैं का की के को से में पर और या तो भी यह वह जो जब तक फिर अब क्या कौन कब कहाँ किस कैसे क्यों नहीं एक दो तीन ही था थी थे होगा होगी होंगे रहा रही रहे गया गई गए कर करता करती करते लिए पास बाद पहले अपने इसका उसकी उनके जिन उन इस उस वे हम तुम आप मैं ने नही भीतर बाहर बहुत कम ज्यादा फिर भी अगर तो ही""".split())
STOPWORDS |= set("the a an and or of to in on for is are was were be been it its this that with as at by from".split())

# decision procedure (mirrors visual-type-rules.json; priority order matters)
QUESTION_WORDS = ["?", "कौन", "कब", "कहाँ", "किस", "क्या", "कैसे", "क्यों", "प्रश्न"]
PLACE_WORDS = ["जिला", "राज्य", "सीमा", "नदी", "शहर", "मंडल", "गाँव", "स्थित", "पड़ोसी",
               "रोहतक", "हिसार", "कैथल", "करनाल", "सिरसा", "फतेहाबाद", "कुरुक्षेत्र",
               "यमुनानगर", "पंचकूला", "अंबाला", "गुरुग्राम", "फरीदाबाद", "दिल्ली",
               "हरियाणा", "पंजाब", "राजस्थान", "उत्तर प्रदेश", "हिमाचल", "उत्तराखंड"]
PERSON_WORDS = ["मुख्यमंत्री", "राज्यपाल", "कवि", "राजा", "नेता", "मंत्री", "लेखक",
                "बंसीलाल", "देवीलाल", "खट्टर", "धर्मवीर", "चक्रवर्ती", "शर्मा"]
STORY_WORDS = ["कहानी", "कहा जाता है", "लोककथा", "दिलचस्प", "सुनिए"]
PROCESS_WORDS = ["प्रक्रिया", "कैसे", "कारण", "चरण", "बनता", "बनती"]
COMPARE_WORDS = ["बनाम", "तुलना", "अधिक", "कम", "ज्यादा", "दोगुना", "आधा"]
YEAR_RE = re.compile(r"[12][0-9]{3}")
NUM_RE = re.compile(r"[0-9]+(?:\.[0-9]+)?\s*%?")
# P31: only a token made ENTIRELY of >=2 Devanagari digits counts.
# Mixed tokens like "20०००" are Tesseract noise (Latin digits misread as
# Devanagari zeros), not real on-screen text — a real year/count is pure.
DEV_PURE_RE = re.compile(r"^[०-९]{2,}$")
# P40 — rendered text must use Roman short forms and digit numbers.
# Devanagari short forms (spoken form "जीके" is fine in voice, never on screen).
P40_SHORT_FORMS = {"जीके", "एचएसएससी", "एसएससी", "एससी", "पीवाईक्यू", "सीईटी"}
# Hindi number-words 11–99: on screen they must be digits (e.g. "54", never "चौवन").
P40_NUMBER_WORDS = {
    "ग्यारह", "बारह", "तेरह", "चौदह", "पंद्रह", "सोलह", "सत्रह", "अठारह",
    "उन्नीस", "बीस", "इक्कीस", "बाईस", "तेईस", "चौबीस", "पच्चीस", "छब्बीस",
    "सत्ताईस", "अट्ठाईस", "उनतीस", "तीस", "इकतीस", "बत्तीस", "तैंतीस",
    "चौंतीस", "पैंतीस", "छत्तीस", "सैंतीस", "अड़तीस", "उनतालीस", "चालीस",
    "इकतालीस", "बयालीस", "तैंतालीस", "चौवालीस", "पैंतालीस", "छियालीस",
    "सैंतालीस", "अड़तालीस", "उनचास", "पचास", "इक्यावन", "बावन", "तिरपन",
    "चौवन", "पचपन", "छप्पन", "सत्तावन", "अट्ठावन", "उनसठ", "साठ", "इकसठ",
    "बासठ", "तिरसठ", "चौंसठ", "पैंसठ", "छियासठ", "सड़सठ", "अड़सठ",
    "उनहत्तर", "सत्तर", "इकहत्तर", "बहत्तर", "तिहत्तर", "चौहत्तर", "पचहत्तर",
    "छिहत्तर", "सतहत्तर", "अठहत्तर", "उनासी", "अस्सी", "इक्यासी", "बयासी",
    "तिरासी", "चौरासी", "पचासी", "छियासी", "सत्तासी", "अट्ठासी", "नवासी",
    "नब्बे", "इक्यानवे", "बानवे", "तिरानवे", "चौरानवे", "पचानवे", "छियानवे",
    "सत्तानवे", "अट्ठानवे", "निन्यानवे",
}


def required_visual_type(text):
    """Decision procedure from visual-type-rules.json (first match wins)."""
    t = text
    if any(w in t for w in QUESTION_WORDS):
        return "question-card"
    if YEAR_RE.search(t):
        return "timeline"
    if any(w in t for w in PLACE_WORDS):
        return "map"
    nums = NUM_RE.findall(t)
    if any(w in t for w in COMPARE_WORDS) and len(nums) >= 2:
        return "comparison-bar"
    if "%" in t or "प्रतिशत" in t or len(nums) >= 1 and any(c.isdigit() for c in t):
        return "board-card"
    if any(w in t for w in PERSON_WORDS):
        return "portrait-illustration"
    if any(w in t for w in STORY_WORDS):
        return "cartoon-anime"
    if any(w in t for w in PROCESS_WORDS):
        return "diagram"
    return "text-card"


# ---------------- text helpers ----------------
def norm_token(tok):
    tok = tok.strip().strip(".,;:!?\"'()[]{}<>|/\\-_=+*#@~`“”‘’—–…।")
    if len(tok) < 2:
        return ""
    return tok.lower()


# Whisper base sometimes renders Hindi words in Urdu (Arabic) script even with
# language="hi" — those tokens can never match Devanagari/Latin screen text,
# so they are dropped here (they only dilute the coverage metric).
ARABIC_RE = re.compile(r"[\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff]")


def tokens(text):
    out = set()
    for raw in re.split(r"\s+", text or ""):
        if ARABIC_RE.search(raw):
            continue
        t = norm_token(raw)
        if not t or t in STOPWORDS:
            continue
        out.add(t)
        # alias bridge: Latin word also counts as its Devanagari form and back
        if t in ALIASES:
            out.add(ALIASES[t])
        for lat, dev in ALIASES.items():
            if t == dev:
                out.add(lat)
    return out


def run(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode != 0:
        raise RuntimeError(f"command failed: {' '.join(cmd)}\n{r.stderr[:800]}")
    return r.stdout


# ---------------- pipeline steps ----------------
def probe_duration(video):
    out = run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
               "-of", "default=noprint_wrappers=1:nokey=1", str(video)])
    return float(out.strip())


def extract_audio(video, wav):
    run(["ffmpeg", "-y", "-v", "error", "-i", str(video), "-vn",
         "-ac", "1", "-ar", "16000", str(wav)])


def transcribe(wav, model_name):
    # NOTE: faster-whisper 1.2.1 + av 19 is broken (av.open() dropped the
    # metadata_errors kwarg faster-whisper passes; old av has no py3.12 wheel).
    # Workaround: decode the 16 kHz mono WAV ourselves (stdlib wave + numpy)
    # and pass a float32 array — faster-whisper then never touches av.
    import wave
    import numpy as np
    from faster_whisper import WhisperModel
    with wave.open(str(wav), "rb") as wf:
        assert wf.getnchannels() == 1 and wf.getframerate() == 16000, \
            f"expected 16k mono wav, got {wf.getnchannels()}ch {wf.getframerate()}Hz"
        pcm = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16)
    audio = pcm.astype(np.float32) / 32768.0
    model = WhisperModel(model_name, device="cpu", compute_type="int8")
    segments, _info = model.transcribe(audio, language="hi",
                                       word_timestamps=True, vad_filter=True)
    segs, words = [], []
    for s in segments:
        segs.append({"start": s.start, "end": s.end, "text": s.text.strip()})
        for w in (s.words or []):
            words.append({"word": w.word.strip(), "start": w.start, "end": w.end})
    return segs, words


def load_script(path):
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    if isinstance(data, dict):
        data = data.get("takes") or data.get("lines") or data.get("items") or []
    takes = []
    for it in data:
        if isinstance(it, dict) and "text" in it:
            takes.append({"id": str(it.get("id", "")), "text": it["text"]})
    return takes


def load_timeline(path):
    tl = {}
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        m = re.match(r"(\S+)\.wav\s+start=\s*([0-9.]+)\s+dur=\s*([0-9.]+)\s+end=\s*([0-9.]+)", line)
        if m:
            tl[m.group(1)] = {"start": float(m.group(2)), "end": float(m.group(4))}
    return tl


def extract_frames(video, frames_dir, fps=1, width=1280):
    frames_dir.mkdir(parents=True, exist_ok=True)
    run(["ffmpeg", "-y", "-v", "error", "-i", str(video), "-vf",
         f"fps={fps},scale={width}:-1", str(frames_dir / "f_%05d.png")])
    return sorted(p for p in frames_dir.glob("f_*.png")
                  if re.match(r"f_\d{5}\.png$", p.name))


def frame_stats(png_path):
    """Mean brightness (0-255) + small grayscale array for pixel diff."""
    import numpy as np
    from PIL import Image
    img = Image.open(png_path).convert("L")
    small = np.asarray(img.resize((160, 90)), dtype=np.float32)
    return float(np.asarray(img).mean()), small


def ocr_words_tsv(png_path, psm="6"):
    """Tesseract TSV output: [(word, conf)] for word-level rows.
    A per-call timeout (90 s) stops one pathological frame hanging the gate."""
    try:
        out = run(["tesseract", str(png_path), "stdout", "-l", "hin+eng",
                   "--psm", psm, "tsv"], timeout=90)
    except subprocess.TimeoutExpired:
        return []
    lines = out.splitlines()
    if not lines:
        return []
    header = lines[0].split("\t")
    try:
        ti = header.index("text")
        ci = header.index("conf")
    except ValueError:
        return []
    words = []
    for line in lines[1:]:
        parts = line.split("\t")
        if len(parts) <= max(ti, ci):
            continue
        w = parts[ti].strip()
        if not w:
            continue
        try:
            conf = float(parts[ci])
        except ValueError:
            conf = -1.0
        words.append((w, conf))
    return words


def ocr_frame(png_path):
    """OCR the full frame AND the bottom strip (caption bar) upscaled 2x.
    The caption is where synced text usually lives (standard template puts the
    caption at the bottom); Tesseract misses small caption text on the full
    frame but reads the upscaled strip cleanly.
    The full frame is downscaled to 1280 px wide first: a dense 1920x1080
    frame takes ~60 s in Tesseract, ~3 s at 1280w, with the same words.
    Returns (tokens, p31_tokens):
    - tokens: words with conf >= 30 (drops low-confidence junk).
    - p31_tokens: pure Devanagari-digit tokens (len>=2) with conf >= 60 in
      BOTH psm 6 and psm 11. A real on-screen number reads ~97 in both
      (positive control); Tesseract's misreads of Western digits or picture
      texture appear in one mode only (Boli '७३': 74.9 in psm 6, absent in
      psm 11). The psm 11 pass runs only on frames with a psm 6 candidate."""
    from PIL import Image
    img = Image.open(png_path)
    w, h = img.size
    full_src = png_path
    small_path = None
    if w > 1280:
        small = img.resize((1280, int(h * 1280 / w)))
        small_path = str(png_path) + ".small.png"
        small.save(small_path)
        full_src = small_path
    full_words = ocr_words_tsv(full_src)
    cand = {w2 for w2, conf in full_words
            if conf >= 60 and DEV_PURE_RE.match(w2.strip(".,;:!?\"'()[]{}।"))}
    p31 = []
    if cand:
        words11 = ocr_words_tsv(full_src, psm="11")
        ok11 = {w2 for w2, conf in words11
                if conf >= 60 and DEV_PURE_RE.match(w2.strip(".,;:!?\"'()[]{}।"))}
        p31 = sorted(cand & ok11)
    if small_path:
        try:
            os.remove(small_path)
        except OSError:
            pass
    try:
        strip = img.crop((0, int(h * 0.80), w, h))
        strip = strip.resize((strip.width * 2, strip.height * 2))
        tmp = str(png_path) + ".strip.png"
        strip.save(tmp)
        strip_words = ocr_words_tsv(tmp)
        os.remove(tmp)
    except Exception:
        strip_words = []
    toks = set()
    for w2, conf in full_words + strip_words:
        if conf >= 30:
            toks |= tokens(w2)
    return toks, p31

# ---------------- comparison ----------------
def compare_samples(words, ocr_by_sec, duration, step, takes=None, timeline=None):
    """Per sampled second: spoken window (+/-3 s) vs screen OCR tokens.
    Spoken side = Whisper words UNION the script take active at that second
    (the script is exact; Whisper mis-hears Hindi words, e.g. 'बाशा' for 'भाषा',
    so Whisper alone would fake mismatches). Synced if the screen has no
    readable text (judged by the frozen check instead) or either coverage
    direction is >= 0.25."""
    import bisect
    starts = [w["start"] for w in words]
    take_by_sec = {}
    if takes and timeline:
        by_id = {t["id"]: t["text"] for t in takes}
        for tid, span in timeline.items():
            if tid in by_id:
                for s in range(int(span["start"]), int(span["end"]) + 1):
                    take_by_sec[s] = tokens(by_id[tid])
    samples = []
    t = 0.0
    while t < duration:
        sec = int(round(t))
        lo = bisect.bisect_left(starts, t - 3.0)
        hi = bisect.bisect_right(starts, t + 3.0)
        spoken = tokens(" ".join(w["word"] for w in words[lo:hi]))
        spoken |= take_by_sec.get(sec, set())
        screen = ocr_by_sec.get(sec, set())
        if len(screen) < 3:
            samples.append({"t": sec, "status": "no-text",
                            "screen_words": sorted(screen)[:12]})
        else:
            inter = spoken & screen
            screen_cov = len(inter) / len(screen) if screen else 0.0
            spoken_cov = len(inter) / len(spoken) if spoken else 0.0
            ok = max(screen_cov, spoken_cov) >= 0.25
            samples.append({"t": sec, "status": "sync" if ok else "mismatch",
                            "screen_cov": round(screen_cov, 2),
                            "spoken_cov": round(spoken_cov, 2),
                            "screen_words": sorted(screen)[:12],
                            "spoken_words": sorted(spoken)[:12]})
        t += step
    return samples


def frozen_stretches(diffs, fps=1, thresh=2.0):
    """diffs[i] = mean abs pixel diff between frame i and i+1 (1 s apart).
    Returns list of (start_s, end_s, length_s) where the picture barely moved."""
    stretches, start = [], None
    for i, d in enumerate(diffs):
        if d < thresh:
            if start is None:
                start = i
        else:
            if start is not None:
                stretches.append((start, i + 1, i + 1 - start))
                start = None
    if start is not None:
        stretches.append((start, len(diffs) + 1, len(diffs) + 1 - start))
    return stretches


def per_take_sync(takes, timeline, ocr_by_sec, diffs, frozen_set):
    """For each take: required visual type (decision table) + evidence in frames.
    SYNCED = a keyword/number/year from the take text is readable on screen
    inside the take. STALE = the picture did not move at all during the take
    and no keyword matched. PARTIAL = picture moved but no keyword matched
    (could be a pure visual like a map with unreadable labels — needs an eye)."""
    out = []
    for take in takes:
        tid = take["id"]
        if tid not in timeline:
            continue
        st, en = timeline[tid]["start"], timeline[tid]["end"]
        req = required_visual_type(take["text"])
        # takes outside the video range cannot be judged — UNVERIFIED, never STALE
        # (an empty overlap range would make all() vacuously True: the old bug).
        lo_i, hi_i = max(0, int(st)), min(int(en), len(diffs))
        if lo_i >= hi_i and not (0 <= int(st) < len(diffs)):
            out.append({"id": tid, "start": st, "end": en, "required": req,
                        "verdict": "UNVERIFIED", "matched": [], "ocr_seen": False,
                        "moved": False, "text": take["text"][:80]})
            continue
        take_toks = tokens(take["text"])
        years = set(YEAR_RE.findall(take["text"]))
        nums = set(NUM_RE.findall(take["text"]))
        matched, ocr_seen = [], False
        for sec in range(int(st), min(int(en) + 1, max(ocr_by_sec) + 1 if ocr_by_sec else 0)):
            if sec in ocr_by_sec and ocr_by_sec[sec]:
                ocr_seen = True
                inter = take_toks & ocr_by_sec[sec]
                if inter:
                    matched.extend(sorted(inter))
                for y in years:
                    if y in ocr_by_sec[sec] or any(y in w for w in ocr_by_sec[sec]):
                        matched.append(f"year:{y}")
                for n in nums:
                    if n.strip() in ocr_by_sec[sec]:
                        matched.append(f"num:{n.strip()}")
        moved = any(diffs[i] >= 2.0 for i in range(lo_i, hi_i))
        whole_frozen = all(diffs[i] < 2.0 for i in range(lo_i, hi_i))
        if matched:
            verdict = "SYNCED"
        elif whole_frozen and len(diffs) > 0:
            verdict = "STALE"
        elif moved:
            verdict = "PARTIAL"
        else:
            verdict = "UNVERIFIED"
        out.append({"id": tid, "start": st, "end": en, "required": req,
                    "verdict": verdict, "matched": sorted(set(matched))[:8],
                    "ocr_seen": ocr_seen, "moved": moved,
                    "text": take["text"][:80]})
    return out


# ---------------- main ----------------
def main():
    ap = argparse.ArgumentParser(description="Visual Direction Gate — voice vs screen text check (FREE)")
    ap.add_argument("--video", required=True)
    ap.add_argument("--script", required=True, help="JSON list of {id, text} takes")
    ap.add_argument("--timeline", default=None, help="take timeline file (id.wav start=.. dur=.. end=..)")
    ap.add_argument("--model", default="base",
                    help="Whisper model: tiny/base/small/medium (default base: "
                         "small is ~3x slower on this VM and the script-token union "
                         "removes transcription-noise sensitivity; use small for short "
                         "spot-checks)")
    ap.add_argument("--frame-step", type=float, default=5.0, help="OCR every N seconds")
    ap.add_argument("--workdir", default=None)
    ap.add_argument("--out", required=True, help="report prefix (writes .json + .md)")
    a = ap.parse_args()

    import numpy as np
    video, script = Path(a.video), Path(a.script)
    workdir = Path(a.workdir) if a.workdir else Path(a.out).parent / (Path(a.out).name + "-work")
    frames_dir = workdir / "frames"
    workdir.mkdir(parents=True, exist_ok=True)

    duration = probe_duration(video)
    print(f"[1/6] video {duration:.1f} s", flush=True)
    wav = workdir / "audio-16k.wav"
    # Resume support: a VM restart mid-run reuses the wav, the Whisper words,
    # the extracted frames and the per-second OCR cache instead of redoing them.
    words_cache = workdir / "words-cache.json"
    if not wav.exists():
        extract_audio(video, wav)
    if words_cache.exists():
        print("[2/6] transcribing — reusing cached Whisper words", flush=True)
        cached = json.load(open(words_cache))
        segs, words = cached["segments"], cached["words"]
    else:
        print("[2/6] transcribing (faster-whisper, Hindi, word timestamps)...", flush=True)
        segs, words = transcribe(wav, a.model)
        json.dump({"segments": segs, "words": words}, open(words_cache, "w"))
    print(f"      {len(segs)} segments, {len(words)} words", flush=True)
    takes = load_script(script)
    timeline = load_timeline(a.timeline) if a.timeline else {}
    print(f"[3/6] script {len(takes)} takes; timeline {len(timeline)} takes", flush=True)

    print("[4/6] extracting frames (1 fps)...", flush=True)
    existing = ([p for p in frames_dir.glob("f_*.png")
                 if re.match(r"f_\d{5}\.png$", p.name)] if frames_dir.exists() else [])
    existing = sorted(existing)
    if len(existing) >= int(duration):
        frames = existing
        print(f"      reusing {len(frames)} frames", flush=True)
    else:
        frames = extract_frames(video, frames_dir)
    print(f"      {len(frames)} frames", flush=True)

    print("[5/6] pixel diff + brightness (frozen-screen check)...", flush=True)
    diffs, brightness, frozen_set = [], [], set()
    prev = None
    for i, f in enumerate(frames):
        mean_b, small = frame_stats(f)
        brightness.append(mean_b)
        if prev is not None:
            d = float(np.abs(small - prev).mean())
            diffs.append(d)
            if d < 2.0:
                frozen_set.add(i - 1)
        prev = small
    stretches = frozen_stretches(diffs)
    long_frozen = [s for s in stretches if s[2] > 30]

    print(f"[6/6] OCR every {a.frame_step:g} s (Tesseract hin+eng)...", flush=True)
    cache_path = workdir / "ocr-cache.json"
    ocr_cache = {}
    if cache_path.exists():
        try:
            ocr_cache = json.load(open(cache_path))
            print(f"      OCR cache: {len(ocr_cache)} seconds already done", flush=True)
        except Exception:
            ocr_cache = {}
    ocr_by_sec, p31_hits, p40_hits = {}, [], []
    for i, f in enumerate(frames):
        sec = i  # fps=1, frame i = second i
        if sec % int(a.frame_step) != 0:
            continue
        key = str(sec)
        if key in ocr_cache:
            toks = set(ocr_cache[key]["tokens"])
            p31_toks = ocr_cache[key]["p31"]
        else:
            toks, p31_toks = ocr_frame(f)
            ocr_cache[key] = {"tokens": sorted(toks), "p31": p31_toks}
            json.dump(ocr_cache, open(cache_path, "w"))
        ocr_by_sec[sec] = toks
        if p31_toks:
            p31_hits.append({"t": sec, "devanagari_numbers": p31_toks[:6],
                             "text": " / ".join(sorted(toks))[:120]})
        # P40: Devanagari short forms + number-words on screen.
        p40_found = sorted((toks & P40_SHORT_FORMS) | (toks & P40_NUMBER_WORDS))
        if p40_found:
            p40_hits.append({"t": sec, "violations": p40_found[:6],
                             "text": " / ".join(sorted(toks))[:120]})

    samples = compare_samples(words, ocr_by_sec, duration, a.frame_step, takes, timeline)
    with_text = [s for s in samples if s["status"] in ("sync", "mismatch")]
    mism = [s for s in samples if s["status"] == "mismatch"]
    mismatch_ratio = len(mism) / len(with_text) if with_text else 0.0
    dark_frac = sum(1 for b in brightness if b < 60) / len(brightness) if brightness else 0.0
    take_rows = per_take_sync(takes, timeline, ocr_by_sec, diffs, frozen_set) if timeline else []
    stale_takes = [r for r in take_rows if r["verdict"] == "STALE"]
    stale_frac = len(stale_takes) / len(take_rows) if take_rows else 0.0

    fails = []
    if mismatch_ratio > 0.30:
        fails.append(f"voice-vs-screen mismatch {mismatch_ratio:.0%} > 30%")
    if p31_hits:
        fails.append(f"Devanagari digits on screen at {len(p31_hits)} sampled seconds (P31)")
    if p40_hits:
        fails.append(f"P40 rendered-text violation at {len(p40_hits)} sampled seconds "
                     f"(Devanagari short form / number-word on screen)")
    if long_frozen:
        fails.append(f"frozen screen {len(long_frozen)} stretch(es) > 30 s (P24), longest {max(s[2] for s in long_frozen)} s")
    if stale_frac > 0.30:
        fails.append(f"stale takes {stale_frac:.0%} > 30% (P47)")
    verdict = "FAIL" if fails else "PASS"
    warns = []
    if dark_frac < 0.5:
        warns.append(f"black-background proxy: only {dark_frac:.0%} frames dark (P45, rough proxy — eye-check)")

    report = {
        "tool": "visual-direction-gate/voice-text-check.py", "version": "1.0",
        "video": str(video), "duration_s": round(duration, 2),
        "script": str(script), "takes": len(takes), "model": a.model,
        "frame_step_s": a.frame_step,
        "verdict": verdict, "fails": fails, "warns": warns,
        "mismatch": {"sampled_with_text": len(with_text), "mismatched": len(mism),
                     "ratio": round(mismatch_ratio, 3),
                     "worst_seconds": [s["t"] for s in mism[:20]]},
        "frozen": {"stretches_over_30s": [[s[0], s[1], s[2]] for s in long_frozen],
                   "all_stretches": [[s[0], s[1], s[2]] for s in stretches if s[2] >= 5]},
        "p31_devanagari_digits": p31_hits,
        "p40_rendered_text": p40_hits,
        "p45_dark_frame_fraction": round(dark_frac, 3),
        "takes": {"checked": len(take_rows),
                  "synced": sum(1 for r in take_rows if r["verdict"] == "SYNCED"),
                  "partial": sum(1 for r in take_rows if r["verdict"] == "PARTIAL"),
                  "stale": len(stale_takes),
                  "unverified": sum(1 for r in take_rows if r["verdict"] == "UNVERIFIED"),
                  "stale_fraction": round(stale_frac, 3),
                  "rows": take_rows},
        "samples": samples,
    }
    out_json = Path(a.out + ".json")
    out_json.write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")

    def fmt_t(s):
        return f"{int(s // 60):02d}:{int(s % 60):02d}"

    md = []
    md.append(f"# Visual Direction Gate — रिपोर्ट\n")
    md.append(f"**वीडियो:** `{video}` ({duration:.1f} s) | **स्क्रिप्ट:** `{script}` ({len(takes)} takes) | **मॉडल:** Whisper {a.model} + Tesseract hin+eng\n")
    md.append(f"## नतीजा: {verdict}\n")
    if fails:
        md.append("**FAIL की वजह:**\n" + "".join(f"- {f}\n" for f in fails))
    else:
        md.append("कोई FAIL condition नहीं मिली।\n")
    if warns:
        md.append("**चेतावनी (WARN, आँख से भी देखो):**\n" + "".join(f"- {w}\n" for w in warns))
    md.append(f"\n## 1. आवाज़ vs स्क्रीन पाठ (P47)\n")
    md.append(f"- Sampled seconds (पाठ वाली): {len(with_text)} | Mismatch: {len(mism)} | **Mismatch ratio: {mismatch_ratio:.0%}** (FAIL अगर > 30%)\n")
    if mism:
        md.append("- Mismatch seconds (पहले 20): " + ", ".join(fmt_t(s["t"]) for s in mism[:20]) + "\n")
        md.append("- उदाहरण (पहले 3 mismatch):\n")
        for s in mism[:3]:
            md.append(f"  - {fmt_t(s['t'])}: screen=[{', '.join(s['screen_words'])}] | spoken=[{', '.join(s['spoken_words'])}] (screen_cov {s['screen_cov']}, spoken_cov {s['spoken_cov']})\n")
    md.append(f"\n## 2. रुकी हुई स्क्रीन — Frozen (P24)\n")
    md.append(f"- 30 s से लंबे frozen stretch: {len(long_frozen)} (सबसे लंबा: {max((s[2] for s in long_frozen), default=0)} s)\n")
    for s in long_frozen[:10]:
        md.append(f"  - {fmt_t(s[0])} – {fmt_t(s[1])} ({s[2]} s रुकी हुई)\n")
    md.append(f"\n## 3. देवनागरी अंक — P31\n")
    md.append(f"- मिले: {len(p31_hits)} sampled seconds पर\n")
    for h in p31_hits[:5]:
        md.append(f"  - {fmt_t(h['t'])}: देवनागरी अंक {h['devanagari_numbers']} — {h['text']}\n")
    md.append(f"\n## 3b. Rendered-text जाँच — P40\n")
    md.append(f"- मिले: {len(p40_hits)} sampled seconds पर (देवनागरी short form / संख्या-शब्द on screen)\n")
    for h in p40_hits[:5]:
        md.append(f"  - {fmt_t(h['t'])}: {h['violations']} — {h['text']}\n")
    md.append(f"\n## 4. Black background — P45 (rough proxy)\n")
    md.append(f"- Dark frames (<60 brightness): {dark_frac:.0%}\n")
    md.append(f"\n## 5. हर take का visual sync (P47)\n")
    md.append(f"- Checked: {len(take_rows)} | SYNCED: {report['takes']['synced']} | PARTIAL: {report['takes']['partial']} | STALE: {len(stale_takes)} | UNVERIFIED: {report['takes']['unverified']}\n")
    for r in take_rows:
        if r["verdict"] in ("STALE", "UNVERIFIED"):
            md.append(f"  - {r['id']} [{fmt_t(r['start'])}–{fmt_t(r['end'])}] {r['verdict']} (चाहिए: {r['required']}) — {r['text']}\n")
    md.append("\n---\nपूरी detail JSON में है। PASS का मतलब: यह gate पास हुआ — आँख से final review (P51) फिर भी ज़रूरी है।\n")
    Path(a.out + ".md").write_text("".join(md), encoding="utf-8")

    print(f"\nVERDICT: {verdict}")
    for f in fails:
        print("  FAIL:", f)
    for w in warns:
        print("  WARN:", w)
    print(f"  mismatch ratio: {mismatch_ratio:.0%} ({len(mism)}/{len(with_text)})")
    print(f"  frozen >30s: {len(long_frozen)} | P31 hits: {len(p31_hits)} | P40 hits: {len(p40_hits)} | stale takes: {len(stale_takes)}/{len(take_rows)}")
    print(f"  reports: {a.out}.json, {a.out}.md")
    return 0 if verdict == "PASS" else 1


if __name__ == "__main__":
    sys.exit(main())
