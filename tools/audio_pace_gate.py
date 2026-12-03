#!/usr/bin/env python3
"""audio_pace_gate.py — P157 (PACE + PAUSE + BEAT) audio gate, v1.

Covers the AUDIO part of P157 only (pace + pause):
  - Speaking pace 155-170 words/min.
  - 0.5s pause after each trap line (tolerance 0.3-0.8s), when --script is given.
NOT covered in v1: Voice-2 max 1 per 3 min and 0.5s silence before a pitch
switch (those need speaker/pitch analysis); on-screen 2-4 words/beat is
handled in the text gate (kc_text_gate.py), not here.

How it works:
  - Decodes the wav with soundfile (PyAV is broken in this environment),
    resamples to 16 kHz, and transcribes with faster-whisper ("small" model,
    Hindi) from the ASR venv ~/workspace/.venv-asr.
  - Pace = transcribed words / audio duration in minutes. PASS 155-170.
  - Pauses = silence gaps in the waveform (energy threshold on 10 ms frames).
  - Trap check (only with --script): the script's trap lines (lines holding
    the word "trap" or "जाल") are located in the transcription by fuzzy
    word matching; a silence gap of 0.3-0.8s must start within 0.5s after
    the trap phrase ends. If no trap pause is found, FAIL names the trap line.

Usage:
  audio_pace_gate.py <wav> [--script <script.md>] [--model small]

Exit: 0 = PASS, 1 = FAIL (or transcription error — never a fake pass),
      2 = usage error. No args prints usage and exits 2.
"""

import os
import re
import sys

VENV_PY = "/home/hatch/workspace/.venv-asr/bin/python"
MODEL_DEFAULT = "small"

# P157 audio limits.
WPM_MIN = 155
WPM_MAX = 170
TRAP_PAUSE_MIN = 0.3   # seconds (target 0.5s, tolerance)
TRAP_PAUSE_MAX = 0.8
TRAP_PAUSE_START_WITHIN = 0.5  # pause must start within this long after trap
PAUSE_MIN_REPORT = 0.2  # only report gaps at least this long


def _ensure_venv():
    """Re-exec under the ASR venv python if the ASR libs are not importable."""
    try:
        import faster_whisper  # noqa: F401
        import soundfile  # noqa: F401
        import numpy  # noqa: F401
        return
    except ImportError:
        pass
    if os.environ.get("AUDIO_PACE_GATE_VENV") == "1":
        print("ERROR: faster-whisper / soundfile / numpy not importable even "
              "under the ASR venv python.", file=sys.stderr)
        print("Run with: %s audio_pace_gate.py <wav>" % VENV_PY, file=sys.stderr)
        sys.exit(2)
    if os.path.exists(VENV_PY):
        env = dict(os.environ)
        env["AUDIO_PACE_GATE_VENV"] = "1"
        os.execve(VENV_PY, [VENV_PY] + sys.argv, env)
    print("ERROR: faster-whisper / soundfile / numpy not importable.", file=sys.stderr)
    print("Run with: %s audio_pace_gate.py <wav>" % VENV_PY, file=sys.stderr)
    sys.exit(2)


_ensure_venv()

import numpy as np
import soundfile as sf
from faster_whisper import WhisperModel


def usage():
    print("Usage: audio_pace_gate.py <wav> [--script <script.md>] "
          "[--model small]")
    print("  P157 audio gate: pace 155-170 wpm; 0.5s pause after each trap "
          "line (needs --script).")
    print("  Exit: 0 = PASS, 1 = FAIL, 2 = usage error.")


def load_wav(path):
    """Decode a wav to mono float32 + sample rate (soundfile, not PyAV)."""
    data, sr = sf.read(path, dtype="float32")
    if data.ndim > 1:
        data = data.mean(axis=1)
    return np.ascontiguousarray(data), sr


def resample_to_16k(data, sr):
    """Linear-interpolation resample to 16 kHz (faster-whisper wants 16k)."""
    if sr == 16000:
        return data
    n_out = int(round(len(data) * 16000 / sr))
    x_old = np.arange(len(data))
    x_new = np.linspace(0, len(data) - 1, n_out)
    return np.interp(x_new, x_old, data).astype(np.float32)


