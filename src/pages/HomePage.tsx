import React, { useEffect } from 'react';
import { 
  FileCheck, 
  Laptop, 
  Home, 
  Building2, 
  Calculator, 
  ShieldCheck, 
  Fingerprint, 
  RefreshCw, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  MessageSquare, 
  ShieldAlert, 
  HelpCircle,
  FileText,
  ChevronRight,
  BookOpen,
  Lock,
  Compass
} from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { SERVICES_LIST, LOCATIONS_LIST, GENERAL_FAQS, UI_TRANSLATIONS } from '../data/websiteData';
import { PUBLISHED_ARTICLES } from '../data/articles';
import { StampDutyCalculator } from '../components/StampDutyCalculator';
import { DocumentChecklist } from '../components/DocumentChecklist';
import { Testimonials } from '../components/Testimonials';
import { trackEvent } from '../utils/analytics';

interface HomePageProps {
  navigate: (path: string) => void;
  lang: 'en' | 'mr' | 'hi';
  onOpenModal: (service?: string, location?: string, notes?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate, lang, onOpenModal }) => {
  const t = UI_TRANSLATIONS[lang];

  useEffect(() => {
    trackEvent('service_page_view', { page: 'home' });
  }, []);

  const { url: waUrl, isConfigured } = getWhatsAppUrl('Hello Maha Legal Services, I need assistance with a Leave & License Agreement in Maharashtra.');

  // Map 7 primary services specifically as requested
  const primaryServicesSlugs = [
    'leave-and-license-agreement',
    'residential-rent-agreement',
    'commercial-rent-agreement',
    'e-registration-assistance',
    'stamp-duty-registration-fees',
    'agreement-renewal',
    'biometric-assistance'
  ];

  const primaryServices = primaryServicesSlugs
    .map(slug => SERVICES_LIST.find(s => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const serviceIconMap: Record<string, React.ReactNode> = {
    'leave-and-license-agreement': <FileCheck className="w-5 h-5 text-[#351A76]" />,
    'residential-rent-agreement': <Home className="w-5 h-5 text-[#351A76]" />,
    'commercial-rent-agreement': <Building2 className="w-5 h-5 text-[#351A76]" />,
    'e-registration-assistance': <ShieldCheck className="w-5 h-5 text-[#351A76]" />,
    'stamp-duty-registration-fees': <Calculator className="w-5 h-5 text-[#351A76]" />,
    'agreement-renewal': <RefreshCw className="w-5 h-5 text-[#351A76]" />,
    'biometric-assistance': <Fingerprint className="w-5 h-5 text-[#351A76]" />
  };

  return (
    <div className="space-y-16 lg:space-y-24 pb-20">
      {/* 1. HERO SECTION (Navy-to-Purple Gradient with Lavender Accent) */}
      <section className="relative bg-gradient-to-r from-[#22214F] via-[#2C1864] to-[#351A76] text-white pt-14 sm:pt-20 pb-28 sm:pb-36 px-4 sm:px-6 overflow-hidden">
        {/* Subtle patterned backdrop */}
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#B8A0FF_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          {/* Subtle Tagline */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#B8A0FF]/30 text-[#B8A0FF] text-xs font-semibold tracking-wide">
            <span>Independent Maharashtra Documentation Facilitator</span>
          </div>

          {/* Exact Headline with Lavender Highlight */}
          <h1 className="text-3xl sm:text-5xl lg:text-[46px] font-extrabold tracking-tight text-white leading-tight">
            Online <span className="text-[#B8A0FF]">Leave & License Agreement</span> Assistance in Maharashtra
          </h1>

          {/* Exact Supporting Text */}
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto font-normal leading-relaxed">
            Rental agreement documentation, registration process guidance, and appointment assistance in supported locations.
          </p>

          {/* Two Concise Benefit Points */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 pt-2 text-xs sm:text-sm text-white/90 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B8A0FF] shrink-0" />
              <span>Clear documentation process</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B8A0FF] shrink-0" />
              <span>Assistance with applicable registration procedures</span>
            </div>
          </div>

          {/* Quick Disclaimer Text */}
          <div className="pt-2 text-[11px] text-white/60">
            Compliant with Maharashtra Rent Control Act 1999 (Section 55). Private documentation support service.
          </div>
        </div>
      </section>

      {/* 2. OVERLAPPING PREMIUM WHITE CARD (Bottom of Hero) */}
      <section className="-mt-20 sm:-mt-24 max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-[#E6E3ED] p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-[#E6E3ED]">
            {/* Benefit 1 */}
            <div className="pt-4 md:pt-0 md:px-4 first:pt-0 first:px-0">
              <div className="w-10 h-10 rounded-xl bg-[#F3E8F8] flex items-center justify-center text-[#351A76] mb-3">
                <FileCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#24243A]">
                1. Documentation Assistance
              </h3>
              <p className="text-xs text-[#6B6B80] mt-1.5 leading-relaxed">
                Standardized, compliant Leave & License draft preparation with lock-in, notice, and deposit clauses.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="pt-4 md:pt-0 md:px-4">
              <div className="w-10 h-10 rounded-xl bg-[#F3E8F8] flex items-center justify-center text-[#351A76] mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#24243A]">
                2. Registration Process Guidance
              </h3>
              <p className="text-xs text-[#6B6B80] mt-1.5 leading-relaxed">
                Step-by-step facilitation through the official IGR Maharashtra electronic registration portal.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="pt-4 md:pt-0 md:px-4">
              <div className="w-10 h-10 rounded-xl bg-[#F3E8F8] flex items-center justify-center text-[#351A76] mb-3">
                <Fingerprint className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#24243A]">
                3. Biometric Appointment Coordination
              </h3>
              <p className="text-xs text-[#6B6B80] mt-1.5 leading-relaxed">
                Hardware coordination and scheduling in supported Maharashtra hubs where available.
              </p>
            </div>
          </div>

          {/* Primary Pink/Red Action Button */}
          <div className="mt-8 pt-6 border-t border-[#E6E3ED] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#6B6B80] text-center sm:text-left">
              <strong className="text-[#24243A]">Prompt Assistance:</strong> Verified service coordination across Mumbai, Thane, Palghar & supported hubs.
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a
                href={waUrl}
                target={isConfigured ? '_blank' : undefined}
                rel={isConfigured ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  trackEvent('whatsapp_click', { source: 'hero_card_primary' });
                  if (!isConfigured) {
                    e.preventDefault();
                    onOpenModal('Leave & License Agreement', 'Maharashtra');
                  }
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#FF3154] hover:bg-[#E02646] text-white font-semibold text-sm rounded-xl shadow-md transition active:scale-[0.98]"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Start Your Agreement Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRUST & INFORMATION CARDS (Lavender-highlighted verified information) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-5 rounded-2xl border border-[#E6E3ED] shadow-xs hover:border-[#B8A0FF] transition">
            <div className="w-9 h-9 rounded-xl bg-[#F3E8F8] text-[#351A76] flex items-center justify-center mb-3">
              <MapPin className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#24243A]">Supported Locations</h3>
            <p className="text-xs text-[#6B6B80] mt-1.5 leading-relaxed">
              Available in Mumbai, Thane, Mira Road, Vasai, Virar, Borivali, Andheri, and Palghar coverage areas.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E6E3ED] shadow-xs hover:border-[#B8A0FF] transition">
            <div className="w-9 h-9 rounded-xl bg-[#F3E8F8] text-[#351A76] flex items-center justify-center mb-3">
              <FileCheck className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#24243A]">Agreement Documentation</h3>
            <p className="text-xs text-[#6B6B80] mt-1.5 leading-relaxed">
              Legally structured drafting adhering to Section 55 of the Maharashtra Rent Control Act, 1999.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E6E3ED] shadow-xs hover:border-[#B8A0FF] transition">
            <div className="w-9 h-9 rounded-xl bg-[#F3E8F8] text-[#351A76] flex items-center justify-center mb-3">
              <Calculator className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#24243A]">Clear Service Charges</h3>
            <p className="text-xs text-[#6B6B80] mt-1.5 leading-relaxed">
              Transparent split between statutory government stamp duty (0.25%) and private procedural fees.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E6E3ED] shadow-xs hover:border-[#B8A0FF] transition">
            <div className="w-9 h-9 rounded-xl bg-[#F3E8F8] text-[#351A76] flex items-center justify-center mb-3">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#24243A]">Secure Customer Handling</h3>
            <p className="text-xs text-[#6B6B80] mt-1.5 leading-relaxed">
              Confidential management of identity documents strictly for official registration submission.
            </p>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION (7 White Rounded Cards with Clean Icons) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#E6E3ED] gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#351A76] font-bold block mb-1">
              Comprehensive Assistance
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#24243A]">
              Maharashtra Rental Documentation Services
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#6B6B80] max-w-md">
            Assisting property owners, tenants, and commercial occupants with end-to-end procedural support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {primaryServices.map((svc) => (
            <div
              key={svc.slug}
              className="bg-white rounded-2xl border border-[#E6E3ED] shadow-xs hover:shadow-md hover:border-[#B8A0FF] transition-all p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#F3E8F8] flex items-center justify-center mb-4 group-hover:bg-[#E6E3ED] transition">
                  {serviceIconMap[svc.slug] || <FileText className="w-5 h-5 text-[#351A76]" />}
                </div>
                <h3 className="text-base font-bold text-[#24243A] group-hover:text-[#351A76] transition">
                  {svc.shortTitle}
                </h3>
                <p className="text-xs text-[#6B6B80] mt-2 leading-relaxed">
                  {svc.tagline}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6E3ED] flex items-center justify-between">
                <a
                  href={svc.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(svc.path);
                  }}
                  className="text-xs font-semibold text-[#351A76] group-hover:text-[#22214F] flex items-center gap-1"
                >
                  <span>Learn More</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenModal(svc.title)}
                  className="text-xs font-semibold text-[#FF3154] hover:text-[#E02646] transition"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. INTERACTIVE STAMP DUTY CALCULATOR SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <StampDutyCalculator
          onEnquireWithValues={(details) => onOpenModal('Stamp Duty & Fee Guidance', 'Maharashtra', details)}
        />
      </section>

      {/* 6. HOW IT WORKS SECTION (Four Transparent Steps) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-[#E6E3ED] shadow-xs">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-widest text-[#351A76] font-bold block mb-1">
              Streamlined Flow
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#24243A]">
              How Our Assistance Process Works
            </h2>
            <p className="text-xs sm:text-sm text-[#6B6B80] mt-2">
              Four transparent steps from your initial enquiry to obtaining your registered Leave & License agreement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-xl bg-[#F5F5F7] border border-[#E6E3ED]">
              <span className="text-2xl font-black text-[#B8A0FF] block mb-2 font-mono">01</span>
              <h3 className="text-sm font-bold text-[#24243A]">Submit an Enquiry</h3>
              <p className="text-xs text-[#6B6B80] mt-2 leading-relaxed">
                Connect via WhatsApp or submit our website form with your property location and basic terms.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F5F5F7] border border-[#E6E3ED]">
              <span className="text-2xl font-black text-[#B8A0FF] block mb-2 font-mono">02</span>
              <h3 className="text-sm font-bold text-[#24243A]">Share Required Info</h3>
              <p className="text-xs text-[#6B6B80] mt-2 leading-relaxed">
                Provide basic particulars: Aadhaar/PAN details of parties, electricity bill, and rental duration.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F5F5F7] border border-[#E6E3ED]">
              <span className="text-2xl font-black text-[#B8A0FF] block mb-2 font-mono">03</span>
              <h3 className="text-sm font-bold text-[#24243A]">Confirm Applicable Fees</h3>
              <p className="text-xs text-[#6B6B80] mt-2 leading-relaxed">
                We calculate statutory stamp duty & registration fees alongside our transparent private service quote.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F5F5F7] border border-[#E6E3ED]">
              <span className="text-2xl font-black text-[#B8A0FF] block mb-2 font-mono">04</span>
              <h3 className="text-sm font-bold text-[#24243A]">Complete Registration</h3>
              <p className="text-xs text-[#6B6B80] mt-2 leading-relaxed">
                Complete biometric appointment verification and receive your official digitally signed registered agreement.
              </p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-[#F3E8F8] rounded-xl border border-[#B8A0FF]/40 text-xs text-[#351A76] text-center max-w-3xl mx-auto">
            <strong>Important Clarification:</strong> Official registration fees, UIDAI Aadhaar verification, and final document approval depend strictly on the applicable Maharashtra registration rules and government server availability.
          </div>
        </div>
      </section>

      {/* 7. DOCUMENT CHECKLIST INTERACTIVE COMPONENT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <DocumentChecklist />
      </section>

      {/* 8. ASSISTANCE IN KEY MAHARASHTRA LOCALITIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#E6E3ED] gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#351A76] font-bold block mb-1">
              Coverage & Service Hubs
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#24243A]">
              Assistance in Key Maharashtra Localities
            </h2>
          </div>
          <a
            href="/service-areas/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/service-areas/');
            }}
            className="text-xs font-semibold text-[#FF3154] hover:underline flex items-center gap-1"
          >
            <span>Explore All 9 Hubs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOCATIONS_LIST.map((loc) => (
            <div
              key={loc.slug}
              className="bg-white p-6 rounded-2xl border border-[#E6E3ED] shadow-xs hover:border-[#B8A0FF] transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-[#FF3154] shrink-0" />
                  <h3 className="text-base font-bold text-[#24243A]">{loc.name}</h3>
                </div>
                <div className="text-[11px] font-medium text-[#6B6B80] mb-3">{loc.region}</div>
                <p className="text-xs text-[#6B6B80] line-clamp-3 leading-relaxed mb-4">
                  {loc.localIntro}
                </p>
                <div className="text-[11px] text-[#24243A] bg-[#F5F5F7] p-3 rounded-xl border border-[#E6E3ED]">
                  <span className="font-semibold text-[#351A76] block mb-0.5">Coverage Note:</span>
                  {loc.serviceAvailability}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E6E3ED] flex items-center justify-between">
                <a
                  href={loc.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(loc.path);
                  }}
                  className="text-xs font-semibold text-[#351A76] hover:text-[#22214F] flex items-center gap-1"
                >
                  <span>View Local Guide</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenModal('Leave & License Agreement', loc.name)}
                  className="text-xs font-semibold text-[#FF3154] hover:text-[#E02646]"
                >
                  Enquire Here
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. CLIENT FEEDBACK & CASE STUDIES */}
      <Testimonials onOpenModal={onOpenModal} />

      {/* 10. FEATURED KNOWLEDGE BASE & 120+ TOPIC HUB */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#351A76] font-bold block mb-1">
              Maharashtra Rental Documentation Knowledge Base
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#24243A] tracking-tight">
              Essential Leave & License Guides
            </h2>
            <p className="text-xs sm:text-sm text-[#6B6B80] mt-1 max-w-2xl">
              Practical answers to stamp duty calculations, Section 55 registration mandates, biometric procedures, and local rental norms across Mumbai, Thane, and Palghar.
            </p>
          </div>
          <button
            onClick={() => navigate('/blog/')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#22214F] hover:bg-[#351A76] text-white rounded-xl text-xs font-semibold transition shrink-0 self-start md:self-auto"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#B8A0FF]" />
            Explore All 120+ Topics <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PUBLISHED_ARTICLES.slice(0, 6).map((art) => (
            <div
              key={art.id}
              className="bg-white rounded-2xl border border-[#E6E3ED] p-5 shadow-xs hover:shadow-md hover:border-[#B8A0FF] transition flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] mb-2.5">
                  <span className="font-semibold text-[#351A76] bg-[#F3E8F8] px-2.5 py-0.5 rounded-lg text-[10px]">
                    Category {art.categoryCode}: {art.categoryName}
                  </span>
                  <span className="text-[#6B6B80] flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {art.readTimeMinutes} min
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#24243A] group-hover:text-[#351A76] transition line-clamp-2">
                  <button onClick={() => navigate(`/blog/${art.slug}/`)} className="text-left">
                    {art.title}
                  </button>
                </h3>
                <p className="mt-2 text-xs text-[#6B6B80] line-clamp-3 leading-relaxed">
                  {art.excerpt}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E6E3ED] flex items-center justify-between">
                <button
                  onClick={() => navigate(`/blog/${art.slug}/`)}
                  className="text-xs font-semibold text-[#351A76] hover:text-[#22214F] flex items-center gap-1 group-hover:gap-1.5 transition-all"
                >
                  Read Guide <ChevronRight className="w-3 h-3" />
                </button>
                <span className="text-[11px] text-[#6B6B80]">
                  Sec 55 MRC Act
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="text-xs uppercase tracking-widest text-[#351A76] font-bold block mb-1">
            Clarifications
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#24243A]">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-[#6B6B80] mt-1">
            Common questions regarding rental agreements, biometrics, and Maharashtra registration rules.
          </p>
        </div>

        <div className="space-y-4">
          {GENERAL_FAQS.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-[#E6E3ED] p-5 shadow-xs">
              <h3 className="text-sm sm:text-base font-bold text-[#24243A] flex items-start gap-2.5">
                <HelpCircle className="w-4 h-4 text-[#351A76] shrink-0 mt-0.5" />
                <span>{faq.question}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#6B6B80] mt-2.5 pl-6.5 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 12. FINAL CTA SECTION (Navy-to-Purple Gradient with Pink Button) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-[#22214F] to-[#351A76] rounded-2xl p-8 sm:p-12 text-white border border-[#B8A0FF]/30 text-center space-y-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#B8A0FF] font-bold">
              Fast & Compliant Documentation
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Register Your Maharashtra Rent Agreement?
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Connect with our team on WhatsApp for prompt process coordination, draft preparation, and doorstep appointment booking.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={waUrl}
              target={isConfigured ? '_blank' : undefined}
              rel={isConfigured ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                trackEvent('whatsapp_click', { source: 'bottom_cta' });
                if (!isConfigured) {
                  e.preventDefault();
                  onOpenModal('Leave & License Agreement', 'Maharashtra');
                }
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#FF3154] hover:bg-[#E02646] text-white font-semibold text-sm rounded-xl shadow-lg transition active:scale-[0.98]"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Connect on WhatsApp</span>
            </a>

            <button
              onClick={() => onOpenModal()}
              className="w-full sm:w-auto px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider rounded-xl border border-white/20 transition"
            >
              Request Call Back
            </button>
          </div>

          <p className="text-[11px] text-white/60">
            Maha Legal Services is an independent private documentation service provider in Maharashtra.
          </p>
        </div>
      </section>
    </div>
  );
};
