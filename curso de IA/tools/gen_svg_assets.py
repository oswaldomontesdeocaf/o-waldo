#!/usr/bin/env python3
"""Genera svg-assets.js con el contenido de todos los SVG embebido como strings."""
import os
import json

IMG_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "img")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "svg-assets.js")

assets = {}
for fname in sorted(os.listdir(IMG_DIR)):
    if fname.endswith(".svg"):
        name = fname[:-4]
        with open(os.path.join(IMG_DIR, fname), "r", encoding="utf-8") as f:
            content = f.read()
        # Asegurar que el SVG tenga width/height para renderizado inline
        if 'width="' not in content:
            content = content.replace('<svg ', '<svg width="800" height="450" ', 1)
        assets[name] = content

js = "// Auto-generado por tools/gen_svg_assets.js - No editar manualmente\n"
js += "window.SVG_ASSETS = "
js += json.dumps(assets, ensure_ascii=False, indent=2)
js += ";\n"

with open(OUT, "w", encoding="utf-8") as f:
    f.write(js)

print(f"Generado {OUT} con {len(assets)} SVGs")
