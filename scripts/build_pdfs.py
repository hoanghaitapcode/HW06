from pathlib import Path
import re
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
FONT = Path("C:/Windows/Fonts")
pdfmetrics.registerFont(TTFont("Arial", str(FONT / "arial.ttf")))
pdfmetrics.registerFont(TTFont("Arial-Bold", str(FONT / "arialbd.ttf")))
pdfmetrics.registerFont(TTFont("Arial-Italic", str(FONT / "ariali.ttf")))
pdfmetrics.registerFontFamily("Arial", normal="Arial", bold="Arial-Bold", italic="Arial-Italic", boldItalic="Arial-Bold")

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="BodyA", parent=styles["BodyText"], fontName="Arial", fontSize=9.2, leading=13, spaceAfter=6, textColor=colors.HexColor("#1F2937")))
styles.add(ParagraphStyle(name="TitleA", parent=styles["Title"], fontName="Arial-Bold", fontSize=19, leading=23, spaceAfter=12, textColor=colors.HexColor("#233B50")))
styles.add(ParagraphStyle(name="H1A", parent=styles["Heading1"], fontName="Arial-Bold", fontSize=14, leading=17, spaceBefore=10, spaceAfter=6, textColor=colors.HexColor("#233B50"), keepWithNext=True))
styles.add(ParagraphStyle(name="H2A", parent=styles["Heading2"], fontName="Arial-Bold", fontSize=11, leading=14, spaceBefore=8, spaceAfter=5, textColor=colors.HexColor("#336B87"), keepWithNext=True))
styles.add(ParagraphStyle(name="H3A", parent=styles["Heading3"], fontName="Arial-Bold", fontSize=9.5, leading=12, spaceBefore=6, spaceAfter=4, textColor=colors.HexColor("#233B50"), keepWithNext=True))
styles.add(ParagraphStyle(name="TableA", parent=styles["BodyA"], fontSize=7.2, leading=9, spaceAfter=0))
styles.add(ParagraphStyle(name="BulletA", parent=styles["BodyA"], leftIndent=16, firstLineIndent=-10, spaceAfter=3))

def inline(text):
    text = escape(text.replace("\u2011", "-").replace("\u2013", "-").replace("\u2014", "-"))
    text = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)
    text = re.sub(r"\x60(.+?)\x60", r"<font name='Courier'>\1</font>", text)
    return text

def split_cells(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]

def build_story(markdown):
    lines = markdown.splitlines()
    story, para, i = [], [], 0
    def flush():
        if para:
            story.append(Paragraph(inline(" ".join(para)), styles["BodyA"]))
            para.clear()
    while i < len(lines):
        line = lines[i].rstrip()
        if not line.strip():
            flush(); i += 1; continue
        if line.startswith("|") and "|" in line[1:]:
            flush()
            block = []
            while i < len(lines) and lines[i].startswith("|"):
                cells = split_cells(lines[i])
                if not all(re.fullmatch(r":?-{3,}:?", cell or "") for cell in cells):
                    block.append(cells)
                i += 1
            if block:
                width = 7.15 * inch / len(block[0])
                data = [[Paragraph(inline(c), styles["TableA"]) for c in row] for row in block]
                table = Table(data, colWidths=[width] * len(block[0]), repeatRows=1, hAlign="LEFT")
                table.setStyle(TableStyle([
                    ("BACKGROUND", (0,0), (-1,0), colors.HexColor("#233B50")),
                    ("TEXTCOLOR", (0,0), (-1,0), colors.white),
                    ("GRID", (0,0), (-1,-1), 0.35, colors.HexColor("#C7D0D9")),
                    ("ROWBACKGROUNDS", (0,1), (-1,-1), [colors.white, colors.HexColor("#F2F5F7")]),
                    ("VALIGN", (0,0), (-1,-1), "TOP"),
                    ("LEFTPADDING", (0,0), (-1,-1), 5),
                    ("RIGHTPADDING", (0,0), (-1,-1), 5),
                    ("TOPPADDING", (0,0), (-1,-1), 4),
                    ("BOTTOMPADDING", (0,0), (-1,-1), 4),
                ]))
                story.extend([table, Spacer(1, 7)])
            continue
        head = re.match(r"^(#{1,3})\s+(.*)$", line)
        if head:
            flush()
            level = len(head.group(1))
            style = styles[["TitleA","H1A","H2A"][min(level,3)-1]]
            story.append(Paragraph(inline(head.group(2)), style))
            i += 1
            continue
        if re.match(r"^\s*[-*]\s+", line):
            flush()
            text = re.sub(r"^\s*[-*]\s+", "", line)
            story.append(Paragraph("• " + inline(text), styles["BulletA"]))
            i += 1
            continue
        if re.fullmatch(r"Word count:\s*\d+\.", line):
            flush(); i += 1; continue
        para.append(line)
        i += 1
    flush()
    return story

class NumberedCanvas(Canvas):
    def __init__(self, *args, **kwargs):
        Canvas.__init__(self, *args, **kwargs)
        self._saved_page_states = []
    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()
    def save(self):
        total = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.setFont("Arial", 8)
            self.setFillColor(colors.HexColor("#64748B"))
            self.drawString(0.7*inch, 0.42*inch, "23120040 | HW06 API Testing")
            self.drawRightString(7.8*inch, 0.42*inch, f"Page {self._pageNumber} of {total}")
            Canvas.showPage(self)
        Canvas.save(self)

def make_pdf(source, target, title):
    text = (ROOT / source).read_text(encoding="utf-8")
    output = ROOT / target
    doc = SimpleDocTemplate(str(output), pagesize=LETTER, rightMargin=0.7*inch, leftMargin=0.7*inch, topMargin=0.65*inch, bottomMargin=0.65*inch, title=title, author="23120040")
    doc.build(build_story(text), canvasmaker=NumberedCanvas)
    print(f"Created {output.name}: {output.stat().st_size} bytes")

make_pdf("reports/API_REPORT.md", "reports/23120040_HW06_API_Report.pdf", "HW06 API Testing Report")
make_pdf("reports/AI_AUDIT.md", "reports/23120040_HW06_AI_Audit_and_Critique.pdf", "HW06 AI Audit and Critique")
