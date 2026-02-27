# Janta Stores | Premium Wholesale Commerce Platform

**Established 1995 • Station Road, Bhaga, Dhanbad, Jharkhand**

This project is a high-authority, full-stack digital platform engineered for **Janta Stores**, the leading wholesale dealer of premium wedding decoration, tent materials, and artisanal furniture in the Jharkhand region.

---

## 🏛️ Business Vision
Janta Stores required a digital gateway that honors its **30-year legacy** while providing modern tools for wholesale procurement. The platform serves two primary audiences:
1.  **Event Professionals:** A cinematic, browseable catalog for sourcing bulk materials.
2.  **The Store Owner:** A secure, data-driven administrative dashboard to manage inventory and track wholesale leads.

### 🎨 Visual Identity: "Wedding Luxury"
The UI/UX is built on a custom design system that reflects the grandeur of Indian celebrations:
*   **Imperial Maroon (#7B1E2B):** Denotes tradition, authority, and the premium nature of the products.
*   **Royal Gold (#D4AF37):** Used for interactive elements and accents to symbolize value and quality.
*   **Antique Ivory (#FFF8ED):** A clean, sophisticated background that ensures high-definition product imagery is the focal point.
*   **Typography:** A combination of **Playfair Display** (for heritage-focused headings) and **Inter** (for high-readability business data).

---

## 💎 Core Features & Functionality

### 1. High-Fidelity Catalog (Public View)
*   **Cinematic Hero Carousel:** An immersive entry point highlighting key collections (Tent Material, Furniture, Decoration).
*   **Artisan Filtering & Search:** Real-time, debounced search and category filtering to navigate the wholesale inventory effortlessly.
*   **Product Spec Sheets:** Every item includes "Artisan Specifications" (e.g., UV Resistance, Fabric GSM, Wood Type).
*   **Dynamic Wholesale Inquiries:** A context-aware lead generation system that allows customers to inquire about specific bulk rates directly from a product view.

### 2. High-Authority Admin Dashboard (Private View)
*   **Business Intelligence (BI):** Interactive analytics using Recharts to visualize visitor engagement and lead trends.
*   **Lead Management CRM:** A dedicated interface to track customer inquiries from "New" to "Contacted" to "Resolved."
*   **Local Inventory Control:** Full CRUD capabilities for the product catalog, allowing the owner to add new arrivals or update seasonal wholesale rates.
*   **System Audit Logs:** A transparent audit trail that records every administrative action (Logins, Product Updates, Security Changes) for total accountability.
*   **Security Control:** Owner-level settings to update business identity, contact details, and administrative access keys.

---

## 🛠️ Technical Architecture

### Reliability & Resiliency
*   **Offline Fallback System:** Built-in intelligence to handle "Failed to Fetch" scenarios. If the local server is temporarily offline, the app utilizes `localStorage` to cache inquiries and uses constant-based fallbacks for the product catalog.
*   **Local-First Database:** Powered by **MongoDB**, ensuring that the business data stays within the local infrastructure for maximum privacy and performance.

### The Stack
*   **Frontend:** React 19, Tailwind CSS (Custom Theme), Recharts (Analytics).
*   **Backend:** Node.js, Express, Mongoose.
*   **Security:** JWT (JSON Web Tokens), Bcrypt.js (Password Hashing), Security Middleware (XSS/Frame Protection).

---

## 🚀 Store Details & Credentials

### Business Information
*   **Name:** Janta Stores
*   **Tagline:** Your Trusted Partner for Wholesale Event & Decoration Goods since 1995
*   **Address:** Station Road, Bhaga, Dhanbad, Jharkhand – 828301
*   **Operating Hours:** 10:00 AM - 08:00 PM (Mon-Sat)

### Admin Access
*   **Dashboard URL:** Access via "Owner Login" in the navigation bar.
*   **Default Email:** `admin@jantastores.com`
*   **Access Key:** `admin123`

---

## 📈 Impact on Operations
By deploying this platform, Janta Stores transitions from manual ledgers to a synchronized digital system:
*   **Lead Capture:** No wholesale requirement goes unrecorded.
*   **Brand Authority:** The premium UI positions the business as a Tier-1 distributor in the event space.
*   **Accessibility:** 24/7 access for retailers to view stock availability and rate ranges.

---
*Developed with excellence to meet the demands of the modern wholesale landscape.*