"""Small document DSL on top of ReportLab platypus for the Sense backend manual."""
import re
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, CondPageBreak, Flowable, Frame, KeepTogether,
                                PageBreak, PageTemplate, Paragraph, Spacer, Table, TableStyle)
from reportlab.platypus.tableofcontents import TableOfContents
from reportlab.graphics.shapes import Drawing, Line, Polygon, Rect, String

FONT_DIR = "C:/Windows/Fonts/"
pdfmetrics.registerFont(TTFont("Body", FONT_DIR + "arial.ttf"))
pdfmetrics.registerFont(TTFont("Body-Bold", FONT_DIR + "arialbd.ttf"))
pdfmetrics.registerFont(TTFont("Body-Italic", FONT_DIR + "ariali.ttf"))
pdfmetrics.registerFont(TTFont("Body-BoldItalic", FONT_DIR + "arialbi.ttf"))
pdfmetrics.registerFont(TTFont("Mono", FONT_DIR + "consola.ttf"))
pdfmetrics.registerFont(TTFont("Mono-Bold", FONT_DIR + "consolab.ttf"))
from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily("Body", normal="Body", bold="Body-Bold", italic="Body-Italic", boldItalic="Body-BoldItalic")
registerFontFamily("Mono", normal="Mono", bold="Mono-Bold", italic="Mono", boldItalic="Mono-Bold")

PRIMARY = colors.HexColor("#5245e4")
PRIMARY_DARK = colors.HexColor("#2e2595")
INK = colors.HexColor("#1b1d2a")
MUTED = colors.HexColor("#5b6075")
LINE = colors.HexColor("#d9dbe6")
SOFT = colors.HexColor("#f3f2fe")
CODE_BG = colors.HexColor("#f5f6f9")
WARN_BG = colors.HexColor("#fff7e6")
WARN = colors.HexColor("#d18b00")
OK_BG = colors.HexColor("#ecf8f1")
OK = colors.HexColor("#1f9d55")

PAGE_W, PAGE_H = A4
MARGIN = 20 * mm
CONTENT_W = PAGE_W - 2 * MARGIN

S = {
    "body": ParagraphStyle("body", fontName="Body", fontSize=9.6, leading=14, textColor=INK, spaceAfter=6),
    "small": ParagraphStyle("small", fontName="Body", fontSize=8.2, leading=11, textColor=INK),
    "smallb": ParagraphStyle("smallb", fontName="Body-Bold", fontSize=8.2, leading=11, textColor=colors.white),
    "bullet": ParagraphStyle("bullet", fontName="Body", fontSize=9.6, leading=13.6, textColor=INK, leftIndent=14,
                             bulletIndent=4, spaceAfter=2.5),
    "bullet2": ParagraphStyle("bullet2", fontName="Body", fontSize=9.2, leading=13, textColor=INK, leftIndent=28,
                              bulletIndent=18, spaceAfter=2),
    "h1": ParagraphStyle("h1", fontName="Body-Bold", fontSize=20, leading=25, textColor=PRIMARY_DARK, spaceAfter=4),
    "h1num": ParagraphStyle("h1num", fontName="Body-Bold", fontSize=10, leading=12, textColor=PRIMARY, spaceAfter=2),
    "h2": ParagraphStyle("h2", fontName="Body-Bold", fontSize=13.5, leading=18, textColor=INK, spaceBefore=10,
                         spaceAfter=5),
    "h3": ParagraphStyle("h3", fontName="Body-Bold", fontSize=10.8, leading=14, textColor=PRIMARY_DARK, spaceBefore=7,
                         spaceAfter=3),
    "code": ParagraphStyle("code", fontName="Mono", fontSize=7.0, leading=8.9, textColor=INK),
    "caption": ParagraphStyle("caption", fontName="Body-Italic", fontSize=8, leading=10, textColor=MUTED,
                              alignment=TA_CENTER, spaceAfter=8),
    "toc1": ParagraphStyle("toc1", fontName="Body-Bold", fontSize=10.5, leading=15, leftIndent=0, textColor=INK),
    "toc2": ParagraphStyle("toc2", fontName="Body", fontSize=9, leading=12, leftIndent=16, textColor=MUTED),
}


