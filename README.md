# SaveBite — Dynamic Surplus & Expiry Food Marketplace
> **University Innovation Program Prototype & Seed Grant Submission**  
> *Hyperlocal Circular Economy Platform for Shobhit University (Modipuram, Meerut) and Delhi University (North & South Campuses).*

---

## 🌟 The Core Problem & Indian Opportunity
In India, thousands of bakeries, cafes, gourmet confectioneries, and quick-commerce dark stores (Blinkit, Zepto, Instamart) discard crores worth of fresh, high-quality food and packaged goods every single night at 10:00 PM simply because they cannot be sold at full price the following morning.

Concurrently, millions of college hostel students struggle with daily living costs and monotonous mess food.

**SaveBite bridges this gap:**
1. **Zero Menu Friction (The Surprise Bag):** Merchants don't spend 20 minutes listing individual SKUs. With 1 tap, they list "Surprise Bags" (Bakery, Gourmet Cafe, or Dark Store Groceries) at 50%–75% off.
2. **Dynamic Markdown Engine:** Algorithmic price decay lowers prices in real time as the closing hour approaches (e.g., 50% off at 8:00 PM $\rightarrow$ 65% off at 9:15 PM $\rightarrow$ 75% floor price at 9:45 PM).
3. **Tamper-Proof QR Escrow Passes:** Students reserve their bag via UPI, receive an instant digital QR pass with a 4-digit verification PIN, and pick it up on foot (campus walk).
4. **Verifiable ESG Impact:** Automatically calculates food diverted from landfills (kg), greenhouse gas emissions mitigated ($\text{kg CO}_2\text{e}$), and student pocket savings.

---

## 🚀 Quick Start (Running Locally)

To launch the development server:

```bash
# Install dependencies (already installed)
npm install

# Start Vite dev server
npm run dev
```

Open your browser at **`http://localhost:3000`** (or the port shown in terminal).

---

## 🧭 Live Demo Guide for Innovation Grant Judges

When presenting to university evaluators, you can walk them through all 3 interactive roles:

### 1. The Dynamic Pricing Engine Simulator (Top Bar)
* Grant presentations typically occur during daytime, whereas surplus food liquidations happen between 8:00 PM and 10:30 PM.
* Use the **Dynamic Clock Bar** at the top:
  * Click **"8:00 PM"** $\rightarrow$ Notice baseline 50% discount.
  * Click **"9:30 PM"** $\rightarrow$ Watch prices drop dynamically to 68% off with live decay curves!
  * Click **"Auto Decay Live"** $\rightarrow$ Plays an automated time-warp simulation every 3 seconds.

### 2. Student Marketplace Experience
* Switch between **Shobhit University, Modipuram (Meerut)** and **Delhi University (North / South Campuses)** using the top campus selector.
* Toggle between **Grid View** and the interactive **Campus Map** (powered by Leaflet).
* Click **"Reserve & Rescue Bag"** on any item $\rightarrow$ Select UPI or Cash at counter $\rightarrow$ Watch celebration confetti!
* View the **Digital Pickup Pass** with live QR code, 4-digit cashier PIN, and countdown timer.
* Click **"Simulate Merchant Scan & Complete"** shortcut to demonstrate seamless order fulfillment.

### 3. Merchant Partner Portal
* Switch to the **Merchant Portal** tab.
* Click **"Post Tonight's Surplus Bag"** to demonstrate the 10-second listing flow using preset templates (*Artisan Bakery*, *Cafe Cold-Grab*, *Dark-Store Liquidation*).
* Test the **Pickup Verification Station** by entering any student's 4-digit PIN (e.g. `8421`) or clicking **"1-Click Verify"**.
* View real-time salvaged revenue counters turning waste into profit.

### 4. University Grant & ESG Telemetry Dashboard
* Switch to the **Innovation Grant ESG** tab.
* Shows real-world metrics based on UNEP/IPCC benchmarks:
  * $\text{kg CO}_2\text{e} = \text{kg Food Rescued} \times 2.5$
  * Water footprint saved
  * Student money retained
* Displays the ₹25 Lakh University Seed Grant utilization roadmap (IoT Smart Campus Lockers, Merchant Onboarding, FSSAI compliance).

---

## 🛠️ Technology Stack
* **Frontend:** React 18, Vite 5, Tailwind CSS
* **Icons & UI:** Lucide React, Canvas Confetti
* **Maps:** Leaflet & OpenStreetMap (zero external API keys needed)
* **Digital Escrow Pass:** QRCode generation engine
* **State & Architecture:** React Context API with dynamic time-decay pricing engine and ESG aggregator
