#!/usr/bin/env python3
"""Read-only checks of static internal links and resource paths in sitemap pages."""
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
import json
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
HOST = "https://rootfrontier.systems"
class Document(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.references = []
        self.anchors = set()
        self.base = ""
    def handle_starttag(self, tag, pairs):
        a = dict(pairs)
        if a.get("id"):
            self.anchors.add(a["id"])
        if tag == "a" and a.get("name"):
            self.anchors.add(a["name"])
        if tag == "base" and a.get("href") and not self.base:
            self.base = a["href"]
        if tag in ("a", "area", "link") and "href" in a:
            self.references.append((tag, a["href"] or ""))
        if tag in ("script", "img", "iframe", "source", "video", "audio") and "src" in a:
            self.references.append((tag, a["src"] or ""))
    handle_startendtag = handle_starttag

def relative_target(url):
    parts = urlsplit(url)
    if parts.scheme not in ("http", "https") or parts.netloc.lower() != "rootfrontier.systems":
        return None
    name = unquote(parts.path).lstrip("/")
    target = (ROOT / name).resolve()
    if not target.is_relative_to(ROOT):
        return None
    if target.is_dir():
        target = target / "index.html"
    return target

def parse(file):
    doc = Document()
    doc.feed(file.read_text(encoding="utf-8"))
    return doc

sitemap = ET.parse(ROOT / "sitemap.xml")
pages = [e.text.strip() for e in sitemap.getroot().findall("{*}url/{*}loc") if e.text]
docs = {}
missing = defaultdict(set)
fragments = defaultdict(set)
checked = 0
for url in pages:
    source = relative_target(url)
    if not source or not source.is_file() or source.suffix.lower() != ".html":
        continue
    doc = docs.setdefault(source, parse(source)) if source not in docs else docs[source]
    base = urljoin(url, doc.base) if doc.base else url
    for tag, raw in doc.references:
        raw = raw.strip()
        if not raw or raw == "#":
            continue
        full = urljoin(base, raw)
        target = relative_target(full)
        if target is None:
            continue
        checked += 1
        if not target.is_file():
            missing[str(target.relative_to(ROOT))].add(str(source.relative_to(ROOT)) + " [" + tag + ": " + raw + "]")
            continue
        fragment = unquote(urlsplit(full).fragment)
        if fragment and not fragment.startswith(":~:text=") and tag in ("a", "area") and target.suffix.lower() == ".html":
            if target not in docs:
                docs[target] = parse(target)
            if fragment not in docs[target].anchors:
                fragments[str(target.relative_to(ROOT)) + "#" + fragment].add(str(source.relative_to(ROOT)))
report = {
    "sitemap_pages": len(pages),
    "internal_references_checked": checked,
    "missing_target_count": len(missing),
    "unresolved_static_fragment_count": len(fragments),
    "missing_targets": {k: sorted(v) for k, v in sorted(missing.items())},
    "fragments_requiring_runtime_review": {k: sorted(v) for k, v in sorted(fragments.items())},
}
print(json.dumps(report, ensure_ascii=False, indent=2))
# Dynamic fragment IDs are observations, not static failures.
raise SystemExit(1 if missing else 0)
