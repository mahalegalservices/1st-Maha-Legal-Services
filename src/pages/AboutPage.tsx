import React, { useEffect } from 'react';
import { 
  Scale, 
  ShieldCheck, 
  FileText, 
  Users, 
  MapPin, 
  MessageSquare, 
  CheckCircle2, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { trackEvent } from '../utils/analytics';

interface AboutPageProps {
  navigate: (path: string) => void;
  onOpenModal: (service?: string, location?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate, onOpenModal }) => {
  useEffect(() => {
    trackEvent('service_page_view', { page: 'about' });
  }, []);

  const { url: waUrl, isConfigured } = getWhatsAppUrl('Hello Maha Legal Services, I would like to know more about your Leave & License agreement assistance.');

  return (
    <div className="pb-20 space-y-12 sm:space-y-16">
      {/* Hero Header */}
      <section className="bg-gradient-to-r from-[#22214F] to-[#351A76] text-white py-14 sm:py-20 px-4 sm:px-6 border-b border-[#B8A0FF]/30">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#B8A0FF] font-bold block">
            Independent Private Service Provider
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            About Maha Legal Services
          </h1>
          <p className="text-base text-white/80 leading-relaxed max-w-2xl">
            Providing structured documentation, procedural guidance, and appointment coordination for Leave & License and rental agreements across Maharashtra.
          </p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="bg-white p-6 sm:p-10 rounded-2xl border border-[#E6E3ED] shadow-xs space-y-6">
          <h2 className="text-2xl font-bold text-[#24243A]">
            Our Purpose & Operational Philosophy
          </h2>
          <p className="text-sm text-[#24243A] leading-relaxed">
            Executing a rental agreement in Maharashtra involves specific legal considerations under the Maharashtra Rent Control Act, 1999 (Section 55) and technical requirements under the Inspector General of Registration (IGR Maharashtra) e-Registration system. For many property owners and tenants, navigating device driver requirements, calculating correct stamp duty under Article 36A, and understanding mandatory clauses can prove time-consuming and confusing.
          </p>
          <p className="text-sm text-[#24243A] leading-relaxed">
            <strong>Maha Legal Services</strong> was established to bridge this procedural gap. We assist landlords, tenants, and commercial businesses by providing standardized agreement drafts, transparent fee computations, and doorstep biometric appointment coordination in supported micro-markets.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E6E3ED]">
              <h3 className="text-sm font-bold text-[#24243A] mb-1 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Procedural Clarity</span>
              </h3>
              <p className="text-xs text-[#6B6B80] leading-relaxed">
                Step-by-step guidance from initial draft terms to the final digitally signed government registered agreement.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E6E3ED]">
              <h3 className="text-sm font-bold text-[#24243A] mb-1 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Zero Hidden Fees</span>
              </h3>
              <p className="text-xs text-[#6B6B80] leading-relaxed">
                Full transparency between statutory government stamp duty & registration fees and our private service charges.
              </p>
            </div>
          </div>
        </div>

        {/* Clear Identity Notice Box */}
        <div className="bg-[#F3E8F8] p-6 sm:p-8 rounded-2xl border border-[#B8A0FF]/40 space-y-3">
          <div className="flex items-center gap-2 text-[#351A76] font-bold text-base">
            <ShieldAlert className="w-5 h-5 text-[#FF3154] shrink-0" />
            <h3>Clear Identity & Non-Government Declaration</h3>
          </div>
          <p className="text-xs sm:text-sm text-[#24243A] leading-relaxed">
            Maha Legal Services is an <strong>independent, privately operated documentation assistance service</strong>. We are NOT a government authority, department, court of law, law firm, advocate, or government-authorized agency. We do not provide judicial legal representation or guarantee registration outcomes, which remain under the sole statutory authority of the Joint Sub-Registrar under the Department of Registration & Stamps, Government of Maharashtra.
          </p>
          <p className="text-xs text-[#6B6B80]">
            For contentious disputes, landlord-tenant litigation, or tailored legal counsel, we advise consulting an advocate registered with the Bar Council of Maharashtra and Goa.
          </p>
        </div>

        {/* Core Principles */}
        <div className="bg-white p-6 sm:p-10 rounded-2xl border border-[#E6E3ED] shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-[#24243A]">
            What We Do & What We Do Not Do
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
            <div className="space-y-2">
              <span className="font-bold text-[#351A76] block text-xs uppercase tracking-wider">What We Provide:</span>
              <ul className="space-y-2 text-[#6B6B80]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Maharashtra Leave & License agreement draft preparation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>IGR Maharashtra e-Registration portal data entry assistance</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Doorstep biometric technician scheduling in supported locations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Statutory stamp duty & registration fee estimation</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-[#FF3154] block text-xs uppercase tracking-wider">What We Do Not Do:</span>
              <ul className="space-y-2 text-[#6B6B80]">
                <li className="flex items-start gap-2">
                  <span className="text-[#FF3154] font-bold shrink-0">✕</span>
                  <span>We do not claim government affiliation or authority</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#FF3154] font-bold shrink-0">✕</span>
                  <span>We do not represent parties in court or rent control tribunals</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#FF3154] font-bold shrink-0">✕</span>
                  <span>We do not store or compromise citizen Aadhaar biometric records</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#FF3154] font-bold shrink-0">✕</span>
                  <span>We do not publish fabricated ratings or exaggerated claims</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="p-8 sm:p-10 bg-gradient-to-r from-[#22214F] to-[#351A76] rounded-2xl text-white text-center space-y-4 border border-[#B8A0FF]/30">
          <h2 className="text-xl sm:text-2xl font-bold">Speak With Our Documentation Team</h2>
          <p className="text-xs sm:text-sm text-white/80 max-w-xl mx-auto">
            Have questions about an upcoming agreement renewal or new lease in Mumbai, Thane, or Palghar? Connect with us for immediate guidance.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={waUrl}
              target={isConfigured ? '_blank' : undefined}
              rel={isConfigured ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                trackEvent('whatsapp_click', { source: 'about_cta' });
                if (!isConfigured) {
                  e.preventDefault();
                  onOpenModal('Leave & License Agreement', 'Maharashtra');
                }
              }}
              className="px-6 py-3 bg-[#FF3154] hover:bg-[#E02646] text-white font-semibold text-xs uppercase tracking-wider rounded-xl shadow-xs transition active:scale-[0.98]"
            >
              Enquire on WhatsApp
            </a>
            <button
              onClick={() => onOpenModal()}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider rounded-xl border border-white/20 transition"
            >
              Online Enquiry
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
