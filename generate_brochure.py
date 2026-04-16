"""Generate a professional FinLit brochure PDF."""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import inch, mm
from reportlab.lib.colors import HexColor, white, Color
from reportlab.pdfgen import canvas
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
from reportlab.platypus import Paragraph, Frame
from reportlab.lib.styles import ParagraphStyle

W, H = A4  # 595.27 x 841.89

# Colors
GREEN       = HexColor("#22a55b")
GREEN_DARK  = HexColor("#15803d")
GREEN_LIGHT = HexColor("#dcfce7")
GREEN_BG    = HexColor("#f0fdf4")
DARK        = HexColor("#0f172a")
DARK2       = HexColor("#1e293b")
GRAY        = HexColor("#64748b")
GRAY_LIGHT  = HexColor("#e2e8f0")
NEAR_WHITE  = HexColor("#f8fafc")
TEAL        = HexColor("#0d9488")
CYAN        = HexColor("#0891b2")
EMERALD     = HexColor("#10b981")


def draw_rect(c, x, y, w, h, fill):
    c.setFillColor(fill)
    c.rect(x, y, w, h, stroke=0, fill=1)


def draw_rounded_rect(c, x, y, w, h, r, fill, stroke_color=None, stroke_width=0.5):
    c.saveState()
    c.setFillColor(fill)
    if stroke_color:
        c.setStrokeColor(stroke_color)
        c.setLineWidth(stroke_width)
        c.roundRect(x, y, w, h, r, stroke=1, fill=1)
    else:
        c.roundRect(x, y, w, h, r, stroke=0, fill=1)
    c.restoreState()


def draw_circle(c, cx, cy, r, fill):
    c.setFillColor(fill)
    c.circle(cx, cy, r, stroke=0, fill=1)


def text(c, x, y, txt, size=12, color=DARK, font="Helvetica", align="left"):
    c.setFont(font, size)
    c.setFillColor(color)
    if align == "center":
        c.drawCentredString(x, y, txt)
    elif align == "right":
        c.drawRightString(x, y, txt)
    else:
        c.drawString(x, y, txt)


def draw_pill(c, x, y, txt, bg=GREEN_LIGHT, fg=GREEN_DARK, font_size=8):
    c.saveState()
    c.setFont("Helvetica-Bold", font_size)
    tw = c.stringWidth(txt, "Helvetica-Bold", font_size)
    pw, ph = tw + 16, font_size + 10
    draw_rounded_rect(c, x, y - ph + 4, pw, ph, ph / 2, bg)
    c.setFillColor(fg)
    c.drawString(x + 8, y - font_size / 2 + 2, txt)
    c.restoreState()
    return pw


def page_number(c, num):
    text(c, W / 2, 28, str(num), size=8, color=GRAY, font="Helvetica", align="center")


