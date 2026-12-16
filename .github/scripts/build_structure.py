#!/usr/bin/env python3
"""Build vault-structure.json: every course, its six head folders, and its files.

This is the data contract for the website. The site never needs to guess folder names:
it reads this one file. See STRUCTURE.md for the field list.

Usage: python3 .github/scripts/build_structure.py <output.json>
Run from the repository root, with full git history (fetch-depth: 0) for file dates.
"""
import datetime
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_manifest import collect, git  # noqa: E402

COURSE_DIR = re.compile(r"^(?P<code>[A-Z]+ ?\d+[A-Z]?) - (?P<title>.+)$")

# The convention. Keys are stable ids for the website; names are the real folder names.
HEAD_FOLDERS = [
    {"key": "intro", "name": "Course Intro", "label": "Course Intro",
     "holds": "Professor, grading percentages, time slot, syllabus and other introduction files"},
    {"key": "lectures", "name": "Lectures and Reviewers", "label": "Lectures and Reviewers",
     "holds": "Lessons from raw to finalized, plus reviewers",
     "subfolders": [
         {"key": "raw", "name": "Raw", "holds": "Slides, handouts, unprocessed lecture material"},
         {"key": "finalized", "name": "Finalized", "holds": "Finished lecture notes, YYYY-MM-DD Topic.md"},
         {"key": "reviewers", "name": "Reviewers", "holds": "Study reviewers as PDF or Word"}]},
    {"key": "seatworks", "name": "Seatworks", "label": "Seatworks", "holds": "Seatworks, assignments and discussions"},
    {"key": "laboratories", "name": "Laboratories", "label": "Laboratories",
     "holds": "One folder per laboratory: Laboratory 1 ... Laboratory n"},
    {"key": "quizzes", "name": "Quiz and Exams", "label": "Quiz and Exams", "holds": "Quiz and exam files"},
    {"key": "files", "name": "Files", "label": "Files", "holds": "Miscellaneous files of any kind"},
]


def file_entry(rec):
    name = os.path.basename(rec["path"])
    ext = name.rsplit(".", 1)[-1].lower() if "." in name else ""
    return {"name": name, "path": rec["path"], "ext": ext, "size": rec["size"], "date": rec["date"]}


def under(tree, prefix):
    return [file_entry(r) for r in tree if r["path"].startswith(prefix + "/")]


def frontmatter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    out = {}
    if m:
        for line in m.group(1).splitlines():
            k, _, v = line.partition(":")
            out[k.strip()] = v.strip()
    return out


def sections(text):
    """Split markdown into {heading: body} for '## ' headings."""
    out = {}
    for part in re.split(r"(?m)^(?=## )", text):
        if part.startswith("## "):
            head, _, body = part.partition("\n")
            out[head[3:].strip()] = body
    return out


def tables(body):
    """Return [{caption, columns, rows}] for every markdown table in body."""
    res, lines, i = [], body.splitlines(), 0
    caption = ""
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("|") and i + 1 < len(lines) and re.match(r"^\|[\s:|-]+\|?$", lines[i + 1]):
            cols = [c.strip() for c in ln.strip().strip("|").split("|")]
            rows = []
            i += 2
            while i < len(lines) and lines[i].startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            rows = [r for r in rows if any(r)]
            if rows:
                res.append({"caption": caption, "columns": cols, "rows": rows})
            continue
        if ln.strip() and not ln.startswith("|"):
            caption = re.sub(r"[*#]", "", ln).strip(": ").strip()
        i += 1
    return res


def read(path):
    try:
        with open(path, encoding="utf-8") as fh:
            return fh.read()
    except OSError:
        return ""


def lab_number(name):
    m = re.search(r"(\d+)\s*$", name)
    return int(m.group(1)) if m else 10**6


