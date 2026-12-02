#!/usr/bin/env python3
"""DONE TEST v2 — automated gate for Ajay's video orders.

Usage:
    python3 done_test_v2.py <video.mp4> [--min-minutes 30] [--max-minutes 40]

v1 checks (kept): duration, audio present + audible (mean vol > -45 dB),
overall motion (mean frame-to-frame diff >= 2.0 at 1 fps).

v2 additions — because v1 alone passes a 30-minute film made of text cards:
  4. MOTION DISTRIBUTION — per-minute motion scores. A film that is
     moving in one minute and static cards for the rest must FAIL.
     Require: >= 80% of minutes score >= 2.0, and no 3 consecutive
     minutes below 2.0.
  5. FLAT-FRAME SHARE — sampled frames that are nearly uniform
     (grayscale std < 8) are flat text cards / blank slides.
     Require: < 25% of sampled frames flat.
  6. AUDIO DYNAMICS — std of RMS (dB) across 5-second windows.
     Flat / robotic narration has almost no dynamics. Require std >= 3 dB.
     This is a PROXY for emotion, not emotion itself (see limits below).
     Calibrate on a known-good emotional narration before trusting the
     threshold on a new voice.
  7. PAUSE BED (info only, not a FAIL) — mean RMS inside detected
     speech pauses. Near-silence in pauses means no continuous music bed.
     Reported so a human can judge; not failed automatically.

Also prints the file's sha256 + size, so a report can be tied to the exact
file that was checked. A PASS for one hash says nothing about another file.

Exit code 0 = PASS, 1 = FAIL. Prints the measured numbers either way.
"""
import argparse
import hashlib
import json
import subprocess
import sys
import tempfile
import os

import numpy as np
from PIL import Image

MOTION_MIN = 2.0
VOLUME_MIN_DB = -45.0
MOTION_MIN_MINUTES_FRAC = 0.80
FLAT_STD_MAX = 8.0
FLAT_SHARE_MAX = 0.25
DYNAMICS_MIN_DB = 3.0


def ffprobe(path):
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries",
         "format=duration", "-show_entries", "stream=codec_type,codec_name",
         "-of", "json", path],
        capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"ffprobe failed: {r.stderr.strip()}")
    return json.loads(r.stdout)


def mean_volume_db(path):
    r = subprocess.run(
        ["ffmpeg", "-i", path, "-vn", "-af",
         "volumedetect", "-f", "null", "-"],
        capture_output=True, text=True)
    for line in (r.stderr or "").splitlines():
        if "mean_volume" in line:
            return float(line.split("mean_volume:")[1].split("dB")[0].strip())
    return None


def extract_frames(path, fps=1, max_frames=2400):
    """Return list of grayscale numpy arrays at 1 fps (160px wide)."""
    with tempfile.TemporaryDirectory() as td:
        out = os.path.join(td, "f%04d.png")
        r = subprocess.run(
            ["ffmpeg", "-v", "error", "-i", path, "-vf",
             f"fps={fps},scale=160:-1", "-frames:v", str(max_frames), out],
            capture_output=True, text=True)
        if r.returncode != 0:
            raise RuntimeError(f"frame extract failed: {r.stderr.strip()}")
        files = sorted(f for f in os.listdir(td) if f.endswith(".png"))
        return [np.array(Image.open(os.path.join(td, f)).convert("L"),
                        dtype=np.float32) for f in files]


