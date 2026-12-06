import React, { useEffect } from 'react';
import { 
  FileCheck, 
  CheckCircle2, 
  HelpCircle, 
  MessageSquare, 
  ArrowRight, 
  ArrowLeft,
  ShieldAlert, 
  FileText, 
  UserCheck,
  Calendar,
  Layers
} from 'lucide-react';
import { SERVICES_LIST, LOCATIONS_LIST, ServiceDetail } from '../data/websiteData';
import { StampDutyCalculator } from '../components/StampDutyCalculator';
import { DocumentChecklist } from '../components/DocumentChecklist';
import { getWhatsAppUrl } from '../config/business';
import { trackEvent } from '../utils/analytics';

interface ServicePageProps {
  slug: string;
  navigate: (path: string) => void;
  onOpenModal: (service?: string, location?: string, notes?: string) => void;
}

export const ServiceDetailPage: React.FC<ServicePageProps> = ({
  slug,
  navigate,
  onOpenModal,
}) => {
  const service = SERVICES_LIST.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-ink">Service Not Found</h1>
        <p className="text-sm text-muted mt-2">The requested agreement service could not be found.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 px-5 py-2.5 bg-brand text-white rounded-xl text-sm font-semibold"
        >
          Return to Home
        </button>
      </div>
    );
  }

  useEffect(() => {
    trackEvent('service_page_view', { service_slug: service.slug });
  }, [service]);

  const prefilledText = `Hello Maha Legal Services, I need assistance with ${service.title}. Please share the process and applicable charges.`;
  const { url: waUrl, isConfigured } = getWhatsAppUrl(prefilledText);

  const isFeeGuide = service.slug === 'stamp-duty-registration-fees';

  return (
    <div className="pb-20 space-y-12 sm:space-y-16">
      {/* Service Hero Header */}
      <section className="bg-navy text-white py-14 sm:py-20 px-4 sm:px-6 border-b border-blue-soft/30">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-blue-soft font-semibold">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-1 hover:underline text-white/80"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span className="text-white/40">/</span>
            <span>Services</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-4xl">
            {service.title}
          </h1>

          <p className="text-sm sm:text-base text-white/80 max-w-3xl leading-relaxed">
            {service.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={waUrl}
              target={isConfigured ? '_blank' : undefined}
              rel={isConfigured ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                trackEvent('whatsapp_click', { source: `service_${service.slug}_hero` });
                if (!isConfigured) {
                  e.preventDefault();
                  onOpenModal(service.title, 'Maharashtra');
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand hover:bg-brand-hover text-white text-xs font-semibold uppercase tracking-wider rounded-xl shadow-xs transition active:scale-[0.98]"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Enquire for {service.shortTitle}</span>
            </a>

            <button
              onClick={() => onOpenModal(service.title)}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-xl border border-white/20 transition"
            >
              Submit Requirements
            </button>
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            {/* Overview Card */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-line shadow-xs space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">
                Service Overview & Legal Context
              </h2>
              <p className="text-sm text-ink leading-relaxed">
                {service.summary}
              </p>

              <div className="pt-2">
                <h3 className="text-sm font-bold text-ink mb-3">Who Needs This Service?</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-muted">
                  {service.whoNeedsThis.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Step-by-Step Procedure */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-line shadow-xs space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">
                Our Facilitation Process
              </h2>
              <div className="space-y-4">
                {service.keySteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-4 rounded-xl bg-surface border border-line">
                    <span className="w-7 h-7 rounded-full bg-blue-ice text-navy font-bold flex items-center justify-center shrink-0 text-xs font-mono">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-ink">{step.title}</h3>
                      <p className="text-xs text-muted mt-1 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Embedded Calculator on Fee Guide or relevant pages */}
            {(isFeeGuide || service.slug === 'leave-and-license-agreement' || service.slug === 'online-rent-agreement') && (
              <StampDutyCalculator
                onEnquireWithValues={(details) => onOpenModal(service.title, 'Maharashtra', details)}
              />
            )}

            {/* Document Checklist */}
            <DocumentChecklist />

            {/* Service Specific FAQs */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-line shadow-xs space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {service.faqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-line pb-3.5 last:border-none">
                    <h3 className="text-sm font-bold text-ink flex items-start gap-2">
                      <HelpCircle className="w-4 h-4 text-navy shrink-0 mt-0.5" />
                      <span>{faq.question}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-muted mt-1.5 pl-6 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick Action Box */}
            <div className="bg-white p-6 rounded-2xl border border-line shadow-xs space-y-4">
              <span className="text-[11px] uppercase tracking-wider font-bold text-navy block">
                Get Started
              </span>
              <h3 className="text-base font-bold text-ink">Request {service.shortTitle}</h3>
              <p className="text-xs text-muted leading-relaxed">
                Send your draft requirements or connect on WhatsApp for an upfront breakdown of statutory fees and procedural steps.
              </p>

              <button
                onClick={() => onOpenModal(service.title)}
                className="w-full py-3 px-4 bg-brand hover:bg-brand-hover text-white font-semibold text-xs uppercase tracking-wider rounded-xl shadow-xs transition active:scale-[0.98]"
              >
                Submit Details
              </button>
            </div>

            {/* Other Services */}
            <div className="bg-white p-6 rounded-2xl border border-line shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink border-b border-line pb-2">
                All Agreement Services
              </h3>
              <ul className="space-y-2 text-xs">
                {SERVICES_LIST.filter(s => s.slug !== service.slug).map((s) => (
                  <li key={s.slug}>
                    <a
                      href={s.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(s.path);
                      }}
                      className="text-muted hover:text-navy hover:underline flex items-center justify-between"
                    >
                      <span className="truncate">{s.shortTitle}</span>
                      <ArrowRight className="w-3 h-3 text-muted shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Supported Locations Quick Links */}
            <div className="bg-white p-6 rounded-2xl border border-line shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink border-b border-line pb-2">
                Available in Localities
              </h3>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {LOCATIONS_LIST.map((loc) => (
                  <a
                    key={loc.slug}
                    href={loc.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(loc.path);
                    }}
                    className="text-muted hover:text-navy hover:underline truncate"
                  >
                    {loc.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Disclaimer Callout */}
            <div className="bg-blue-ice p-4 rounded-xl border border-blue-soft/40 text-xs text-navy space-y-1">
              <div className="font-semibold flex items-center gap-1 text-ink">
                <ShieldAlert className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>Private Service Notice</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                {service.disclaimerNote}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