# ═══════════════════════════════════════════════════════════════
# PAGE 1 — COVER
# ═══════════════════════════════════════════════════════════════
def page_cover(c):
    # Full green background
    draw_rect(c, 0, 0, W, H, GREEN)

    # Decorative circles
    c.setFillColor(Color(1, 1, 1, alpha=0.06))
    c.circle(W * 0.8, H * 0.85, 200, stroke=0, fill=1)
    c.circle(W * 0.15, H * 0.2, 150, stroke=0, fill=1)
    c.circle(W * 0.5, H * 0.05, 100, stroke=0, fill=1)

    # Top pill
    c.setFont("Helvetica", 10)
    pill_txt = "AI-Powered Financial Education"
    tw = c.stringWidth(pill_txt, "Helvetica", 10)
    px, py = (W - tw - 24) / 2, H * 0.72
    draw_rounded_rect(c, px, py, tw + 24, 28, 14, Color(1, 1, 1, alpha=0.15))
    text(c, W / 2, py + 9, pill_txt, size=10, color=white, font="Helvetica", align="center")

    # Title
    text(c, W / 2, H * 0.63, "FinLit", size=72, color=white, font="Helvetica-Bold", align="center")

    # Tagline
    text(c, W / 2, H * 0.56, "Master Your Money, Shape Your Future", size=20, color=Color(1, 1, 1, alpha=0.9), font="Helvetica", align="center")

    # Subtitle
    text(c, W / 2, H * 0.50, "Empowering teenagers with the financial skills they need", size=13, color=Color(1, 1, 1, alpha=0.7), font="Helvetica", align="center")
    text(c, W / 2, H * 0.47, "to make smart money decisions — for life.", size=13, color=Color(1, 1, 1, alpha=0.7), font="Helvetica", align="center")

    # Divider line
    c.setStrokeColor(Color(1, 1, 1, alpha=0.25))
    c.setLineWidth(0.5)
    c.line(W * 0.3, H * 0.40, W * 0.7, H * 0.40)

    # Stats row
    stats = [
        ("5", "Interactive Lessons"),
        ("AI", "Budget Assistant"),
        ("Q&A", "Smart Engine"),
    ]
    sx = W * 0.15
    gap = (W * 0.7) / 3
    for i, (num, label) in enumerate(stats):
        cx = sx + gap * i + gap / 2
        text(c, cx, H * 0.33, num, size=28, color=white, font="Helvetica-Bold", align="center")
        text(c, cx, H * 0.30, label, size=10, color=Color(1, 1, 1, alpha=0.7), font="Helvetica", align="center")

    # Bottom
    text(c, W / 2, H * 0.08, "Designed for Teens aged 13-18", size=11, color=Color(1, 1, 1, alpha=0.5), font="Helvetica", align="center")
    text(c, W / 2, H * 0.05, "Free & Open  |  No Account Required  |  Privacy-First", size=9, color=Color(1, 1, 1, alpha=0.4), font="Helvetica", align="center")


# ═══════════════════════════════════════════════════════════════
# PAGE 2 — WHAT IS FINLIT
# ═══════════════════════════════════════════════════════════════
def page_what_is(c):
    draw_rect(c, 0, 0, W, H, white)

    # Green header bar
    draw_rect(c, 0, H - 100, W, 100, GREEN)
    text(c, 50, H - 60, "What is FinLit?", size=28, color=white, font="Helvetica-Bold")
    text(c, 50, H - 82, "A new way for teens to learn about money", size=12, color=Color(1, 1, 1, alpha=0.8), font="Helvetica")

    y = H - 150

    # Intro paragraph
    style = ParagraphStyle('intro', fontName='Helvetica', fontSize=12, leading=20, textColor=GRAY, alignment=TA_JUSTIFY)
    para = Paragraph(
        "FinLit is a <b>free, interactive web application</b> that teaches teenagers the fundamentals of "
        "personal finance — budgeting, saving, and smart spending habits — through <b>AI-powered tools</b> "
        "and <b>engaging, research-backed lessons</b>. Built with modern web technologies and designed "
        "for zero-friction access, it works instantly without any sign-up or account creation.",
        style
    )
    pw, ph = para.wrap(W - 100, 200)
    para.drawOn(c, 50, y - ph)
    y -= ph + 30

    # Key features grid - 2x2
    features = [
        ("5 Interactive Lessons", "Bite-sized lessons covering budgeting, saving, spending traps, and investing — each with quizzes and cited sources.", GREEN),
        ("AI Budget Assistant", "A step-by-step wizard that helps teens allocate their allowance across 8 categories, with AI chat support.", TEAL),
        ("Smart Q&A Engine", "Ask any finance question and receive structured answers with summaries, key points, examples, and sources.", CYAN),
        ("PDF Budget Export", "Generate a professional PDF of your personalized budget plan to save, print, or share with a guardian.", EMERALD),
    ]

    card_w = (W - 100 - 15) / 2
    card_h = 130
    for i, (title, desc, color) in enumerate(features):
        col = i % 2
        row = i // 2
        cx = 50 + col * (card_w + 15)
        cy = y - row * (card_h + 12)

        draw_rounded_rect(c, cx, cy - card_h, card_w, card_h, 10, NEAR_WHITE, stroke_color=GRAY_LIGHT)

        # Color accent bar
        draw_rounded_rect(c, cx, cy - 4, card_w, 4, 2, color)

        text(c, cx + 18, cy - 28, title, size=13, color=DARK, font="Helvetica-Bold")

        desc_style = ParagraphStyle('desc', fontName='Helvetica', fontSize=9.5, leading=14, textColor=GRAY)
        p = Paragraph(desc, desc_style)
        pw2, ph2 = p.wrap(card_w - 36, 80)
        p.drawOn(c, cx + 18, cy - card_h + 15)

    y -= 2 * (card_h + 12) + 30

    # Bottom highlight box
    draw_rounded_rect(c, 50, y - 80, W - 100, 80, 12, GREEN_BG, stroke_color=HexColor("#bbf7d0"))
    text(c, 70, y - 30, "Zero Friction Design", size=14, color=GREEN_DARK, font="Helvetica-Bold")
    text(c, 70, y - 50, "No sign-up required. No database needed. Works entirely in the browser.", size=10, color=GRAY)
    text(c, 70, y - 66, "All progress saved locally. Full demo mode — no API keys needed to explore.", size=10, color=GRAY)

    page_number(c, 2)