def audio_windows_db(path, window_s=5.0, sr=16000):
    """RMS dB per window, decoded to mono wav via ffmpeg. None if no audio."""
    with tempfile.TemporaryDirectory() as td:
        wav = os.path.join(td, "a.wav")
        r = subprocess.run(
            ["ffmpeg", "-v", "error", "-i", path, "-vn", "-ac", "1",
             "-ar", str(sr), "-f", "wav", wav],
            capture_output=True, text=True)
        if r.returncode != 0 or not os.path.exists(wav):
            return None
        import wave
        with wave.open(wav, "rb") as w:
            n = w.getnframes()
            raw = w.readframes(n)
        if n == 0:
            return None
        pcm = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
        win = int(window_s * sr)
        vals = []
        for i in range(0, len(pcm) - win + 1, win):
            seg = pcm[i:i + win]
            rms = float(np.sqrt(np.mean(seg ** 2)))
            vals.append(20 * np.log10(rms + 1e-9))
        return vals


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    ap = argparse.ArgumentParser(description="DONE TEST v2 — automated video gate")
    ap.add_argument("video", help="video file to check")
    ap.add_argument("--min-minutes", type=float, default=30.0)
    ap.add_argument("--max-minutes", type=float, default=40.0)
    args = ap.parse_args()

    checks = []
    probe = ffprobe(args.video)
    duration_s = float(probe["format"]["duration"])
    duration_min = duration_s / 60.0
    ok_dur = args.min_minutes <= duration_min <= args.max_minutes
    checks.append(("duration_min", round(duration_min, 2),
                   f"{args.min_minutes}-{args.max_minutes}", ok_dur))

    streams = probe.get("streams", [])
    has_audio = any(s.get("codec_type") == "audio" for s in streams)
    vol = mean_volume_db(args.video) if has_audio else None
    ok_audio = has_audio and vol is not None and vol > VOLUME_MIN_DB
    checks.append(("audio_mean_volume_db", vol,
                   f"present and > {VOLUME_MIN_DB} dB", bool(ok_audio)))

    frames = extract_frames(args.video)
    diffs = [float(np.abs(frames[i] - frames[i - 1]).mean())
             for i in range(1, len(frames))]
    motion = float(np.mean(diffs)) if diffs else 0.0
    ok_motion = motion >= MOTION_MIN
    checks.append(("motion_score", round(motion, 2),
                   f">= {MOTION_MIN} (sampled {len(frames)} frames)", ok_motion))

    # v2.4 — per-minute motion distribution (diffs are 1 fps, 60 per minute)
    per_min = [float(np.mean(diffs[i:i + 60])) for i in range(0, len(diffs), 60)]
    good_min = sum(1 for m in per_min if m >= MOTION_MIN)
    frac_good = (good_min / len(per_min)) if per_min else 0.0
    worst_run = cur = 0
    for m in per_min:
        cur = cur + 1 if m < MOTION_MIN else 0
        worst_run = max(worst_run, cur)
    ok_dist = frac_good >= MOTION_MIN_MINUTES_FRAC and worst_run < 3
    checks.append(("motion_minutes_good_frac", round(frac_good, 2),
                   f">= {MOTION_MIN_MINUTES_FRAC} of minutes >= {MOTION_MIN}",
                   bool(ok_dist)))
    checks.append(("motion_worst_static_run_min", worst_run,
                   "< 3 consecutive static minutes", worst_run < 3))

    # v2.5 — flat-frame share
    flat = sum(1 for f in frames if float(f.std()) < FLAT_STD_MAX)
    flat_share = (flat / len(frames)) if frames else 1.0
    ok_flat = flat_share < FLAT_SHARE_MAX
    checks.append(("flat_frame_share", round(flat_share, 2),
                   f"< {FLAT_SHARE_MAX}", bool(ok_flat)))

    # v2.6/7 — audio dynamics + pause bed (info: pause bed never fails)
    wins = audio_windows_db(args.video) if has_audio else None
    if wins:
        dyn = float(np.std(wins))
        ok_dyn = dyn >= DYNAMICS_MIN_DB
        checks.append(("audio_dynamics_std_db", round(dyn, 2),
                       f">= {DYNAMICS_MIN_DB} dB", bool(ok_dyn)))
        pauses = [w for w in wins if w < -50.0]
        bed = float(np.mean(pauses)) if pauses else None
        checks.append(("pause_bed_mean_db", None if bed is None else round(bed, 1),
                       "info only — near-silence in pauses = no music bed",
                       True))
        checks.append(("silent_window_share", round(len(pauses) / len(wins), 2),
                       "info only", True))
    else:
        checks.append(("audio_dynamics_std_db", None, "no audio to measure", False))

    passed = all(c[3] for c in checks)
    print(f"FILE: {args.video}")
    print(f"SHA256: {sha256(args.video)}")
    print(f"SIZE_BYTES: {os.path.getsize(args.video)}")
    for name, value, want, ok in checks:
        print(f"  [{'PASS' if ok else 'FAIL'}] {name}: {value} (want {want})")
    print("PER-MINUTE MOTION:", [round(m, 1) for m in per_min])
    print("RESULT:", "PASS — work may be called done" if passed
          else "FAIL — work is NOT done, keep working")
    return 0 if passed else 1


if __name__ == "__main__":
    sys.exit(main())
