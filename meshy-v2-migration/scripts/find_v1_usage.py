#!/usr/bin/env python3
"""List likely Meshy API v1 usages in a project. Read-only.

Usage: python3 find_v1_usage.py [project_dir]

Prints file:line, a category, and the matching line, grouped by file. It skips
.env files, key files, binaries, dependency folders, and files git ignores (such
as stored responses), masks anything that looks like a Meshy API key, and drops
URL query strings. Generic patterns are only reported in files that mention
Meshy, so treat the output as a starting point, not a complete list.
"""

import os
import re
import subprocess
import sys

SKIP_DIRS = {
    ".git", ".hg", ".svn", "node_modules", ".venv", "venv", "env", "__pycache__",
    "dist", "build", ".next", ".nuxt", "out", "coverage", "target", "vendor",
    ".claude", ".agents", ".cursor", "meshy-v2-migration",
}
SKIP_FILE = re.compile(
    r"(^|/)\.env(\.[^/]*)?$|\.(pem|key|p12|pfx|crt|lock|min\.js|map|png|jpe?g|gif|webp|"
    r"ico|svg|glb|gltf|fbx|obj|mtl|stl|usdz|3mf|blend|zip|gz|tar|pdf|mp4|mov|wasm)$",
    re.IGNORECASE,
)
MAX_BYTES = 1_000_000
MESHY_FILE = re.compile(r"meshy|openapi/v[12]/", re.IGNORECASE)
SECRET = re.compile(r"msy_[A-Za-z0-9_\-]+")
QUERY = re.compile(r"(https?://[^\s\"'?]+)\?[^\s\"']*")

# (category, pattern, anywhere). Patterns with anywhere=True are specific to
# Meshy, so they're reported in every file; the rest only in files that mention
# Meshy, where they're less likely to be noise.
PATTERNS = [
    ("v1 endpoint path", r"openapi/v1/", True),
    ("Text to 3D path", r"/v2/text-to-3d", True),
    ("create response: reads result", r"""\[\s*["']result["']\s*\]|\.result\b""", False),
    ("removed: hd_texture", r"\bhd_texture\b", True),
    ("removed: model_type", r"\bmodel_type\b", False),
    ("removed: is_a_t_pose", r"\bis_a_t_pose\b", True),
    ("removed: ultra_mode", r"\bultra_mode\b", True),
    ("removed: art_style", r"\bart_style\b", False),
    ("removed: enable_original_uv", r"\benable_original_uv\b", True),
    ("renamed: remove_background (now background)", r"\bremove_background\b", False),
    ("removed: symmetry_mode, surface_mode", r"\b(symmetry_mode|surface_mode)\b", True),
    ("renamed: text_style_prompt, image_style_url", r"\b(text_style_prompt|image_style_url)\b", True),
    ("default changed: target_formats", r"\btarget_formats\b", True),
    ("rejected on v2 Remesh", r"\b(resize_height|resize_longest_side|origin_at|auto_size|convert_format_only)\b", True),
    ("texture input pair; removed on Rigging", r"\btexture_image_url\b", True),
    ("moved under output", r"\b(model_urls|texture_urls|thumbnail_urls)\b", True),
    ("removed except on Text to 3D: alpha_thumbnail, alpha_thumbnail_url", r"\balpha_thumbnail(_url)?\b", True),
    ("moved under output", r"\b(model_url|thumbnail_url|image_urls)\b", False),
    ("print formats (size cap)", r"""["'](stl|3mf)["']""", False),
    ("default changed: thin-wall check", r"print/(repair|analyze)", True),
    ("webhook handler", r"(?i)webhook", False),
    ("Meshy env variable", r"\bMESHY_[A-Z0-9_]+", True),
]
COMPILED = [(name, re.compile(rx), anywhere) for name, rx, anywhere in PATTERNS]


def iter_files(root):
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for name in filenames:
            path = os.path.join(dirpath, name)
            rel = os.path.relpath(path, root)
            if SKIP_FILE.search(rel):
                continue
            try:
                if os.path.getsize(path) <= MAX_BYTES:
                    yield rel, path
            except OSError:
                continue


def read_text(path):
    try:
        with open(path, "r", encoding="utf-8") as handle:
            return handle.read()
    except (OSError, UnicodeDecodeError):
        return None


def git_ignored(root, rels):
    try:
        result = subprocess.run(
            ["git", "-C", root, "check-ignore", "--stdin"],
            input="\n".join(rels), capture_output=True, text=True, timeout=60,
        )
    except (OSError, subprocess.SubprocessError):
        return set()
    return set(result.stdout.splitlines()) if result.returncode in (0, 1) else set()


def main():
    root = sys.argv[1] if len(sys.argv) > 1 else "."
    totals = {}
    files = list(iter_files(root))
    ignored = git_ignored(root, [rel for rel, _ in files])
    for rel, path in files:
        text = None if rel in ignored else read_text(path)
        if text is None:
            continue
        meshy_file = bool(MESHY_FILE.search(text))
        hits = []
        for number, line in enumerate(text.splitlines(), start=1):
            names = sorted(
                {
                    name
                    for name, rx, anywhere in COMPILED
                    if (anywhere or meshy_file) and rx.search(line)
                }
            )
            if names:
                shown = QUERY.sub(r"\1?<query>", SECRET.sub("msy_<redacted>", line.strip()))[:160]
                hits.append(f"  {rel}:{number}: [{', '.join(names)}] {shown}")
                for name in names:
                    totals[name] = totals.get(name, 0) + 1
        if hits:
            print(rel)
            print("\n".join(hits))
            print()
    print("Summary (matching lines per category):")
    for name in dict.fromkeys(name for name, _, _ in PATTERNS):
        if name in totals:
            print(f"  {name}: {totals[name]}")
    if not totals:
        print("  No Meshy usage found. Check that you ran this from the project root.")
    if ignored:
        count = len(ignored)
        print(f"Skipped {count} {'file' if count == 1 else 'files'} that git ignores. Check them yourself if they hold code.")


if __name__ == "__main__":
    main()