# ═══════════════════════════════════════════════════════════════
# PAGE 3 — THREE CORE FEATURES
# ═══════════════════════════════════════════════════════════════
def page_features(c):
    draw_rect(c, 0, 0, W, H, white)

    # Header
    draw_rect(c, 0, H - 100, W, 100, DARK)
    text(c, 50, H - 60, "Core Features", size=28, color=white, font="Helvetica-Bold")
    text(c, 50, H - 82, "Three powerful tools built for teenage learners", size=12, color=Color(1, 1, 1, alpha=0.7), font="Helvetica")

    y = H - 140

    features = [
        {
            "icon": "01",
            "title": "Budget Chatbot",
            "color": GREEN,
            "bullets": [
                "Step-by-step budget wizard with 3 stages: Allowance, Goals, Budget Split",
                "8 customizable spending categories with visual sliders",
                "Real-time SAR amount calculations as you adjust percentages",
                "AI chat assistant for personalized budgeting advice",
                "Export your complete budget plan as a professional PDF",
                "Built-in validation ensures your allocations total 100%",
            ]
        },
        {
            "icon": "02",
            "title": "Learn — Interactive Lessons",
            "color": TEAL,
            "bullets": [
                "5 comprehensive lessons: Budgeting Basics, Needs vs Wants, Saving & Goals, Spending Traps, Basics of Investing",
                "Each lesson includes rich formatted content with tables, blockquotes, and visual hierarchy",
                "Interactive quizzes with instant feedback, explanations, and scoring",
                "All content backed by citations from CFPB, SEC, OECD, NBER, Khan Academy, and more",
                "Progress tracking with completion badges saved in browser storage",
                "Lessons range from 4-7 minutes — designed for teen attention spans",
            ]
        },
        {
            "icon": "03",
            "title": "Ask AI — Financial Q&A",
            "color": CYAN,
            "bullets": [
                "AI-powered search engine for any personal finance question",
                "Structured responses: Summary, Key Points, Example, Safety Note, Sources",
                "6 suggested starter questions for immediate exploration",
                "Expandable history panel to revisit previous answers",
                "Rate-limited API with graceful demo-mode fallback",
                "Every response includes an educational disclaimer",
            ]
        },
    ]

    for feat in features:
        card_h = 185
        draw_rounded_rect(c, 40, y - card_h, W - 80, card_h, 12, NEAR_WHITE, stroke_color=GRAY_LIGHT)

        # Number circle
        draw_circle(c, 70, y - 22, 16, feat["color"])
        text(c, 70, y - 28, feat["icon"], size=12, color=white, font="Helvetica-Bold", align="center")

        # Title
        text(c, 95, y - 28, feat["title"], size=16, color=DARK, font="Helvetica-Bold")

        # Colored underline
        c.setStrokeColor(feat["color"])
        c.setLineWidth(2)
        tw = c.stringWidth(feat["title"], "Helvetica-Bold", 16)
        c.line(95, y - 34, 95 + tw, y - 34)

        # Bullets
        by = y - 55
        for bullet in feat["bullets"]:
            draw_circle(c, 72, by + 3, 2.5, feat["color"])
            bstyle = ParagraphStyle('b', fontName='Helvetica', fontSize=9.5, leading=13, textColor=GRAY)
            p = Paragraph(bullet, bstyle)
            pw, ph = p.wrap(W - 160, 40)
            p.drawOn(c, 85, by - ph + 5)
            by -= max(ph, 14) + 3

        y -= card_h + 12

    page_number(c, 3)


