from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1200, 640
img = Image.new("RGB", (W, H), "#0c0a09")
draw = ImageDraw.Draw(img)

def get_font(size, bold=False):
    candidates = [
        "C:/Windows/Fonts/segoeuib.ttf" if bold else "C:/Windows/Fonts/segoeui.ttf",
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()

font_title = get_font(28, bold=True)
font_sub = get_font(16, bold=False)
font_head = get_font(20, bold=True)
font_body = get_font(15, bold=False)
font_badge = get_font(13, bold=True)

# Subtle background grid
for x in range(0, W, 40):
    draw.line([(x, 0), (x, H)], fill="#1c1917", width=1)
for y in range(0, H, 40):
    draw.line([(0, y), (W, y)], fill="#1c1917", width=1)

# Header
draw.text((48, 36), "LightCraft Pipeline: Non-Destructive RAW Grading in Pure Rust", fill="#fafaf9", font=font_title)
draw.text((48, 74), "Zero cloud catalog lock-in: local RAW ingestion, GPU-accelerated edits, and clean batch export", fill="#a8a29e", font=font_sub)

def draw_box(x, y, w, h, title, badge, lines, border_col, badge_bg, badge_fg):
    draw.rounded_rectangle([x, y, x+w, y+h], radius=14, fill="#181512", outline=border_col, width=2)
    bw = draw.textlength(badge, font=font_badge) + 18
    draw.rounded_rectangle([x+20, y+20, x+20+bw, y+44], radius=6, fill=badge_bg)
    draw.text((x+29, y+24), badge, fill=badge_fg, font=font_badge)
    draw.text((x+20, y+58), title, fill="#fafaf9", font=font_head)
    cy = y + 96
    for line in lines:
        draw.text((x+20, cy), line, fill="#d6d3d1", font=font_body)
        cy += 26

draw_box(
    48, 130, 330, 420,
    "1. Local Catalog & RAW",
    "INGESTION",
    [
        "• Camera RAW, JPEG & PNG",
        "• Local folder library index",
        "• EXIF metadata & ratings",
        "• Zero cloud upload required",
        "",
        "Original sensor files stay",
        "untouched on your drive.",
        "No Adobe catalog lock-in."
    ],
    "#44403c", "#292524", "#e7e5e4"
)

draw_box(
    435, 130, 330, 420,
    "2. Pure-Rust Engine",
    "NON-DESTRUCTIVE",
    [
        "• Exposure, contrast & curves",
        "• White balance & color grade",
        "• Highlights, shadows & clarity",
        "• Crop, straighten & presets",
        "• Native Rust + GPU pipeline",
        "",
        "Edits are stored as lightweight",
        "sidecar/recipe parameters",
        "with instant real-time preview."
    ],
    "#ea580c", "#431407", "#fb923c"
)

draw_box(
    822, 130, 330, 420,
    "3. Batch Export",
    "DELIVERY",
    [
        "• High-res JPEG & PNG",
        "• 16-bit TIFF archival output",
        "• Custom resize & sharpening",
        "• Handoff to PhotoCraft",
        "",
        "Export full shoots locally",
        "with zero Creative Cloud",
        "daemons or subscriptions."
    ],
    "#059669", "#022c22", "#34d399"
)

def draw_arrow(x1, y, x2):
    draw.line([(x1, y), (x2 - 10, y)], fill="#fb923c", width=3)
    draw.polygon([(x2, y), (x2 - 14, y - 8), (x2 - 14, y + 8)], fill="#fb923c")

draw_arrow(382, 340, 431)
draw_arrow(769, 340, 818)

draw.text((48, 585), "byteportal.tech  |  Source: getartcraft.com/apps/lightcraft & github.com/storytold/lightcraft", fill="#78716c", font=font_sub)

os.makedirs("assets/images/2026/lightcraft", exist_ok=True)
out_repo = "assets/images/2026/lightcraft/lightcraft-architecture.png"
out_art = r"C:\Users\sound\.gemini\antigravity\brain\b1122bbd-4345-4cbb-a70b-fe0e4bb7e0bb\lightcraft-architecture.png"
img.save(out_repo, "PNG", optimize=True)
img.save(out_art, "PNG", optimize=True)
print("Saved:", out_repo, img.size)
