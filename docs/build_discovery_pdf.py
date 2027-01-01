"""Build the blank form from guide 18: install reportlab>=4.4,<5 and run this file."""

import re
from pathlib import Path

from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen.canvas import Canvas


DOCS = Path(__file__).resolve().parent
WIDTH, HEIGHT = A4
LEFT, RIGHT = 38, WIDTH - 38
INK = HexColor("#102e44")
TEAL = HexColor("#007367")
MUTED = HexColor("#39556a")
EDGE = HexColor("#91aeb7")
PAPER = HexColor("#f3f8fa")
MINT = HexColor("#def2eb")


def paragraph(pdf, x, y, text, size, color=INK, font="Helvetica"):
    pdf.setFont(font, size)
    pdf.setFillColor(color)
    for line in simpleSplit(text, font, size, RIGHT - x):
        pdf.drawString(x, y, line)
        y -= size + 3
    return y


def question(pdf, y, number, label, body, height):
    paragraph(pdf, LEFT, y, number, 12, TEAL, "Helvetica-Bold")
    y = paragraph(pdf, LEFT + 25, y, label, 11.5, INK, "Helvetica-Bold")
    if body.startswith("- [ ] "):
        for i, item in enumerate(body.splitlines()):
            option = item.removeprefix("- [ ] ")
            col, row = i % 3, i // 3
            cell = (RIGHT - LEFT) / 3
            x, base = LEFT + col * cell, y - 5 - row * 20
            if pdf.stringWidth(option, "Helvetica", 10) > cell - 20:
                raise ValueError(f"Shorten checkbox label: {option}")
            pdf.acroForm.checkbox(
                name=f"q{number}_{i+1}", tooltip=f"{label} {option}",
                x=x, y=base-2, size=13, borderWidth=1, borderColor=EDGE,
                textColor=TEAL, fillColor=white, fieldFlags="",
            )
            paragraph(pdf, x + 18, base, option, 10)
        return base - 27

    hint, response = body.split("\n\n")
    if response != "Answer: ___":
        raise ValueError(f"Missing answer line for question {number}")
    y = paragraph(pdf, LEFT + 25, y, hint, 10, MUTED)
    pdf.acroForm.textfield(
        name=f"q{number}", tooltip=label, x=LEFT, y=y-height+2,
        width=RIGHT-LEFT, height=height, fontName="Helvetica", fontSize=10,
        fieldFlags="multiline doNotScroll", maxlen=240, textColor=INK,
        fillColor=PAPER, borderColor=EDGE, borderWidth=0.75,
    )
    return y - height - 21


def build():
    source = (DOCS / "18-customer-discovery-questionnaire.md").read_text()
    main, closing = source.strip().split("\n\n**Next step:** ")
    title, *sections = main.split("\n## ")
    title = title.strip().removeprefix("# ")
    pdf = Canvas(str(DOCS / "customer-discovery.pdf"), pagesize=A4, invariant=True)
    pdf.setTitle(title)
    pdf.setAuthor("AI Consultancy")
    for page, section in enumerate(sections, 1):
        heading, content = section.strip().split("\n\n", 1)
        intro, *blocks = re.split(r"\n\n\*\*(\d\d)\. (.*?)\*\*\n\n", content)
        pdf.setFillColor(TEAL)
        pdf.rect(0, HEIGHT-6, WIDTH, 6, fill=1, stroke=0)
        paragraph(pdf, LEFT, 797, title.upper(), 10, TEAL, "Helvetica-Bold")
        pdf.drawRightString(RIGHT, 797, f"FINLAND + EU     /     {page:02} OF {len(sections):02}")
        y = paragraph(pdf, LEFT, 758, heading, 24, INK, "Helvetica-Bold")
        y = paragraph(pdf, LEFT, y, intro, 10.5, MUTED) - 17
        bottom = 116 if page == len(sections) else 58
        questions = list(zip(*[iter(blocks)] * 3, strict=True))
        fields = sum(not body.startswith("- [ ] ") for _, _, body in questions)
        # Share spare vertical space between the answer boxes on this page.
        fixed = sum(
            14.5 * len(simpleSplit(label, "Helvetica-Bold", 11.5, RIGHT-LEFT-25)) +
            (32 + 20 * ((len(body.splitlines())-1)//3) if body.startswith("- [ ] ")
             else 21 + 13 * len(simpleSplit(body.split("\n\n")[0], "Helvetica", 10, RIGHT-LEFT-25)))
            for _, label, body in questions
        )
        height = (y - bottom - fixed) / fields
        if height < 32:
            raise ValueError(f"Too little writing space on page {page}")
        for number, label, body in questions:
            y = question(pdf, y, number, label, body, height)
        if page == len(sections):
            pdf.setFillColor(MINT)
            pdf.roundRect(LEFT, 58, RIGHT-LEFT, 61, 5, fill=1, stroke=0)
            paragraph(pdf, LEFT + 12, 100, "Next step: " + closing, 9.5, TEAL, "Helvetica-Bold")
        pdf.setStrokeColor(EDGE)
        pdf.line(LEFT, 48, RIGHT, 48)
        paragraph(pdf, LEFT, 29, "Use the agreed secure return channel. Keep completed copies private.", 9, MUTED)
        pdf.drawRightString(RIGHT, 29, f"{page} / {len(sections)}")
        pdf.showPage()
    pdf.save()


if __name__ == "__main__":
    build()