# ═══════════════════════════════════════════════════════════════
# PAGE 4 — LESSON TOPICS
# ═══════════════════════════════════════════════════════════════
def page_lessons(c):
    draw_rect(c, 0, 0, W, H, white)

    # Header
    draw_rect(c, 0, H - 100, W, 100, GREEN_DARK)
    text(c, 50, H - 60, "Lesson Topics", size=28, color=white, font="Helvetica-Bold")
    text(c, 50, H - 82, "Research-backed curriculum for financial foundations", size=12, color=Color(1, 1, 1, alpha=0.7), font="Helvetica")

    lessons = [
        {
            "emoji": "📊", "title": "Budgeting Basics", "time": "5 min", "quiz": "3 questions",
            "desc": "Learn what a budget is and why it matters. Master the popular 50/30/20 rule — allocating 50% to needs, 30% to wants, and 20% to savings. Walk through creating your very first budget in 5 practical steps.",
            "topics": "The 50/30/20 Rule  •  Income Calculation  •  Expense Tracking  •  Weekly Review Habits",
            "sources": "NFEC, CFPB, Money As You Grow"
        },
        {
            "emoji": "⚖️", "title": "Needs vs Wants", "time": "4 min", "quiz": "2 questions",
            "desc": "Understand the critical difference between essentials and luxuries. Learn the 24-hour rule that reduces impulse purchases by up to 40%. Apply a smart spending checklist before every purchase.",
            "topics": "Need/Want Classification  •  The Gray Area  •  24-Hour Rule  •  Smart Spending Framework",
            "sources": "Jump$tart Coalition, Journal of Consumer Psychology, OECD"
        },
        {
            "emoji": "🎯", "title": "Saving & Goals", "time": "6 min", "quiz": "3 questions",
            "desc": "Set SMART financial goals and learn the 'Pay Yourself First' method used by people who save 3x more on average. Try savings challenges like the 52-week challenge (1,378 SAR in a year from just 1 SAR/week start).",
            "topics": "SMART Goals  •  Pay Yourself First  •  52-Week Challenge  •  Round-Up Method  •  No-Spend Days",
            "sources": "NBER, Khan Academy, Brookings Institution"
        },
        {
            "emoji": "🪤", "title": "Spending Traps", "time": "5 min", "quiz": "2 questions",
            "desc": "Recognize 6 common traps companies use to make you overspend: FOMO, anchoring effect, daily micro-spending (15 SAR/day = 450 SAR/month!), subscription creep, social media influence, and unlimited 'treat yourself' mentality.",
            "topics": "FOMO  •  Anchoring Effect  •  Subscription Creep  •  Social Media Shopping  •  Real Cost Calculator",
            "sources": "American Economic Assoc., FTC, World Bank"
        },
        {
            "emoji": "📈", "title": "Basics of Investing", "time": "7 min", "quiz": "3 questions",
            "desc": "A safe, educational introduction to how investing works. Understand compound growth (100 SAR at 7% = 761 SAR in 30 years), learn about different investment types, and know what NOT to do. Includes important safety disclaimers.",
            "topics": "Compound Growth  •  Risk vs Reward  •  Diversification  •  Dollar-Cost Averaging  •  Investment Types",
            "sources": "SEC, Investopedia, OECD"
        },
    ]

    y = H - 140
    card_h = 120

    for i, lesson in enumerate(lessons):
        draw_rounded_rect(c, 40, y - card_h, W - 80, card_h, 10, NEAR_WHITE, stroke_color=GRAY_LIGHT)

        # Left accent
        draw_rounded_rect(c, 40, y - card_h, 5, card_h, 2, GREEN if i % 2 == 0 else TEAL)

        # Emoji + title row
        text(c, 60, y - 20, lesson["emoji"], size=18, color=DARK)
        text(c, 82, y - 20, lesson["title"], size=14, color=DARK, font="Helvetica-Bold")

        # Pills
        px = 82 + c.stringWidth(lesson["title"], "Helvetica-Bold", 14) + 12
        draw_pill(c, px, y - 18, lesson["time"], bg=GREEN_LIGHT, fg=GREEN_DARK, font_size=7)
        px2 = px + c.stringWidth(lesson["time"], "Helvetica-Bold", 7) + 28
        draw_pill(c, px2, y - 18, lesson["quiz"], bg=HexColor("#dbeafe"), fg=HexColor("#1e40af"), font_size=7)

        # Description
        dstyle = ParagraphStyle('d', fontName='Helvetica', fontSize=9, leading=13, textColor=GRAY)
        p = Paragraph(lesson["desc"], dstyle)
        pw, ph = p.wrap(W - 140, 60)
        p.drawOn(c, 60, y - 30 - ph)

        # Topics line
        text(c, 60, y - card_h + 22, lesson["topics"], size=7.5, color=GREEN_DARK, font="Helvetica")

        # Sources
        text(c, 60, y - card_h + 10, "Sources: " + lesson["sources"], size=7, color=GRAY, font="Helvetica")

        y -= card_h + 10

    # Bottom note
    draw_rounded_rect(c, 40, y - 45, W - 80, 40, 8, GREEN_BG, stroke_color=HexColor("#bbf7d0"))
    text(c, W / 2, y - 22, "Total: 27 minutes of content  |  13 quiz questions  |  15 cited sources", size=9.5, color=GREEN_DARK, font="Helvetica-Bold", align="center")
    text(c, W / 2, y - 36, "All content designed for teen comprehension and engagement", size=8, color=GRAY, font="Helvetica", align="center")

    page_number(c, 4)


