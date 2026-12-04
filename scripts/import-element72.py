#!/usr/bin/env python3
"""Import a bounded selection of public Element72 products (Python stdlib only)."""

import argparse
import hashlib
import json
import re
import shutil
import subprocess
import sys
import time
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://www.element72.co.th"
OUTPUT = ROOT / "data/imported-products.json"
REPORT = ROOT / "data/element72-import-report.json"
BRANDS = {
    "KEEN": "top-brands/keen",
    "MAMMUT": "top-brands/mammut",
    "Gramicci": "top-brands/gramicci",
    "Patagonia": "top-brands/patagonia",
    "NANGA": "top-brands/nanga",
    "Snow Peak": "top-brands/snow-peak",
    "Topo Designs": "top-brands/topo-designs",
    "Chrome": "top-brands/chrome",
    "Kelty": "top-brands/kelty",
    "YETI": "top-brands/yeti",
    "Mosh!": "top-brands/mosh",
    "Earthwell": "top-brands/earthwell",
    "Black + Blum": "top-brands/black-blum",
    "RAEN": "top-brands/raen",
    "Gerber": "top-brands/gerber",
    "Goal Zero": "our-picks/goal-zero",
    "BioLite": "our-picks/biolite",
    "UCO Gear": "our-picks/uco-gear",
    "NEMO Equipment": "our-picks/nemo-equipment",
    "LifeStraw": "our-picks/lifestraw",
}
DEFAULT_BRANDS = [
    "MAMMUT", "Patagonia", "NANGA", "Topo Designs", "Chrome",
    "Kelty", "YETI", "Mosh!", "RAEN", "Goal Zero",
]


class Node:
    def __init__(self, tag="", attrs=()):
        self.tag, self.attrs, self.children = tag, dict(attrs), []

    def has(self, *classes):
        return set(classes).issubset(self.attrs.get("class", "").split())

    def find(self, predicate):
        for child in self.children:
            if isinstance(child, Node):
                if predicate(child):
                    yield child
                yield from child.find(predicate)

    def text(self):
        return " ".join(c.text() if isinstance(c, Node) else c for c in self.children)


class Document(HTMLParser):
    VOID = set("area base br col embed hr img input link meta param source track wbr".split())

    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.root = Node()
        self.stack = [self.root]
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs)
        self.stack[-1].children.append(node)
        if tag not in self.VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in self.VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        self.stack[-1].children.append(data)


def clean(text):
    return re.sub(r"\s+", " ", text).strip()


def canonical(url):
    parts = urlsplit(urljoin(ORIGIN, url))
    if parts.hostname not in {"element72.co.th", "www.element72.co.th"}:
        raise ValueError(f"Unexpected source host: {parts.hostname}")
    return ORIGIN + parts.path


def download(url, destination, delay):
    canonical(url)  # Only read public content on the requested site.
    if destination.exists():
        return
    destination.parent.mkdir(parents=True, exist_ok=True)
    for attempt in range(3):
        try:
            time.sleep(delay)
            # curl uses the OS trust store, including managed network certificates.
            result = subprocess.run([
                "curl", "--silent", "--show-error", "--fail", "--location",
                "--proto", "=https", "--proto-redir", "=https", "--max-time", "40",
                "--user-agent", "Element72CatalogImporter/1.0", url,
            ], check=True, capture_output=True)
            data = result.stdout
            if not data:
                raise ValueError("Empty response")
            if destination.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}:
                if not (data.startswith(b"\xff\xd8\xff") or data.startswith(b"\x89PNG\r\n\x1a\n") or (data.startswith(b"RIFF") and data[8:12] == b"WEBP")):
                    raise ValueError("Expected JPEG, PNG or WebP image bytes")
            destination.write_bytes(data)
            return
        except Exception:
            if attempt == 2:
                raise
            time.sleep(attempt + 1)


def page(url, cache, delay):
    target = cache / (hashlib.sha256(url.encode()).hexdigest() + ".html")
    download(url, target, delay)
    return Document(target.read_text())


