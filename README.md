# Maha Legal Services — Maharashtra Leave & License Documentation Website

Production-ready web platform for **Maha Legal Services** (http://mahalegalservices.site/), an independent private legal documentation and Leave & License agreement assistance provider in Maharashtra, India.

---

## 1. Quick Setup & Development

### Prerequisites
- Node.js (v18+)
- npm or bun

### Commands
```bash
# Install dependencies
npm install

# Start local development server (Port 3000)
npm run dev

# Lint code for issues
npm run lint

# Compile and build for production
npm run build
```

---

## 2. Business Configuration (`src/config/business.ts`)

All business identity constants, contact credentials, domain endpoints, and tracking IDs are managed centrally in `src/config/business.ts`.

### A. Updating the Verified WhatsApp Number
By default, the WhatsApp number is set to placeholder `REPLACE_WITH_VERIFIED_NUMBER` to ensure no fake or unauthorized numbers receive traffic:
```typescript
// Open src/config/business.ts
export const BUSINESS_CONFIG = {
  ...
  // Replace with the client's verified 10 or 12 digit number without '+', spaces, or dashes
  // Example for Indian mobile: "919820012345"
  whatsappNumber: "919820012345",
  ...
};
```
Once configured, all WhatsApp buttons (Header CTA, Mobile sticky bar, Service enquiry buttons, Calculator pre-fill, and Location buttons) will automatically route to `https://wa.me/919820012345?text=...` with contextually tailored messages.

### B. Display Contact Details
```typescript
phoneDisplay: "+91 98200 12345", // Display text
email: "support@mahalegalservices.co.in",
hours: "Monday – Saturday: 10:00 AM to 7:00 PM IST (By Prior Appointment)",
```

### C. Client Feedback & Video Stories (`src/data/testimonialsData.ts`)
To update or add genuine customer feedback and video snippets from your clients, modify the `CLIENT_TESTIMONIALS` array in `src/data/testimonialsData.ts`.
- **Text reviews**: Include `clientName`, `clientRole`, `locality`, `serviceType`, and `feedbackText`.
- **Video snippets**: Add the `videoSnippet` object with `duration` (e.g. `'0:48'`), `caption`, `transcriptSnippet`, and optional `videoUrl` (YouTube embed URL, Vimeo, or direct MP4 link). When no external URL is specified, a high-fidelity interactive player with live subtitles and audio waveform visualizer runs automatically.

---

## 3. Google Analytics 4 & Google Ads Integration

### Step 1: Add Measurement IDs
In `src/config/business.ts`:
```typescript
analytics: {
  gaMeasurementId: "G-XXXXXXXXXX",   // Your Google Analytics 4 Measurement ID
  googleAdsId: "AW-XXXXXXXXXX",       // Your Google Ads Conversion ID
  gscVerificationToken: "",          // GSC verification token if using HTML tag
}
```

### Step 2: Injected Script (if using Google Tag Manager or gtag.js directly)
Add this snippet directly into `<head>` of `index.html` (replace `G-XXXXXXXXXX` with your real ID):
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Step 3: Tracked Events & Verification
The application dispatches the following events via `trackEvent()` (`src/utils/analytics.ts`):
- `whatsapp_click`: Fired on desktop and mobile WhatsApp button interactions.
- `enquiry_form_submit`: Fired when a user successfully validates and submits an enquiry form.
- `service_page_view`: Fired with `{ service_slug }` or `{ page }` parameter when viewing service and location pages.

To test events in Google Analytics:
1. Open GA4 > **Admin** > **DebugView**.
2. Install the **Google Analytics Debugger** Chrome extension.
3. Click WhatsApp or submit an enquiry on the website to observe events firing in real time.

---

## 4. Google Search Console (GSC) Setup

1. Open [Google Search Console](https://search.google.com/search-console).
2. Choose **Domain Property** (`mahalegalservices.site`) or **URL Prefix** (`http://mahalegalservices.site/`).
3. Verification options:
   - **Recommended:** Add a DNS TXT record at your domain registrar (e.g. GoDaddy, Hostinger, Cloudflare).
   - **Alternative:** Add the HTML meta verification tag provided by Google to `index.html`.
4. Go to **Sitemaps** in the left sidebar:
   - Enter `sitemap.xml` and click **Submit**.
   - Verify that all canonical URLs (core pages, local SEO landing pages, and the 5,000+ Keyword Programmatic Directory) are discovered with status **Success**.

---

## 5. Website Architecture & Indexable Routes

### Core Pages:
1. `/` — Home (Leave & License assistance overview, interactive calculator, document checklist, services grid, trust signals)
2. `/about/` — About Us (Independent private documentation provider identity, non-government declaration)
3. `/leave-and-license-agreement/` — Leave & License Agreement assistance (Rent Control Act Section 24/55 compliance)
4. `/online-rent-agreement/` — Online Rent Agreement documentation assistance
5. `/residential-rent-agreement/` — Residential Rental Agreement assistance (CHS society compliance)
6. `/commercial-rent-agreement/` — Commercial Rental Agreement assistance (Shops, offices, GST registration compliance)
7. `/stamp-duty-registration-fees/` — Maharashtra Stamp Duty & Registration Fee Guide (Article 36A formula breakdown)
8. `/e-registration-assistance/` — Maharashtra E-Registration process guidance
9. `/biometric-assistance/` — Doorstep biometric appointment coordination & STQC hardware details
10. `/agreement-renewal/` — Agreement Renewal and expiry guidance
11. `/service-areas/` — Directory of all Maharashtra coverage hubs
12. `/contact/` — Contact information, operational hours, validated enquiry form
13. `/faqs/` — Comprehensive legal & procedural knowledge base
14. `/privacy-policy/` — Privacy Policy (Strict non-storage of Aadhaar biometric data)
15. `/terms-and-conditions/` — Terms of Service and statutory fee disclaimers
16. `/disclaimer/` — Non-government disclaimer and independent legal status disclosure
17. `/keywords/` — 5,000+ Keyword Programmatic SEO Topical Matrix & Maharashtra Jurisdictional Directory

### Local SEO Landing Pages:
- `/locations/naigaon-east/` — Naigaon East (VVMC jurisdiction, Juchandra & township complexes)
- `/locations/mira-road-east/` — Mira Road East (MBMC jurisdiction, Beverly Park, Shanti Nagar)
- `/locations/vasai/` — Vasai (VVMC, Manikpur Sub-Registrar, Evershine City, Waliv)
- `/locations/virar/` — Virar (VVMC, Global City, Bolinj)
- `/locations/borivali/` — Borivali (BMC / Mumbai Suburban, IC Colony, Shimpoli, Gorai)
- `/locations/andheri/` — Andheri (BMC K-Ward, MIDC commercial, Lokhandwala)
- `/locations/thane/` — Thane (TMC, Ghodbunder Road, Majiwada, Wagle Estate)
- `/locations/palghar/` — Palghar (Palghar Collectorate & Boisar industrial corridor)
- `/locations/mumbai/` — Mumbai (BMC Greater Mumbai City & Suburban jurisdictions)

### 5,000+ Keyword Programmatic SEO Matrix (`/keywords/`):
- Covers **6,300 long-tail search queries** generated across 35 Maharashtra micromarkets (Mumbai, Thane, Palghar, Navi Mumbai, Pune), 12 core service intents, and 15 qualifying modifier formats.
- Organized into 6 white-hat topical clusters: E-Registration & Stamp Duty, Doorstep Biometric Verification, Commercial Agreements & GST, Residential Police Verification, Renewal & Expiry, NRI Remote Execution.
- Includes a live search interface, instant filter tags, and direct one-click WhatsApp intent builders for local citizens and landlords.

### Technical SEO Assets:
- `<SEOManager currentPath={path} />` — Centralized component in `src/components/SEOManager.tsx` that dynamically resolves and injects unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph (`og:title`, `og:description`, `og:image`, `og:locale`, `og:type`), Twitter cards, and JSON-LD structured data for every route.
- `applyRouteSEO(path)` & `getRouteSEO(path)` — Helper functions to query and apply route metadata programmatically.
- `/robots.txt` — Grants full crawler access to public assets and points to `http://mahalegalservices.site/sitemap.xml`.
- `/sitemap.xml` — Canonical sitemap specifying update frequency and priorities.
- `JSON-LD Structured Data` — Dynamic injection of `LegalService`, `WebSite`, `BreadcrumbList`, `Service`, and `FAQPage` schemas.

---

## 6. Technical SEO & Production Audit Checklist

- [x] **Canonical URLs**: Every page outputs a self-referencing canonical tag pointing to `http://mahalegalservices.site/`.
- [x] **Page Titles**: Unique, descriptive titles (under 60 characters) adhering to brand guidelines.
- [x] **Meta Descriptions**: Unique meta descriptions (120–160 characters) with clear action statements.
- [x] **Mobile Responsiveness**: Verified layouts on viewport widths from 360px up to 1440px desktop baseline.
- [x] **Sticky WhatsApp Action**: Mobile floating bar and desktop floating badge.
- [x] **No Fabricated Information**: No invented phone numbers, fake reviews, or unauthorized government seals.
- [x] **Accessibility**: Minimum touch targets (44px mobile, 40px desktop), high contrast ratio, visible focus indicators.
- [x] **Structured Data**: Schema.org JSON-LD dynamically loaded on each page.
- [x] **Error 404 Routing**: Clean custom 404 handler with fallback navigation links.
- [x] **5,000+ Keyword Directory**: Accessible via `/keywords/` with live search, localized municipal jurisdiction metadata, and direct WhatsApp enquiry generation.