# ═══════════════════════════════════════════════════════════════
# PAGE 5 — TECH STACK & DESIGN
# ═══════════════════════════════════════════════════════════════
def page_tech(c):
    draw_rect(c, 0, 0, W, H, white)

    # Header
    draw_rect(c, 0, H - 100, W, 100, DARK2)
    text(c, 50, H - 60, "Technology & Design", size=28, color=white, font="Helvetica-Bold")
    text(c, 50, H - 82, "Modern stack, thoughtful architecture", size=12, color=Color(1, 1, 1, alpha=0.7), font="Helvetica")

    y = H - 140

    # Tech stack section
    text(c, 50, y, "Technology Stack", size=16, color=DARK, font="Helvetica-Bold")
    y -= 15

    stack = [
        ("Frontend", "Next.js 14 (App Router), React 18, TypeScript 5.5"),
        ("Styling", "TailwindCSS 3.4 with custom design system, shadcn/ui components (Radix UI)"),
        ("AI Engine", "OpenAI GPT-4o Mini with structured JSON responses and streaming"),
        ("PDF Export", "jsPDF for client-side budget plan generation"),
        ("Forms", "React Hook Form + Zod schema validation"),
        ("Icons", "Lucide React icon library"),
        ("Build", "PostCSS, ESLint, Prettier, tailwindcss-animate"),
    ]

    for label, value in stack:
        y -= 22
        draw_rounded_rect(c, 50, y - 6, W - 100, 22, 4, NEAR_WHITE)
        text(c, 60, y, label, size=9, color=GREEN_DARK, font="Helvetica-Bold")
        text(c, 150, y, value, size=9, color=GRAY, font="Helvetica")

    y -= 40

    # Design principles
    text(c, 50, y, "Design Principles", size=16, color=DARK, font="Helvetica-Bold")
    y -= 10

    principles = [
        ("Mobile-First Responsive", "Designed for phones first, scales beautifully to tablets and desktops with responsive breakpoints at 640px, 768px, and 1024px."),
        ("Dark/Light Theme", "Adaptive theme system with a green-accented color palette. CSS custom properties enable seamless theme switching with smooth transitions."),
        ("Glassmorphism & Depth", "Frosted glass cards, backdrop blur effects, subtle shadows, and hover-lift animations create a layered, modern visual experience."),
        ("Accessibility-Focused", "Focus-visible ring states, ARIA labels on interactive elements, semantic HTML structure, proper heading hierarchy, and keyboard navigation."),
        ("Performance Optimized", "Custom scrollbar styling, lazy-loaded font weights (Inter 300-800), and minimal JavaScript bundle for fast initial load."),
    ]

    for title, desc in principles:
        y -= 10
        draw_rounded_rect(c, 50, y - 56, W - 100, 60, 8, NEAR_WHITE, stroke_color=GRAY_LIGHT)
        draw_rounded_rect(c, 50, y - 56, 4, 60, 2, GREEN)

        text(c, 68, y - 10, title, size=11, color=DARK, font="Helvetica-Bold")
        dstyle = ParagraphStyle('d', fontName='Helvetica', fontSize=8.5, leading=12, textColor=GRAY)
        p = Paragraph(desc, dstyle)
        pw, ph = p.wrap(W - 140, 40)
        p.drawOn(c, 68, y - 52)
        y -= 66

    # Color palette
    y -= 10
    text(c, 50, y, "Color Palette", size=12, color=DARK, font="Helvetica-Bold")
    y -= 25
    colors_display = [
        ("#22a55b", "Primary"), ("#15803d", "Dark"), ("#10b981", "Emerald"),
        ("#0d9488", "Teal"), ("#0891b2", "Cyan"), ("#0f172a", "Slate"),
    ]
    cx = 50
    for hex_val, name in colors_display:
        draw_rounded_rect(c, cx, y - 20, 35, 20, 4, HexColor(hex_val))
        text(c, cx, y - 34, name, size=7, color=GRAY, font="Helvetica", align="left")
        text(c, cx, y - 43, hex_val, size=6, color=GRAY, font="Helvetica")
        cx += 85

    page_number(c, 5)