def find_pauses(data, sr):
    """Silence gaps in the waveform. Returns [(start_s, length_s), ...]."""
    frame = max(1, int(round(sr * 0.01)))  # 10 ms frames
    n_frames = len(data) // frame
    if n_frames == 0:
        return []
    frames = data[:n_frames * frame].reshape(n_frames, frame)
    rms = np.sqrt(np.mean(frames ** 2, axis=1))
    speech = np.percentile(rms, 95)
    if speech <= 0:
        return [(0.0, len(data) / sr)]
    thresh = 0.02 * speech  # -34 dB below speech level
    below = rms < thresh
    # Runs of below-threshold frames, min 0.15s, merge gaps < 0.05s apart.
    min_len = max(1, int(round(0.15 / 0.01)))
    merge_gap = max(1, int(round(0.05 / 0.01)))
    runs = []
    i = 0
    while i < n_frames:
        if below[i]:
            j = i
            while j < n_frames and below[j]:
                j += 1
            if j - i >= min_len:
                runs.append([i, j])
            i = j
        else:
            i += 1
    merged = []
    for r in runs:
        if merged and r[0] - merged[-1][1] <= merge_gap:
            merged[-1][1] = r[1]
        else:
            merged.append(r)
    out = []
    for s, e in merged:
        start = s * 0.01
        length = (e - s) * 0.01
        if length >= PAUSE_MIN_REPORT:
            out.append((round(start, 2), round(length, 2)))
    return out


def transcribe(data_16k, model_name):
    """Transcribe 16 kHz audio.

    Returns (timestamped_words, text_word_count). The word count comes
    from the segment TEXT (the timestamped word list can undercount when
    the model is unsure). condition_on_previous_text=False is REQUIRED:
    with the default True the model silently drops whole stretches of
    speech (q50_ans lost 8s / 23 words; q51_ans lost 59 words).
    """
    model = WhisperModel(model_name, device="cpu", compute_type="int8")
    segments, _info = model.transcribe(
        data_16k, language="hi", word_timestamps=True, vad_filter=False,
        condition_on_previous_text=False,
    )
    words = []
    text_count = 0
    for seg in segments:
        text_count += len(seg.text.split())
        for w in (seg.words or []):
            text = w.word.strip()
            if text:
                words.append((text, float(w.start), float(w.end)))
    return words, text_count


def _norm(word):
    """Strip punctuation for fuzzy matching (keeps Devanagari letters)."""
    return re.sub(r"[^\w\u0900-\u097f]", "", word)


def parse_trap_lines(script_path):
    """Lines holding 'trap' or 'जाल' (word-boundary aware, like TRAP_RE).

    Returns [(line_no, phrase)] where phrase is the text after the marker
    (option letters / '=' / punctuation stripped). Lines with no usable
    phrase after the marker are skipped.
    """
    trap_re = re.compile(r"(?<![\w\u0900-\u097f])(trap|जाल)"
                         r"(?![\w\u0900-\u097f])", re.IGNORECASE)
    out = []
    with open(script_path, encoding="utf-8") as f:
        for ln, line in enumerate(f, 1):
            m = trap_re.search(line)
            if not m:
                continue
            after = line[m.end():]
            # Drop "= B." style option markers and leading punctuation.
            after = re.sub(r"^[\s=:\-–—\.]+", "", after)
            after = re.sub(r"^[A-Da-d][\.\)]\s*", "", after)
            phrase = after.strip().strip("\"'“”‘’।,;")
            if phrase:
                out.append((ln, phrase))
    return out


def locate_phrase(phrase, words):
    """Fuzzy-locate a phrase in the transcribed words.

    Returns the end time of the best-matching window, or None.
    A window matches if >= 60% of the phrase words appear (in order),
    at least 2 words (or all of them when the phrase is 1-2 words).
    """
    pwords = [_norm(w) for w in phrase.split()]
    pwords = [w for w in pwords if w]
    if not pwords:
        return None
    twords = [_norm(w) for w, _s, _e in words]
    n = len(pwords)
    need = n if n <= 2 else max(2, int(np.ceil(0.6 * n)))
    best = None  # (matches, end_time)
    for i in range(0, max(1, len(twords) - n + 1)):
        window = twords[i:i + n]
        matches = 0
        j = 0
        for pw in pwords:
            while j < len(window) and window[j] != pw:
                j += 1
            if j < len(window):
                matches += 1
                j += 1
            else:
                break
        if matches >= need:
            # End time = end of the last matched word in this window.
            k = 0
            last_end = None
            for pw in pwords:
                while k < len(window) and window[k] != pw:
                    k += 1
                if k < len(window):
                    last_end = words[i + k][2]
                    k += 1
                else:
                    break
            if last_end is not None and (best is None or matches > best[0]):
                best = (matches, last_end)
    return best[1] if best else None


