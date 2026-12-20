import os
from PIL import Image, ImageDraw, ImageFont

img_dir = os.path.join(os.path.dirname(__file__), "..", "assets", "images", "2026", "bun-compile")
os.makedirs(img_dir, exist_ok=True)

BG = (15, 13, 11)          # near-black warm
PILL_BG = (30, 27, 25)
BORDER = (51, 45, 42)
TEXT_WHITE = (248, 250, 252)
TEXT_MUTED = (168, 162, 158)     # stone-400
ACCENT = (52, 211, 153)          # emerald-400
PINK = (244, 114, 182)           # bun-ish glow accent
CARD = (24, 22, 20)

F = "/usr/share/fonts/truetype/noto/"
M = "/usr/share/fonts/truetype/dejavu/"
font_pill = ImageFont.truetype(F + "NotoSans-SemiBold.ttf", 17)
font_title = ImageFont.truetype(F + "NotoSans-Bold.ttf", 54)
font_sub = ImageFont.truetype(F + "NotoSans-Regular.ttf", 25)
font_term = ImageFont.truetype(M + "DejaVuSansMono.ttf", 25)
font_term_bold = ImageFont.truetype(M + "DejaVuSansMono-Bold.ttf", 25)
font_term_label = ImageFont.truetype(F + "NotoSans-SemiBold.ttf", 16)

img = Image.new("RGB", (1200, 630), BG)
d = ImageDraw.Draw(img)

# subtle dot grid
for x in range(0, 1200, 36):
    for y in range(0, 630, 36):
        d.point((x, y), fill=(28, 25, 23))

# header pill
d.rounded_rectangle([40, 30, 216, 62], radius=7, fill=PILL_BG, outline=BORDER, width=1)
d.text((56, 38), "BYTEPORTAL.TECH", fill=TEXT_MUTED, font=font_pill)

# glow accent line under pill row (echo of bun's pink glow)
d.rectangle([40, 76, 240, 79], fill=PINK)

# title
d.text((40, 100), "Compile TypeScript to", fill=TEXT_WHITE, font=font_title)
d.text((40, 166), "a single binary", fill=TEXT_WHITE, font=font_title)

# subtitle
d.text((40, 244), "bun compile in Bun 1.5 — one file, no Node, no Bun on the target", fill=TEXT_MUTED, font=font_sub)

# terminal card
cx1, cy1, cx2, cy2 = 40, 306, 1160, 578
d.rounded_rectangle([cx1, cy1, cx2, cy2], radius=16, fill=CARD, outline=BORDER, width=2)
# window dots
for i, c in enumerate([(248, 113, 113), (251, 191, 36), (52, 211, 153)]):
    d.ellipse([cx1 + 24 + i * 26, cy1 + 20, cx1 + 40 + i * 26, cy1 + 36], fill=c)
d.text((cx1 + 116, cy1 + 20), "terminal", fill=TEXT_MUTED, font=font_term_label)

lines = [
    ("$ ", TEXT_MUTED, "bun compile ./server.ts", TEXT_WHITE, True),
    ("  ", TEXT_MUTED, "[420ms] compile  server  70.4 MB", TEXT_MUTED, False),
    ("$ ", TEXT_MUTED, "./server", TEXT_WHITE, True),
    ("  ", TEXT_MUTED, "listening on http://localhost:3000", ACCENT, False),
]
y = cy1 + 74
for pre, pre_c, body, body_c, bold in lines:
    d.text((cx1 + 28, y), pre, fill=pre_c, font=font_term)
    x = cx1 + 28 + d.textlength(pre, font=font_term)
    d.text((x, y), body, fill=body_c, font=font_term_bold if bold else font_term)
    y += 52

out = os.path.join(img_dir, "bun-compile-og.png")
img.save(out, "PNG", optimize=True)
print(out, img.size, os.path.getsize(out))