def modules(document):
    for script in document.root.find(lambda n: n.tag == "script" and n.attrs.get("type") == "text/x-magento-init"):
        try:
            data = json.loads(script.text())
        except (ValueError, TypeError):
            continue
        for components in data.values():
            if isinstance(components, dict):
                yield from components.items()


def category(name, brand):
    text = name.lower()
    if brand in {"YETI", "Mosh!", "Earthwell", "Black + Blum", "LifeStraw"} or re.search(r"\b(mug|tumbler|bottle|cup)\b", text):
        sub = "Coolers" if "cooler" in text or "tundra" in text else "Food Containers" if re.search(r"lunch|food|bowl", text) else "Bottles & Drinkware"
        return "Drinkware", sub
    if re.search(r"\b(cap|hat|beanie|sock|socks|sunglasses|belt|wallet|pouch|key chain|keychain|carabiner|pass case)\b", text) or brand == "RAEN":
        return "Accessories", "Sunglasses" if brand == "RAEN" else "Caps & Accessories"
    if re.search(r"sleeping|sleep\s+bag|\budd bag\b|\btensor\b", text):
        return "Outdoor Gear", "Sleeping Bags & Mats"
    if "chalk bag" in text:
        return "Outdoor Gear", "Climbing Gear"
    if re.search(r"\b(backpack|pack|bag|sacoche|tote|klettersack|sling|rucksack|duffel)\b", text):
        return "Bags", "Bags"
    if brand == "KEEN" or re.search(r"\b(shoes?|sandals?|boots?)\b", text) or (brand == "MAMMUT" and re.search(r"\b(low|mid)\b", text)):
        return "Footwear", "Sandals" if re.search(r"newport|uneek|shanti|hyperport|hyperflt|sandal", text) else "Shoes"
    if re.search(r"\b(tee|shirt|t-shirt|pants?|shorts?|jacket|hoodie|hoody|sweater|pullover|parka|vest|skirt)\b", text):
        sub = "Outerwear" if re.search(r"jacket|hoodie|hoody|sweater|pullover|parka|vest", text) else "Pants & Shorts" if re.search(r"pants?|shorts?|skirt", text) else "Tops"
        return "Clothing", sub
    if brand == "Chrome":
        return "Bags", "Bags"
    if brand in {"Gramicci", "Patagonia", "NANGA"}:
        raise ValueError(f"Unrecognized apparel category: {name}")
    if re.search(r"chair|table|loveseat|lowdown|stool|bench", text):
        sub = "Camp Furniture"
    elif "poles" in text:
        sub = "Hiking Poles"
    elif brand == "Goal Zero" and not re.search(r"light|lantern|lighthouse|torch", text):
        sub = "Solar & Power"
    elif re.search(r"light|lantern|lighthouse|headlamp|hozuki|alpenglow", text):
        sub = "Lighting"
    elif re.search(r"stove|firepit|campstove", text):
        sub = "Stoves & Fire"
    else:
        sub = "Kits & Utensils"
    return "Outdoor Gear", sub


