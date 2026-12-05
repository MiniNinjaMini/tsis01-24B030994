#!/usr/bin/env python3
"""Build submission/01_Report.pdf, 03_AI_Evidence.pdf, 05_presentation.pptx from the repo sources.
Run from repo root: python3 tools/build_submission.py   (needs: markdown, playwright, python-pptx)"""
import base64, csv, html, pathlib, re, markdown
from playwright.sync_api import sync_playwright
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
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(); pg.goto(tmp.as_uri())
        pg.pdf(path=str(out), format='A4', margin=dict(top='16mm', bottom='16mm', left='14mm', right='14mm'), print_background=True)
        b.close()
    tmp.unlink()
cover = lambda t: f"<h1>{t}</h1><p><b>Student:</b> Baidavletov Sanzhar &nbsp; <b>ID:</b> 24B030994 &nbsp; <b>Group:</b> G26<br><b>Repository:</b> https://github.com/MiniNinjaMini/Software-Engineering<br><b>Site:</b> {{{{SITE_URL}}}}<br><b>Tool:</b> Claude Code (Anthropic), claude-sonnet-5-5</p><p><b>Honest status:</b> the site is built and automatically tested (23/23, Chromium, local). Deployment, manual testing with another person, teacher checkpoints and native-speaker Kazakh review are recorded in the documents only if they took place; otherwise they are marked NOT DONE.</p>"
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
    if img and (R / img).exists(): s.shapes.add_picture(str(R / img), Inches(7), Inches(1.5), height=Inches(5.2))
slide('Personal website in three languages', ['Baidavletov Sanzhar, 24B030994, G26', 'Course project TSIS #01: vibe-coded website', 'Built with Claude Code (Anthropic)', 'Languages: Kazakh, Russian, English'], 'docs/evidence/T-01.png')
slide('How it was built', ['Requirements and acceptance criteria first (AC-01..AC-11)', 'Plain HTML, CSS, one JavaScript file: no framework, no external requests', 'One page markup, texts in window.I18N dictionaries', 'Language: ?lang= link, then saved choice, then English'])
slide('Key features', ['Home, Learning, Contact, friendly 404 page', 'Language switch on every page, remembered between pages', 'Mobile menu; works at 320-1280 px; light and dark theme', 'Privacy by design: no phone, address, forms or tracking'], 'docs/evidence/T-menu-open.png')
slide('Quality evidence', [f'{npass} of {len(tests)} automated browser tests pass (Chromium, local)', 'Six deliberate breakages: five caught, one missed and then fixed', 'AI code review: claims reproduced by failing tests before fixing', 'Secret scan of files and history: nothing found'])
slide('Challenges', ['A reviewer found real bugs (language lost on 404, URL not updated, button names)', 'AI advice not trusted blindly: 5 suggestions rejected with reasons', 'Kazakh text needs a native speaker', 'AI cannot invent personal facts: optional items stay hidden'])
slide('Status and next steps', ['Done: site, tests, documentation, AI evidence', 'To do by the owner: deploy on InfinityFree, manual test with another person, record checkpoints, native Kazakh review', 'Then: tag v1.0 and submit the MS Form'])
pr.save(R / 'submission/05_presentation.pptx')
print('built')