def build_course(folder, tree, warnings):
    m = COURSE_DIR.match(folder)
    code, title = m.group("code"), m.group("title")
    mine = [r for r in tree if r["path"].startswith(folder + "/")]
    intro_files = under(tree, f"{folder}/Course Intro")
    index = next((f for f in intro_files if f["name"].endswith(" Index.md")), None)
    introduction = next((f for f in intro_files if f["name"].endswith("Course Introduction.md")), None)
    fm = frontmatter(read(index["path"])) if index else {}
    secs = sections(read(index["path"])) if index else {}
    intro_text = read(introduction["path"]) if introduction else ""
    intro_secs = sections(intro_text)

    schedule = []
    for t in tables(secs.get("Class Schedule", "")):
        for row in t["rows"]:
            if len(row) >= 3:
                schedule.append({"day": row[0], "time": row[1], "room": row[2]})

    grading = []
    for head, body in intro_secs.items():
        if re.search(r"grad", head, re.I):
            for t in tables(body):
                grading.append({"section": re.sub(r"^\d+\.\s*", "", head), **t})

    email = re.search(r"[\w.+-]+@tip\.edu\.ph", intro_text + read(index["path"]) if index else intro_text)

    # Head folders and anything that does not belong.
    known = {h["name"] for h in HEAD_FOLDERS}
    for r in mine:
        rel = r["path"][len(folder) + 1:]
        if rel.split("/")[0] not in known:
            warnings.append(f"{r['path']}: outside the six head folders")
    lec_prefix = f"{folder}/Lectures and Reviewers"
    sub = {s["key"]: under(tree, f"{lec_prefix}/{s['name']}") for s in HEAD_FOLDERS[1]["subfolders"]}
    for r in mine:
        if r["path"].startswith(lec_prefix + "/") and r["path"].count("/") == folder.count("/") + 2:
            warnings.append(f"{r['path']}: put lecture files in Raw, Finalized or Reviewers")
    for n in sub["finalized"]:
        dm = re.match(r"^(\d{4}-\d{2}-\d{2}) (.+)\.md$", n["name"])
        if dm:
            n["lessonDate"], n["topic"] = dm.group(1), dm.group(2)

    lab_files = under(tree, f"{folder}/Laboratories")
    labs, loose = {}, []
    for f in lab_files:
        rel = f["path"][len(folder) + len("/Laboratories/"):]
        if "/" in rel:
            labs.setdefault(rel.split("/")[0], []).append(f)
        else:
            loose.append(f)
    for f in loose:
        warnings.append(f"{f['path']}: put laboratory files in a 'Laboratory N' folder")
    lab_items = []
    for name in sorted(labs, key=lambda n: (lab_number(n), n)):
        if not re.match(r"^Laboratory \d+$", name):
            warnings.append(f"{folder}/Laboratories/{name}: expected the name 'Laboratory N'")
        lab_items.append({"name": name, "number": lab_number(name), "path": f"{folder}/Laboratories/{name}", "files": labs[name]})

    def flat(key, name):
        return {"path": f"{folder}/{name}", "files": under(tree, f"{folder}/{name}")}

    folders = {
        "intro": {"path": f"{folder}/Course Intro", "files": intro_files},
        "lectures": {"path": lec_prefix, "raw": sub["raw"], "finalized": sub["finalized"], "reviewers": sub["reviewers"]},
        "seatworks": flat("seatworks", "Seatworks"),
        "laboratories": {"path": f"{folder}/Laboratories", "labs": lab_items, "loose": loose},
        "quizzes": flat("quizzes", "Quiz and Exams"),
        "files": flat("files", "Files"),
    }
    counts = {
        "raw": len(sub["raw"]), "finalized": len(sub["finalized"]), "reviewers": len(sub["reviewers"]),
        "seatworks": len(folders["seatworks"]["files"]), "laboratories": len(lab_items),
        "laboratoryFiles": len(lab_files), "quizzes": len(folders["quizzes"]["files"]),
        "files": len(folders["files"]["files"]),
    }
    counts["total"] = sum(1 for r in mine)
    return {
        "code": code,
        "slug": re.sub(r"\s+", "", code),
        "title": fm.get("course") or title,
        "folder": folder,
        "section": fm.get("section") or None,
        "term": fm.get("term") or None,
        "instructor": fm.get("instructor") or None,
        "email": email.group(0) if email else None,
        "schedule": schedule,
        "grading": grading,
        "intro": {"index": index["path"] if index else None, "introduction": introduction["path"] if introduction else None},
        "folders": folders,
        "counts": counts,
    }


def main(out_path):
    tree = collect()
    warnings = []
    names = sorted({r["path"].split("/")[0] for r in tree if COURSE_DIR.match(r["path"].split("/")[0])})
    courses = [build_course(n, tree, warnings) for n in names]
    for c in courses:
        for h in HEAD_FOLDERS:
            if not os.path.isdir(os.path.join(c["folder"], h["name"])):
                warnings.append(f"{c['folder']}: missing head folder '{h['name']}' (add a .gitkeep)")
    data = {
        "version": 1,
        "generated": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
        "commit": git("rev-parse", "HEAD").strip(),
        "headFolders": HEAD_FOLDERS,
        "courses": courses,
        "warnings": warnings,
    }
    with open(out_path, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
    print(f"Wrote {len(courses)} courses to {out_path} ({len(warnings)} warnings)")
    for w in warnings:
        print("  warning:", w)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