def parse_product(document, url, brand, max_images):
    meta = {n.attrs.get("property", n.attrs.get("name")): n.attrs.get("content", "") for n in document.root.find(lambda n: n.tag == "meta")}
    if meta.get("og:type") != "product" or meta.get("product:price:currency") != "THB":
        raise ValueError("Not a THB product page")
    name = clean(meta["og:title"])
    cat, sub = category(name, brand)
    price = float(meta["product:price:amount"])
    if price <= 0 or not price.is_integer():
        raise ValueError(f"Unsupported price: {price}")
    provider, configs, gallery = {}, [], []
    for module, config in modules(document):
        if module == "Magento_Catalog/js/product/view/provider":
            items = config.get("data", {}).get("items", {})
            provider = next((v for v in items.values() if canonical(v["url"]) == url), {})
        if isinstance(config, dict) and "jsonConfig" in config:
            configs.append(config["jsonConfig"])
        if module == "mage/gallery/gallery":
            gallery = config.get("data", [])
    config = next((c for c in configs if str(c.get("productId")) == str(provider.get("id"))), {})
    sizes, colors, unavailable = [], [], []
    for attribute in config.get("attributes", {}).values():
        options = attribute.get("options", [])
        labels = [clean(o["label"]) for o in options]
        if "size" in attribute.get("code", ""):
            sizes.extend(labels)
            unavailable.extend(clean(o["label"]) for o in options if not o.get("products"))
        if "color" in attribute.get("code", ""):
            colors.extend(labels)
    if not sizes and cat in {"Clothing", "Footwear"}:
        raise ValueError("Missing source size options")
    title_size = re.search(r"\s#(?!F$)([^#]+)$", name)
    sizes = list(dict.fromkeys(sizes or ([title_size[1]] if title_size else ["One Size"])))
    if not colors:
        color = re.search(r"\(([^()]+)\)(?:\s*#[^#]*)?\s*$", name)
        colors = [color[1].title() if color and color[1].upper() not in {"BS", "F", "ONE SIZE"} else "As pictured"]
    descriptions = []
    for node in document.root.find(lambda n: n.has("product", "attribute", "overview") or n.has("product", "attribute", "description")):
        value = next(node.find(lambda n: n.has("value")), None)
        if value and clean(value.text()):
            descriptions.append(clean(value.text()))
    description = "\n\n".join(dict.fromkeys(descriptions)) or clean(meta.get("og:description", ""))
    if not description:
        raise ValueError("Missing source description")
    gallery = sorted([i for i in gallery if i.get("type") == "image"], key=lambda i: (not i.get("isMain", False), float(i.get("position", 0))))
    image_urls = list(dict.fromkeys(i["img"] for i in gallery if i.get("img")))[:max_images]
    if not image_urls:
        image_urls = [meta["og:image"]]
    info = provider.get("price_info", {})
    regular = float(info.get("regular_price", price))
    product = {
        "slug": unquote(urlsplit(url).path.rsplit("/", 1)[-1]).removesuffix(".html"),
        "name": name, "brand": brand, "cat": cat, "price": int(price),
        "sourceUrl": url, "colors": list(dict.fromkeys(colors)), "sizes": sizes,
        "desc": description,
        "audiences": ["Kids"] if re.search(r"\b(kids?|youth|children)\b", name, re.I) else ["Women"] if re.search(r"\bwomen", name, re.I) else ["Men"] if re.search(r"\bmen", name, re.I) else ["Men", "Women"],
        "subcategory": sub,
        "activities": ["hiking-trail", "travel-city"] if (cat == "Footwear" and sub == "Shoes") or sub == "Hiking Poles" else ["water-beach", "travel-city"] if cat == "Footwear" else ["cycling-commute", "travel-city"] if brand == "Chrome" else ["camping", "travel-city"],
        "collections": [],
    }
    if regular > price:
        product.update(oldPrice=int(regular), badge="Sale")
    if unavailable:
        product["unavailableSizes"] = unavailable
    return product, image_urls, provider.get("id")


