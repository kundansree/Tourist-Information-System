from pathlib import Path
from PIL import Image, ImageOps

folder = Path("public/destinations")

total_original = 0
total_optimized = 0

for file in sorted(folder.glob("*.jpg")):

    original_size = file.stat().st_size

    with Image.open(file) as source:
        image = ImageOps.exif_transpose(source)
        image = image.convert("RGB")

        if file.stem == "hero":
            image.thumbnail((1920, 1920))
            quality = 85
        else:
            image.thumbnail((1000, 1000))
            quality = 82

        output = file.with_suffix(".webp")

        image.save(
            output,
            format="WEBP",
            quality=quality,
            method=6
        )

    optimized_size = output.stat().st_size

    reduction = (
        1 - optimized_size / original_size
    ) * 100

    total_original += original_size
    total_optimized += optimized_size

    print(
        f"{file.name:15} "
        f"{original_size / 1024:8.2f} KB -> "
        f"{optimized_size / 1024:8.2f} KB "
        f"({reduction:.1f}% smaller)"
    )

print("\nTOTAL RESULTS")
print("-" * 50)

print(
    f"Original:  "
    f"{total_original / 1024 / 1024:.2f} MB"
)

print(
    f"Optimized: "
    f"{total_optimized / 1024 / 1024:.2f} MB"
)

if total_original:
    print(
        f"Reduction: "
        f"{(1 - total_optimized / total_original) * 100:.2f}%"
    )
