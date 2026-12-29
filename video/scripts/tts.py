#!/usr/bin/env python3
"""Kokoro text-to-speech for narrate.mjs. Free, open-weights (Apache 2.0) and runs on a laptop CPU.

Reads a JSON job on stdin:
  {"model": ".../kokoro-v1.0.int8.onnx", "voices": ".../voices-v1.0.bin", "voice": "am_michael",
   "speed": 0.92, "pause": 0.32, "out_dir": "...", "scenes": [{"id": "waves", "sentences": ["...", "..."]}]}
Writes <out_dir>/<id>.wav for each scene (24 kHz mono) and prints JSON with each sentence's
start and end time (seconds) in that file.
"""
import json, sys, os
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

job = json.load(sys.stdin)
k = Kokoro(job["model"], job["voices"])
pause = float(job.get("pause", 0.32))

def style(v):
    """A voice name, or a blend such as "am_puck:0.7,am_onyx:0.3" (weights are normalised)."""
    if ":" not in v and "," not in v:
        return v
    parts = [(n.split(":")[0].strip(), float(n.split(":")[1]) if ":" in n else 1.0) for n in v.split(",")]
    total = sum(w for _, w in parts)
    return sum(k.get_voice_style(n) * (w / total) for n, w in parts)

voice = style(job["voice"])
out = {}
for sc in job["scenes"]:
    parts, times, t = [], [], 0.0
    sr = 24000
    for i, text in enumerate(sc["sentences"]):
        samples, sr = k.create(text, voice=voice, speed=float(job.get("speed", 1.0)), lang=job.get("lang", "en-us"))
        # Trim silence at both ends, keeping 40 ms so words are not clipped.
        loud = np.where(np.abs(samples) > 0.012)[0]
        if len(loud):
            pad = int(0.04 * sr)
            samples = samples[max(0, loud[0] - pad): min(len(samples), loud[-1] + pad)]
        if i:
            gap = np.zeros(int(pause * sr), dtype=np.float32)
            parts.append(gap); t += len(gap) / sr
        times.append({"s": round(t, 3), "e": round(t + len(samples) / sr, 3)})
        parts.append(samples.astype(np.float32)); t += len(samples) / sr
    audio = np.concatenate(parts) if parts else np.zeros(1, dtype=np.float32)
    # Gentle loudness normalisation to about -16 LUFS-ish peak level, without clipping.
    peak = float(np.max(np.abs(audio))) or 1.0
    audio = audio * min(0.89 / peak, 3.0)
    sf.write(os.path.join(job["out_dir"], f'{sc["id"]}.wav'), audio, sr, subtype="PCM_16")
    out[sc["id"]] = {"duration": round(len(audio) / sr, 3), "sentences": times}
    print(f'  {sc["id"]}: {len(audio) / sr:.1f}s', file=sys.stderr)
print(json.dumps(out))
