"""Generate the social preview cards and the Apple touch icon.

Usage:
    python scripts/generate-og.py

Needs Pillow built with WOFF2 support (the standard wheels are).
"""

import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
FONT = PUBLIC / "fonts" / "schibsted-grotesk-latin-wght-normal.woff2"
W, H, PAD = 1200, 630, 80


def font(size, weight=700):
    face = ImageFont.truetype(str(FONT), size)
    face.set_variation_by_axes([weight])
    return face


def wrap(draw, text, face, width):
    lines = [""]
    for word in text.split():
        candidate = f"{lines[-1]} {word}".strip()
        if draw.textlength(candidate, font=face) <= width:
            lines[-1] = candidate
        else:
            lines.append(word)
    return "\n".join(lines)


def card(path, background, ink, title, subtitle, footer):
    image = Image.new("RGB", (W, H), background)
    draw = ImageDraw.Draw(image)
    face = font(92)
    title = wrap(draw, title, face, W - 2 * PAD)
    draw.multiline_text((PAD, PAD - 10), title, font=face, fill=ink, spacing=8)
    bottom = draw.multiline_textbbox((PAD, PAD - 10), title, font=face, spacing=8)[3]
    face = font(42, 500)
    draw.multiline_text(
        (PAD, bottom + 34), wrap(draw, subtitle, face, W - 2 * PAD), font=face, fill=ink, spacing=12
    )
    draw.text((PAD, H - PAD), footer, font=font(30, 500), fill=ink, anchor="ls")
    image.save(path, optimize=True)
    print(path.relative_to(ROOT))


def main():
    out = PUBLIC / "og"
    out.mkdir(parents=True, exist_ok=True)
    name = "Abdelfetah Safiddine"
    card(
        out / "home.png", "#0b6b4f", "#ffffff", name,
        "Full-stack developer, backend-focused. Booking, payment and rental systems.",
        "abdelfetah-safiddine.com",
    )
    projects = json.loads((ROOT / "src/data/projects.json").read_text("utf-8"))["projects"]
    for project in projects:
        if project["tier"] != "flagship":
            continue
        card(
            out / f"{project['slug']}.png", "#0b6b4f", "#ffffff",
            project["title"], project["headline"], f"Case study by {name}",
        )

    icon = Image.new("RGB", (180, 180), "#0b6b4f")
    ImageDraw.Draw(icon).text((90, 92), "AS", font=font(86), fill="#ffffff", anchor="mm")
    icon.save(PUBLIC / "apple-touch-icon.png", optimize=True)


if __name__ == "__main__":
    main()