def check_trap_pauses(trap_lines, words, pauses):
    """Check a 0.3-0.8s pause starts within 0.5s after each trap phrase.

    Returns [(line_no, phrase, status, detail), ...]; status is PASS/FAIL.
    """
    results = []
    for ln, phrase in trap_lines:
        end = locate_phrase(phrase, words)
        if end is None:
            results.append((ln, phrase, "FAIL",
                            "trap phrase not located in audio"))
            continue
        hit = None
        for start, length in pauses:
            if end <= start <= end + TRAP_PAUSE_START_WITHIN:
                hit = (start, length)
                break
        if hit is None:
            results.append((ln, phrase, "FAIL",
                            "no pause within %.1fs after trap (ends %.2fs)"
                            % (TRAP_PAUSE_START_WITHIN, end)))
        elif hit[1] < TRAP_PAUSE_MIN:
            results.append((ln, phrase, "FAIL",
                            "pause after trap too short: %.2fs (need %.1f-%.1fs)"
                            % (hit[1], TRAP_PAUSE_MIN, TRAP_PAUSE_MAX)))
        elif hit[1] > TRAP_PAUSE_MAX:
            results.append((ln, phrase, "FAIL",
                            "pause after trap too long: %.2fs (need %.1f-%.1fs)"
                            % (hit[1], TRAP_PAUSE_MIN, TRAP_PAUSE_MAX)))
        else:
            results.append((ln, phrase, "PASS",
                            "pause %.2fs at %.2fs" % (hit[1], hit[0])))
    return results


def main(argv):
    if not argv:
        usage()
        return 2
    wav = None
    script = None
    model_name = MODEL_DEFAULT
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == "--script":
            i += 1
            if i >= len(argv):
                print("ERROR: --script needs a path.", file=sys.stderr)
                return 2
            script = argv[i]
        elif a == "--model":
            i += 1
            if i >= len(argv):
                print("ERROR: --model needs a name.", file=sys.stderr)
                return 2
            model_name = argv[i]
        elif a in ("-h", "--help"):
            usage()
            return 2
        elif a.startswith("-"):
            print("ERROR: unknown option %s." % a, file=sys.stderr)
            usage()
            return 2
        elif wav is None:
            wav = a
        else:
            print("ERROR: only one wav file is accepted.", file=sys.stderr)
            usage()
            return 2
        i += 1
    if wav is None:
        usage()
        return 2
    if not os.path.exists(wav):
        print("ERROR: wav not found: %s" % wav, file=sys.stderr)
        return 2
    if script is not None and not os.path.exists(script):
        print("ERROR: script not found: %s" % script, file=sys.stderr)
        return 2

    print("File: %s" % wav)
    try:
        data, sr = load_wav(wav)
    except Exception as e:  # noqa: BLE001 - report plainly, never fake a pass
        print("ERROR: cannot read wav: %s" % e, file=sys.stderr)
        return 1
    duration = len(data) / sr
    print("Duration: %.2f s (sr %d)" % (duration, sr))
    pauses = find_pauses(data, sr)
    try:
        words, n_words = transcribe(resample_to_16k(data, sr), model_name)
    except Exception as e:  # noqa: BLE001 - report plainly, never fake a pass
        print("ERROR: transcription failed: %s" % e, file=sys.stderr)
        return 1
    wpm = n_words / (duration / 60.0) if duration > 0 else 0.0
    print("Words: %d" % n_words)
    print("Pace: %.1f wpm (P157: 155-170)" % wpm)
    print("Pauses (%d, >= %.1fs):" % (len(pauses), PAUSE_MIN_REPORT))
    for start, length in pauses:
        print("  %.2fs  %.2fs" % (start, length))
    if pauses:
        longest = max(pauses, key=lambda p: p[1])
        print("Longest pause: %.2fs at %.2fs" % (longest[1], longest[0]))
    else:
        print("  (none)")

    fails = []
    if wpm < WPM_MIN:
        fails.append("pace too slow: %.1f wpm (min %d)" % (wpm, WPM_MIN))
    elif wpm > WPM_MAX:
        fails.append("pace too fast: %.1f wpm (max %d)" % (wpm, WPM_MAX))

    trap_results = []
    if script is not None:
        try:
            trap_lines = parse_trap_lines(script)
        except Exception as e:  # noqa: BLE001
            print("ERROR: cannot read script: %s" % e, file=sys.stderr)
            return 1
        if not trap_lines:
            print("Trap check: no trap lines in script — skipped.")
        else:
            trap_results = check_trap_pauses(trap_lines, words, pauses)
            print("Trap pauses (%d trap lines):" % len(trap_results))
            for ln, phrase, status, detail in trap_results:
                print("  L%d %s: %s" % (ln, status, detail))
                if status == "FAIL":
                    fails.append("trap L%d: %s" % (ln, detail))

    if fails:
        print("FAIL: " + "; ".join(fails))
        return 1
    print("PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
