#!/usr/bin/env python3
"""Build submission/01_Report.pdf, 03_AI_Evidence.pdf, 05_presentation.pptx from the repo sources.
Run from repo root: python3 tools/build_submission.py   (needs: python markdown, python-pptx; Node.js playwright for PDF)"""
import base64, csv, html, pathlib, re, subprocess, markdown
from pptx import Presentation
from pptx.util import Inches, Pt
R = pathlib.Path(__file__).resolve().parent.parent
CSS = "body{font:11pt/1.45 Arial,sans-serif;margin:0;color:#111}h1{font-size:20pt;border-bottom:2px solid #a63f24;padding-bottom:4px}h2{font-size:14pt;margin-top:18px}h3{font-size:12pt}table{border-collapse:collapse;width:100%;font-size:8.5pt;margin:8px 0}td,th{border:1px solid #999;padding:3px 5px;vertical-align:top;word-break:break-word}th{background:#eee}pre,code{font:8.5pt Consolas,monospace;white-space:pre-wrap;word-break:break-word}pre{background:#f4f4f4;padding:6px;border-radius:3px}img{max-width:100%}.pb{page-break-before:always}"
def img_inline(md, base):
    def f(m):
        p = (base / m.group(2)).resolve()
        if p.exists() and p.suffix == '.png':
            return f"![{m.group(1)}](data:image/png;base64,{base64.b64encode(p.read_bytes()).decode()})"
        return m.group(0)
    return re.sub(r'!\[([^\]]*)\]\(([^)]+)\)', f, md)
def md2html(path):
    t = path.read_text(encoding='utf-8')
    t = img_inline(t, path.parent)
    return markdown.markdown(t, extensions=['tables', 'fenced_code'])
def csv_table(p):
    rows = list(csv.reader(open(p, encoding='utf-8')))
    return "<table>" + "".join("<tr>" + "".join(f"<{'th' if i==0 else 'td'}>{html.escape(c)}</{'th' if i==0 else 'td'}>" for c in r) + "</tr>" for i, r in enumerate(rows)) + "</table>"
def pdf(parts, out, title):
    body = "".join(f'<div class="{"pb" if i else ""}">{h}</div>' for i, h in enumerate(parts))
    doc = f"<!doctype html><meta charset=utf-8><title>{title}</title><style>{CSS}</style>{body}"
    tmp = R / 'submission' / '_tmp.html'; tmp.write_text(doc, encoding='utf-8')
    subprocess.run(['node', str(R / 'tools' / 'html2pdf.cjs'), str(tmp), str(out)], check=True, cwd=R)
    tmp.unlink()
