#!/usr/bin/env python3
"""Generate an editable executive presentation from the leadership pack."""

from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Inches, Pt


ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "HSBC_AI_Leadership_Engagement_Deck.pptx"

W = Inches(13.333)
H = Inches(7.5)

RED = RGBColor(219, 0, 17)
NAVY = RGBColor(19, 34, 55)
INK = RGBColor(35, 45, 58)
MID = RGBColor(91, 103, 118)
LIGHT = RGBColor(244, 246, 248)
LINE = RGBColor(218, 223, 229)
WHITE = RGBColor(255, 255, 255)
GREEN = RGBColor(24, 133, 91)
AMBER = RGBColor(209, 132, 24)
BLUE = RGBColor(43, 104, 181)
PALE_RED = RGBColor(253, 238, 240)
PALE_BLUE = RGBColor(234, 242, 251)
PALE_GREEN = RGBColor(232, 246, 240)


def add_box(slide, x, y, w, h, fill=WHITE, line=LINE, radius=True):
    shape_type = MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE
    shape = slide.shapes.add_shape(shape_type, Inches(x), Inches(y), Inches(w), Inches(h))
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill
    shape.line.color.rgb = line
    shape.line.width = Pt(0.8)
    if radius:
        shape.adjustments[0] = 0.08
    return shape


def add_text(
    slide,
    text,
    x,
    y,
    w,
    h,
    size=18,
    color=INK,
    bold=False,
    font="Aptos",
    align=PP_ALIGN.LEFT,
    valign=MSO_ANCHOR.TOP,
    margin=0,
):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    frame = box.text_frame
    frame.clear()
    frame.word_wrap = True
    frame.margin_left = Inches(margin)
    frame.margin_right = Inches(margin)
    frame.margin_top = Inches(margin)
    frame.margin_bottom = Inches(margin)
    frame.vertical_anchor = valign
    p = frame.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    run.text = text
    run.font.name = font
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = color
    return box


def add_rich_lines(slide, lines, x, y, w, h, size=15, color=INK, bullet=False):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    frame = box.text_frame
    frame.clear()
    frame.word_wrap = True
    frame.margin_left = frame.margin_right = Inches(0.04)
    frame.margin_top = frame.margin_bottom = Inches(0.02)
    for idx, item in enumerate(lines):
        p = frame.paragraphs[0] if idx == 0 else frame.add_paragraph()
        p.text = item
        p.font.name = "Aptos"
        p.font.size = Pt(size)
        p.font.color.rgb = color
        p.space_after = Pt(7)
        p.level = 0
        if bullet:
            p.text = f"•  {item}"
    return box


def add_title(slide, number, title, subtitle=None, dark=False):
    base = WHITE if dark else INK
    muted = RGBColor(205, 214, 224) if dark else MID
    add_text(slide, f"{number:02d}", 0.55, 0.35, 0.45, 0.3, 11, RED, True)
    add_text(slide, title, 1.02, 0.26, 11.6, 0.52, 25, base, True)
    if subtitle:
        add_text(slide, subtitle, 1.02, 0.78, 11.4, 0.35, 11.5, muted)
    line = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(0.55), Inches(1.19), Inches(12.2), Inches(0.015)
    )
    line.fill.solid()
    line.fill.fore_color.rgb = RGBColor(67, 83, 102) if dark else LINE
    line.line.fill.background()


def add_footer(slide, page, dark=False):
    color = RGBColor(161, 176, 192) if dark else MID
    add_text(
        slide,
        "Senior AI Solution Lead | Leadership discussion material",
        0.56,
        7.12,
        6.3,
        0.18,
        8.5,
        color,
    )
    add_text(slide, str(page), 12.25, 7.10, 0.5, 0.2, 8.5, color, align=PP_ALIGN.RIGHT)


def add_notes(slide, notes):
    frame = slide.notes_slide.notes_text_frame
    if frame is not None:
        frame.text = notes


def new_slide(prs, bg=WHITE):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    background = slide.background.fill
    background.solid()
    background.fore_color.rgb = bg
    return slide


