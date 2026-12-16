import sys, json, docx
from docx.shared import Pt, RGBColor
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
spec = json.load(open(sys.argv[2]))
d = docx.Document(sys.argv[1])
F = "Montserrat"
def font(run, size=10.5, bold=None, italic=None):
    run.font.name = F
    rpr = run._element.get_or_add_rPr(); rf = rpr.find(qn('w:rFonts'))
    if rf is None: rf = OxmlElement('w:rFonts'); rpr.append(rf)
    for a in ('w:ascii','w:hAnsi','w:cs','w:eastAsia'): rf.set(qn(a), F)
    run.font.size = Pt(size); run.font.color.rgb = RGBColor(0x14,0x14,0x14)
    if bold is not None: run.bold = bold
    if italic is not None: run.italic = italic
for s in d.sections:
    for p in s.header.paragraphs:
        if 'Document name' in p.text:
            for r in p.runs: r.text = r.text.replace('Document name', spec['header'])
            if 'Document name' in p.text:
                for r in p.runs[1:]: r.text = ''
                p.runs[0].text = spec['header']
body = d.paragraphs[0]
def para(text, size=10.5, bold=False, italic=False, before=0, after=6):
    p = d.add_paragraph()
    p.paragraph_format.space_before = Pt(before); p.paragraph_format.space_after = Pt(after)
    # **bold** segments
    parts = text.split('**')
    for i, t in enumerate(parts):
        if t: font(p.add_run(t), size, bold or (i % 2 == 1), italic)
    return p
def borders(tbl):
    tblPr = tbl._tbl.tblPr; b = OxmlElement('w:tblBorders')
    for e in ('top','left','bottom','right','insideH','insideV'):
        x = OxmlElement('w:'+e); x.set(qn('w:val'),'single'); x.set(qn('w:sz'),'4'); x.set(qn('w:color'),'BBBBBB'); b.append(x)
    tblPr.append(b)
def shade(cell, hexcol):
    tcPr = cell._tc.get_or_add_tcPr(); sh = OxmlElement('w:shd')
    sh.set(qn('w:val'),'clear'); sh.set(qn('w:color'),'auto'); sh.set(qn('w:fill'),hexcol); tcPr.append(sh)
def table(rows, head=True, widths=None):
    t = d.add_table(rows=len(rows), cols=len(rows[0])); borders(t)
    for i, row in enumerate(rows):
        for j, val in enumerate(row):
            c = t.cell(i, j); c.text = ''
            p = c.paragraphs[0]; p.paragraph_format.space_after = Pt(0)
            parts = str(val).split('**')
            for k, s in enumerate(parts):
                if s: font(p.add_run(s), 9, (head and i == 0) or (k % 2 == 1) or (not head and j == 0))
            if head and i == 0: shade(c, 'EEECE6')
            if widths: c.width = Pt(widths[j])
    if widths:
        t.autofit = False
        grid = t._tbl.tblGrid
        for j, gc in enumerate(grid.findall(qn('w:gridCol'))): gc.set(qn('w:w'), str(int(widths[j]*20)))
        for col_i, col in enumerate(t.columns):
            for c in col.cells: c.width = Pt(widths[col_i])
    d.add_paragraph().paragraph_format.space_after = Pt(2)
WORK_AUTH = ["Carmel's HR team handles onboarding, so I ask every candidate the same two questions.", "1. Are you legally authorized to work in the United States?  Yes / No", "2. Will you now, or in the future, require sponsorship for employment visa status (for example, H-1B)?  Yes / No", "If yes to either: Thank you. I'll let Carmel HR know so they can talk through next steps with you directly. (Ask every candidate; no follow-ups on citizenship or visa type; volunteered details go to Brandy only.)"]
for _b in list(spec["blocks"]):
    if _b[0] == "h" and _b[1].startswith("Quick checks"):
        _i = spec["blocks"].index(_b)
        spec["blocks"][_i:_i] = [["h", "Work authorization (every candidate, same words)"]] + [["p", t] for t in WORK_AUTH]
        break
first = True
for block in spec['blocks']:
    k = block[0]
    if k == 'title':
        if first: body.text=''; r = body.add_run(block[1]); font(r, 16, True); first = False
        else: para(block[1], 16, True)
    elif k == 'h': para(block[1], 12, True, before=10, after=4)
    elif k == 'p': para(block[1])
    elif k == 'i': para(block[1], 9, italic=True)
    elif k == 'table': table(block[1], block[2] if len(block) > 2 else True, block[3] if len(block) > 3 else None)
d.save(sys.argv[3])
