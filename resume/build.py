"""Build the resume from resume.json into HTML, PDF, DOCX and Markdown.

Usage:  python resume/build.py
Output: resume/out/, then copied into public/ for the website

Layout rules (for both job-application parsers and people):
single column, standard section names, real text (no images or text boxes),
no tables or columns, dates on the same line as the job title.
"""

import html
import json
import shutil
import subprocess
import tempfile
import time
from pathlib import Path

from docx import Document
from docx.enum.text import WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

HERE = Path(__file__).resolve().parent
OUT = HERE / "out"
NAME = "DG_Resume_2026"
DATA = json.loads((HERE / "resume.json").read_text(encoding="utf-8"))
ACCENT = "#1a3a5f"

BROWSERS = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
]


def e(text: str) -> str:
    return html.escape(text, quote=True)


def dates(role: dict) -> str:
    return f"{role['start']} – {role['end']}"


# ---------------------------------------------------------------- HTML / PDF
def build_html() -> str:
    b = DATA["basics"]
    links = " · ".join(f'<a href="{e(l["url"])}">{e(l["label"])}</a>' for l in b["links"])
    contact = f'{e(b["location"])} · {e(b["email"])} · {e(b["phone"])}'

    exp = []
    for job in DATA["experience"]:
        for i, role in enumerate(job["roles"]):
            head = (
                f'<div class="row"><span><b>{e(job["company"])}</b> · {e(job["location"])}</span></div>'
                if i == 0
                else ""
            )
            bullets = "".join(f"<li>{e(x)}</li>" for x in role["bullets"])
            exp.append(
                f'<div class="job">{head}'
                f'<div class="row"><span class="title">{e(role["title"])}</span>'
                f'<span class="date">{e(dates(role))}</span></div>'
                f"<ul>{bullets}</ul></div>"
            )

    skills = "".join(f'<li><b>{e(s["group"])}:</b> {e(s["items"])}</li>' for s in DATA["skills"])
    edu = "".join(
        f'<div class="row"><span><b>{e(x["school"])}</b> · {e(x["degree"])}</span>'
        f'<span class="date">{e(x["date"])}</span></div>'
        for x in DATA["education"]
    )
    certs = e(" · ".join(DATA["certifications"]))

    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>{e(b["name"])} – Resume</title>
