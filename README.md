# Maha Legal Services — Maharashtra Leave & License Documentation Website

Web platform for **Maha Legal Services** (https://mahalegalservices.site/), an independent private documentation and Leave & License agreement assistance provider in Maharashtra, India.

---

## 1. Quick Setup & Development

### Prerequisites
- Node.js 24 (matches Netlify production)
- npm

### Commands
```bash
# Install dependencies
npm install

# Start local development server (Port 3000)
npm run dev

# Lint code for issues
npm run lint

# Verify route HTML, canonicals, sitemap and 404 output in a temporary directory
npm run test:seo

# Compile and prerender the production artifact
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
2. Choose **Domain Property** (`mahalegalservices.site`) or **URL Prefix** (`https://mahalegalservices.site/`).
3. Verification options:
   - **Recommended:** Add a DNS TXT record at your domain registrar (e.g. GoDaddy, Hostinger, Cloudflare).
   - **Alternative:** Add the HTML meta verification tag provided by Google to `index.html`.
4. Go to **Sitemaps** in the left sidebar:
   - Enter `sitemap.xml` and click **Submit**.
   - Confirm the sitemap is read and spot-check important canonical pages in URL Inspection. An accepted sitemap does not guarantee indexing.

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
17. `/keywords/` — Searchable keyword directory (available to visitors, excluded from indexing)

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

### Keyword Directory (`/keywords/`):
- Covers **6,300 long-tail search queries** generated across 35 Maharashtra micromarkets (Mumbai, Thane, Palghar, Navi Mumbai, Pune), 12 core service intents, and 15 qualifying modifier formats.
- Organized into 6 white-hat topical clusters: E-Registration & Stamp Duty, Doorstep Biometric Verification, Commercial Agreements & GST, Residential Police Verification, Renewal & Expiry, NRI Remote Execution.
- Includes a live search interface, instant filter tags, and direct one-click WhatsApp intent builders for local citizens and landlords.

### Technical SEO Assets:
- `src/routes.ts` is the route manifest for React navigation, the prerenderer, and the sitemap. Build output includes a directory `index.html` for each known route and a `404.html` for unknown requests.
- `src/components/SEOManager.tsx` shares page titles, descriptions, HTTPS canonicals, Open Graph, Twitter cards, and JSON-LD between initial HTML and client-side navigation.
- `/robots.txt` points to `https://mahalegalservices.site/sitemap.xml`. The XML is generated during `postbuild` and only includes indexable canonical routes. Empty blog categories and the keyword utility remain accessible without sitemap entries.
- JSON-LD uses `Organization`, `WebSite`, `BreadcrumbList`, `Service`, `BlogPosting`, and `FAQPage` where applicable.

---

## 6. Technical SEO & Production Audit Checklist

- [ ] After deployment approval, keep `npm run build` and `dist` as the Netlify command and publish directory. Keep Pretty URLs enabled and do not add a catch-all `200` rewrite.
- [ ] Verify every known route is `200` on direct access and refresh, and unknown routes return `404` with the custom error page. Check HTTP/default-host redirects, slash normalization, and retention of campaign query strings on the actual CDN.
- [ ] Inspect the raw HTML of several page types for title, description, HTTPS canonical, Open Graph and matching breadcrumbs/schema; check the sitemap and `robots.txt` respond `200`.
- [ ] Recheck the mobile menu and enquiry flows, confirm public business details, verify approved telemetry without personal data, and submit the HTTPS sitemap in Search Console.

See [the SEO audit and implementation report](docs/seo-implementation.md) for testing evidence and launch gates.