# ═══════════════════════════════════════════════════════════════
# PAGE 6 — FOR EDUCATORS
# ═══════════════════════════════════════════════════════════════
def page_educators(c):
    draw_rect(c, 0, 0, W, H, white)

    # Header
    draw_rect(c, 0, H - 100, W, 100, GREEN)
    text(c, 50, H - 60, "For Educators & Reviewers", size=28, color=white, font="Helvetica-Bold")
    text(c, 50, H - 82, "Built for the classroom and professional evaluation", size=12, color=Color(1, 1, 1, alpha=0.8), font="Helvetica")

    y = H - 145

    # Intro
    intro_style = ParagraphStyle('intro', fontName='Helvetica', fontSize=11, leading=17, textColor=GRAY, alignment=TA_JUSTIFY)
    p = Paragraph(
        "FinLit was designed not only for students but also for <b>educators, financial literacy instructors, "
        "and curriculum reviewers</b>. The platform includes built-in tools for professional evaluation "
        "and feedback collection, making it easy to assess the educational quality of the content.",
        intro_style
    )
    pw, ph = p.wrap(W - 100, 100)
    p.drawOn(c, 50, y - ph)
    y -= ph + 25

    # Feature cards
    edu_features = [
        ("Professional Review System", "Structured review form with fields for reviewer name, role, organization, and detailed feedback. Includes consent checkbox for public display of endorsements."),
        ("User Feedback Collection", "Star-rating system across three dimensions — Design & Appearance, Ease of Use, and Content Clarity — plus free-text comments field."),
        ("Admin Dashboard", "PIN-protected admin panel to view all feedback entries and professional reviews. Includes timestamps, user attribution, and bulk management tools."),
        ("References Aggregator", "Dedicated references page that aggregates all citations from every lesson, organized by source organization with direct links to original publications."),
        ("Privacy Compliant", "Designed for ages 13-18 with children's privacy standards in mind. All data stored locally in the browser. No mandatory account creation or personal data collection."),
    ]

    card_h = 72
    for title, desc in edu_features:
        draw_rounded_rect(c, 50, y - card_h, W - 100, card_h, 8, NEAR_WHITE, stroke_color=GRAY_LIGHT)
        draw_rounded_rect(c, 50, y - card_h, 4, card_h, 2, GREEN)

        text(c, 68, y - 16, title, size=12, color=DARK, font="Helvetica-Bold")
        dstyle = ParagraphStyle('d', fontName='Helvetica', fontSize=9, leading=13, textColor=GRAY)
        p = Paragraph(desc, dstyle)
        pw2, ph2 = p.wrap(W - 140, 50)
        p.drawOn(c, 68, y - card_h + 10)

        y -= card_h + 8

    y -= 15

    # Cited sources summary
    draw_rounded_rect(c, 50, y - 100, W - 100, 100, 12, GREEN_BG, stroke_color=HexColor("#bbf7d0"))
    text(c, 70, y - 20, "Cited Sources Include:", size=12, color=GREEN_DARK, font="Helvetica-Bold")
    sources = [
        "Consumer Financial Protection Bureau (CFPB)  •  U.S. Securities and Exchange Commission (SEC)",
        "National Bureau of Economic Research (NBER)  •  OECD International Network on Financial Education",
        "Khan Academy  •  Jump$tart Coalition  •  Brookings Institution  •  Investopedia",
        "Federal Trade Commission (FTC)  •  World Bank  •  American Economic Association",
    ]
    sy = y - 38
    for src in sources:
        text(c, 70, sy, src, size=8, color=GRAY, font="Helvetica")
        sy -= 14

    y -= 130

    # Contact footer
    draw_rounded_rect(c, 50, y - 55, W - 100, 55, 10, DARK)
    text(c, W / 2, y - 20, "Questions or Review Requests?", size=12, color=white, font="Helvetica-Bold", align="center")
    text(c, W / 2, y - 38, "Contact us at privacy@finlit.app", size=10, color=Color(1, 1, 1, alpha=0.7), font="Helvetica", align="center")
    text(c, W / 2, y - 50, "Currency: SAR (Saudi Riyals)  |  Audience: Ages 13-18", size=8, color=Color(1, 1, 1, alpha=0.4), font="Helvetica", align="center")

    page_number(c, 6)


# ═══════════════════════════════════════════════════════════════
# BUILD PDF
# ═══════════════════════════════════════════════════════════════
def main():
    output = "FinLit_Brochure.pdf"
    c = canvas.Canvas(output, pagesize=A4)
    c.setTitle("FinLit — Teen Financial Literacy Brochure")
    c.setAuthor("FinLit")
    c.setSubject("AI-Powered Financial Education for Teens")

    page_cover(c)
    c.showPage()

    page_what_is(c)
    c.showPage()

    page_features(c)
    c.showPage()

    page_lessons(c)
    c.showPage()

    page_tech(c)
    c.showPage()

    page_educators(c)
    c.showPage()

    c.save()
    print(f"Brochure generated: {output}")


if __name__ == "__main__":
    main()
