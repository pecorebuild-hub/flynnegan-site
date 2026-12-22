from pathlib import Path

from PIL import Image

ASSETS = Path(__file__).resolve().parent.parent / "assets"
OUT = ASSETS / "mobile"
TARGET_RATIO = 3 / 4
MAX_HEIGHT = 1400
DEFAULT_VERTICAL_BIAS = 0.54
DEFAULT_HORIZONTAL_BIAS = 0.5

# Per-image focal point (0..1): where the crop window should center.
CROP_OVERRIDES: dict[str, dict[str, float]] = {
    # Wide bed scene: partner on the floor sits to the right of center.
    "image-1.jpg": {"horizontal_bias": 0.66, "vertical_bias": 0.50},
}


def crop_scene(path: Path) -> Image.Image:
    im = Image.open(path)
    w, h = im.size
    opts = CROP_OVERRIDES.get(path.name, {})
    h_bias = float(opts.get("horizontal_bias", DEFAULT_HORIZONTAL_BIAS))
    v_bias = float(opts.get("vertical_bias", DEFAULT_VERTICAL_BIAS))

    crop_h = h
    crop_w = min(w, int(h * TARGET_RATIO))
    if crop_w / crop_h > TARGET_RATIO:
        crop_w = int(crop_h * TARGET_RATIO)
    else:
        crop_h = int(crop_w / TARGET_RATIO)

    cx = int(w * h_bias)
    cy = int(h * v_bias)
    left = max(0, min(w - crop_w, cx - crop_w // 2))
    top = max(0, min(h - crop_h, cy - crop_h // 2))
    cropped = im.crop((left, top, left + crop_w, top + crop_h))
    if cropped.height > MAX_HEIGHT:
        scale = MAX_HEIGHT / cropped.height
        cropped = cropped.resize(
            (max(1, int(cropped.width * scale)), MAX_HEIGHT),
            Image.Resampling.LANCZOS,
        )
    return cropped


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name in ("image-1.jpg", "image-2.jpg", "image-3.jpg"):
        src = ASSETS / name
        dest = OUT / name
        cropped = crop_scene(src)
        cropped.save(dest, quality=88, optimize=True)
        box = CROP_OVERRIDES.get(name, {})
        print(
            name,
            "->",
            dest,
            cropped.size,
            dest.stat().st_size,
            f"bias=({box.get('horizontal_bias', DEFAULT_HORIZONTAL_BIAS)},"
            f"{box.get('vertical_bias', DEFAULT_VERTICAL_BIAS)})",
        )


if __name__ == "__main__":
    main()