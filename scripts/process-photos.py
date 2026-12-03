#!/usr/bin/env python3
"""Build the web images for the portfolio from the client's original photos.

Usage:
    python3 scripts/process-photos.py "/path/to/original/photos"

The originals stay outside the repository. The source folder must contain one
sub-folder per service, as listed in scripts/photos.json ("folder" + "file").

For every photo listed in scripts/photos.json this writes:
  dist/assets/work/<category>/<category>-NN.webp         (lightbox, long side <= 1440px)
  dist/assets/work/<category>/thumbs/<category>-NN.webp  (grid, short side 520px)
plus 1200x630 JPEG share images in dist/assets/og/ and a data file,
scripts/data/photos.json, that scripts/build-site.mjs reads.

A photo that appears in more than one category is stored once and reused.
EXIF data (including any location) is never written to the output files.
"""

import hashlib
import json
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "scripts" / "photos.json"
DATA_OUT = ROOT / "scripts" / "data" / "photos.json"
WORK_DIR = ROOT / "dist" / "assets" / "work"
OG_DIR = ROOT / "dist" / "assets" / "og"

FULL_LONG_SIDE = 1440
THUMB_SHORT_SIDE = 520
FULL_QUALITY = 70
THUMB_QUALITY = 68
OG_SIZE = (1200, 630)


def load_image(path: Path) -> Image.Image:
    image = Image.open(path)
    image = ImageOps.exif_transpose(image)
    return image.convert("RGB")


def resize_long_side(image: Image.Image, long_side: int) -> Image.Image:
    width, height = image.size
    scale = min(1.0, long_side / max(width, height))
    if scale == 1.0:
        return image.copy()
    return image.resize((round(width * scale), round(height * scale)), Image.LANCZOS)


def resize_short_side(image: Image.Image, short_side: int) -> Image.Image:
    width, height = image.size
    scale = min(1.0, short_side / min(width, height))
    if scale == 1.0:
        return image.copy()
    return image.resize((round(width * scale), round(height * scale)), Image.LANCZOS)


def save_webp(image: Image.Image, path: Path, quality: int) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, "WEBP", quality=quality, method=6)


def save_og(image: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    cropped = ImageOps.fit(image, OG_SIZE, Image.LANCZOS, centering=(0.5, 0.55))
    cropped.save(path, "JPEG", quality=84, optimize=True, progressive=True)


def save_before_after(source_root: Path, pair: dict) -> dict:
    """Crop a before/after pair so both photos frame the same spot.

    The two photos were taken from slightly different positions, so the "after"
    photo is scaled by `afterScale` and shifted by `afterOffset` (both measured
    against the "before" photo) before the shared `crop` box is cut from each.
    """
    before = load_image(source_root / pair["before"]["folder"] / pair["before"]["file"])
    after = load_image(source_root / pair["after"]["folder"] / pair["after"]["file"])
    x0, y0, x1, y1 = pair["crop"]
    scale = pair["afterScale"]
    dx, dy = pair["afterOffset"]
    size = tuple(pair["size"])
    before = before.crop((x0, y0, x1, y1)).resize(size, Image.LANCZOS)
    after = after.crop(((x0 - dx) / scale, (y0 - dy) / scale, (x1 - dx) / scale, (y1 - dy) / scale)).resize(size, Image.LANCZOS)
    paths = {}
    for key, image in (("before", before), ("after", after)):
        name = f"{pair['slug']}-{key}.webp"
        save_webp(image, WORK_DIR / "before-after" / name, 80)
        paths[key] = f"assets/work/before-after/{name}"
    return {"slug": pair["slug"], "width": size[0], "height": size[1], **paths}


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    source_root = Path(sys.argv[1]).expanduser()
    manifest = json.loads(MANIFEST.read_text())

    if WORK_DIR.exists():
        shutil.rmtree(WORK_DIR)
    if OG_DIR.exists():
        shutil.rmtree(OG_DIR)

    by_hash: dict[str, dict] = {}
    by_ref: dict[str, dict] = {}
    categories_out = []

    def process(entry: dict, category: str, index: int) -> dict:
        source = source_root / entry["folder"] / entry["file"]
        digest = hashlib.md5(source.read_bytes()).hexdigest()
        if digest in by_hash:
            stored = by_hash[digest]
        else:
            image = load_image(source)
            name = f"{category}-{index:02d}.webp"
            full = resize_long_side(image, FULL_LONG_SIDE)
            thumb = resize_short_side(image, THUMB_SHORT_SIDE).filter(
                ImageFilter.UnsharpMask(radius=1, percent=50, threshold=2)
            )
            save_webp(full, WORK_DIR / category / name, FULL_QUALITY)
            save_webp(thumb, WORK_DIR / category / "thumbs" / name, THUMB_QUALITY)
            stored = {
                "src": f"assets/work/{category}/{name}",
                "thumb": f"assets/work/{category}/thumbs/{name}",
                "width": full.width,
                "height": full.height,
                "thumbWidth": thumb.width,
                "thumbHeight": thumb.height,
                "_image": image,
            }
            by_hash[digest] = stored
        item = {key: value for key, value in stored.items() if not key.startswith("_")}
        item["ref"] = entry["ref"]
        item["caption"] = entry["caption"]
        by_ref[entry["ref"]] = stored
        return item

    for category in manifest["categories"]:
        items = [process(entry, category["slug"], index) for index, entry in enumerate(category["items"], 1)]
        categories_out.append({"slug": category["slug"], "title": category["title"], "items": items})
        print(f"{category['slug']:28s} {len(items):3d} photos")

    extras = {}
    for index, entry in enumerate(manifest.get("extra", []), 1):
        extras[entry["ref"]] = process(entry, "concrete", index)

    og_images = {}
    for ref in manifest.get("og", []):
        stored = by_ref[ref]
        path = OG_DIR / f"{ref.lower()}.jpg"
        save_og(stored["_image"], path)
        og_images[ref] = f"assets/og/{path.name}"

    before_after = [save_before_after(source_root, pair) for pair in manifest.get("beforeAfter", [])]

    DATA_OUT.parent.mkdir(parents=True, exist_ok=True)
    DATA_OUT.write_text(
        json.dumps({"categories": categories_out, "extras": extras, "og": og_images, "beforeAfter": before_after}, indent=1) + "\n"
    )

    unique = len(by_hash)
    size = sum(path.stat().st_size for path in WORK_DIR.rglob("*.webp"))
    print(f"{unique} unique photos, {size / 1_048_576:.1f} MB of WebP, {len(og_images)} share images")


if __name__ == "__main__":
    main()
