# audio_pace_gate.py — test note (3 Dec 2026)

Tool: `~/workspace/gate-build/tools/audio_pace_gate.py` (P157 audio half: pace + pause).
Run with the ASR venv python, or plain `python3` (it re-execs into the venv itself).

## Results on real M03 takes (r391, old question set — NOT the stale chunk5 dir)

### q50_ans.wav — PASS (stable)
- Duration 28.31 s, 80 words, **169.6 wpm** (P157: 155-170). Exit 0.
- 12 pauses >= 0.2s, mostly 0.34-0.41s; longest 0.55s at 20.14s.
- Word count stable across runs (80 in two independent runs).
- With `--script /tmp/test-script-q50.md` (2 trap lines): **PASS** — L7 pause
  0.38s at 5.61s, L8 pause 0.32s at 27.91s (both in the 0.3-0.8s window).

### q51_ans.wav — UNSTABLE (no stable verdict)
- Duration 26.55 s, 13 pauses >= 0.2s, longest 0.65s at 17.84s.
- Word count varies run to run on the SAME file: 57 words (128.8 wpm,
  FAIL-slow), 73 words (165.0 wpm, PASS), 79 words (178.5 wpm, FAIL-fast).
  The ASR transcription is garbled on this take (hallucinated English /
  Chinese fragments), so the model is uncertain and its output varies.
- The gate cannot give a stable PASS/FAIL on a take like this. Do NOT
  tune the tool to force a pass. Such a take needs human review (or a
  larger ASR model — "medium" is cached; v1 uses "small" per spec).

## Two real bugs found and fixed during testing
1. `condition_on_previous_text` must be False. With the default True,
   faster-whisper silently drops whole stretches of speech (q50 lost 8s /
   23 words; q51 lost 59 words). Fixed in `transcribe()`.
2. Word count must come from segment TEXT, not the timestamped word list
   (the list undercounts when the model is unsure — q51: 20 vs 65 words).
   The timestamped list is still used for locating trap phrases.

## Limitations (v1)
- Voice-2 max 1 per 3 min + 0.5s silence before a pitch switch: NOT covered
  (need speaker/pitch analysis). On-screen 2-4 words/beat: in the text gate.
- Trap check needs the script to label trap lines with the word "trap"/"जाल"
  (e.g. `trap = A. फरीदाबाद`). The current M03 script file has no such
  labels, so the check skips (reports "no trap lines in script").
- Any line holding "trap"/"जाल" counts as a trap line, including comments —
  do not write the word in script comments.
- Pace is measured over TOTAL audio duration (per spec). A take with a long
  music/silence interlude will read slow.
- Temperature fallback (default) is kept for a more complete transcription;
  forcing temperature=0.0 makes it deterministic but undercounts hard takes
  (q51: 38 words / 85.9 wpm, stable but wrong).
