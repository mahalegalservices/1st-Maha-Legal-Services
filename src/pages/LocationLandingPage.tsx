import React, { useEffect } from 'react';
import { 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  ShieldAlert, 
  HelpCircle, 
  MessageSquare, 
  ArrowRight, 
  FileText, 
  ArrowLeft,
  Building,
  Fingerprint
} from 'lucide-react';
import { LOCATIONS_LIST, SERVICES_LIST, LocationDetail } from '../data/websiteData';
import { StampDutyCalculator } from '../components/StampDutyCalculator';
import { DocumentChecklist } from '../components/DocumentChecklist';
import { getWhatsAppUrl } from '../config/business';
import { trackEvent } from '../utils/analytics';

interface LocationPageProps {
  slug: string;
  navigate: (path: string) => void;
  onOpenModal: (service?: string, location?: string, notes?: string) => void;
}

export const LocationLandingPage: React.FC<LocationPageProps> = ({
  slug,
  navigate,
  onOpenModal,
}) => {
  const location = LOCATIONS_LIST.find((loc) => loc.slug === slug);

  if (!location) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#24243A]">Location Not Found</h1>
        <p className="text-sm text-[#6B6B80] mt-2">The requested service area does not exist in our coverage directory.</p>
        <button
          onClick={() => navigate('/service-areas/')}
          className="mt-4 px-5 py-2.5 bg-[#FF3154] text-white rounded-xl text-sm font-semibold"
        >
          View All Service Areas
        </button>
      </div>
    );
  }

  useEffect(() => {
    trackEvent('service_page_view', { page: `location_${location.slug}` });
  }, [location]);

  const prefilledText = `Hello Maha Legal Services, I need assistance with a Leave & License Agreement in ${location.name}. Please share the process and applicable charges.`;
  const { url: waUrl, isConfigured } = getWhatsAppUrl(prefilledText);

  return (
    <div className="pb-20 space-y-12 sm:space-y-16">
      {/* Location Hero Header */}
      <section className="bg-gradient-to-r from-[#22214F] to-[#351A76] text-white py-14 sm:py-20 px-4 sm:px-6 border-b border-[#B8A0FF]/30">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#B8A0FF] font-semibold">
            <button
              onClick={() => navigate('/service-areas/')}
              className="flex items-center gap-1 hover:underline text-white/80"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Service Areas</span>
            </button>
            <span className="text-white/40">/</span>
            <span>{location.region}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Leave & License & Rent Agreement Assistance in {location.name}
          </h1>

          <p className="text-sm sm:text-base text-white/80 max-w-3xl leading-relaxed">
            Independent private documentation assistance, online Leave & License drafting, statutory stamp duty guidance, and doorstep biometric coordination for landlords and tenants in {location.name}.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={waUrl}
              target={isConfigured ? '_blank' : undefined}
              rel={isConfigured ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                trackEvent('whatsapp_click', { source: `location_${location.slug}_hero` });
                if (!isConfigured) {
                  e.preventDefault();
                  onOpenModal('Leave & License Agreement', location.name);
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FF3154] hover:bg-[#E02646] text-white text-xs font-semibold uppercase tracking-wider rounded-xl shadow-xs transition active:scale-[0.98]"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Enquire for {location.name}</span>
            </a>

            <button
              onClick={() => onOpenModal('Leave & License Agreement', location.name)}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-xl border border-white/20 transition"
            >
              Book Biometric Slot
            </button>
          </div>
        </div>
      </section>

      {/* Local Market Context & Verification Caveats */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E3ED] shadow-xs space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#24243A]">
                Rental Documentation Landscape in {location.name}
              </h2>
              <p className="text-sm text-[#24243A] leading-relaxed">
                {location.localIntro}
              </p>
              
              <div className="p-4 bg-[#F5F5F7] rounded-xl border border-[#E6E3ED] text-xs text-[#24243A] space-y-2">
                <div className="font-semibold text-[#351A76] flex items-center gap-1.5">
                  <Building className="w-4 h-4 text-[#351A76]" />
                  <span>Administrative & Jurisdictional Information</span>
                </div>
                <p className="leading-relaxed text-[#6B6B80]">
                  {location.jurisdictionInfo}
                </p>
                <p className="text-[#6B6B80] text-[11px]">
                  Postal Context: {location.postalContext}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#24243A] mb-2">Common Property Types Assisted:</h3>
                <ul className="space-y-1.5 text-xs text-[#6B6B80]">
                  {location.popularPropertyTypes.map((prop, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{prop}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Service Process In This Area */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E3ED] shadow-xs space-y-4">
              <h2 className="text-lg sm:text-xl font-bold text-[#24243A]">
                How We Assist Clients in {location.name}
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-[#24243A]">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F5F5F7] border border-[#E6E3ED]">
                  <span className="w-6 h-6 rounded-full bg-[#F3E8F8] text-[#351A76] font-bold flex items-center justify-center shrink-0 text-xs font-mono">1</span>
                  <div>
                    <strong className="block text-[#24243A]">Draft Terms Preparation:</strong>
                    <span className="text-[#6B6B80]">We draft a compliant Leave & License draft based on your rent, deposit, and society covenants.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F5F5F7] border border-[#E6E3ED]">
                  <span className="w-6 h-6 rounded-full bg-[#F3E8F8] text-[#351A76] font-bold flex items-center justify-center shrink-0 text-xs font-mono">2</span>
                  <div>
                    <strong className="block text-[#24243A]">Stamp Duty & Registration Fee Assessment:</strong>
                    <span className="text-[#6B6B80]">Calculation based on Maharashtra Stamp Act rules for {location.name} jurisdiction.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F5F5F7] border border-[#E6E3ED]">
                  <span className="w-6 h-6 rounded-full bg-[#F3E8F8] text-[#351A76] font-bold flex items-center justify-center shrink-0 text-xs font-mono">3</span>
                  <div>
                    <strong className="block text-[#24243A]">Biometric Verification Coordination:</strong>
                    <span className="text-[#6B6B80]">{location.biometricNote}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F5F5F7] border border-[#E6E3ED]">
                  <span className="w-6 h-6 rounded-full bg-[#F3E8F8] text-[#351A76] font-bold flex items-center justify-center shrink-0 text-xs font-mono">4</span>
                  <div>
                    <strong className="block text-[#24243A]">Official Registered Copy:</strong>
                    <span className="text-[#6B6B80]">Tracking IGR Sub-Registrar approval and delivering the digitally signed government registered document.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Local FAQs */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E3ED] shadow-xs space-y-4">
              <h2 className="text-lg sm:text-xl font-bold text-[#24243A]">
                Frequently Asked Questions for {location.name}
              </h2>
              <div className="space-y-4">
                {location.faqs.map((faq, i) => (
                  <div key={i} className="border-b border-[#E6E3ED] pb-3 last:border-none">
                    <h3 className="text-sm font-bold text-[#24243A] flex items-start gap-2">
                      <HelpCircle className="w-4 h-4 text-[#351A76] shrink-0 mt-0.5" />
                      <span>{faq.question}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B6B80] mt-1 pl-6 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Availability & Booking Box */}
            <div className="bg-white p-6 rounded-2xl border border-[#E6E3ED] shadow-xs space-y-4">
              <span className="text-[11px] uppercase tracking-wider font-bold text-[#351A76] block">
                Coverage Status
              </span>
              <h3 className="text-base font-bold text-[#24243A]">Service Availability in {location.name}</h3>
              <p className="text-xs text-[#6B6B80] leading-relaxed">
                {location.serviceAvailability}
              </p>

              <div className="p-3.5 bg-[#F3E8F8] rounded-xl border border-[#B8A0FF]/30 text-xs text-[#351A76] space-y-1">
                <div className="font-semibold flex items-center gap-1.5">
                  <Fingerprint className="w-3.5 h-3.5 text-[#351A76]" />
                  <span>Biometric Hardware Caveat</span>
                </div>
                <p className="text-[11px] text-[#6B6B80]">
                  Doorstep appointments are scheduled by prior booking subject to technician availability.
                </p>
              </div>

              <button
                onClick={() => onOpenModal('Leave & License Agreement', location.name)}
                className="w-full py-3 px-4 bg-[#FF3154] hover:bg-[#E02646] text-white font-semibold text-xs uppercase tracking-wider rounded-xl shadow-xs transition active:scale-[0.98]"
              >
                Book Appointment
              </button>
            </div>

            {/* Nearby Coverage Hubs */}
            <div className="bg-white p-6 rounded-2xl border border-[#E6E3ED] shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#24243A] border-b border-[#E6E3ED] pb-2">
                Nearby Service Areas
              </h3>
              <ul className="space-y-2 text-xs">
                {location.nearbyHubs.map((hub) => (
                  <li key={hub.name}>
                    <a
                      href={hub.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(hub.path);
                      }}
                      className="text-[#351A76] hover:text-[#22214F] hover:underline flex items-center justify-between"
                    >
                      <span>Leave & License in {hub.name}</span>
                      <ArrowRight className="w-3 h-3 text-[#6B6B80]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Relevant Service Pages */}
            <div className="bg-white p-6 rounded-2xl border border-[#E6E3ED] shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#24243A] border-b border-[#E6E3ED] pb-2">
                Related Services
              </h3>
              <ul className="space-y-2 text-xs">
                {SERVICES_LIST.slice(0, 4).map((s) => (
                  <li key={s.slug}>
                    <a
                      href={s.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(s.path);
                      }}
                      className="text-[#6B6B80] hover:text-[#351A76] hover:underline flex items-center gap-1"
                    >
                      <FileText className="w-3 h-3 text-[#6B6B80]" />
                      <span>{s.shortTitle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Independent Disclaimer Notice */}
            <div className="bg-[#F5F5F7] p-4 rounded-xl border border-[#E6E3ED] text-xs text-[#6B6B80] space-y-1.5">
              <div className="font-semibold text-[#24243A] flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-[#FF3154]" />
                <span>Notice on Physical Premises</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Maha Legal Services does not operate a physical public walk-in counter in every locality. Services are facilitated remotely via official online portals with doorstep appointment visits where supported.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Stamp Duty Calculator for this Area */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <StampDutyCalculator
          title={`Stamp Duty & Fee Estimate for ${location.name}`}
          subtitle={`Calculate applicable statutory government charges for residential properties in ${location.name}.`}
          onEnquireWithValues={(details) => onOpenModal('Stamp Duty & Fee Guidance', location.name, details)}
        />
      </section>

      {/* Documents Required */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <DocumentChecklist />
      </section>
    </div>
  );
};
