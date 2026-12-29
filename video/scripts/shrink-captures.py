#!/usr/bin/env python3
"""Shrinks activity captures to 256-colour PNGs (about a third of the size, no visible change on
flat interface screenshots), so they stay small in the repository. Usage: scripts/shrink-captures.py public/captures/c2-*.png"""
import sys
from PIL import Image
for p in sys.argv[1:]:
    im = Image.open(p)
    if im.mode == 'P': continue  # already shrunk
    im.convert('RGB').quantize(256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(p, optimize=True)