def md(text: str) -> str:
    """Escape XML and convert **bold**, *italic* and `code` into ReportLab markup."""
    text = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    codes = []

    def keep(m):
        codes.append(f'<font name="Mono" size="8.6" color="#3b2fc4">{m.group(1)}</font>')
        return f"\x00{len(codes) - 1}\x00"
    text = re.sub(r"`([^`]+)`", keep, text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", text)
    text = re.sub(r"(?<![\w*])\*([^*\n]+)\*(?![\w*])", r"<i>\1</i>", text)
    return re.sub("\x00(\\d+)\x00", lambda m: codes[int(m.group(1))], text)


class Story(list):
    chapter = 0
    section = 0

    # ---- headings -------------------------------------------------------
    def h1(self, title: str, intro: str | None = None):
        appendix = title.startswith("Appendix")
        if not appendix:
            Story.chapter += 1
        Story.section = 0
        self.append(PageBreak())
        num = Paragraph("APPENDIX" if appendix else f"CHAPTER {Story.chapter}", S["h1num"])
        p = Paragraph(md(title), S["h1"])
        p._toc = (0, title if appendix else f"{Story.chapter}. {title}")
        self.append(num)
        self.append(p)
        self.append(Rule())
        if intro:
            self.p(intro)

    def h2(self, title: str):
        Story.section += 1
        label = f"{Story.chapter}.{Story.section} {title}"
        p = Paragraph(md(label), S["h2"])
        p._toc = (1, label)
        self.append(CondPageBreak(60 * mm))
        self.append(p)

    def h3(self, title: str):
        self.append(CondPageBreak(30 * mm))
        self.append(Paragraph(md(title), S["h3"]))

    # ---- text -----------------------------------------------------------
    def p(self, text: str):
        self.append(Paragraph(md(text), S["body"]))

    def b(self, items, level=1):
        style = S["bullet"] if level == 1 else S["bullet2"]
        for it in items:
            if isinstance(it, (list, tuple)):
                self.b(it, 2)
            else:
                self.append(Paragraph(md(it), style, bulletText="•" if level == 1 else "–"))
        self.append(Spacer(1, 3))

    def steps(self, items):
        for i, it in enumerate(items, 1):
            if isinstance(it, (list, tuple)):
                self.b(it, 2)
                continue
            self.append(Paragraph(md(it), S["bullet"], bulletText=f"{i}."))
        self.append(Spacer(1, 3))

    def note(self, text: str, kind: str = "info"):
        bg, bar, label = {"info": (SOFT, PRIMARY, "NOTE"), "warn": (WARN_BG, WARN, "IMPORTANT"),
                          "ok": (OK_BG, OK, "TIP")}[kind]
        para = Paragraph(f'<font name="Body-Bold" color="{bar.hexval()}">{label}  </font>' + md(text), S["body"])
        t = Table([[para]], colWidths=[CONTENT_W])
        t.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, -1), bg),
            ("LINEBEFORE", (0, 0), (0, -1), 3, bar),
            ("LEFTPADDING", (0, 0), (-1, -1), 10), ("RIGHTPADDING", (0, 0), (-1, -1), 10),
            ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
        ]))
        self.append(Spacer(1, 3))
        self.append(t)
        self.append(Spacer(1, 8))

    def code(self, src: str, title: str | None = None):
        src = src.strip("\n")
        lines = []
        limit = 118
        for line in src.split("\n"):
            indent = " " * (len(line) - len(line.lstrip()) + 4)
            while len(line) > limit:
                cut = max(line.rfind(" ", 0, limit), line.rfind(",", 0, limit) + 1)
                if cut < 40:
                    cut = limit
                lines.append(line[:cut].rstrip())
                line = indent + line[cut:].lstrip()
            lines.append(line)
        self.append(CondPageBreak(32 * mm))
        if title:
            self.append(Paragraph(f'<font name="Body-Bold" size="8" color="{MUTED.hexval()}">{md(title)}</font>',
                                  S["small"]))
            self.append(Spacer(1, 2))
        rows = [[Paragraph(l.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
                           .replace(" ", "&nbsp;") or "&nbsp;", S["code"])] for l in lines]
        t = Table(rows, colWidths=[CONTENT_W], splitByRow=1)
        t.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, -1), CODE_BG),
            ("BOX", (0, 0), (-1, -1), 0.5, LINE),
            ("LEFTPADDING", (0, 0), (-1, -1), 8), ("RIGHTPADDING", (0, 0), (-1, -1), 8),
            ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, 0), 6), ("BOTTOMPADDING", (0, -1), (-1, -1), 6),
        ]))
        self.append(t)
        self.append(Spacer(1, 8))

    def table(self, rows, widths=None, header=True, font=8.2):
        style = ParagraphStyle("cell", parent=S["small"], fontSize=font, leading=font + 2.8)
        hstyle = ParagraphStyle("hcell", parent=S["smallb"], fontSize=font, leading=font + 2.8)
        data = []
        for r, row in enumerate(rows):
            data.append([Paragraph(md(str(c)), hstyle if (header and r == 0) else style) for c in row])
        if widths is None:
            widths = [CONTENT_W / len(rows[0])] * len(rows[0])
        else:
            total = sum(widths)
            widths = [CONTENT_W * w / total for w in widths]
        t = Table(data, colWidths=widths, repeatRows=1 if header else 0)
        ts = [
            ("GRID", (0, 0), (-1, -1), 0.4, LINE),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 5), ("RIGHTPADDING", (0, 0), (-1, -1), 5),
            ("TOPPADDING", (0, 0), (-1, -1), 3.5), ("BOTTOMPADDING", (0, 0), (-1, -1), 3.5),
        ]
        if header:
            ts += [("BACKGROUND", (0, 0), (-1, 0), PRIMARY_DARK)]
            for i in range(1, len(rows)):
                if i % 2 == 0:
                    ts.append(("BACKGROUND", (0, i), (-1, i), colors.HexColor("#f8f8fc")))
        t.setStyle(TableStyle(ts))
        self.append(t)
        self.append(Spacer(1, 9))

    def figure(self, drawing, caption: str):
        self.append(KeepTogether([drawing, Paragraph(md(caption), S["caption"])]))

    def space(self, h=6):
        self.append(Spacer(1, h))


