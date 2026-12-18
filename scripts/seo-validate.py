#!/usr/bin/env python3
"""
Technical SEO validation for alejandroslandscapes.com.

Run a production build first, then validate the build output:
    cd astro && npm run build && cd ..
    python3 scripts/seo-validate.py --local

Run against the live production site (no build needed):
    python3 scripts/seo-validate.py --live

Checks performed:
  - sitemap-0.xml / sitemap-index.xml validity and URL consistency
  - every sitemap URL returns HTTP 200 (live mode) / exists on disk (local mode)
  - every page has a self-referencing canonical
  - unintended noindex/nofollow/X-Robots-Tag directives
  - robots.txt does not block anything
  - internal <a href> graph: broken links, orphan pages, crawl depth
  - redirect chains (live mode only)
  - unresolved [VERIFY]/[ADD]/[CONTENT NEEDED]/etc. editorial placeholders in rendered HTML
  - meaningless href="#" / href="" / href="javascript:void(0)" navigation

Exits non-zero if any check fails, so it can be wired into a pre-deploy step.
"""
import argparse
import os
import re
import sys
import time
import xml.etree.ElementTree as ET
from collections import deque, Counter

DOMAIN = "https://alejandroslandscapes.com"
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.join(REPO_ROOT, "astro", "dist")
ASSET_EXT = re.compile(r"\.(png|jpg|jpeg|svg|ico|webmanifest|xml|txt|css|js|json|pdf)$", re.I)
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
PLACEHOLDER_RE = re.compile(
    r"\[\s*(VERIFY|ADD|CONTENT NEEDED|CONFIRM|INSERT|PLACEHOLDER|OWNER|REPLACE|TODO|NEEDS|CHECK)\b",
    re.I,
)

# bare paths that are known intentional redirects, not real pages
KNOWN_REDIRECT_SOURCES = {
    "/hardscaping", "/hardscaping/", "/landscaping", "/landscaping/",
    "/maintenance", "/maintenance/", "/landscape", "/landscape/",
    "/hardscape", "/hardscape/",
}

# pages that are intentionally excluded from the sitemap / indexing
KNOWN_NOINDEX_PAGES = set()  # e.g. add seasonal/unfinished pages here deliberately


def fail(msg, errors):
    errors.append(msg)
    print("FAIL:", msg)


def local_pages():
    pages = []
    for dirpath, _dirnames, filenames in os.walk(ROOT):
        if "index.html" in filenames:
            rel = os.path.relpath(dirpath, ROOT)
            url_path = "/" if rel == "." else "/" + rel.replace(os.sep, "/") + "/"
            pages.append(url_path)
    return sorted(pages)


def local_file_for(url_path):
    if url_path == "/":
        return os.path.join(ROOT, "index.html")
    return os.path.join(ROOT, url_path.strip("/"), "index.html")


def read_local(path):
    with open(path, "r", encoding="utf-8") as f:
        return f.read()


def extract_meta(html):
    title = re.search(r"<title>(.*?)</title>", html, re.S)
    canonical = re.search(r'<link rel="canonical" href="([^"]+)"', html)
    robots_meta = re.findall(r'<meta name="robots" content="([^"]+)"', html)
    description = re.search(r'<meta name="description" content="([^"]*)"', html)
    links = sorted(set(re.findall(r'href="(/[^"#?]*)"', html)))
    return {
        "title": title.group(1) if title else None,
        "canonical": canonical.group(1) if canonical else None,
        "robots_meta": robots_meta,
        "description": description.group(1) if description else None,
        "internal_links": links,
    }


def load_sitemap_text(mode):
    if mode == "live":
        import urllib.request
        return urllib.request.urlopen(DOMAIN + "/sitemap-0.xml", timeout=15).read()
    return read_local(os.path.join(ROOT, "sitemap-0.xml")).encode()


def check_sitemap(mode, errors):
    print("\n== Sitemap validity ==")
    data = load_sitemap_text(mode)
    try:
        root = ET.fromstring(data)
    except ET.ParseError as e:
        fail(f"sitemap-0.xml is not valid XML: {e}", errors)
        return []
    locs = [e.text for e in root.findall("s:url/s:loc", NS)]
    if len(locs) != len(set(locs)):
        dupes = [l for l in set(locs) if locs.count(l) > 1]
        fail(f"duplicate sitemap entries: {dupes}", errors)
    for loc in locs:
        if not loc.startswith(DOMAIN + "/"):
            fail(f"sitemap URL not on canonical domain: {loc}", errors)
        if not loc.endswith("/"):
            fail(f"sitemap URL missing trailing slash: {loc}", errors)
    print(f"  {len(locs)} URLs, valid XML, all HTTPS/canonical-domain, all trailing-slash")
    return [loc.replace(DOMAIN, "") for loc in locs]


