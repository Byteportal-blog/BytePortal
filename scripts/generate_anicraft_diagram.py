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
draw.text((48, 36), "AniCraft Architecture: Pure-Rust 2D Animation Pipeline", fill="#fafaf9", font=font_title)
draw.text((48, 74), "Replacing Adobe Animate's legacy runtime with native Rust, egui, and multi-target export", fill="#a8a29e", font=font_sub)

def draw_box(x, y, w, h, title, badge, lines, border_col, badge_bg, badge_fg):
    draw.rounded_rectangle([x, y, x+w, y+h], radius=14, fill="#181512", outline=border_col, width=2)
    # Badge
    bw = draw.textlength(badge, font=font_badge) + 18
    draw.rounded_rectangle([x+20, y+20, x+20+bw, y+44], radius=6, fill=badge_bg)
    draw.text((x+29, y+24), badge, fill=badge_fg, font=font_badge)
    # Title
    draw.text((x+20, y+58), title, fill="#fafaf9", font=font_head)
    # Lines
    cy = y + 96
    for line in lines:
        draw.text((x+20, cy), line, fill="#d6d3d1", font=font_body)
        cy += 26

# 3 columns: Inputs -> Core Engine -> Outputs
draw_box(
    48, 130, 330, 420,
    "1. Import & Stage",
    "INPUT FORMATS",
    [
        "• Adobe .FLA & .XFL files",
        "• SVG vector artwork",
        "• Reusable Symbols & rigs",
        "• Multi-layer timeline",
        "",
        "Zero Creative Cloud lock-in.",
        "Open existing Flash/Animate",
        "archives directly on disk."
    ],
    "#44403c", "#292524", "#e7e5e4"
)

draw_box(
    435, 130, 330, 420,
    "2. Pure-Rust Engine",
    "NATIVE CORE",
    [
        "• Pure Rust + egui stage",
        "• CPU vector rasterizer",
        "• Classic & shape tweens",
        "• Custom easing & onion skin",
        "• Built-in MCP server & CLI",
        "",
        "Runs natively on macOS,",
        "Windows, Linux, FreeBSD,",
        "and WebAssembly (WASM)."
    ],
    "#ea580c", "#431407", "#fb923c"
)

draw_box(
    822, 130, 330, 420,
    "3. Production Exports",
    "OUTPUT TARGETS",
    [
        "• Lottie JSON (web/mobile)",
        "• Sprite sheets (game dev)",
        "• SVG frames & PNG seqs",
        "• Animated GIFs",
        "• MP4 / WebM (via FFmpeg)",
        "",
        "One timeline animates",
        "web UI, 2D games, and",
        "broadcast video assets."
    ],
    "#059669", "#022c22", "#34d399"
)

# Arrows between boxes
def draw_arrow(x1, y, x2):
    draw.line([(x1, y), (x2 - 10, y)], fill="#fb923c", width=3)
    draw.polygon([(x2, y), (x2 - 14, y - 8), (x2 - 14, y + 8)], fill="#fb923c")

draw_arrow(382, 340, 431)
draw_arrow(769, 340, 818)

# Footer note
draw.text((48, 585), "byteportal.tech  |  Source: getartcraft.com/apps/anicraft & github.com/storytold/anicraft", fill="#78716c", font=font_sub)

os.makedirs("assets/images/2026/anicraft", exist_ok=True)
out_repo = "assets/images/2026/anicraft/anicraft-architecture.png"
out_art = r"C:\Users\sound\.gemini\antigravity\brain\b1122bbd-4345-4cbb-a70b-fe0e4bb7e0bb\anicraft-architecture.png"
img.save(out_repo, "PNG", optimize=True)
img.save(out_art, "PNG", optimize=True)
print("Saved:", out_repo, img.size)