class Rule(Flowable):
    def wrap(self, aw, ah):
        self.width = aw
        return aw, 10

    def draw(self):
        self.canv.setStrokeColor(PRIMARY)
        self.canv.setLineWidth(2)
        self.canv.line(0, 6, 40, 6)
        self.canv.setStrokeColor(LINE)
        self.canv.setLineWidth(0.6)
        self.canv.line(44, 6, self.width, 6)


# ---- diagram helpers -------------------------------------------------------
def box(d, x, y, w, h, title, sub=None, fill=SOFT, stroke=PRIMARY, tcolor=INK, fs=7.6):
    d.add(Rect(x, y, w, h, rx=5, ry=5, fillColor=fill, strokeColor=stroke, strokeWidth=0.8))
    if sub:
        d.add(String(x + w / 2, y + h / 2 + 2, title, fontName="Body-Bold", fontSize=fs, fillColor=tcolor,
                     textAnchor="middle"))
        for i, s in enumerate(sub.split("\n")):
            d.add(String(x + w / 2, y + h / 2 - 7 - i * 8, s, fontName="Body", fontSize=fs - 1.4, fillColor=MUTED,
                         textAnchor="middle"))
    else:
        d.add(String(x + w / 2, y + h / 2 - 3, title, fontName="Body-Bold", fontSize=fs, fillColor=tcolor,
                     textAnchor="middle"))


def arrow(d, x1, y1, x2, y2, color=MUTED, label=None, both=False, dash=None):
    import math
    ln = Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=0.9)
    if dash:
        ln.strokeDashArray = dash
    d.add(ln)

    def head(xa, ya, xb, yb):
        ang = math.atan2(yb - ya, xb - xa)
        s = 5
        p1 = (xb - s * math.cos(ang - 0.45), yb - s * math.sin(ang - 0.45))
        p2 = (xb - s * math.cos(ang + 0.45), yb - s * math.sin(ang + 0.45))
        d.add(Polygon([xb, yb, p1[0], p1[1], p2[0], p2[1]], fillColor=color, strokeColor=color, strokeWidth=0.5))

    head(x1, y1, x2, y2)
    if both:
        head(x2, y2, x1, y1)
    if label:
        d.add(String((x1 + x2) / 2 + 3, (y1 + y2) / 2 + 3, label, fontName="Body", fontSize=6.3, fillColor=MUTED,
                     textAnchor="start" if x1 == x2 else "middle"))


def text(d, x, y, s, size=7, bold=False, color=MUTED, anchor="start", bg=None):
    font = "Body-Bold" if bold else "Body"
    if bg is not None:
        w = pdfmetrics.stringWidth(s, font, size)
        x0 = x if anchor == "start" else (x - w / 2 if anchor == "middle" else x - w)
        d.add(Rect(x0 - 2, y - 2, w + 4, size + 3, fillColor=bg, strokeColor=None))
    d.add(String(x, y, s, fontName=font, fontSize=size, fillColor=color, textAnchor=anchor))