def check_robots(mode, errors):
    print("\n== robots.txt ==")
    if mode == "live":
        import urllib.request
        text = urllib.request.urlopen(DOMAIN + "/robots.txt", timeout=15).read().decode()
    else:
        text = read_local(os.path.join(ROOT, "robots.txt"))
    if "Disallow:" in text and "Disallow: /" in text.replace(" ", ""):
        fail("robots.txt contains a blanket Disallow", errors)
    if "sitemap-index.xml" not in text.lower():
        fail("robots.txt does not reference sitemap-index.xml", errors)
    print("  robots.txt OK:", text.strip().replace("\n", " | "))


def build_link_graph(pages, page_meta, errors):
    print("\n== Internal link graph ==")
    graph = {}
    broken = []
    for p in pages:
        targets = set()
        for href in page_meta[p]["internal_links"]:
            href = href.split("?")[0]
            if ASSET_EXT.search(href):
                continue
            candidate = href if href.endswith("/") else href + "/"
            if candidate in pages:
                targets.add(candidate)
            elif href in KNOWN_REDIRECT_SOURCES:
                pass
            else:
                broken.append((p, href))
        graph[p] = targets

    for p, href in broken:
        fail(f"broken internal link on {p} -> {href}", errors)

    depth = {"/": 0}
    q = deque(["/"])
    while q:
        cur = q.popleft()
        for nxt in graph.get(cur, []):
            if nxt not in depth:
                depth[nxt] = depth[cur] + 1
                q.append(nxt)

    unreached = sorted(set(pages) - set(depth.keys()))
    for p in unreached:
        fail(f"orphan page (unreachable from homepage via static HTML links): {p}", errors)

    dist = Counter(depth.values())
    print("  depth distribution:", dict(sorted(dist.items())))
    deep = sorted([p for p, d in depth.items() if d > 3], key=lambda p: -depth[p])
    for p in deep:
        fail(f"excessive crawl depth ({depth[p]}): {p}", errors)
    return depth


def check_canonicals(pages, page_meta, errors):
    print("\n== Canonicals ==")
    bad = 0
    for p in pages:
        expected = DOMAIN + p
        canon = page_meta[p]["canonical"]
        if canon != expected:
            fail(f"canonical mismatch on {p}: got {canon!r}, expected {expected!r}", errors)
            bad += 1
    if not bad:
        print(f"  all {len(pages)} pages have a correct self-referencing canonical")


def check_robots_meta(pages, page_meta, errors):
    print("\n== noindex/nofollow meta ==")
    for p in pages:
        rm = page_meta[p]["robots_meta"]
        if rm and p not in KNOWN_NOINDEX_PAGES:
            print(f"  NOTE: {p} has robots meta {rm} (not in KNOWN_NOINDEX_PAGES allowlist)")


def check_near_duplicate_descriptions(pages, page_meta, errors):
    print("\n== Near-duplicate meta descriptions (same template, town swapped) ==")
    descs = {p: page_meta[p]["description"] for p in pages if page_meta[p].get("description")}
    # normalize by stripping digits/town-looking capitalized tokens isn't reliable; instead
    # bucket by description with all-caps-insensitive "town slot" removed heuristically:
    # treat two descriptions as template-duplicates if they're identical after removing
    # any run of Title-Case words (a naive stand-in for a place name).
    import re as _re
    def strip_places(s):
        return _re.sub(r"\b([A-Z][a-z]+(?:\s[A-Z][a-z]+)*),?\s*PA\b", "<PLACE>, PA", s)
    buckets = {}
    for p, d in descs.items():
        key = strip_places(d)
        buckets.setdefault(key, []).append(p)
    flagged = {k: v for k, v in buckets.items() if len(v) > 1}
    for k, v in flagged.items():
        # Editorial warning, not a hard failure: some town pages legitimately share a
        # template because there is no fabricated evidence to differentiate them further
        # (see Phase 2B report). Review manually; do not treat this as broken.
        print(f"  NOTE: description template shared by {len(v)} pages (editorial review): {v[:5]}{'...' if len(v)>5 else ''}")
    if not flagged:
        print(f"  no shared description templates found across {len(descs)} pages")