def write_json(path, value):
    temporary = path.with_suffix(".tmp")
    temporary.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n")
    temporary.replace(path)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--per-brand", type=int, default=1, help="Target total imported products per brand")
    parser.add_argument("--max-images", type=int, default=1)
    parser.add_argument("--brands", nargs="+", choices=list(BRANDS), default=DEFAULT_BRANDS)
    parser.add_argument("--cache", type=Path, default=Path("/tmp/element72-import-cache"))
    parser.add_argument("--delay", type=float, default=0.3, help="Pause between source requests in seconds")
    args = parser.parse_args()
    if not 1 <= args.per_brand <= 20 or not 1 <= args.max_images <= 5 or args.delay < 0.25:
        parser.error("Use 1–20 products/brand, 1–5 images/product and delay >= 0.25")
    products = json.loads(OUTPUT.read_text()) if OUTPUT.exists() else []
    curated = json.loads((ROOT / "data/curated-products.json").read_text())
    base = (ROOT / "data/products.ts").read_text()
    used_slugs = {p["slug"] for p in curated + products} | set(re.findall(r'slug: "([^"]+)"', base))
    used_files = {Path(p["img"]).name for p in curated + products} | set(re.findall(r'/([^/"\n]+\.(?:jpg|png|webp))"', base))
    next_id = max([999] + [p["id"] for p in curated + products]) + 1
    report = json.loads(REPORT.read_text()) if REPORT.exists() else {"source": ORIGIN, "products": [], "failures": []}
    added, failures = 0, []
    for brand in args.brands:
        needed = args.per_brand - sum(p["brand"] == brand for p in products)
        if needed <= 0:
            continue
        listing_url = f"{ORIGIN}/brand/{BRANDS[brand]}.html"
        try:
            listing = page(listing_url, args.cache, args.delay)
            grid = next(listing.root.find(lambda n: n.tag == "ol" and n.has("product-items")), None)
            if grid is None:
                raise ValueError("No product grid")
            candidates, seen = [], set()
            for link in grid.find(lambda n: n.tag == "a" and n.has("product-item-link") and n.attrs.get("href")):
                if clean(link.text()).casefold() == "free gift wrapping":
                    continue
                url = canonical(link.attrs["href"])
                slug = unquote(urlsplit(url).path.rsplit("/", 1)[-1]).removesuffix(".html")
                if url not in seen and slug not in used_slugs:
                    seen.add(url)
                    candidates.append((url, clean(link.text())))
            # Prefer different models to rows of the same item in different colors.
            models, primary, secondary = set(), [], []
            for item in candidates:
                model = re.sub(r"\([^)]*\)", "", item[1]).strip().casefold()
                (secondary if model in models else primary).append(item)
                models.add(model)
            print(f"{brand}: {len(candidates)} candidates, importing up to {needed}", flush=True)
            for url, _ in primary + secondary:
                if needed <= 0:
                    break
                try:
                    product, image_urls, source_id = parse_product(page(url, args.cache, args.delay), url, brand, args.max_images)
                    if Path(urlsplit(image_urls[0]).path).name in used_files:
                        continue
                    local_images = []
                    staged_images = []
                    for index, image_url in enumerate(image_urls):
                        extension = Path(urlsplit(image_url).path).suffix.lower()
                        if extension not in {".jpg", ".jpeg", ".png", ".webp"}:
                            raise ValueError(f"Unsupported image extension {extension}")
                        relative = f"/products/imported/{product['slug']}/{index + 1}{extension}"
                        staged = args.cache / "images" / (hashlib.sha256(image_url.encode()).hexdigest() + extension)
                        download(image_url, staged, args.delay)
                        staged_images.append(staged)
                        local_images.append(relative)
                    for staged, relative in zip(staged_images, local_images):
                        destination = ROOT / "public" / relative.lstrip("/")
                        destination.parent.mkdir(parents=True, exist_ok=True)
                        shutil.copyfile(staged, destination)
                    product.update(id=next_id, img=local_images[0], images=local_images)
                    products.append(product)
                    report["products"].append({
                        "slug": product["slug"], "sourceUrl": url, "sourceProductId": source_id,
                        "listingUrl": listing_url, "importedAt": datetime.now(timezone.utc).isoformat(),
                        "images": [{"sourceUrl": u, "localPath": p} for u, p in zip(image_urls, local_images)],
                    })
                    used_slugs.add(product["slug"])
                    used_files.add(Path(urlsplit(image_urls[0]).path).name)
                    next_id += 1
                    needed -= 1
                    added += 1
                    write_json(OUTPUT, products)
                    write_json(REPORT, report)
                    print(f"  + {product['name']} ({len(local_images)} images)", flush=True)
                except Exception as error:
                    failures.append({"sourceUrl": url, "error": str(error)})
                    print(f"  skipped {url}: {error}", file=sys.stderr, flush=True)
        except Exception as error:
            failures.append({"sourceUrl": listing_url, "error": str(error)})
            print(f"{brand}: {error}", file=sys.stderr, flush=True)
    if added or failures:
        report["failures"] = failures
        write_json(REPORT, report)
    print(f"Added {added}; imported catalog total {len(products)}; skipped/errors {len(failures)}", flush=True)
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
