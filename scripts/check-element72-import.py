#!/usr/bin/env python3
"""Offline checks for importer behavior and the checked-in catalog/assets."""

import importlib.util
import json
import re
import sys
import unittest
from pathlib import Path

sys.dont_write_bytecode = True
SPEC = importlib.util.spec_from_file_location("importer", Path(__file__).with_name("import-element72.py"))
importer = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(importer)
ROOT = importer.ROOT
URL = importer.ORIGIN + "/mammut-men-s-trail-low-black.html"


def product_page(config=None, price=2000, related=True):
    config = config or {
        "productId": "42",
        "attributes": {"147": {"code": "footwear_size", "options": [
            {"label": "UK 8", "products": ["421"]},
            {"label": "UK 9", "products": []},
        ]}},
    }
    modules = {"#product": {
        "Magento_Catalog/js/product/view/provider": {"data": {"items": {"42": {
            "id": 42, "url": URL, "price_info": {"regular_price": 2500},
        }}}},
        "Magento_Swatches/js/swatch-renderer": {"jsonConfig": config},
        "mage/gallery/gallery": {"data": [
            {"img": importer.ORIGIN + "/detail.jpg", "type": "image", "position": 0},
            {"img": importer.ORIGIN + "/main.jpg", "type": "image", "position": 1, "isMain": True},
            {"img": importer.ORIGIN + "/video.jpg", "type": "video", "position": 2},
        ]},
    }}
    if related:
        modules["#related"] = {"Magento_Swatches/js/swatch-renderer": {"jsonConfig": {
            "productId": "99", "attributes": {"1": {"code": "t_shirt_size", "options": [{"label": "XL", "products": ["991"]}]}},
        }}}
    return importer.Document(f'''
        <meta property="og:type" content="product">
        <meta property="og:title" content="MAMMUT Men's Trail Low (Black)">
        <meta property="product:price:amount" content="{price}">
        <meta property="product:price:currency" content="THB">
        <div class="product attribute overview"><div class="value"><p>Trail &amp; city.</p><p>Source specifications.</p></div></div>
        <script type="text/x-magento-init">{json.dumps(modules)}</script>
    ''')


class ImporterTests(unittest.TestCase):
    def test_primary_sizes_ignore_related_products(self):
        product, images, source_id = importer.parse_product(product_page(), URL, "MAMMUT", 3)
        self.assertEqual(product["sizes"], ["UK 8", "UK 9"])
        self.assertEqual(product["unavailableSizes"], ["UK 9"])
        self.assertEqual(product["colors"], ["Black"])
        self.assertEqual(product["audiences"], ["Men"])
        self.assertEqual(product["price"], 2000)
        self.assertEqual(product["oldPrice"], 2500)
        self.assertEqual(product["badge"], "Sale")
        self.assertEqual(product["desc"], "Trail & city. Source specifications.")
        self.assertEqual(images, [importer.ORIGIN + "/main.jpg", importer.ORIGIN + "/detail.jpg"])
        self.assertEqual(source_id, 42)

    def test_zero_price_and_missing_sizes_rejected(self):
        with self.assertRaises(ValueError):
            importer.parse_product(product_page(price=0), URL, "MAMMUT", 3)
        with self.assertRaisesRegex(ValueError, "Missing source size"):
            importer.parse_product(product_page(config={"productId": "42", "attributes": {}}), URL, "MAMMUT", 3)

    def test_bottle_cap_is_drinkware(self):
        self.assertEqual(importer.category("YETI RAMBLER BOTTLE WITH FLIP CHUG CAP", "YETI")[0], "Drinkware")
        self.assertEqual(importer.category("SNOW PEAK GRAPHIC CAP (BLACK)", "Snow Peak")[0], "Accessories")

    def test_sleeping_bags_and_specialized_equipment(self):
        self.assertEqual(importer.category("NANGA UDD BAG 450DX REGULAR (BEIGE) #F", "NANGA"), ("Outdoor Gear", "Sleeping Bags & Mats"))
        self.assertEqual(importer.category("MAMMUT GYM BASIC CHALK BAG (NEBLA) #F", "MAMMUT"), ("Outdoor Gear", "Climbing Gear"))
        self.assertEqual(importer.category("MAMMUT TAISS POLES", "MAMMUT"), ("Outdoor Gear", "Hiking Poles"))
        self.assertEqual(importer.category("Chrome URBAN EX 2.0 HANDLEBAR BLACK", "Chrome")[0], "Bags")
        self.assertEqual(importer.category("Patagonia NANO PUFF HOODY (BLACK)", "Patagonia"), ("Clothing", "Outerwear"))
        self.assertEqual(importer.category("Kelty LOW LOVESEAT DEEP LAKE/FALLEN ROCK", "Kelty"), ("Outdoor Gear", "Camp Furniture"))

    def test_source_host_restricted(self):
        with self.assertRaises(ValueError):
            importer.canonical("https://example.com/a.jpg")
        self.assertEqual(importer.canonical("/product.html?tracking=1"), importer.ORIGIN + "/product.html")


class CatalogTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.products = json.loads((ROOT / "data/imported-products.json").read_text())
        cls.curated = json.loads((ROOT / "data/curated-products.json").read_text())
        cls.report = json.loads((ROOT / "data/element72-import-report.json").read_text())

    def test_unique_ids_slugs_and_sources(self):
        base = (ROOT / "data/products.ts").read_text()
        ids = [p["id"] for p in self.curated + self.products] + [int(n) for n in re.findall(r"id: (\d+)", base)]
        slugs = [p["slug"] for p in self.curated + self.products] + re.findall(r'slug: "([^"]+)"', base)
        self.assertEqual(len(ids), len(set(ids)))
        self.assertEqual(len(slugs), len(set(slugs)))
        sources = [p["sourceUrl"] for p in self.curated + self.products]
        self.assertEqual(len(sources), len(set(sources)))

    def test_catalog_metadata_and_images(self):
        self.assertTrue(self.products)
        provenance = {p["slug"]: p for p in self.report["products"]}
        self.assertEqual(set(provenance), {p["slug"] for p in self.products})
        referenced = set()
        for p in self.products:
            with self.subTest(slug=p["slug"]):
                self.assertIn(p["cat"], {"Footwear", "Clothing", "Bags", "Accessories", "Drinkware", "Outdoor Gear"})
                self.assertIsInstance(p["price"], int)
                self.assertGreater(p["price"], 0)
                self.assertTrue(p["desc"].strip())
                self.assertNotIn("</script", p["desc"].lower())
                self.assertTrue(p["sizes"] and p["colors"])
                self.assertTrue(set(p.get("unavailableSizes", [])).issubset(p["sizes"]))
                if "oldPrice" in p:
                    self.assertGreater(p["oldPrice"], p["price"])
                self.assertEqual(p["sourceUrl"], importer.canonical(p["sourceUrl"]))
                self.assertEqual(p["img"], p["images"][0])
                self.assertEqual(provenance[p["slug"]]["sourceUrl"], p["sourceUrl"])
                self.assertEqual([i["localPath"] for i in provenance[p["slug"]]["images"]], p["images"])
                for image in p["images"]:
                    self.assertTrue(image.startswith("/products/imported/"))
                    path = ROOT / "public" / image.lstrip("/")
                    self.assertGreater(path.stat().st_size, 100)
                    data = path.read_bytes()
                    self.assertTrue(data.startswith(b"\xff\xd8\xff") or data.startswith(b"\x89PNG\r\n\x1a\n") or (data.startswith(b"RIFF") and data[8:12] == b"WEBP"))
                    referenced.add(path)
        self.assertEqual(set((ROOT / "public/products/imported").rglob("*.*")), referenced, "Orphaned downloaded images")


if __name__ == "__main__":
    unittest.main()