<style>
  @page {{ size: Letter; margin: 0.4in 0.5in; }}
  * {{ box-sizing: border-box; }}
  body {{ font-family: Calibri, Carlito, "Segoe UI", Arial, sans-serif; font-size: 10pt; line-height: 1.24;
         color: #1b1f24; margin: 0; font-variant-ligatures: none; font-feature-settings: "liga" 0, "clig" 0; }}
  h1 {{ font-size: 21pt; margin: 0; letter-spacing: .01em; color: {ACCENT}; }}
  .headline {{ font-size: 10.5pt; font-weight: 600; margin: 1pt 0 2pt; }}
  .contact {{ font-size: 9.5pt; color: #3a434d; }}
  a {{ color: inherit; text-decoration: none; }}
  h2 {{ font-size: 10.5pt; text-transform: uppercase; letter-spacing: .08em; color: {ACCENT};
        border-bottom: 1.2px solid {ACCENT}; margin: 7pt 0 2pt; padding-bottom: 1pt; }}
  p {{ margin: 0; }}
  .row {{ display: flex; justify-content: space-between; gap: 12pt; }}
  .title {{ font-weight: 600; font-style: italic; }}
  .date {{ white-space: nowrap; font-weight: 600; }}
  .job {{ margin-top: 3pt; }}
  ul {{ margin: 1pt 0 0; padding-left: 13pt; }}
  li {{ margin: 0 0 1pt; }}
  ul.skills {{ list-style: none; padding-left: 0; }}
</style></head>
<body>
<header>
  <h1>{e(b["name"])}</h1>
  <div class="headline">{e(b["headline"])}</div>
  <div class="contact">{contact}<br>{links}</div>
</header>
<h2>Summary</h2><p>{e(b["summary"])}</p>
<h2>Experience</h2>{"".join(exp)}
<h2>Skills</h2><ul class="skills">{skills}</ul>
<h2>Education &amp; Certifications</h2>{edu}<p>{certs}</p>
</body></html>"""


def build_pdf(html_path: Path) -> Path:
    browser = next((p for p in BROWSERS if Path(p).exists()), None)
    if not browser:
        raise SystemExit("No Edge or Chrome found for PDF rendering")
    pdf = OUT / f"{NAME}.pdf"
    # A throwaway profile keeps headless Edge from attaching to an open browser and hanging.
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        subprocess.run(
            [browser, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--no-first-run",
             f"--user-data-dir={profile}", f"--print-to-pdf={pdf}", html_path.as_uri()],
            check=True, capture_output=True, timeout=90,
        )
        # The Edge launcher can return before the PDF is fully written.
        deadline = time.monotonic() + 30
        while not (pdf.exists() and b"%%EOF" in pdf.read_bytes()[-32:]) and time.monotonic() < deadline:
            time.sleep(0.2)
    return pdf


# ---------------------------------------------------------------- DOCX
def build_docx() -> Path:
    b = DATA["basics"]
    doc = Document()
    sec = doc.sections[0]
    sec.page_width, sec.page_height = Inches(8.5), Inches(11)
    sec.top_margin = sec.bottom_margin = Inches(0.4)
    sec.left_margin = sec.right_margin = Inches(0.5)
    right_tab = sec.page_width - sec.left_margin - sec.right_margin
    accent = RGBColor(0x1A, 0x3A, 0x5F)

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(9.8)
    normal.paragraph_format.space_after = Pt(0)
    normal.paragraph_format.line_spacing = 1.0

    def para(text="", bold=False, size=None, color=None, italic=False, after=0):
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(after)
        if text:
            r = p.add_run(text)
            r.bold, r.italic = bold, italic
            if size:
                r.font.size = Pt(size)
            if color:
                r.font.color.rgb = color
        return p

    def heading(text):
        p = para(text.upper(), bold=True, size=10.5, color=accent)
        p.paragraph_format.space_before = Pt(5)
        p.paragraph_format.space_after = Pt(2)
        pbdr = OxmlElement("w:pBdr")
        bottom = OxmlElement("w:bottom")
        for k, v in {"w:val": "single", "w:sz": "8", "w:space": "1", "w:color": "1A3A5F"}.items():
            bottom.set(qn(k), v)
        pbdr.append(bottom)
        p._p.get_or_add_pPr().append(pbdr)

    def left_right(left_runs, right):
        p = doc.add_paragraph()
        p.paragraph_format.tab_stops.add_tab_stop(right_tab, WD_TAB_ALIGNMENT.RIGHT)
        for text, bold, italic in left_runs:
            r = p.add_run(text)
            r.bold, r.italic = bold, italic
        if right:
            p.add_run("\t" + right).bold = True
        return p

    def bullet(text, prefix=None):
        p = doc.add_paragraph(style="List Bullet")
        p.paragraph_format.space_after = Pt(0.5)
        p.paragraph_format.left_indent = Inches(0.18)
        if prefix:
            p.add_run(prefix + " ").bold = True
        p.add_run(text)

    para(b["name"], bold=True, size=20, color=accent)
    para(b["headline"], bold=True, size=10.5)
    para(f'{b["location"]} · {b["email"]} · {b["phone"]}', size=9.5)
    para(" · ".join(l["label"] for l in b["links"]), size=9.5)

    heading("Summary")
    para(b["summary"])

    heading("Experience")
    for job in DATA["experience"]:
        for i, role in enumerate(job["roles"]):
            if i == 0:
                p = left_right([(job["company"], True, False), (f' · {job["location"]}', False, False)], "")
                p.paragraph_format.space_before = Pt(3)
            left_right([(role["title"], True, True)], dates(role))
            for x in role["bullets"]:
                bullet(x)

    heading("Skills")
    for s in DATA["skills"]:
        p = para()
        p.add_run(s["group"] + ": ").bold = True
        p.add_run(s["items"])

    heading("Education & Certifications")
    for x in DATA["education"]:
        left_right([(x["school"], True, False), (f' · {x["degree"]}', False, False)], x["date"])

    para(" · ".join(DATA["certifications"]))

    path = OUT / f"{NAME}.docx"
    doc.save(path)
    return path


# ---------------------------------------------------------------- Markdown (for AI agents)
def build_md() -> Path:
    b = DATA["basics"]
    lines = [f'# {b["name"]}', "", f'**{b["headline"]}**', "",
             f'{b["location"]} | {b["email"]} | {b["phone"]}', "",
             " | ".join(f'[{l["label"]}]({l["url"]})' for l in b["links"]), "",
             "## Summary", "", b["summary"], "", "## Experience", ""]
    for job in DATA["experience"]:
        lines.append(f'### {job["company"]} ({job["location"]})')
        for role in job["roles"]:
            lines += ["", f'**{role["title"]}**, {dates(role)}', ""]
            lines += [f"- {x}" for x in role["bullets"]]
        lines.append("")
    lines += ["## Skills", ""] + [f'- **{s["group"]}:** {s["items"]}' for s in DATA["skills"]]
    lines += ["", "## Education & Certifications", ""] + [f'- {x["school"]}, {x["degree"]}, {x["date"]}' for x in DATA["education"]]
    lines += [f"- {c}" for c in DATA["certifications"]]
    path = OUT / f"{NAME}.md"
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return path


if __name__ == "__main__":
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    html_path = OUT / f"{NAME}.html"
    html_path.write_text(build_html(), encoding="utf-8")
    for p in (html_path, build_pdf(html_path), build_docx(), build_md()):
        print("wrote", p)

    # Publish: the website serves these from public/ and reads resume.json at build time.
    # Also publish versionless David_Gao_Resume.* files so shared links stay stable across years.
    public = HERE.parent / "public"
    for ext in ("pdf", "docx", "md"):
        src = OUT / f"{NAME}.{ext}"
        for target_name in (src.name, f"David_Gao_Resume.{ext}"):
            shutil.copy2(src, public / target_name)
            print("published", public / target_name)
    shutil.copy2(HERE / "resume.json", public / "resume.json")
    print("published", public / "resume.json")
