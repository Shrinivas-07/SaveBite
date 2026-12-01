# SaveBite — 24/7 Dynamic Expiry & Surplus Food Marketplace
> **University Innovation Program Prototype & Seed Grant Submission**  
> *Hyperlocal Circular Economy Platform for Shobhit University (Modipuram, Meerut) and Delhi University (North & South Campuses).*

---

## 🏗️ Structured Architecture (Frontend / Backend Monorepo)

```
SaveBite/
├── frontend/                   # Client Web Application
│   ├── src/
│   │   ├── components/         # StudentView, MerchantView, GrantView, ConsumerProfile
│   │   ├── context/            # Global AppContext & offline/online state synchronization
│   │   ├── services/           # REST API client (/api/products, /api/orders, /api/esg)
│   │   ├── data/               # Campus coordinates, seed data & presets
│   │   └── utils/              # Dynamic price decay & ESG calculation formulas
│   ├── vite.config.js          # Vite config with backend proxy
│   ├── tailwind.config.js      # Custom theme & pulse animations
│   ├── package.json            # Frontend dependencies
│   └── Dockerfile              # Production container build
│
├── backend/                    # Express REST API Server
│   ├── src/
│   │   ├── routes/             # Clean REST endpoints (/api/products, /api/orders, etc.)
│   │   ├── data/               # Preloaded database store & FSSAI certified merchants
│   │   ├── utils/              # Server-side dynamic pricing & ESG math
│   │   └── server.js           # Express app with CORS & static dist fallback
│   ├── package.json            # Backend dependencies (express, cors)
│   └── Dockerfile              # Backend container build
│
├── vercel.json                 # 1-Click Vercel deployment configuration
├── render.yaml                 # 1-Click Render.com deployment blueprint
├── docker-compose.yml          # Containerized local or cloud orchestration
├── DEPLOYMENT.md               # Complete Cloud & Local Deployment Guide
├── SaveBite_Minor_Project_Report.pdf # University Minor Project Report
├── generate_report_pdf.py      # PDF report generator script
└── package.json                # Root monorepo manager
```

---

## 🌟 Core Features

1. **24/7 Near-Expiry Groceries & Staples:**
   - Any grocery store, supermarket, or quick-commerce dark store (Blinkit/Zepto/Instamart hubs) can list products anytime during the day.
   - **Prominently Highlighted Expiry Date:** Urgency badges (🔴 *Expires in 2 days (Oct 29)*, 🟡 *Best Before 30 Oct*, 🟢 *Fresh Bake 24h Window*).
   - **Manufacture Date (MFG):** Clearly displayed on every card for food safety transparency.
   - **"Peek Items" Breakdown:** Specific food names and quantities (e.g., *Amul Taaza Milk 1L*, *Epigamia Greek Yogurt*, *Britannia Whole Wheat Bread*).

2. **Night Closing Rush Deals (Closing Hour Markdown):**
   - Bakeries and evening student cafes liquidate their fresh daily bakes starting at 8:00 PM with dynamic algorithmic price decays until closing.

3. **5 Pre-Loaded Consumer Profiles (Blinkit / Zomato Style):**
   - **Aarav Sharma** (`aarav.sharma@shobhit.edu.in`) — *B.Tech CSE, Shastri Boys Hostel, Shobhit Univ*
   - **Priya Patel** (`priya.patel@fms.du.ac.in`) — *MBA, Hudson Lane, DU North Campus*
   - **Rohan Mehta** (`rohan.mehta@shobhit.edu.in`) — *Biotech, Dayanand Hostel, Shobhit Univ*
   - **Ananya Iyer** (`ananya.iyer@svc.du.ac.in`) — *Economics Hons, Satya Niketan, DU South Campus*
   - **Vikram Singh** (`vikram.singh@shobhit.edu.in`) — *Ph.D Scholar, Staff Quarters, Shobhit Univ*
   - **Features:** Complete Order History with itemized contents, dynamic QR pass viewer, hostel address, student ID badge, and live savings counter.

4. **5 Pre-Loaded Merchant Profiles (Trial Demo Business Switcher):**
   - **Shobhit Central Food Court & Baker's Corner** (`shobhit.bakery@savebite.in`)
   - **Modipuram Sweets & Artisan Bakehouse** (`modipuram.sweets@savebite.in`)
   - **QuickBlink Dark Store #04 (Modipuram)** (`quickblink.modipuram@savebite.in`)
   - **Highway Cafe & Deli Lounge (NH-58)** (`highway.cafe@savebite.in`)
   - **The Oven Heritage Patisserie** (`theoven.meerut@savebite.in`)
   - **Features:** Scoped multi-tenant routing, counter PIN/QR verification station, and 82% net payout tracking.

---

## 🚀 Quick Run Instructions

### Start Frontend (Port 3000):
```bash
cd frontend
npm run dev
```

### Start Backend (Port 5000):
```bash
cd backend
npm run dev
```

For complete deployment details on **Vercel**, **Render**, **Railway**, and **Docker**, see [DEPLOYMENT.md](./DEPLOYMENT.md).
