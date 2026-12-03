<div align="center">

# CPE22S1 · Academic Vault

**A personal, semester-organized knowledge base for coursework and study files.**

`SY 2026–2027` · `First Semester` · `10 course folders` · `Obsidian-friendly`

[Browse courses](#-course-dashboard) · [How it's organized](#-how-the-vault-is-organized) · [Use with local models](#-using-this-vault-with-local-models) · [Get started](#-get-started) · [Privacy](#-privacy--safe-use)

</div>

---

## 👋 What is this?

This repository is my **academic-year file vault**: course notes, reference materials, assignments, reviewers, and other study files collected in one place. I use it as a source of context for locally run AI models and tools that can read or index files from a local folder.

> **Think of this repository as a document collection, not a ready-made database or API.** A local model or retrieval tool may need to parse and index the files before it can search them. The course folders and their index notes are the best starting points.

## 📚 Course dashboard

Select a course to open its folder. Where available, start with that folder's `Index.md` for course-specific navigation and context.

| Course | Subject | Open folder |
|---|---|---|
| **CPE 011A** | Database Management | [Open →](<CPE 011A - Database Management/>) |
| **CPE 013** | Logic Circuits and Design | [Open →](<CPE 013 - Logic Circuits and Design/>) |
| **CPE 015A** | Optimization Techniques | [Open →](<CPE 015A - Optimization Techniques/>) |
| **CPE 021A** | Computer Architecture and Organization | [Open →](<CPE 021A - Computer Architecture and Organization/>) |
| **CPE 111** | IoT and Applications | [Open →](<CPE 111 - IoT and Applications/>) |
| **CPE 18A** | Emerging Technologies 1 in CPE | [Open →](<CPE 18A - Emerging Technologies 1 in CPE/>) |
| **CPE 302** | Computer Networks | [Open →](<CPE 302 - Computer Networks/>) |
| **GEC 002** | Reading in Philippine History | [Open →](<GEC 002 - Reading in Philippine History/>) |
| **MATH 020** | Numerical Methods | [Open →](<MATH 020 - Numerical Methods/>) |
| **PATHFIT 4** | PathFit 4 | [Open →](<PATHFIT 4 - PathFit 4/>) |

<details>
<summary><strong>Other repository materials</strong></summary>

- [Schedules of friends](<SCHEDS OF FRIENDS/>) — personal scheduling material; see the privacy note below before sharing or indexing it.

</details>

## 🗂️ How the vault is organized

Each course has its own folder. The exact contents vary by course, but folders may include:

| Item | What to look for |
|---|---|
| `Index.md` | Course overview and links to related materials, when present |
| `Lecture Notes/` | Notes organized by class or topic, when present |
| `Reviewers/` | Quiz and exam study materials, when present |
| `Assignments/` | Activities and assignment files, when present |
| `Quizzes and Exams/` | Assessment-related materials, when present |
| `Files/` | Slides, handouts, and other course resources, when present |
| `LABORATORIES/` | Laboratory work, when present |

Folder names and available materials can change as the semester progresses. Use the actual course folder as the source of truth.

## 🤖 Using this vault with local models

This repository is intended to make my files available to tools running locally. A typical workflow is:

1. Clone or update this repository on the machine that runs the model or retrieval tool.
2. Select the relevant course folder—or the whole vault, if appropriate—as the tool's document source.
3. If the tool supports retrieval-augmented generation (RAG), let it parse and index the supported files locally.
4. Ask questions with a course or file scope, and verify answers against the linked source documents.

```bash
git clone https://github.com/MendozaRoycpe/CPE22S1-VAULT.git
cd CPE22S1-VAULT
```

To refresh an existing local copy:

```bash
git pull
```

**For better retrieval:** keep notes in text-readable formats where practical, preserve descriptive filenames, and use each course's index note to guide navigation. Model support for PDFs, notebooks, images, and other formats depends on the local tool and its configuration. This README does not expose a model endpoint or provide credentials.

## 🚀 Get started

### Browse on GitHub

Use the [course dashboard](#-course-dashboard) above, then open a course's `Index.md` if available.

### Open as an Obsidian vault

1. Install [Obsidian](https://obsidian.md/).
2. Clone the repository using the command above.
3. In Obsidian, choose **Open folder as vault** and select the cloned `CPE22S1-VAULT` directory.
4. Open a course folder and start with its index note.

## 🔒 Privacy & safe use

This repository is public. Before adding or sharing files, check them for private information—especially personal schedules, contact details, student records, credentials, API keys, and private links. Only index or share material you are authorized to use. Do not commit passwords, tokens, or other secrets.

## 📝 Maintenance notes

- Course contents and schedules may change; verify time-sensitive information against official sources.
- Keep course materials in their matching folders and update index notes when adding useful content.
- If syncing edits from multiple devices, pull before pushing and resolve conflicts before continuing.

---

<div align="center">
<sub>Personal academic vault · First Semester, SY 2026–2027</sub>
</div>