def add_card(slide, x, y, w, h, heading, body, accent=RED, number=None):
    add_box(slide, x, y, w, h, WHITE, LINE)
    bar = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(x), Inches(y), Inches(0.055), Inches(h)
    )
    bar.fill.solid()
    bar.fill.fore_color.rgb = accent
    bar.line.fill.background()
    if number is not None:
        add_text(slide, str(number), x + 0.24, y + 0.2, 0.35, 0.35, 16, accent, True)
        tx = x + 0.7
        tw = w - 0.92
    else:
        tx = x + 0.24
        tw = w - 0.48
    add_text(slide, heading, tx, y + 0.18, tw, 0.34, 15, INK, True)
    add_text(slide, body, tx, y + 0.62, tw, h - 0.78, 11.5, MID)


def add_pill(slide, text, x, y, w, fill, color=INK):
    shape = add_box(slide, x, y, w, 0.34, fill, fill)
    shape.adjustments[0] = 0.5
    add_text(
        slide,
        text,
        x,
        y + 0.01,
        w,
        0.28,
        9.5,
        color,
        True,
        align=PP_ALIGN.CENTER,
        valign=MSO_ANCHOR.MIDDLE,
    )


def add_chevron(slide, x, y, w, h, fill, title, body):
    shape = slide.shapes.add_shape(
        MSO_SHAPE.CHEVRON, Inches(x), Inches(y), Inches(w), Inches(h)
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill
    shape.line.color.rgb = WHITE
    add_text(slide, title, x + 0.16, y + 0.27, w - 0.38, 0.3, 13, WHITE, True)
    add_text(slide, body, x + 0.16, y + 0.68, w - 0.42, 0.64, 9.5, WHITE)


def make_deck():
    prs = Presentation()
    prs.slide_width = W
    prs.slide_height = H
    prs.core_properties.title = "From AI ambition to measurable operating impact"
    prs.core_properties.subject = "Senior AI Solution Lead leadership engagement pack"
    prs.core_properties.author = "[Candidate name]"

    # 1 — Cover
    slide = new_slide(prs, NAVY)
    block = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(0.16), H
    )
    block.fill.solid()
    block.fill.fore_color.rgb = RED
    block.line.fill.background()
    add_pill(slide, "LEADERSHIP DISCUSSION", 0.72, 0.7, 2.15, RED, WHITE)
    add_text(
        slide,
        "From AI ambition to\nmeasurable operating impact",
        0.72,
        1.38,
        10.6,
        1.75,
        31,
        WHITE,
        True,
    )
    add_text(
        slide,
        "Engaging leadership, redesigning workflows, and scaling controlled automation",
        0.75,
        3.43,
        10.7,
        0.58,
        17,
        RGBColor(205, 214, 224),
    )
    for idx, label in enumerate(["CONTACT CENTRE", "WEALTH MANAGEMENT", "INSURANCE"]):
        add_pill(slide, label, 0.75 + idx * 2.4, 4.52, 2.14, RGBColor(42, 61, 83), WHITE)
    add_text(slide, "[Candidate name]", 0.75, 6.42, 4, 0.35, 12, WHITE, True)
    add_text(
        slide,
        "Senior AI Solution Lead | Interview material",
        0.75,
        6.79,
        5,
        0.3,
        10,
        RGBColor(161, 176, 192),
    )
    add_notes(
        slide,
        "Open with the operating outcome, not AI technology. This deck is a discussion "
        "framework and uses public information; internal priorities and baselines require validation.",
    )

    # 2 — mandate
    slide = new_slide(prs)
    add_title(slide, 2, "The mandate: convert friction into value")
    cards = [
        ("CUSTOMER", "Faster resolution\nRelevant, timely support\nHuman accountability", RED),
        ("COLLEAGUE", "Less search and rekeying\nBetter decision context\nMore time for judgement", BLUE),
        ("ENTERPRISE", "Lower failure demand\nConsistent controls\nReusable capabilities", GREEN),
    ]
    for idx, (head, body, accent) in enumerate(cards):
        x = 0.65 + idx * 4.15
        add_box(slide, x, 1.6, 3.75, 3.9, WHITE, LINE)
        add_pill(slide, head, x + 0.28, 1.9, 1.35, accent, WHITE)
        add_rich_lines(slide, body.split("\n"), x + 0.3, 2.6, 3.1, 1.9, 16, INK, True)
    add_box(slide, 0.65, 5.82, 12.0, 0.72, NAVY, NAVY)
    add_text(
        slide,
        "SUCCESS = REALIZED BUSINESS VALUE  ×  SAFE ADOPTION",
        0.82,
        5.97,
        11.65,
        0.34,
        17,
        WHITE,
        True,
        align=PP_ALIGN.CENTER,
    )
    add_footer(slide, 2)
    add_notes(
        slide,
        "Ask: which of these outcomes is most urgent? Clarify whether leadership seeks "
        "capacity, expense removal, revenue, service, or risk reduction.",
    )

    # 3 — questions
    slide = new_slide(prs, LIGHT)
    add_title(slide, 3, "Engage leadership around six questions")
    questions = [
        ("Outcome", "What result are you accountable for improving?"),
        ("Friction", "Where do customers or colleagues lose time, confidence, or value?"),
        ("Economics", "What are the volume, unit cost, rework, and opportunity cost?"),
        ("Constraint", "Which policy, data, technology, or control issue causes it?"),
        ("Intervention", "What is the least complex effective change?"),
        ("Evidence", "What must an MVP prove before investment scales?"),
    ]
    for i, (head, body) in enumerate(questions):
        col, row = i % 3, i // 3
        add_card(
            slide,
            0.65 + col * 4.16,
            1.55 + row * 2.32,
            3.75,
            1.88,
            head,
            body,
            [RED, BLUE, GREEN][col],
            i + 1,
        )
    add_text(
        slide,
        "Triangulate leadership priorities, frontline observation, customer feedback, and operating data.",
        0.7,
        6.33,
        11.8,
        0.34,
        13,
        NAVY,
        True,
        align=PP_ALIGN.CENTER,
    )
    add_footer(slide, 3)

    # 4 — intervention ladder
    slide = new_slide(prs)
    add_title(slide, 4, "Fix the workflow, not merely one task")
    ladder = [
        ("ELIMINATE", "Demand\nor step", RGBColor(108, 121, 136)),
        ("SIMPLIFY", "Policy or\nhandoff", RGBColor(88, 112, 139)),
        ("DIGITIZE", "Structured\nworkflow", BLUE),
        ("AUTOMATE", "Rules, APIs,\norchestration", RGBColor(38, 126, 148)),
        ("PREDICT", "Classification\nor anomaly", GREEN),
        ("ASSIST", "Grounded\nGenAI", AMBER),
        ("ACT", "Bounded\nagents", RED),
    ]
    for i, (title, body, color) in enumerate(ladder):
        add_chevron(slide, 0.45 + i * 1.77, 2.05, 2.02, 1.75, color, title, body)
    add_box(slide, 1.15, 4.45, 11.05, 1.25, PALE_RED, PALE_RED)
    add_text(
        slide,
        "Decision rule",
        1.45,
        4.75,
        1.5,
        0.3,
        14,
        RED,
        True,
    )
    add_text(
        slide,
        "Use the least complex intervention that meets the business and control requirements.",
        2.95,
        4.68,
        8.8,
        0.48,
        17,
        NAVY,
        True,
    )
    add_text(
        slide,
        "Automating a broken process can increase failure volume.",
        2.95,
        5.19,
        8.6,
        0.28,
        11,
        MID,
    )
    add_footer(slide, 4)

    # 5 — domains
    slide = new_slide(prs, LIGHT)
    add_title(slide, 5, "Three domains, one reusable transformation engine")
    domain_cards = [
        ("CONTACT CENTRE", ["Agent knowledge", "After-call automation", "Routing & quality"], RED),
        ("WEALTH", ["RM preparation", "Meeting follow-through", "Suitability support"], BLUE),
        ("INSURANCE", ["Claims intake", "Case preparation", "Adviser support"], GREEN),
    ]
    for i, (title, items, color) in enumerate(domain_cards):
        x = 0.65 + i * 4.16
        add_box(slide, x, 1.48, 3.75, 2.35, WHITE, LINE)
        add_pill(slide, title, x + 0.25, 1.72, 1.72, color, WHITE)
        add_rich_lines(slide, items, x + 0.3, 2.3, 3.0, 1.1, 13, INK, True)
    add_text(slide, "SHARED CAPABILITIES", 0.65, 4.27, 2.4, 0.3, 12, NAVY, True)
    shared = [
        "Permission-aware retrieval",
        "Document intelligence",
        "Multilingual evaluation",
        "Workflow orchestration",
        "Human approval & audit",
        "Monitoring & controls",
    ]
    for i, item in enumerate(shared):
        col, row = i % 3, i // 3
        x, y = 0.65 + col * 4.16, 4.75 + row * 0.68
        add_box(slide, x, y, 3.75, 0.48, WHITE, LINE)
        add_text(slide, item, x + 0.18, y + 0.10, 3.4, 0.25, 11.5, INK, True)
    add_footer(slide, 5)

    # 6 — portfolio
    slide = new_slide(prs)
    add_title(slide, 6, "Opportunity portfolio: value without losing control")
    rows = [
        ("Contact Centre", "Agent assist + wrap-up", "Capacity, consistency, resolution", "Agent confirms cited output"),
        ("Contact Centre", "Interaction QA + coaching", "Coverage, conduct, development", "Human validates material findings"),
        ("Wealth", "RM meeting preparation", "Time, relevance, relationship capacity", "Approved sources and entitlements"),
        ("Wealth", "Suitability-document assist", "Quality, rework, consistency", "Licensed human owns suitability"),
        ("Insurance", "Claims intake + triage", "Cycle time, touch reduction", "No autonomous adverse outcome"),
        ("Insurance", "Underwriting preparation", "Capacity, evidence consistency", "Underwriter makes decision"),
    ]
    widths = [1.6, 2.65, 3.55, 3.55]
    x0, y0 = 0.62, 1.48
    headers = ["DOMAIN", "OPPORTUNITY", "VALUE MECHANISM", "PRINCIPAL SAFEGUARD"]
    x = x0
    for head, width in zip(headers, widths):
        add_box(slide, x, y0, width, 0.48, NAVY, NAVY, False)
        add_text(slide, head, x + 0.12, y0 + 0.12, width - 0.24, 0.2, 9, WHITE, True)
        x += width + 0.05
    for ridx, row in enumerate(rows):
        x = x0
        y = y0 + 0.55 + ridx * 0.74
        fill = WHITE if ridx % 2 == 0 else LIGHT
        for cidx, (value, width) in enumerate(zip(row, widths)):
            add_box(slide, x, y, width, 0.67, fill, LINE, False)
            color = [RED, BLUE, GREEN][ridx // 2] if cidx == 0 else INK
            add_text(
                slide,
                value,
                x + 0.12,
                y + 0.12,
                width - 0.23,
                0.42,
                9.5 if cidx else 9,
                color,
                cidx == 0,
            )
            x += width + 0.05
    add_box(slide, 0.62, 6.3, 11.55, 0.5, PALE_GREEN, PALE_GREEN)
    add_text(
        slide,
        "Begin with assistive, measurable workflows; earn greater autonomy through evidence.",
        0.82,
        6.43,
        11.1,
        0.23,
        12,
        GREEN,
        True,
        align=PP_ALIGN.CENTER,
    )
    add_footer(slide, 6)

    # 7 — contact centre
    slide = new_slide(prs, NAVY)
    add_title(slide, 7, "Flagship case: Contact Centre service copilot", dark=True)
    add_text(slide, "CURRENT FRICTION", 0.65, 1.55, 2.1, 0.3, 11, RED, True)
    add_rich_lines(
        slide,
        [
            "Fragmented knowledge",
            "Several systems per interaction",
            "Manual notes and disposition",
            "Limited, delayed quality review",
        ],
        0.65,
        1.95,
        3.15,
        2.2,
        13,
        WHITE,
        True,
    )
    add_text(slide, "TARGET FLOW", 4.15, 1.55, 2.0, 0.3, 11, RED, True)
    flow = [
        "Intent",
        "Retrieve",
        "Guide",
        "Judge",
        "Draft",
        "Confirm",
    ]
    for i, item in enumerate(flow):
        x = 4.15 + (i % 3) * 1.42
        y = 2.02 + (i // 3) * 1.05
        add_box(slide, x, y, 1.16, 0.67, RGBColor(42, 61, 83), RGBColor(73, 94, 117))
        add_text(
            slide,
            item,
            x,
            y + 0.2,
            1.16,
            0.25,
            10.5,
            WHITE,
            True,
            align=PP_ALIGN.CENTER,
        )
        if i not in (2, 5):
            add_text(slide, "→", x + 1.18, y + 0.16, 0.2, 0.3, 16, RED, True)
    add_text(slide, "MVP BOUNDARY", 8.85, 1.55, 2.0, 0.3, 11, RED, True)
    add_rich_lines(
        slide,
        [
            "One high-volume call reason",
            "One trained agent cohort",
            "Approved knowledge only",
            "Draft-and-confirm actions",
            "Shadow evaluation first",
        ],
        8.85,
        1.95,
        3.6,
        2.55,
        12.5,
        WHITE,
        True,
    )
    add_box(slide, 0.65, 4.86, 11.95, 1.28, RGBColor(42, 61, 83), RGBColor(73, 94, 117))
    add_text(slide, "DESIGN PRINCIPLE", 0.95, 5.15, 2.0, 0.3, 11, RED, True)
    add_text(
        slide,
        "Optimize the complete service episode—not a chat window.",
        2.78,
        5.08,
        8.8,
        0.4,
        19,
        WHITE,
        True,
    )
    add_text(
        slide,
        "Integration and knowledge quality may matter more than marginal model differences.",
        2.78,
        5.58,
        8.8,
        0.3,
        11,
        RGBColor(205, 214, 224),
    )
    add_footer(slide, 7, True)

    # 8 — metrics
    slide = new_slide(prs)
    add_title(slide, 8, "Measure the full value equation")
    groups = [
        ("CUSTOMER", ["First-contact resolution", "Repeat contact", "Complaints / transfers", "Customer effort"], RED),
        ("COLLEAGUE", ["Search + after-call time", "Quality + confidence", "Adoption / abandonment", "Edit + override rate"], BLUE),
        ("ENTERPRISE", ["Cost per resolution", "Rework + exceptions", "Capacity redeployed", "Revenue / avoided loss"], GREEN),
        ("GUARDRAILS", ["Unsupported answers", "Citation correctness", "Data / policy violations", "Language disparity"], AMBER),
    ]
    for i, (title, items, color) in enumerate(groups):
        col, row = i % 2, i // 2
        x, y = 0.65 + col * 6.1, 1.48 + row * 2.44
        add_box(slide, x, y, 5.62, 2.08, WHITE, LINE)
        add_pill(slide, title, x + 0.25, y + 0.24, 1.38, color, WHITE)
        add_rich_lines(slide, items, x + 0.26, y + 0.77, 4.95, 1.05, 11.5, INK, True)
    add_box(slide, 0.65, 6.42, 11.72, 0.4, PALE_RED, PALE_RED)
    add_text(
        slide,
        "Handling time or containment alone can reward unresolved customer demand.",
        0.8,
        6.50,
        11.4,
        0.22,
        10.5,
        RED,
        True,
        align=PP_ALIGN.CENTER,
    )
    add_footer(slide, 8)

    # 9 — evidence
    slide = new_slide(prs, LIGHT)
    add_title(slide, 9, "Prove value through controlled evidence")
    phases = [
        ("DISCOVER", "Baseline\nObserve\nOwn", RGBColor(83, 102, 124)),
        ("SHAPE", "Hypotheses\nDependencies\nGates", BLUE),
        ("PROVE", "Offline\nShadow\nControlled", AMBER),
        ("SCALE", "Integrate\nAdopt\nMonitor", GREEN),
    ]
    for i, (title, body, color) in enumerate(phases):
        x = 0.65 + i * 3.05
        add_box(slide, x, 1.65, 2.7, 2.25, WHITE, LINE)
        add_pill(slide, title, x + 0.25, 1.93, 1.35, color, WHITE)
        add_rich_lines(slide, body.split("\n"), x + 0.28, 2.55, 1.95, 1.05, 13, INK, True)
        if i < 3:
            add_text(slide, "→", x + 2.76, 2.56, 0.27, 0.35, 20, MID, True)
    add_text(slide, "SCALE / STOP GATE", 0.65, 4.48, 2.1, 0.3, 11, RED, True)
    gate_items = [
        "Quality thresholds met",
        "Benefit proven vs baseline",
        "Controls approved",
        "Support model ready",
        "Business accepts accountability",
    ]
    for i, item in enumerate(gate_items):
        x = 0.65 + i * 2.41
        add_box(slide, x, 4.95, 2.14, 0.8, WHITE, LINE)
        add_text(
            slide,
            "✓",
            x + 0.15,
            5.17,
            0.28,
            0.25,
            13,
            GREEN,
            True,
            align=PP_ALIGN.CENTER,
        )
        add_text(slide, item, x + 0.5, 5.08, 1.43, 0.45, 10, INK, True)
    add_footer(slide, 9)

    # 10 — controls
    slide = new_slide(prs)
    add_title(slide, 10, "Controls are product requirements")
    controls = [
        ("Hallucination", "Approved retrieval\nCitations + abstention", "Accuracy test set"),
        ("Customer harm", "Human approval\nBounded scope", "Material-error review"),
        ("Data leakage", "Entitlements\nMinimize + redact", "Exfiltration tests"),
        ("Bias / language", "Segmented tests\nCommon thresholds", "EN / 粵 / 普 results"),
        ("Prompt / tool abuse", "Input controls\nTool allowlists", "Adversarial tests"),
        ("Model change", "Version + regress\nFallback + rollback", "Change records"),
    ]
    for i, (risk, response, evidence) in enumerate(controls):
        col, row = i % 3, i // 3
        x, y = 0.65 + col * 4.16, 1.45 + row * 2.13
        add_box(slide, x, y, 3.74, 1.82, LIGHT, LINE)
        add_text(slide, risk.upper(), x + 0.22, y + 0.2, 3.25, 0.27, 10, RED, True)
        add_text(slide, response, x + 0.22, y + 0.58, 1.72, 0.76, 11.5, INK, True)
        add_text(slide, "EVIDENCE", x + 2.05, y + 0.59, 1.25, 0.22, 8, MID, True)
        add_text(slide, evidence, x + 2.05, y + 0.9, 1.37, 0.48, 10, MID)
    add_box(slide, 0.65, 5.98, 12.0, 0.68, NAVY, NAVY)
    add_text(
        slide,
        "HKMA: governance • fairness • transparency • privacy • validation • human control",
        0.88,
        6.09,
        6.25,
        0.32,
        10.5,
        WHITE,
        True,
    )
    add_text(
        slide,
        "SFC: full lifecycle • high-risk advice/research • cyber • third parties",
        7.25,
        6.09,
        5.02,
        0.32,
        10.5,
        WHITE,
        True,
    )
    add_footer(slide, 10)

    # 11 — prioritization
    slide = new_slide(prs, LIGHT)
    add_title(slide, 11, "Prioritize a portfolio, not a list of ideas")
    weights = [
        ("Customer + colleague value", 25, RED),
        ("Financial value", 20, RED),
        ("Feasibility + data", 15, BLUE),
        ("Speed to evidence", 15, BLUE),
        ("Risk tractability", 15, GREEN),
        ("Reusability", 10, GREEN),
    ]
    add_text(slide, "WEIGHTED SCORE", 0.65, 1.52, 2.2, 0.3, 11, NAVY, True)
    for i, (label, weight, color) in enumerate(weights):
        y = 1.98 + i * 0.62
        add_text(slide, label, 0.65, y + 0.03, 2.25, 0.25, 10.5, INK, True)
        add_box(slide, 2.95, y, 3.1, 0.32, RGBColor(226, 230, 235), RGBColor(226, 230, 235))
        add_box(slide, 2.95, y, 3.1 * weight / 25, 0.32, color, color)
        add_text(slide, f"{weight}%", 6.18, y + 0.02, 0.5, 0.25, 10, color, True)
    portfolios = [
        ("QUICK WINS", "High value\nEvidence available\nManageable controls", PALE_GREEN, GREEN),
        ("STRATEGIC BETS", "Substantial value\nDependencies to resolve", PALE_BLUE, BLUE),
        ("FOUNDATIONS", "Knowledge, data\nEvaluation, monitoring", RGBColor(245, 239, 229), AMBER),
        ("STOP / DEFER", "Weak economics\nOwnership or risk gap", PALE_RED, RED),
    ]
    for i, (head, body, fill, color) in enumerate(portfolios):
        col, row = i % 2, i // 2
        x, y = 7.05 + col * 2.72, 1.55 + row * 2.22
        add_box(slide, x, y, 2.42, 1.84, fill, fill)
        add_text(slide, head, x + 0.2, y + 0.23, 2.0, 0.28, 10.5, color, True)
        add_text(slide, body, x + 0.2, y + 0.72, 1.92, 0.85, 11, INK)
    add_box(slide, 0.65, 6.15, 11.9, 0.52, NAVY, NAVY)
    add_text(
        slide,
        "NO MVP WITHOUT: owner  •  baseline  •  value hypothesis  •  risk classification  •  exit criteria",
        0.82,
        6.27,
        11.55,
        0.25,
        11,
        WHITE,
        True,
        align=PP_ALIGN.CENTER,
    )
    add_footer(slide, 11)

    # 12 — operating model
    slide = new_slide(prs)
    add_title(slide, 12, "A federated operating model")
    center_x, center_y = 5.15, 2.62
    add_box(slide, center_x, center_y, 3.0, 1.28, NAVY, NAVY)
    add_text(
        slide,
        "DOMAIN AI\nSOLUTION LEAD",
        center_x,
        center_y + 0.28,
        3.0,
        0.68,
        16,
        WHITE,
        True,
        align=PP_ALIGN.CENTER,
    )
    nodes = [
        (0.65, 1.45, "BUSINESS OWNER", "Outcome • process • benefit", RED),
        (4.85, 1.33, "CENTRAL AI POD", "MVP • platform • engineering", BLUE),
        (8.95, 1.45, "OPERATIONS", "Workflow • procedure • adoption", GREEN),
        (0.65, 4.65, "CONTROL FUNCTIONS", "Risk • Compliance • Privacy • Cyber", AMBER),
        (4.85, 4.78, "DATA + TECHNOLOGY", "Integration • resilience • support", BLUE),
        (8.95, 4.65, "VENDORS", "Differentiated capability • obligations", RED),
    ]
    for x, y, head, body, color in nodes:
        add_box(slide, x, y, 3.7, 1.2, LIGHT, LINE)
        add_text(slide, head, x + 0.2, y + 0.22, 3.3, 0.25, 10.5, color, True)
        add_text(slide, body, x + 0.2, y + 0.65, 3.22, 0.3, 10, INK)
    add_text(
        slide,
        "Translator + product owner across business, engineering, and control",
        3.32,
        4.1,
        6.7,
        0.28,
        11,
        NAVY,
        True,
        align=PP_ALIGN.CENTER,
    )
    add_footer(slide, 12)

    # 13 — vendors
    slide = new_slide(prs, LIGHT)
    add_title(slide, 13, "Vendor choice starts with the use case")
    criteria = [
        ("QUALITY", "Domain accuracy\nGroundedness\nMultilingual"),
        ("CONTROL", "Security + data\nAudit + resilience\nDeployment"),
        ("DELIVERY", "Integration\nLatency + scale\nObservability"),
        ("ECONOMICS", "Unit cost\nRun cost\nValue at volume"),
        ("PORTABILITY", "Concentration\nExit rights\nRegression"),
    ]
    for i, (head, body) in enumerate(criteria):
        x = 0.65 + i * 2.42
        add_box(slide, x, 1.55, 2.15, 2.13, WHITE, LINE)
        add_text(slide, f"{i+1:02d}", x + 0.2, 1.78, 0.35, 0.3, 12, RED, True)
        add_text(slide, head, x + 0.62, 1.79, 1.2, 0.25, 10, NAVY, True)
        add_text(slide, body, x + 0.22, 2.42, 1.65, 0.9, 11, INK)
    add_box(slide, 0.65, 4.15, 12.0, 1.43, PALE_BLUE, PALE_BLUE)
    add_text(slide, "PUBLIC CONTEXT", 0.95, 4.46, 1.55, 0.3, 10.5, BLUE, True)
    add_text(
        slide,
        "HSBC has announced strategic partnerships with Mistral AI and Google Cloud.",
        2.45,
        4.39,
        8.9,
        0.35,
        16,
        NAVY,
        True,
    )
    add_text(
        slide,
        "That does not establish the approved model or platform for this team; validate internal architecture and procurement constraints.",
        2.45,
        4.87,
        9.2,
        0.42,
        10.5,
        MID,
    )
    add_text(
        slide,
        "PRINCIPLE  |  Preserve model portability where practical; benchmark with representative business cases.",
        0.75,
        6.18,
        11.8,
        0.3,
        12,
        RED,
        True,
        align=PP_ALIGN.CENTER,
    )
    add_footer(slide, 13)

    # 14 — close
    slide = new_slide(prs, NAVY)
    add_title(slide, 14, "Leadership decisions required", dark=True)
    questions = [
        "Which outcome anchors the first value stream?",
        "Who owns the process and realized benefit?",
        "Which baseline data can be made available?",
        "Where is the human-control boundary?",
        "Which shared capabilities already exist?",
        "What evidence triggers scale—or stop?",
    ]
    for i, question in enumerate(questions):
        col, row = i % 2, i // 2
        x, y = 0.65 + col * 6.1, 1.55 + row * 1.0
        add_text(slide, f"{i+1:02d}", x, y, 0.42, 0.3, 12, RED, True)
        add_text(slide, question, x + 0.55, y - 0.02, 5.05, 0.45, 13, WHITE, True)
    add_box(slide, 0.65, 4.78, 12.0, 1.25, RGBColor(42, 61, 83), RGBColor(73, 94, 117))
    add_text(
        slide,
        "PROPOSED NEXT STEP",
        0.95,
        5.04,
        1.8,
        0.3,
        10.5,
        RED,
        True,
    )
    add_text(
        slide,
        "Select one value stream → validate journey + baseline → issue a controlled MVP charter",
        2.65,
        4.97,
        9.1,
        0.42,
        16,
        WHITE,
        True,
    )
    add_text(
        slide,
        "The goal is not AI adoption. The goal is a better operating model.",
        0.85,
        6.42,
        11.65,
        0.45,
        18,
        WHITE,
        True,
        align=PP_ALIGN.CENTER,
    )
    add_footer(slide, 14, True)
    add_notes(
        slide,
        "Close by asking a leadership question rather than restating the solution. "
        "The strongest conversation identifies a real value stream and ownership model.",
    )

    prs.save(OUTPUT)
    print(f"Generated {OUTPUT}")


if __name__ == "__main__":
    make_deck()