cover = lambda t: f"<h1>{t}</h1><p><b>Student:</b> Baidavletov Sanzhar &nbsp; <b>ID:</b> 24B030994 &nbsp; <b>Group:</b> Tue, 13 - 16<br><b>Repository:</b> https://github.com/MiniNinjaMini/tsis01-24B030994<br><b>Site:</b> https://minininja.infinityfree.me<br><b>Release:</b> tag v1.0<br><b>Tool:</b> Claude Code (Anthropic): claude-sonnet-5-5 (2026-12-02), claude-opus-5-5 (2026-12-05)</p><p><b>Status:</b> deployed on InfinityFree on 2026-12-05 over HTTPS; 23/23 automated browser checks pass locally and on the live site (Chromium); manual test with one classmate on iPhone 15 Pro Max / Safari; teacher checkpoints were not held; Kazakh text reviewed by AI only.</p>"
D = R / 'docs'
sec = ['01_requirements', '02_content_privacy', '03_design', '04_testing', '05_ai_review', '06_deployment', '07_reflection', '08_checkpoints']
pdf([cover('TSIS #01 Report: Vibe-Coded Personal Website')] + [md2html(D / f'{s}.md') for s in sec] + ['<h1>Requirements table</h1>' + csv_table(D / 'requirements.csv'), '<h1>Tests table</h1>' + csv_table(D / 'tests.csv')], R / 'submission/01_Report.pdf', 'TSIS01 Report')
ex = sorted((R / 'ai').glob('exchange-*.md'))
pdf([cover('TSIS #01 AI Evidence')] + [md2html(e) for e in ex] + ['<h1>Raw reviewer prompts and responses</h1>' + "".join(f"<h2>{p.name}</h2><pre>{html.escape(p.read_text(encoding='utf-8'))}</pre>" for p in sorted((R / 'ai/raw').iterdir()))], R / 'submission/03_AI_Evidence.pdf', 'TSIS01 AI Evidence')
# presentation
tests = list(csv.DictReader(open(D / 'tests.csv', encoding='utf-8')))
npass = sum(r['result'] == 'PASS' for r in tests)
pr = Presentation(); pr.slide_width = Inches(13.33); pr.slide_height = Inches(7.5)
def slide(title, bullets, img=None):
    s = pr.slides.add_slide(pr.slide_layouts[5]); s.shapes.title.text = title
    s.shapes.title.text_frame.paragraphs[0].font.size = Pt(34)
    w = Inches(6.2) if img else Inches(12)
    tb = s.shapes.add_textbox(Inches(0.6), Inches(1.5), w, Inches(5.4)); tf = tb.text_frame; tf.word_wrap = True
    for i, b in enumerate(bullets):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph(); p.text = "• " + b; p.font.size = Pt(20); p.space_after = Pt(8)
    if img and (R / img).exists():
        from PIL import Image
        w_px, h_px = Image.open(R / img).size
        box_w, box_h = 5.8, 5.2  # inches available right of the text
        scale = min(box_w / w_px, box_h / h_px)
        s.shapes.add_picture(str(R / img), Inches(7), Inches(1.5), width=Inches(w_px * scale), height=Inches(h_px * scale))
slide('Personal website in three languages', ['Baidavletov Sanzhar, 24B030994, group Tue 13-16, KBTU', 'Slogan: From olympiad problems to engineering ones', 'https://minininja.infinityfree.me (InfinityFree, HTTPS)', 'Kazakh, Russian, English; built with Claude Code'], 'docs/evidence/deploy-laptop-ru.png')
slide('Development history', ['2 Dec: requirements, design, first site version, 23 browser tests, AI code review (session 1, claude-sonnet-5-5)', '5 Dec: real facts from the owner, three redesign passes, deployment, live checks (session 2, claude-opus-5-5)', 'Every change committed with a meaningful message; tag v1.0 is the graded release'])
slide('Key features', ['Home, Learning, Contact and a friendly 404 page', 'Language switch on every page, kept in the URL and the browser', 'Olympiad medals, completed courses, tutoring, projects (incl. the team store Fake)', 'Dark responsive design 320-1366 px; no forms, tracking or third-party requests'], 'docs/evidence/deploy-phone-kk.png')
slide('Quality evidence', [f'{npass} of {len(tests)} automated test runs pass (local + deployed, Chromium)', 'Manual test: classmate, iPhone 15 Pro Max, Safari: all tasks done', 'AI code review: 11 accepted, 3 corrected, 5 rejected suggestions', 'Secret scan of files and history: nothing found; http redirects to https (301)'])
slide('Challenges', ['First version had placeholders, a wrong course name and a foreign GitHub account: fixed with real facts', 'Host anti-bot page broke the 404 test; host re-encoded the photo (page weight test failed)', 'A browser kept an old cached i18n.js: fixed with versioned asset URLs', 'Lesson photos with students: blurred, then removed; no consent to publish'])
slide('Report summary', ['T1-T3: 11 FR, 7 NFR, 10 user stories, privacy review, Mermaid diagrams, 7 design decisions', 'T4-T6: plain HTML/CSS/JS, i18n dictionaries, traceability AC to tests, security review', 'T7: 10 recorded AI exchanges, agentic review with decisions', 'T8: deployment evidence, reflection; limitations: AI-only Kazakh review, no checkpoints'])
pr.save(R / 'submission/05_presentation.pptx')
print('built')
