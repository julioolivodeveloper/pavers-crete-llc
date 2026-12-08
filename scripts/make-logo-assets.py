#!/usr/bin/env python3
"""Build the logo files and browser icons from the client's logo.

Usage:
    python3 scripts/make-logo-assets.py "/path/to/logoreal.jpg"

The source is the client's logo on a black background (1448 x 1086). It writes:
    dist/assets/logo-plate.webp    full logo on black, for the light header
    dist/assets/logo-full.webp     full logo with a transparent background, for the dark footer
    dist/assets/logo.jpg           full logo on black, for structured data
    dist/assets/logo-mark.webp     the diamond alone, for the small badge on the home page
    dist/favicon.ico, dist/apple-touch-icon.png, dist/assets/icons/icon-*.png
                                   the diamond from the logo, without the name band
"""

import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"

# Regions of the 1448 x 1086 source, in pixels.
FULL_LOGO = (40, 180, 1410, 890)  # everything drawn, with a little black around it
DIAMOND_TOP = (470, 190, 1010, 401)  # the two peaks above the name band
DIAMOND_BOTTOM = (570, 705, 935, 880)  # the point below the name band
BOTTOM_OFFSET_X = 86  # lines the bottom point up with the center of the peaks
DIAMOND_GAP = 34


def transparent(image: Image.Image) -> Image.Image:
    """Remove the black around the logo, keeping the black inside its outlines."""
    rgb = image.convert("RGB")
    width, height = rgb.size
    # Mark the dark pixels (all three channels under 40), then keep only the ones
    # connected to the edge of the image.
    dark_channels = [rgb.getchannel(i).point(lambda value: 255 if value < 40 else 0) for i in range(3)]
    dark = ImageChops.darker(ImageChops.darker(dark_channels[0], dark_channels[1]), dark_channels[2])
    for corner in ((0, 0), (width - 1, 0), (0, height - 1), (width - 1, height - 1)):
        ImageDraw.floodfill(dark, corner, 128)
    outside = dark.point(lambda value: 255 if value == 128 else 0)
    # Soften the edge: within two pixels of the background, derive alpha from brightness
    # and undo the black matte so light edges do not turn gray.
    edge = outside.filter(ImageFilter.MaxFilter(5))
    pixels = rgb.load()
    out = Image.new("RGBA", rgb.size)
    out_pixels = out.load()
    edge_pixels = edge.load()
    outside_pixels = outside.load()
    for y in range(height):
        for x in range(width):
            r, g, b = pixels[x, y]
            if outside_pixels[x, y]:
                out_pixels[x, y] = (0, 0, 0, 0)
            elif edge_pixels[x, y]:
                alpha = min(1.0, max(r, g, b) / 90)
                if alpha == 0:
                    out_pixels[x, y] = (0, 0, 0, 0)
                else:
                    out_pixels[x, y] = (min(255, round(r / alpha)), min(255, round(g / alpha)), min(255, round(b / alpha)), round(alpha * 255))
            else:
                out_pixels[x, y] = (r, g, b, 255)
    return out


def diamond_mark(source: Image.Image) -> Image.Image:
    """The diamond from the logo with the name band taken out, centered on a black square."""
    top = source.crop(DIAMOND_TOP)
    bottom = source.crop(DIAMOND_BOTTOM)
    width = top.width
    height = top.height + DIAMOND_GAP + bottom.height
    mark = Image.new("RGB", (width, height), (0, 0, 0))
    mark.paste(top, (0, 0))
    mark.paste(bottom, (BOTTOM_OFFSET_X, top.height + DIAMOND_GAP))
    side = int(max(width, height) * 1.2)
    square = Image.new("RGB", (side, side), (0, 0, 0))
    square.paste(mark, ((side - width) // 2, (side - height) // 2 + 6))
    return square


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    source = Image.open(sys.argv[1]).convert("RGB")
    if source.size != (1448, 1086):
        sys.exit(f"Expected the 1448 x 1086 logo, got {source.size}. Update the regions at the top of this script.")

    full = source.crop(FULL_LOGO)
    assets = DIST / "assets"

    plate = full.resize((round(full.width * 180 / full.height), 180), Image.LANCZOS)
    plate.save(assets / "logo-plate.webp", "WEBP", quality=90, method=6)

    clear = transparent(full)
    clear.resize((640, round(clear.height * 640 / clear.width)), Image.LANCZOS).save(assets / "logo-full.webp", "WEBP", quality=90, method=6)

    padded = Image.new("RGB", (full.width + 120, full.height + 120), (0, 0, 0))
    padded.paste(full, (60, 60))
    padded.resize((1200, round(padded.height * 1200 / padded.width)), Image.LANCZOS).save(assets / "logo.jpg", "JPEG", quality=88, optimize=True, progressive=True)

    mark = diamond_mark(source)
    mark.resize((128, 128), Image.LANCZOS).save(assets / "logo-mark.webp", "WEBP", quality=90, method=6)
    for size in (96, 192, 512):
        mark.resize((size, size), Image.LANCZOS).save(assets / "icons" / f"icon-{size}.png", optimize=True)
    mark.resize((180, 180), Image.LANCZOS).save(DIST / "apple-touch-icon.png", optimize=True)
    mark.resize((48, 48), Image.LANCZOS).save(DIST / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

    print("Logo files written to dist/assets, dist/favicon.ico, and dist/apple-touch-icon.png")


if __name__ == "__main__":
    main()
