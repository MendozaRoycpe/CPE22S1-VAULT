#!/usr/bin/env python3
"""Write a file manifest for the dashboard: path, size, and last-commit date per file.

Usage: python3 .github/scripts/build_manifest.py <output.json>
Run from the repository root, with full git history (fetch-depth: 0).
"""
import datetime
import json
import os
import subprocess
import sys

# Top-level folders that hold website source, not vault content.
EXCLUDE_TOP = {"site"}


def git(*args):
    return subprocess.check_output(["git", "-c", "core.quotepath=false", *args], text=True)


def collect():
    """Return [{path, type, size, date}] for every tracked vault file (no dot-paths, no site/)."""
    tracked = [p for p in git("ls-files", "-z").split("\0") if p]
    tracked = [
        p for p in tracked
        if not any(part.startswith(".") for part in p.split("/"))
        and p.split("/")[0] not in EXCLUDE_TOP
        and os.path.isfile(p)
    ]

    latest = {}
    current = None
    for line in git("log", "--no-renames", "--name-only", "--format=@@%cI").splitlines():
        if line.startswith("@@"):
            current = line[2:]
        elif line and line not in latest:
            latest[line] = current

    return [
        {"path": p, "type": "blob", "size": os.path.getsize(p), "date": latest.get(p)}
        for p in sorted(tracked)
    ]


def main(out_path):
    tree = collect()
    manifest = {
        "generated": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
        "commit": git("rev-parse", "HEAD").strip(),
        "tree": tree,
    }
    with open(out_path, "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, separators=(",", ":"))
    print(f"Wrote {len(tree)} files to {out_path}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
