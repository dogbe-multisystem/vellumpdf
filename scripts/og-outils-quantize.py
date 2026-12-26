#!/usr/bin/env python3
"""Réduit les PNG de public/og/ en palette 128 couleurs (PIL) : la charte
n'utilise qu'une poignée de teintes, le poids passe de ~60 Ko à ~15 Ko sans
perte visible. À lancer après scripts/og-outils.mjs."""
import pathlib
from PIL import Image

racine = pathlib.Path(__file__).resolve().parent.parent / "public" / "og"
avant = apres = n = 0
for png in sorted(racine.rglob("*.png")):
    avant += png.stat().st_size
    im = Image.open(png).convert("RGB")
    im = im.quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    im.save(png, optimize=True)
    apres += png.stat().st_size
    n += 1
print(f"{n} images : {avant/1024:.0f} Ko -> {apres/1024:.0f} Ko")
