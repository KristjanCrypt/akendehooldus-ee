#!/usr/bin/env python3
"""Turn the Astro build into a copy that works under a repo subpath.

GitHub Pages serves this project from /akendehooldus-ee/, so every internal
absolute URL ("/media/x.jpg", "/_astro/app.js", "/hinnakiri/") has to carry
that prefix. The production build stays untouched — this only rewrites a copy.

usage: python3 scripts/publish-pages.py dist /tmp/pages-out /akendehooldus-ee
"""

from __future__ import annotations

import re
import shutil
import sys
from pathlib import Path

URL_ATTR = re.compile(r'(?P<attr>\b(?:href|src|content))="(?P<value>[^"]*)"')
SRCSET_ATTR = re.compile(r'(?P<attr>\bsrcset)="(?P<value>[^"]*)"')
CSS_URL = re.compile(r'url\((?P<quote>["\']?)/(?!/)')

# Attributes whose value is a URL we should prefix. `content` is only rewritten
# when it already starts with "/" (og:image is absolute and stays that way).
URL_ATTRS = {"href", "src", "srcset"}


def prefix_base(value: str, base: str) -> str:
    if not value.startswith("/") or value.startswith("//"):
        return value
    return f"{base}{value}"


def rewrite_html(text: str, base: str) -> str:
    def attr_sub(match: re.Match[str]) -> str:
        attr, value = match.group("attr"), match.group("value")
        if attr == "srcset":
            parts = []
            for candidate in value.split(","):
                chunk = candidate.strip()
                if not chunk:
                    continue
                url, _, descriptor = chunk.partition(" ")
                parts.append(" ".join(filter(None, [prefix_base(url, base), descriptor.strip()])))
            return f'{attr}="{", ".join(parts)}"'
        if attr in URL_ATTRS:
            return f'{attr}="{prefix_base(value, base)}"'
        return match.group(0)

    text = URL_ATTR.sub(attr_sub, text)
    text = SRCSET_ATTR.sub(attr_sub, text)
    # The preview must never compete with the real site in search results.
    return text.replace("<head>", '<head>\n    <meta name="robots" content="noindex, nofollow" />', 1)


def rewrite_css(text: str, base: str) -> str:
    return CSS_URL.sub(lambda m: f'url({m.group("quote")}{base}/', text)


def main() -> int:
    if len(sys.argv) != 4:
        print(__doc__)
        return 2

    src, out, base = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]
    base = "/" + base.strip("/")

    if out.exists():
        shutil.rmtree(out)
    shutil.copytree(src, out)

    changed = 0
    for path in out.rglob("*"):
        if path.suffix == ".html":
            text = path.read_text(encoding="utf-8")
            new = rewrite_html(text, base)
        elif path.suffix == ".css":
            text = path.read_text(encoding="utf-8")
            new = rewrite_css(text, base)
        else:
            continue
        if new != text:
            path.write_text(new, encoding="utf-8")
            changed += 1

    (out / ".nojekyll").write_text("", encoding="utf-8")
    # Belt and braces: crawlers that ignore the meta tag still get told no.
    (out / "robots.txt").write_text("User-agent: *\nDisallow: /\n", encoding="utf-8")
    print(f"{changed} files rewritten for {base}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
