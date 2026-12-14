"""Convert images/credits.json -> images/credits.js so the site works from file:// too."""
import json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent / "images"
data = json.loads((root / "credits.json").read_text())
(root / "credits.js").write_text(
    "// Auto-generated from credits.json by tools/build_credits.py\nwindow.CREDITS = "
    + json.dumps(data, ensure_ascii=False, indent=2)
    + ";\n"
)
print("wrote", len(data), "credits")
