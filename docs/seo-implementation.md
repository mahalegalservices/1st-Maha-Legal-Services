# Maha Legal Services — SEO audit, implementation and testing

**December 6, 2026.** The approved routing and static HTML changes are ready for review. No production build, deploy preview, or production deployment was started in this run.

## Baseline audit

| Priority | Observed before changes | Disposition |
|---|---|---|
| P0 | All 44 non-homepage sitemap entries returned `404` on direct production requests with or without a trailing slash. Pages rendered when reached through the React SPA. The repo used Vite and browser history, not TanStack Router. | Kept React, Vite and the existing URL paths. Added one route manifest, static route files, and a custom `404.html`, with no catch-all `200` rewrite. |
| P0 | All 45 sitemap URLs and client-rendered canonicals used HTTP. The HTTPS site already redirects HTTP and `www`; the default Netlify hostname served the homepage independently. Every old sitemap entry had the same `lastmod`. | Switched to the HTTPS apex and existing trailing-slash convention. Added a default-host redirect and generated the sitemap from the manifest without unverified dates. Relied on the existing Netlify Pretty URLs setting rather than an explicit slash-only redirect, which can loop. CDN behavior remains untested. |
| P1 | Raw HTML was an empty React shell with homepage metadata. Runtime JSON-LD duplicated the base business identity and article schema referenced a missing logo. Single-URL language switching was advertised as three separate language alternates. Some guide navigation used buttons. | Rendered the existing page and its metadata before JavaScript. Shared metadata between static output and client navigation. Used `Organization`, `WebSite`, `Service`, `BlogPosting`, visible `BreadcrumbList` and relevant FAQs. Removed the broken logo and unsupported price range. Published no new testimonials or credentials. Preserved language switching and removed invalid `hreflang`. |
| P1 | An internal keyword directory and an empty blog category were advertised for indexing. | Both remain reachable and functional with `noindex, follow`; neither appears in the 43-entry sitemap. No pages were added for keywords, neighbourhoods, or unpublished articles. |
| P1 | WhatsApp CTAs and forms existed, but contact confirmation implies storage; it only prepares a message. A short number is rejected; a ten-digit placeholder passes. The appointment modal can retain old state. No tap-to-call or initialized analytics was found. | Preserved the existing enquiry flows and verified local handoff. Copy, validation, modal reset, click-to-call and consent-aware analytics are follow-up conversion work. A prepared form or outbound click is not a completed enquiry. |
| P1 | Existing testimonial verification and consent, service coverage, and statutory calculator assumptions could not be established from the repo. The IGR and India Code source checks timed out during the audit. | Do not publish new claims, reviews, locations, prices or legal guidance until verified. Check government charges and private service fees separately. Mumbai Police’s tenant information form distinguishes tenant reporting from a police NOC for flat/house rentals; do not generalize this to other police jurisdictions. |
| P2 | The homepage overflowed at 360px. Its initial Brotli payload was 153,519 bytes JS and 9,079 bytes CSS. Assets revalidated when stale; multiple external font weights loaded. The PageSpeed Insights request was rate-limited, so no field CWV baseline was established. | Fixed the narrow header overflow and exposed real page content without JavaScript. Route splitting, font reduction, immutable caching for hashed assets, media loading and field CWV measurement remain follow-up work; no performance gain is claimed without measurement. |

## Implementation files

- `src/routes.ts`, `src/App.tsx`, `src/main.tsx`: shared routes and hydration of the current React UI.
- `index.html`, `src/components/SEOManager.tsx`, `src/config/business.ts`: shared pre-rendered and live head, canonical domain and schema.
- `scripts/prerender.tsx`, `package.json`, `tsconfig.json`, `netlify.toml`: generate static pages and search assets via the existing build command. `public/robots.txt` now advertises the generated sitemap rather than the old checked-in `public/sitemap.xml`; the social card has a raster version at `public/og-share-card.png`.
- Blog listing/article components, header, footer and error page: crawlable blog links, one visible breadcrumb trail, history-synced category selection, stable hydration, and narrow-screen navigation.
- `scripts/prerender.test.ts`, `README.md` and this report: regression checks and launch checklist.

## Testing evidence

| Check | Result |
|---|---|
| [Production baseline crawl](seo-url-audit.csv) | Tested 45 advertised paths and five controls in three variants. Only the homepage worked among the sitemap routes. |
| `npm run lint` | Passed. |
| `npm run test:seo` | All 49 checks passed. Tests name each of the 44 recovered paths plus the homepage. Verified initial HTML/H1, unique titles and descriptions, HTTPS canonical and OG URLs, robots directives, schema, route discovery through actual anchors, sitemap membership and absence of generated files for unknown paths. |
| [Local browser HTTP verification](seo-route-verification.csv) | Chromium opened each generated page separately over a local HTTP fixture with the Vite development client. All 45 canonical paths returned `200`, all 44 slashless aliases normalized in the fixture while preserving a test query parameter, and invalid page, location, article and category controls returned `404`. Sitemap, robots and raster card returned `200`. This test did not exercise Netlify’s CDN. |
| Browser navigation and interaction | Blog category links, browser back/forward and refresh passed. Homepage measured 360/390/1440px at those respective widths. Mobile menu and appointment modal opened; contact form validation and generated `wa.me` handoff worked at 390px and 1440px with synthetic inputs. No React hydration/runtime errors were observed. No messages or calls were sent. |
| Production artifact, indexing and third-party integrations | Not tested in this run: production build/Netlify behavior, Search Console coverage, conversions, real WhatsApp delivery, localized SERP rankings, or field Core Web Vitals. |

