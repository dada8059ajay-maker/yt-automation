#!/usr/bin/env python3
"""DONE TEST — automated gate for Ajay's video orders.

Usage:
    python3 done_test.py <video.mp4> [--min-minutes 30] [--max-minutes 40]

Checks (all must pass):
  1. DURATION — file duration within [min_minutes, max_minutes].
  2. AUDIO — an audio stream exists and mean volume is audible (>-45 dB).
  3. MOTION — sampled frames actually change (not a static text card /
     still image). Mean absolute frame-to-frame difference at 1 fps must be
     above MOTION_MIN. A text-only / still-led video scores near zero.

Exit code 0 = PASS, 1 = FAIL. Prints the measured numbers either way.
This script is the enforcement. It does not forget, it does not get
"insensitive". If it says FAIL, the work is NOT done.
"""
import argparse
import json
import subprocess
import sys
import tempfile
import os

import numpy as np
from PIL import Image

# A mostly-static text-card / still-led video scores ~0-1.5 on this metric.
# A talking head scores ~3-6. A moving documentary scene scores ~6+.
MOTION_MIN = 2.0
VOLUME_MIN_DB = -45.0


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
    # NOTE: volumedetect logs at info level, so do NOT use -v error here.
    r = subprocess.run(
        ["ffmpeg", "-i", path, "-vn", "-af",
         "volumedetect", "-f", "null", "-"],
        capture_output=True, text=True)
    for line in (r.stderr or "").splitlines():
        if "mean_volume" in line:
            return float(line.split("mean_volume:")[1].split("dB")[0].strip())
    return None


def motion_score(path, fps=1, max_frames=120):
    """Mean absolute difference between consecutive 1-fps frames (0-255)."""
    with tempfile.TemporaryDirectory() as td:
        out = os.path.join(td, "f%04d.png")
        r = subprocess.run(
            ["ffmpeg", "-v", "error", "-i", path, "-vf",
             f"fps={fps},scale=160:-1", "-frames:v", str(max_frames), out],
            capture_output=True, text=True)
        if r.returncode != 0:
            raise RuntimeError(f"frame extract failed: {r.stderr.strip()}")
        files = sorted(f for f in os.listdir(td) if f.endswith(".png"))
        if len(files) < 2:
            return 0.0, len(files)
        diffs = []
        prev = None
        for f in files:
            arr = np.array(Image.open(os.path.join(td, f)).convert("L"),
                           dtype=np.float32)
            if prev is not None:
                diffs.append(float(np.abs(arr - prev).mean()))
            prev = arr
        return float(np.mean(diffs)) if diffs else 0.0, len(files)


def main():
    ap = argparse.ArgumentParser(description="DONE TEST — automated video gate")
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

    motion, nframes = motion_score(args.video)
    ok_motion = motion >= MOTION_MIN
    checks.append(("motion_score", round(motion, 2),
                   f">= {MOTION_MIN} (sampled {nframes} frames)", ok_motion))

    passed = all(c[3] for c in checks)
    print(f"FILE: {args.video}")
    for name, value, want, ok in checks:
        print(f"  [{'PASS' if ok else 'FAIL'}] {name}: {value} (want {want})")
    print("RESULT:", "PASS — work may be called done" if passed
          else "FAIL — work is NOT done, keep working")
    return 0 if passed else 1


if __name__ == "__main__":
    sys.exit(main())
