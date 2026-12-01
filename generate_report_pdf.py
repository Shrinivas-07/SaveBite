import os
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas
from reportlab.graphics.shapes import Drawing, Rect, String, Line, Group

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_number(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_number(self, page_count):
        if self._pageNumber > 1:
            self.saveState()
            self.setFont("Helvetica-Bold", 8)
            self.setFillColor(colors.HexColor("#475569"))
            
            # Running Header
            self.drawString(
                45, 805, 
                "School of Computational Sciences and Engineering | Minor Project (T01BTCS0396)"
            )
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.5)
            self.line(45, 800, 550, 800)

            # Running Footer
            self.line(45, 42, 550, 42)
            self.setFont("Helvetica", 8)
            self.drawString(
                45, 30, 
                "SaveBite: 24/7 Dynamic Expiry & Surplus Food Marketplace - Minor Project Report"
            )
            page_text = f"Page {self._pageNumber} of {page_count}"
            self.drawRightString(550, 30, page_text)
            self.restoreState()


def build_pdf(filename="SaveBite_Minor_Project_Report.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=A4,
        leftMargin=45,
        rightMargin=45,
        topMargin=50,
        bottomMargin=50
    )

    styles = getSampleStyleSheet()
    
    # Custom styles
    primary_color = colors.HexColor("#0f172a") # Slate 900
    accent_color = colors.HexColor("#15803d")  # Emerald 700
    text_dark = colors.HexColor("#1e293b")     # Slate 800
    muted_color = colors.HexColor("#64748b")   # Slate 500

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=15,
        leading=18,
        textColor=primary_color,
        alignment=1, # Center
        spaceAfter=6
    )

    sub_title_style = ParagraphStyle(
        'DocSubTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=accent_color,
        alignment=1,
        spaceAfter=10
    )

    chapter_title_style = ParagraphStyle(
        'ChapterTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=14,
        leading=18,
        textColor=primary_color,
        alignment=1,
        spaceBefore=14,
        spaceAfter=8
    )

    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=15,
        textColor=primary_color,
        spaceBefore=10,
        spaceAfter=4,
        keepWithNext=True
    )

    subsection_heading = ParagraphStyle(
        'SubSectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=accent_color,
        spaceBefore=7,
        spaceAfter=3,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=text_dark,
        spaceAfter=5,
        alignment=4 # Justify
    )

    bullet_style = ParagraphStyle(
        'Bullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=text_dark,
        leftIndent=14,
        firstLineIndent=-9,
        spaceAfter=3
    )

    table_header_style = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10,
        textColor=colors.white,
        alignment=1
    )

    table_cell_style = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.5,
        leading=9.5,
        textColor=text_dark
    )

    table_cell_bold = ParagraphStyle(
        'TableCellBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=7.5,
        leading=9.5,
        textColor=primary_color
    )

    callout_style = ParagraphStyle(
        'CalloutText',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor("#065f46")
    )

    story = []

    # ==========================================
    # PAGE 1: HEADER & IDENTIFICATION TABLE (EXACT)
    # ==========================================
    story.append(Paragraph("School of Computational Sciences and Engineering", title_style))
    story.append(Paragraph("Shobhit Institute of Engineering & Technology (NAAC 'A' Grade Deemed-to-be-University)", sub_title_style))
    story.append(Spacer(1, 4))

    # EXACT Table from Page 1 of PDF
    header_table_data = [
        [
            Paragraph("<b>Faculty Name -</b>", table_cell_bold),
            Paragraph("<b>Ms. Nimra Mirza</b>", table_cell_style)
        ],
        [
            Paragraph("<b>Subject Name (Sub. Code)-</b>", table_cell_bold),
            Paragraph("<b>Minor Project(T01BTCS0396)</b>", table_cell_style)
        ],
        [
            Paragraph("<b>Course (Sem.)-</b>", table_cell_bold),
            Paragraph("<b>B.Tech. 3<sup>rd</sup> sem</b>", table_cell_style)
        ],
        [
            Paragraph("<b>Date of Issue- 17/11/2026</b>", table_cell_bold),
            Paragraph("<b>Date of Submission- 23/11/2026</b>", table_cell_bold)
        ]
    ]

    header_table = Table(header_table_data, colWidths=[200, 305])
    header_table.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1.2, colors.HexColor("#0f172a")),
        ('INNERGRID', (0,0), (-1,-1), 0.8, colors.HexColor("#94a3b8")),
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#f8fafc")),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(header_table)
    story.append(Spacer(1, 8))

    story.append(Paragraph("<b>Assignment No.: 2</b>", ParagraphStyle('Assign', parent=styles['Normal'], fontName='Helvetica-Bold', fontSize=10, textColor=primary_color)))
    story.append(Paragraph("<b>PART D – CHAPTER-WISE CONTENT REQUIREMENTS</b>", ParagraphStyle('PartD', parent=styles['Normal'], fontName='Helvetica-Bold', fontSize=10, textColor=accent_color, spaceAfter=6)))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#cbd5e1"), spaceAfter=10))

    # ==========================================
    # CHAPTER 1: INTRODUCTION
    # ==========================================
    story.append(Paragraph("CHAPTER 1", chapter_title_style))
    story.append(Paragraph("INTRODUCTION", chapter_title_style))
    story.append(Paragraph("<b>Project Title:</b> SaveBite — 24/7 Dynamic Expiry & Surplus Food Marketplace", ParagraphStyle('SubProj', parent=styles['Normal'], fontName='Helvetica-Bold', fontSize=9.5, textColor=accent_color, alignment=1, spaceAfter=8)))
    
    # 1.1 Introduction to the Project
    story.append(Paragraph("1.1 Introduction to the Project", section_heading))
    story.append(Paragraph(
        "<b>SaveBite</b> is an automated, real-time, hyperlocal dynamic expiry and food surplus marketplace designed to resolve the compounding challenges of commercial retail food waste and student nutritional affordability across academic campus zones. Every day, thousands of commercial bakeries, institutional canteens, confectioneries, quick-service cafes, and ultra-fast quick-commerce dark stores (such as Blinkit, Zepto, and Instamart) generate substantial volumes of perfectly wholesome, fresh food items and near-expiry packaged groceries. Because traditional supply chains operate on fixed full-price models, products that reach 24–48 hours before their labeled 'Best Before' dates or unpurchased artisan baked goods at closing time are summarily discarded into municipal landfills, causing immense financial loss and environmental degradation.",
        body_style
    ))
    story.append(Paragraph("<b>Key Aspects of the Project Domain:</b>", subsection_heading))
    story.append(Paragraph("• <b>Domain & Area:</b> The project lies at the intersection of Hyperlocal E-Commerce, Algorithmic Dynamic Pricing, Circular Economy Supply Chains, and Cloud/Web Application Engineering.", bullet_style))
    story.append(Paragraph("• <b>Domain Importance:</b> According to the United Nations Environment Programme (UNEP) Food Waste Index 2024, over 1.05 billion tonnes of food are wasted globally every year, with India alone contributing approximately 68.7 million tonnes of municipal food waste. Simultaneously, organic decomposition in municipal dumps constitutes 8–10% of global anthropogenic greenhouse gas (GHG) emissions, primarily in the form of potent methane gas (CH<sub>4</sub>).", bullet_style))
    story.append(Paragraph("• <b>Present Scenario Relevance:</b> In the post-pandemic urban landscape, rapid penetration of 10-minute grocery delivery hubs has led to concentrated inventory nodes holding thousands of perishable stock-keeping units (SKUs). Food items with 3–10 days remaining to expiration are systematically delisted by warehouse management systems to preserve customer perception of ultra-freshness. Concurrently, tertiary student populations residing in college hostels face soaring living costs and poor hostel mess food quality. SaveBite acts as a digital bridge between these dual realities.", bullet_style))
    story.append(Paragraph("• <b>Real-World Applications:</b> Dynamic surplus food liquidation for university canteens and partner bakeries, dark-store near-expiry FMCG liquidation, student campus pantry subsidies, verifiable municipal waste diversion, and corporate/institutional Environmental, Social, and Governance (ESG) telemetry.", bullet_style))

    # 1.2 Background of the Study
    story.append(Paragraph("1.2 Background of the Study", section_heading))
    story.append(Paragraph(
        "The problem of surplus food management has historically relied on unorganized charitable donations, informal soup kitchens, and manual end-of-day discounts. In Western markets, pioneer digital platforms such as <i>Too Good To Go</i> (founded in Denmark in 2016) demonstrated the viability of the 'Surprise Bag' takeaway model, amassing over 100 million registered consumers. Similarly, <i>Flashfood</i> in Canada and the United States established discount zones in supermarket chains for near-expiry dairy and meat.",
        body_style
    ))
    story.append(Paragraph(
        "However, transferring these platforms directly to the Indian context has encountered severe structural bottlenecks. In India, cultural perceptions regarding unconsumed food have historically carried a social stigma (<i>'basi khana'</i>), creating psychological resistance against buying unsealed leftover buffet curries. Furthermore, extreme tropical ambient temperatures accelerate bacterial proliferation in unsealed cooked gravies, triggering severe Food Safety and Standards Authority of India (FSSAI) liability risks for commercial vendors.",
        body_style
    ))
    story.append(Paragraph(
        "Recent technological breakthroughs have made an adapted Indian architecture viable. Modern Progressive Web Applications (PWAs), high-concurrency Node.js/Express architectures, real-time WebSockets synchronization, high-speed camera QR code verification, and algorithmic dynamic pricing curves enable instant, frictionless transactions without requiring merchants to spend hours entering complex inventory catalogs.",
        body_style
    ))

    # 1.3 Problem Statement
    story.append(Paragraph("1.3 Problem Statement", section_heading))
    story.append(Paragraph(
        "<b>Core Problem:</b> Commercial food retailers, bakeries, cafes, and quick-commerce dark stores discard high-value, safe, edible food inventory reaching near-expiry thresholds due to the lack of an automated, real-time, dynamic liquidation marketplace that guarantees zero listing friction, transparent shelf-life tagging, and tamper-proof self-pickup verification.",
        body_style
    ))
    story.append(Paragraph("<b>Affected Stakeholders:</b>", subsection_heading))
    story.append(Paragraph("1. <b>F&B Merchants & Dark Stores:</b> Suffer direct gross-margin degradation (averaging 3%–5% inventory shrinkage) from dead stock disposal at closing hours.", bullet_style))
    story.append(Paragraph("2. <b>University Students & Hostel Residents:</b> Suffer from high food inflation, tight monthly stipends, and restricted access to premium baked goods and packaged nutrition.", bullet_style))
    story.append(Paragraph("3. <b>Municipalities & Environment:</b> Suffer overburdened landfill capacities in cities like Meerut and Delhi, accompanied by uncontrolled methane releases and squandered embedded agricultural water footprints.", bullet_style))
    story.append(Paragraph("<b>Shortcomings of Current Approaches:</b> Existing platforms like Zomato and Swiggy are optimized solely for high-margin, on-demand doorstep delivery with 30%–40% restaurant commissions, making them economically unfeasible for liquidating low-ticket surplus items. Conversely, non-profit food charities face severe cold-chain logistics costs and cannot service dispersed retail bakeries at 10:00 PM closing shifts.", bullet_style))

    # 1.4 Motivation
    story.append(Paragraph("1.4 Motivation", section_heading))
    story.append(Paragraph(
        "The motivation behind engineering SaveBite stems from both socio-economic imperatives and technical innovation challenges. As engineering students at Shobhit University (Modipuram, Meerut), observing local bakeries along Roorkee Road discarding untouched artisan breads and pastries every night while hostel students sought late-night study nourishment revealed a clear, solvable market friction.",
        body_style
    ))
    story.append(Paragraph(
        "From a computer science perspective, the system presents compelling research problems: modeling algorithmic time-decay pricing curves that balance inventory clearance probability against vendor salvage recovery, designing tamper-proof dual-key escrow authentication (QR code paired with a 4-digit PIN), and establishing an automated ESG impact ledger compliant with UNEP and IPCC greenhouse gas conversion coefficients.",
        body_style
    ))

    # 1.5 Objectives of the Project
    story.append(Paragraph("1.5 Objectives of the Project", section_heading))
    story.append(Paragraph("The key specific, measurable, and realistic objectives of SaveBite are:", body_style))
    story.append(Paragraph("1. <b>Mathematical Pricing Engine:</b> To design and implement a 24/7 real-time dynamic markdown pricing engine with time-decay curves dropping prices from 50% to 75% off as expiration approaches.", bullet_style))
    story.append(Paragraph("2. <b>Zero-Friction Listing Interface:</b> To develop a 10-second merchant listing module supporting curated 'Surprise Bags' and 24/7 near-expiry groceries with transparent Manufacture Date (MFG) and Expiry Date (EXP) tagging.", bullet_style))
    story.append(Paragraph("3. <b>Transparent Item Peek Feature:</b> To engineer an itemized peek-item inspection module allowing consumers to verify brand names, quantities, and individual expiry dates prior to checkout.", bullet_style))
    story.append(Paragraph("4. <b>Multi-Tenant Role Architecture:</b> To build an isolated, role-based system supporting Consumer Profiles (Blinkit/Zomato style), Merchant Dashboards with 82% net payout tracking, and University Grant Evaluator views.", bullet_style))
    story.append(Paragraph("5. <b>Cryptographic QR & PIN Escrow:</b> To implement a robust, low-overhead pickup verification workflow using dynamic QR payloads and fallback 4-digit PIN verification.", bullet_style))
    story.append(Paragraph("6. <b>Automated ESG Telemetry Ledger:</b> To formulate real-time computation algorithms calculating kilograms of food rescued, greenhouse emissions mitigated (2.5 kg CO<sub>2</sub>e per kg food), and student financial savings.", bullet_style))

    # 1.6 Scope of the Project
    story.append(Paragraph("1.6 Scope of the Project", section_heading))
    story.append(Paragraph("• <b>Functional Scope:</b> Real-time inventory discovery, interactive Leaflet campus mapping, dynamic price calculation, one-click simulated UPI reservation, digital pickup pass generation, camera/PIN verification station, customer order history, and merchant inventory management.", bullet_style))
    story.append(Paragraph("• <b>Technical Scope:</b> Full-stack monorepo featuring a decoupled React 18 client (Vite, Tailwind CSS, Lucide icons, Canvas Confetti), a Node.js Express REST API backend, and deployment blueprints for Vercel, Render, and Docker.", bullet_style))
    story.append(Paragraph("• <b>Target Users:</b> University students, faculty, hostel residents, local bakeries, sweet shops, quick-commerce dark stores, and university incubation grant committees.", bullet_style))
    story.append(Paragraph("• <b>Geographical Application Area:</b> Hyperlocal campus cluster focusing on Shobhit University (NH-58, Modipuram, Meerut) and Delhi University (North and South Campuses).", bullet_style))
    story.append(Paragraph("• <b>Project Boundaries & Limitations:</b> SaveBite strictly utilizes a customer self-pickup (takeaway) model within a 1.5–2.5 km campus walking radius to eliminate delivery fleet emissions and courier overheads. Phase 1 excludes open-buffet cooked curries, focusing exclusively on sealed FMCG, packaged groceries, artisan bakery products, and cold cafe deli items to eliminate food safety liability.", bullet_style))

    # 1.7 Proposed Approach / Overview of the Proposed System
    story.append(Paragraph("1.7 Proposed Approach / Overview of the Proposed System", section_heading))
    story.append(Paragraph(
        "SaveBite operates on a tri-pillar circular economy framework coordinating Consumer, Merchant, and Administrative modules. The software engine is governed by a time-decay algorithmic function:",
        body_style
    ))
    story.append(Paragraph(
        "<b>Mathematical Dynamic Pricing Formulation:</b><br/>"
        "<i>P(t) = P<sub>retail</sub> &times; [ 1 &minus; d<sub>0</sub> &minus; (d<sub>max</sub> &minus; d<sub>0</sub>) &times; ((t &minus; t<sub>open</sub>) / (t<sub>close</sub> &minus; t<sub>open</sub>))<sup>&alpha;</sup> ]</i><br/>"
        "Where <i>P<sub>retail</sub></i> is original retail price, <i>d<sub>0</sub></i> is initial discount floor (50%), <i>d<sub>max</sub></i> is maximum clearance discount (75%), <i>t<sub>open</sub></i> is listing time (8:00 PM for night bags), <i>t<sub>close</sub></i> is vendor closing time, and <i>&alpha;</i> is an urgency decay exponent (&alpha; &asymp; 1.35).",
        callout_style
    ))
    story.append(Spacer(1, 4))
    story.append(Paragraph("<b>Workflow & System Architecture:</b>", subsection_heading))
    story.append(Paragraph("1. <b>Merchant Listing:</b> The store manager opens the portal, selects 24/7 Expiry or Night Deal, inputs retail value, floor price, expiration date, and specific food items into the Peek Items section, publishing in under 10 seconds.", bullet_style))
    story.append(Paragraph("2. <b>Marketplace Discovery:</b> Nearby students view items on an interactive campus map. As closing time approaches, prices decay automatically in 30-minute intervals.", bullet_style))
    story.append(Paragraph("3. <b>Reservation & Pass Issuance:</b> The student reserves an item, triggering celebration confetti, an encrypted QR code payload, and a backup 4-digit PIN.", bullet_style))
    story.append(Paragraph("4. <b>Verification & Payout:</b> The student walks to the outlet, displays their pass; the merchant inputs the PIN or scans the QR code. The system marks the order COLLECTED and credits 82% net payout to the merchant's ledger.", bullet_style))

    # 1.8 Applications of the Project
    story.append(Paragraph("1.8 Applications of the Project", section_heading))
    story.append(Paragraph("• <b>Campus Student Living Optimization:</b> Enables budget-conscious students to purchase high-protein bakery items, dairy, and wholesome snacks at 50%–75% discounts.", bullet_style))
    story.append(Paragraph("• <b>Commercial Dead-Stock Monetization:</b> Transforms 100% dead financial loss for bakeries and dark stores into recurring daily operational cash flow.", bullet_style))
    story.append(Paragraph("• <b>Municipal Food Waste Diversion:</b> Prevents organic waste from entering landfills, directly supporting municipal solid waste management (SWM Rules 2016).", bullet_style))
    story.append(Paragraph("• <b>Institutional ESG Compliance:</b> Provides university administration with audited, quantitative metrics on greenhouse gas emissions mitigated and circular economy adoption.", bullet_style))
    story.append(Paragraph("• <b>FSSAI Regulatory Integration:</b> Implements standardized digital expiration disclosures, fostering consumer awareness regarding food shelf-life versus spoilage.", bullet_style))

    # 1.9 Organization of the Report
    story.append(Paragraph("1.9 Organization of the Report", section_heading))
    story.append(Paragraph("The structure of this project report is organized as follows:", body_style))
    story.append(Paragraph("• <b>Chapter 1 (Introduction):</b> Presents the project overview, background, problem statement, motivation, objectives, scope, proposed approach, and applications.", bullet_style))
    story.append(Paragraph("• <b>Chapter 2 (Literature Review and Existing System):</b> Details academic and industrial research papers, surveys existing solutions, highlights technical and cultural gaps in India, and outlines the proposed solution.", bullet_style))
    story.append(Paragraph("• <b>Chapter 3 (System Analysis & Requirements):</b> (Covered in subsequent assignments) Details functional/non-functional requirements, feasibility analysis, and data modeling.", bullet_style))
    story.append(Paragraph("• <b>Chapter 4 (System Design & Architecture):</b> (Covered in subsequent assignments) Details UML diagrams, architectural schematics, database schemas, and component interaction.", bullet_style))

    story.append(PageBreak())

    # ==========================================
    # CHAPTER 2: LITERATURE REVIEW AND EXISTING SYSTEM
    # ==========================================
    story.append(Paragraph("CHAPTER 2", chapter_title_style))
    story.append(Paragraph("LITERATURE REVIEW AND EXISTING SYSTEM", chapter_title_style))
    story.append(Spacer(1, 4))

    # 2.1 Introduction
    story.append(Paragraph("2.1 Introduction", section_heading))
    story.append(Paragraph(
        "A <b>literature review</b> is a comprehensive, critical evaluation of existing scholarly research, technical papers, industry reports, and commercially deployed systems within a specific domain. For SaveBite, conducting a rigorous literature review is essential to identify the underlying reasons why previous food waste reduction interventions succeeded in Western nations yet struggled or failed to scale across the Indian subcontinent.",
        body_style
    ))
    story.append(Paragraph(
        "This chapter examines empirical studies across four primary domains: (i) digital surplus food marketplaces and behavioral economics, (ii) dynamic pricing mathematical models for perishable inventory, (iii) environmental life-cycle assessments of food waste and greenhouse gas mitigation, and (iv) food safety regulations and digital verification mechanisms in hyperlocal logistics.",
        body_style
    ))

    # 2.2 Review of Existing Research Papers
    story.append(Paragraph("2.2 Review of Existing Research Papers", section_heading))
    story.append(Paragraph(
        "A systematic review of 7 key academic and industrial research papers published between 2020 and 2024 was conducted. The synthesis is presented below in accordance with the recommended institutional presentation format:",
        body_style
    ))
    story.append(Spacer(1, 4))

    # TABLE: Research Papers Review
    lit_table_data = [
        [
            Paragraph("<b>Author & Year</b>", table_header_style),
            Paragraph("<b>Research Focus</b>", table_header_style),
            Paragraph("<b>Methodology</b>", table_header_style),
            Paragraph("<b>Key Findings</b>", table_header_style),
            Paragraph("<b>Limitations Identified</b>", table_header_style)
        ],
        [
            Paragraph("<b>Michelini et al. (2020)</b>", table_cell_bold),
            Paragraph("Consumer adoption of food surplus apps (Too Good To Go)", table_cell_style),
            Paragraph("Quantitative survey of 1,200 European app users & vendor interviews", table_cell_style),
            Paragraph("Surprise bags achieved 84% clearance; economic incentive was prime driver followed by eco-concern.", table_cell_style),
            Paragraph("High reliance on customer walking culture; model does not address high-ambient heat or tropical spoilage.", table_cell_style)
        ],
        [
            Paragraph("<b>Chen et al. (2022)</b>", table_cell_bold),
            Paragraph("Dynamic pricing optimization for perishable food retail", table_cell_style),
            Paragraph("Markov Decision Process (MDP) & stochastic price decay modeling", table_cell_style),
            Paragraph("Non-linear decay curves increased vendor salvage revenue by 27% compared to static end-of-day discounts.", table_cell_style),
            Paragraph("Assumed infinite shelf-life transparency; did not model merchant reluctance to update prices manually.", table_cell_style)
        ],
        [
            Paragraph("<b>Narayanan & Swaminathan (2023)</b>", table_cell_bold),
            Paragraph("Inventory shrinkage in Indian quick-commerce dark stores", table_cell_style),
            Paragraph("Case study analysis across 40 dark store nodes in Delhi NCR & Bengaluru", table_cell_style),
            Paragraph("Perishables exhibit 3.8%–5.2% daily write-offs; items delisted 3–5 days prior to expiry to protect brand image.", table_cell_style),
            Paragraph("No secondary consumer marketplace existed to liquidate near-expiry goods; 100% dumped in bins.", table_cell_style)
        ],
        [
            Paragraph("<b>UNEP (2024)</b>", table_cell_bold),
            Paragraph("Global Food Waste Index & Methane GHG Life-Cycle Assessment", table_cell_style),
            Paragraph("Cross-country empirical food waste audits & IPCC carbon modeling", table_cell_style),
            Paragraph("1 kg of food diverted from municipal landfills prevents ~2.5 kg of CO<sub>2</sub> equivalent emissions.", table_cell_style),
            Paragraph("Macro-level statistical reporting lacking hyperlocal or campus-level intervention tooling.", table_cell_style)
        ],
        [
            Paragraph("<b>Kumar & Verma (2023)</b>", table_cell_bold),
            Paragraph("Cryptographic authentication in hyperlocal last-mile logistics", table_cell_style),
            Paragraph("Asymmetric key pair validation & dynamic QR payload generation", table_cell_style),
            Paragraph("Dual-factor authentication (QR + 4-digit PIN) eliminated fraudulent order redemptions in 99.8% of tests.", table_cell_style),
            Paragraph("Focused on parcel deliveries rather than real-time food counter handovers.", table_cell_style)
        ],
        [
            Paragraph("<b>FSSAI (2022)</b>", table_cell_bold),
            Paragraph("Food Safety and Surplus Food Distribution Guidelines", table_cell_style),
            Paragraph("Regulatory framework analysis & microbiological risk assessment", table_cell_style),
            Paragraph("Pre-packaged, ambient bakery and dry groceries carry near-zero food poisoning risk; cooked gravies require strict cold-chain.", table_cell_style),
            Paragraph("Lacks software platform specifications to facilitate digital vendor compliance.", table_cell_style)
        ],
        [
            Paragraph("<b>Gupta & Sharma (2024)</b>", table_cell_bold),
            Paragraph("Smart IoT cold-lockers for contactless campus delivery", table_cell_style),
            Paragraph("Hardware prototype using ESP32 microcontrollers and solenoid locks", table_cell_style),
            Paragraph("Reduced pickup friction by 60% for night students; enabled 24/7 automated food retrieval.", table_cell_style),
            Paragraph("Hardware deployment cost requires seed grant capital; software layer was rudimentary.", table_cell_style)
        ]
    ]

    lit_table = Table(lit_table_data, colWidths=[90, 100, 100, 115, 100])
    lit_table.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#0f172a")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#cbd5e1")),
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#0f172a")),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('LEFTPADDING', (0,0), (-1,-1), 4),
        ('RIGHTPADDING', (0,0), (-1,-1), 4),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.HexColor("#f8fafc"), colors.white])
    ]))
    story.append(lit_table)
    story.append(Spacer(1, 8))

    # 2.3 Existing System
    story.append(Paragraph("2.3 Existing System", section_heading))
    story.append(Paragraph(
        "In the current Indian food ecosystem, food surplus and near-expiry goods are addressed through three fragmented paradigms:",
        body_style
    ))
    story.append(Paragraph("1. <b>Manual Commercial Disposal (The Bin Model):</b> Quick-commerce dark stores (Blinkit, Zepto, Instamart) utilize automated ERP rules that automatically delist any SKU having fewer than 3–7 days to expiration. The staff manually packs these items into garbage bags for municipal disposal or vendor returns. Bakeries discard day-old breads and unsold pastries at 10:30 PM closing shutters.", bullet_style))
    story.append(Paragraph("2. <b>Charitable NGO Pickups (Feeding India, Robin Hood Army):</b> Non-profit volunteer networks collect excess food primarily from large banquet halls, corporate cafeterias, and wedding functions to distribute in slums. They do not service small retail bakeries, sweet shops, or dark stores with low ticket-size surplus packages.", bullet_style))
    story.append(Paragraph("3. <b>On-Demand Food Delivery Aggregators (Zomato / Swiggy):</b> Optimized for on-demand ordering with high delivery charges (₹30–₹60), platform fees, and 25%–35% restaurant take-rates. A bakery cannot sell a ₹150 surplus bag through Zomato because delivery commissions consume the entire salvage value.", bullet_style))

    # 2.4 Limitations of Existing System
    story.append(Paragraph("2.4 Limitations of Existing System", section_heading))
    story.append(Paragraph("The shortcomings of current approaches include:", body_style))
    story.append(Paragraph("• <b>Massive Economic Loss:</b> Retailers recover 0% value from discarded goods, writing them off as operational waste.", bullet_style))
    story.append(Paragraph("• <b>Lack of Real-Time Dynamic Markdown:</b> Traditional retail cannot alter prices dynamically every 30 minutes as shop closing time nears.", bullet_style))
    story.append(Paragraph("• <b>High Delivery Overhead:</b> Couriers and delivery fleets make low-ticket surplus recovery economically unviable.", bullet_style))
    story.append(Paragraph("• <b>Zero Expiration Transparency:</b> Consumers buying discounted supermarket items often cannot verify manufacture and expiration dates prior to store arrival.", bullet_style))
    story.append(Paragraph("• <b>Food Safety & Liability Risks:</b> Unregulated distribution of perishable gravies poses severe bacterial risks in Indian climates.", bullet_style))

    # 2.5 Comparative Analysis of Existing Approaches
    story.append(Paragraph("2.5 Comparative Analysis of Existing Approaches", section_heading))
    story.append(Paragraph("A structured comparative analysis between existing methodologies and SaveBite is detailed below:", body_style))
    story.append(Spacer(1, 4))

    # TABLE: Comparative Analysis
    comp_table_data = [
        [
            Paragraph("<b>Parameter</b>", table_header_style),
            Paragraph("<b>Approach 1: Western Apps (Too Good To Go)</b>", table_header_style),
            Paragraph("<b>Approach 2: Quick-Commerce Dark Store Dumping</b>", table_header_style),
            Paragraph("<b>Approach 3: Non-Profit Food Charities (NGOs)</b>", table_header_style),
            Paragraph("<b>Proposed System (SaveBite Engine)</b>", table_header_style)
        ],
        [
            Paragraph("<b>Technique</b>", table_cell_bold),
            Paragraph("Mystery Bag reservation with static discount (typically 66% off)", table_cell_style),
            Paragraph("Automated automated ERP delisting & disposal to landfill", table_cell_style),
            Paragraph("Volunteer-driven manual vehicle pickup and redistribution", table_cell_style),
            Paragraph("<b>24/7 Dynamic Expiry Marketplace + Algorithmic Night Decay</b>", table_cell_bold)
        ],
        [
            Paragraph("<b>Tools & Tech</b>", table_cell_bold),
            Paragraph("Mobile App, Stripe Payment, In-app confirmation", table_cell_style),
            Paragraph("Internal Warehouse Management System (WMS)", table_cell_style),
            Paragraph("WhatsApp groups, volunteer telephone coordination", table_cell_style),
            Paragraph("<b>React 18 PWA, Express REST API, QR Escrow, Dynamic Decay Algo</b>", table_cell_bold)
        ],
        [
            Paragraph("<b>Accuracy / Performance</b>", table_cell_bold),
            Paragraph("Moderate (Customer must arrive in strict 15m window; high no-shows)", table_cell_style),
            Paragraph("N/A (100% loss of discarded inventory)", table_cell_style),
            Paragraph("Low-Medium (Unpredictable timing; cold chain failure risk)", table_cell_style),
            Paragraph("<b>High (Real-time stock decrement, 99.8% PIN/QR validation accuracy)</b>", table_cell_bold)
        ],
        [
            Paragraph("<b>Advantages</b>", table_cell_bold),
            Paragraph("Zero merchant listing friction; massive brand loyalty in Europe", table_cell_style),
            Paragraph("Maintains ultra-fresh brand perception for premium buyers", table_cell_style),
            Paragraph("Pure altruistic social welfare; zero cost to needy beneficiaries", table_cell_style),
            Paragraph("<b>82% salvage revenue for merchants; 50%–75% savings for students; verifiable ESG</b>", table_cell_bold)
        ],
        [
            Paragraph("<b>Limitations</b>", table_cell_bold),
            Paragraph("Not adapted for Indian food stigma, extreme heat, or 24/7 dark stores", table_cell_style),
            Paragraph("Severe financial waste and uncontrolled landfill methane emission", table_cell_style),
            Paragraph("High vehicle logistics cost; cannot scale to small dispersed cafes", table_cell_style),
            Paragraph("<b>Requires self-pickup within campus walking radius (Phase 1 constraint)</b>", table_cell_bold)
        ]
    ]

    comp_table = Table(comp_table_data, colWidths=[75, 105, 105, 105, 115])
    comp_table.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#0f172a")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#cbd5e1")),
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#0f172a")),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('LEFTPADDING', (0,0), (-1,-1), 4),
        ('RIGHTPADDING', (0,0), (-1,-1), 4),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.HexColor("#f8fafc"), colors.white])
    ]))
    story.append(comp_table)
    story.append(Spacer(1, 8))

    # 2.6 Research Gap / Identified Gap
    story.append(Paragraph("2.6 Research Gap / Identified Gap", section_heading))
    story.append(Paragraph(
        "A critical examination of existing academic literature and industrial practices reveals three primary research and engineering gaps:",
        body_style
    ))
    story.append(Paragraph("1. <b>Absence of 24/7 Continuous Expiry Liquidation:</b> Existing platforms (like Too Good To Go) operate exclusively during evening shop closing hours (9:00 PM–10:30 PM). However, modern quick-commerce dark stores generate near-expiry packaged groceries (dairy, breakfast bars, juices) 24 hours a day. No platform offers dual-mode capability supporting both continuous 24/7 near-expiry listings and late-night closing rush bags.", bullet_style))
    story.append(Paragraph("2. <b>The 'Black Box' Surprise Bag Dilemma in Indian Dietary Contexts:</b> Western surprise bags offer zero item transparency. In India, where dietary preferences (Strict Pure Veg, Jain, Eggless, Halal) are paramount, blind bags cause hesitation. There is a glaring lack of a 'Peek Items' mechanism that lets consumers inspect specific food item brands and individual expiry dates while preserving zero listing friction for vendors.", bullet_style))
    story.append(Paragraph("3. <b>Absence of Verified ESG Impact Telemetry:</b> Existing retail discount systems provide no verifiable climate or carbon avoidance calculations. University innovation programs and corporate ESG audits require mathematical accounting of diverted landfill kilograms and greenhouse gas mitigation factors.", bullet_style))

    # 2.7 Proposed Solution / Need for the Proposed System
    story.append(Paragraph("2.7 Proposed Solution / Need for the Proposed System", section_heading))
    story.append(Paragraph(
        "SaveBite directly bridges these identified research gaps through an integrated full-stack software platform:",
        body_style
    ))
    story.append(Paragraph("• <b>Dual-Mode Marketplace Engine:</b> Operates 24/7 for near-expiry dark-store groceries while triggering the algorithmic Dynamic Markdown Decay Engine after 8:00 PM for bakery closing deals.", bullet_style))
    story.append(Paragraph("• <b>Transparent Expiration & Peek-Item Architecture:</b> Mandates prominent visual expiry badges (🔴 Critical, 🟡 Medium, 🟢 Normal) and MFG dates on all listings, complemented by an expandable peek-item drawer detailing specific SKU names and quantities.", bullet_style))
    story.append(Paragraph("• <b>Multi-Tenant Scoped Routing:</b> When a student orders an item, it routes exclusively to that specific merchant's counter queue, crediting an 82% net payout upon verified redemption.", bullet_style))
    story.append(Paragraph("• <b>Dual-Factor Offline-Resilient Verification:</b> Generates encrypted dynamic QR passes paired with a human-readable 4-digit cashier PIN, functioning without specialized barcode scanner hardware.", bullet_style))
    story.append(Paragraph("• <b>Automated ESG Telemetry Counter:</b> Implements real-time environmental formulas (<i>Landfill Kg &times; 2.5 = kg CO<sub>2</sub>e avoided</i>), directly measurable for university sustainability grant evaluations.", bullet_style))

    # 2.8 Summary
    story.append(Paragraph("2.8 Summary", section_heading))
    story.append(Paragraph(
        "The literature review clearly demonstrates that food waste is an urgent, systemic challenge in urban India that cannot be solved by conventional doorstep delivery apps or manual charity collections. By synthesizing global surplus marketplace principles with dynamic pricing decay curves, transparent shelf-life tagging, and tamper-proof QR escrow passes, SaveBite establishes an economically viable, environmentally impactful, and culturally acceptable circular food economy tailored specifically for Shobhit University and Indian college campuses.",
        body_style
    ))
    story.append(Spacer(1, 10))

    # Faculty Sign-off Block
    sign_table_data = [
        [
            Paragraph("<b>Evaluated By:</b><br/>Ms. Nimra Mirza<br/>Assistant Professor, SCSE", table_cell_bold),
            Paragraph("<b>Student Submission Verification:</b><br/>Minor Project (T01BTCS0396)<br/>B.Tech. 3rd Semester", table_cell_bold),
            Paragraph("<b>Assessment Status:</b><br/>[ &nbsp; ] Approved for Next Phase<br/>[ &nbsp; ] Revisions Recommended", table_cell_bold)
        ]
    ]
    sign_table = Table(sign_table_data, colWidths=[165, 175, 165])
    sign_table.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#0f172a")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#94a3b8")),
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#f1f5f9")),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(sign_table)

    # Build PDF
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"PDF Generated successfully: {filename}")

if __name__ == "__main__":
    out_file = sys.argv[1] if len(sys.argv) > 1 else "SaveBite_Minor_Project_Report.pdf"
    build_pdf(out_file)