## Search Console triage

Both screenshots show the indexed HTTPS homepage in URL Inspection; the affected URL lists were not included. Treat the matching count of 44 live failures and 44 discovered pages as a coincidence until the exports can be joined by exact URL.

| Reported group | Check when exports arrive |
|---|---|
| 44 Discovered – currently not indexed | Check status, rendered content, crawlable incoming links, canonical, robots and sitemap membership; request indexing only for representative valid, useful canonical pages after deployment. |
| 4 Page with redirect | Confirm they redirect intentionally and without avoidable extra hops. Only the final canonical destination belongs in sitemap or links. |
| 1 Not found | Restore an existing valid route. An intentional removal stays `404`; redirect only if there is a genuine replacement. |
| 1 Alternate with proper canonical | Confirm the selected equivalent is intended; leave correct alternates alone. |

## 90-day roadmap, keyword mapping and content calendar

- **Days 1–14: Restore and verify.** After approval, validate the production HTML and Netlify routing, reconcile Search Console exports, submit the HTTPS sitemap, and establish a mobile performance baseline. Confirm service coverage, business contact details and hours.
- **Days 15–30: Improve enquiries.** Clarify WhatsApp handoff, validate input, add tap-to-call through the confirmed phone number, and verify trust proofs. Instrument form prepared, WhatsApp outbound, phone outbound and qualified lead separately. Configure consent, approved Ads labels and allowlisted campaign attribution without sending form fields or personal information to analytics.
- **Days 31–60: Improve high-intent pages.** Revise the existing statewide and regional pages based on observed local queries and actual appointment coverage. Verify Google Business Profile eligibility and use a service-area profile with a hidden address if customers are not served at a staffed location. Never create duplicate or virtual locations.
- **Days 61–90: Refine.** Compare search visibility, landing-page actions and qualified enquiries; consolidate competing intent where needed and measure mobile Core Web Vitals. Do not treat clicks as leads or promise rankings.

The [12-query keyword spreadsheet](seo-keyword-map.csv) records likely intent and unmeasured competition hypotheses, proposed titles/descriptions/H1s/H2s, links, schema and FAQ prompts. Verify the hypotheses from Mumbai, Thane and Palghar search results and Search Console query data. No volumes or numerical difficulty estimates were invented.

Use the Mumbai hub to group verified South/Central coverage (Churchgate, Marine Lines, Charni Road, Grant Road, Mumbai Central, Mahalaxmi, Lower Parel, Dadar, Matunga, Mahim) and Western coverage (Bandra, Khar, Santacruz, Vile Parle, Andheri, Jogeshwari, Goregaon, Malad, Kandivali, Borivali, Dahisar). Keep Andheri and Borivali as existing candidates for unique local content. Use the service-area hub for Mira Road/Bhayandar, Naigaon/Vasai/Nalasopara/Virar and Palghar/Boisar/Dahanu. Keep the Thane hub and add surrounding service locations only after confirming actual coverage. Do not imply an office or guaranteed availability in any area. A standalone neighbourhood page needs a distinct customer benefit beyond substituting the name.

Link from the homepage to services and coverage, from each regional hub to relevant local pages, and from each locality or guide to its applicable service and enquiry. For images, describe the function or actual depicted content rather than adding search terms; mark decorative images as decorative.

| Week | Editorial brief (not publication-ready legal copy) |
|---|---|
| 3 | **Maharashtra Leave and License Agreement Process:** revise the existing step-by-step guide; distinguish provider tasks from official actions. |
| 4 | **Documents Required for Rent Agreement:** create a participant checklist without soliciting sensitive data over enquiry chat. |
| 5 | **Stamp Duty and Registration Fees:** verify the calculator rules and show an itemised example after checking fees and rounding against official sources. |
| 6 | **Online Rent Agreement Registration:** explain self-service versus assisted routes and what constitutes completion. |
| 7 | **Doorstep Biometric Process:** explain preparation, who must attend and what alternatives may apply; avoid universal availability claims. |
| 9 | **Police Verification and NOC:** distinguish tenant information, verification and NOC, with links to the responsible police unit for each jurisdiction discussed. |
| 10 | **Residential vs Commercial Rent Agreement:** compare practical requirements and explain when to obtain legal advice. |
| 11 | **Rent Agreement Renewal Process:** revise the existing guide with a preparation timeline and reviewed guidance on expiry and renewal. |

Record official source, section, verification date and reviewer for every material legal claim before publishing. Consult the Maharashtra Law and Judiciary Department, IGR Maharashtra, and the relevant police authority. The audit also consulted Google Search Central’s JavaScript, canonical, and sitemap guidance; Search Console’s Page Indexing documentation; Google Business Profile service-area guidance; and Netlify’s redirect and custom 404 documentation.

## Launch checklist — only after final approval

1. Keep Netlify’s `npm run build` command and `dist` publish directory. The `postbuild` step generates route files, `404.html` and `sitemap.xml`. Keep Pretty URLs on and avoid a blanket SPA rewrite.
2. Verify all 44 URLs on the actual Netlify artifact, including opening directly and refreshing. Check custom `404` status, HTTPS host redirect, slash normalization, and query retention. Inspect raw HTML and test key service, location, and contact paths on mobile.
3. After the approved launch, submit the HTTPS sitemap and check representative URLs in Google Search Console. Roll back if important routes or enquiry interactions regress. Do not request indexing of redirects, alternates, or abandoned pages.