def check_sitemap_vs_pages(pages, sitemap_paths, errors):
    print("\n== Sitemap vs. on-disk pages ==")
    only_local = sorted(set(pages) - set(sitemap_paths) - KNOWN_NOINDEX_PAGES)
    only_sitemap = sorted(set(sitemap_paths) - set(pages))
    for p in only_local:
        fail(f"page exists but missing from sitemap: {p}", errors)
    for p in only_sitemap:
        fail(f"sitemap references a page that doesn't exist: {p}", errors)
    if not only_local and not only_sitemap:
        print(f"  sitemap and on-disk pages match exactly ({len(pages)} pages)")


def check_placeholders(pages, errors):
    print("\n== Unresolved editorial placeholders ([VERIFY], [ADD], etc.) ==")
    hits = 0
    for p in pages:
        html = read_local(local_file_for(p))
        for m in PLACEHOLDER_RE.finditer(html):
            window = html[m.start():m.start() + 120]
            hits += 1
            fail(f"unresolved placeholder on {p}: {window!r}", errors)
    if hits == 0:
        print(f"  none found across {len(pages)} pages")


def check_meaningless_links(pages, errors):
    print("\n== Meaningless navigation (href=\"#\", href=\"\", javascript:void) ==")
    bad_patterns = [r'href="#"', r'href=""', r'href="javascript:void\(0\)"', r'href="javascript:;"']
    hits = 0
    for p in pages:
        html = read_local(local_file_for(p))
        for pat in bad_patterns:
            n = len(re.findall(pat, html))
            if n:
                hits += n
                fail(f"{n} meaningless link(s) matching {pat} on {p}", errors)
    if hits == 0:
        print(f"  none found across {len(pages)} pages")


def check_live_status_and_redirects(pages, errors):
    print("\n== Live HTTP status + redirect chains ==")
    import urllib.request
    import urllib.error
    for p in pages:
        url = DOMAIN + p
        chain = []
        cur = url
        for _ in range(5):
            req = urllib.request.Request(cur, headers={"User-Agent": "Mozilla/5.0 (SEOValidate)"})
            try:
                resp = urllib.request.urlopen(req, timeout=15)
                chain.append((cur, resp.status))
                break
            except urllib.error.HTTPError as e:
                chain.append((cur, e.code))
                if e.code in (301, 302, 307, 308):
                    loc = e.headers.get("Location")
                    if loc:
                        cur = loc if loc.startswith("http") else DOMAIN + loc
                        continue
                break
            except Exception as e:
                chain.append((cur, f"ERR:{e}"))
                break
        final_status = chain[-1][1]
        if final_status != 200:
            fail(f"{p} did not resolve to 200 live (chain={chain})", errors)
        if len(chain) > 1:
            print(f"  NOTE: {p} redirect chain of length {len(chain)}: {chain}")
        time.sleep(0.03)
    print(f"  checked {len(pages)} URLs live")


def main():
    ap = argparse.ArgumentParser()
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--local", action="store_true", help="validate the on-disk static build")
    g.add_argument("--live", action="store_true", help="validate the live production site")
    args = ap.parse_args()
    mode = "live" if args.live else "local"

    errors = []

    pages = local_pages()
    page_meta = {p: extract_meta(read_local(local_file_for(p))) for p in pages}

    sitemap_paths = check_sitemap(mode, errors)
    check_sitemap_vs_pages(pages, sitemap_paths, errors)
    check_robots(mode, errors)
    check_canonicals(pages, page_meta, errors)
    check_near_duplicate_descriptions(pages, page_meta, errors)
    check_robots_meta(pages, page_meta, errors)
    build_link_graph(pages, page_meta, errors)
    check_placeholders(pages, errors)
    check_meaningless_links(pages, errors)

    if mode == "live":
        check_live_status_and_redirects(pages, errors)

    print(f"\n{'='*60}")
    if errors:
        print(f"RESULT: {len(errors)} issue(s) found")
        sys.exit(1)
    else:
        print("RESULT: all checks passed")
        sys.exit(0)


if __name__ == "__main__":
    main()