# ---- document --------------------------------------------------------------
class ManualDoc(BaseDocTemplate):
    def __init__(self, filename, title, **kw):
        super().__init__(filename, pagesize=A4, leftMargin=MARGIN, rightMargin=MARGIN, topMargin=22 * mm,
                         bottomMargin=20 * mm, title=title, author="Sense Engineering", **kw)
        frame = Frame(MARGIN, 20 * mm, CONTENT_W, PAGE_H - 42 * mm, id="f")
        self.addPageTemplates([
            PageTemplate("cover", frames=[frame], onPage=self._cover),
            PageTemplate("body", frames=[frame], onPage=self._page),
        ])
        self.doc_title = title

    def afterFlowable(self, flowable):
        toc = getattr(flowable, "_toc", None)
        if toc:
            level, text_ = toc
            key = f"h{id(flowable)}"
            self.canv.bookmarkPage(key)
            self.canv.addOutlineEntry(text_, key, level=level, closed=level > 0)
            self.notify("TOCEntry", (level, text_, self.page, key))

    def _cover(self, canv, doc):
        canv.saveState()
        canv.setFillColor(PRIMARY_DARK)
        canv.rect(0, PAGE_H * 0.42, PAGE_W, PAGE_H * 0.58, stroke=0, fill=1)
        canv.setFillColor(PRIMARY)
        canv.rect(0, PAGE_H * 0.42, PAGE_W, 6, stroke=0, fill=1)
        # mark
        canv.setFillColor(colors.white)
        canv.roundRect(MARGIN, PAGE_H - 52 * mm, 14 * mm, 14 * mm, 3 * mm, stroke=0, fill=1)
        canv.setFillColor(PRIMARY_DARK)
        canv.setFont("Body-Bold", 20)
        canv.drawCentredString(MARGIN + 7 * mm, PAGE_H - 47 * mm, "S")
        canv.setFillColor(colors.white)
        canv.setFont("Body-Bold", 16)
        canv.drawString(MARGIN + 18 * mm, PAGE_H - 46 * mm, "Sense")
        canv.setFont("Body", 9)
        canv.drawString(MARGIN + 18 * mm, PAGE_H - 51 * mm, "AI workbench for commercial underwriters")
        canv.setFont("Body-Bold", 30)
        canv.drawString(MARGIN, PAGE_H - 100 * mm, "Backend Implementation")
        canv.drawString(MARGIN, PAGE_H - 113 * mm, "Manual")
        canv.setFont("Body", 11.5)
        canv.setFillColor(colors.HexColor("#d9d6ff"))
        lines = ["Architecture, API gateway, authentication, multi-tenancy, database schemas,",
                 "Outlook ingestion pipeline, Teams via Graph, Sense agent, human-in-the-loop actions,",
                 "proactive nudges, security, deployment and a step-by-step build plan."]
        for i, l in enumerate(lines):
            canv.drawString(MARGIN, PAGE_H - 128 * mm - i * 6 * mm, l)
        canv.setFillColor(MUTED)
        canv.setFont("Body", 9)
        canv.drawString(MARGIN, 30 * mm, "Companion to the Sense frontend (Angular 17) in hackathon/Frontend")
        canv.drawString(MARGIN, 25 * mm, "Version 1.0  ·  28 November 2026  ·  Internal engineering document")
        canv.restoreState()

    def _page(self, canv, doc):
        canv.saveState()
        canv.setStrokeColor(LINE)
        canv.setLineWidth(0.5)
        canv.line(MARGIN, PAGE_H - 15 * mm, PAGE_W - MARGIN, PAGE_H - 15 * mm)
        canv.setFont("Body-Bold", 7.5)
        canv.setFillColor(PRIMARY)
        canv.drawString(MARGIN, PAGE_H - 13 * mm, "SENSE")
        canv.setFont("Body", 7.5)
        canv.setFillColor(MUTED)
        canv.drawString(MARGIN + 28, PAGE_H - 13 * mm, "Backend Implementation Manual")
        canv.drawRightString(PAGE_W - MARGIN, 11 * mm, f"Page {doc.page}")
        canv.drawString(MARGIN, 11 * mm, "Internal · v1.0")
        canv.restoreState()


def make_toc():
    toc = TableOfContents()
    toc.levelStyles = [S["toc1"], S["toc2"]]
    toc.dotsMinLevel = 0
    return toc
