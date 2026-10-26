import React from 'react';
import { ShieldAlert, AlertTriangle, Scale, ExternalLink } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

export const DisclaimerPage: React.FC = () => {

  return (
    <div className="pb-20 space-y-12">
      <section className="bg-gradient-to-r from-[#22214F] to-[#351A76] text-white py-14 px-4 sm:px-6 border-b border-[#B8A0FF]/30">
        <div className="max-w-4xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest text-[#B8A0FF] font-bold block">
            Regulatory Disclosure
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Legal Disclaimer
          </h1>
          <p className="text-xs sm:text-sm text-white/80">
            Mandatory disclosure regarding private service status and statutory references.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white p-6 sm:p-10 rounded-2xl border border-[#E6E3ED] shadow-xs space-y-6 text-sm text-[#24243A] leading-relaxed">
          {/* Prominent High-Visibility Callout */}
          <div className="p-5 bg-[#F3E8F8] rounded-2xl border border-[#B8A0FF]/40 text-[#351A76] space-y-2">
            <div className="flex items-center gap-2 font-bold text-base">
              <ShieldAlert className="w-5 h-5 text-[#FF3154] shrink-0" />
              <span>Independent Private Service Provider Notice</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#24243A]">
              <strong>Maha Legal Services (https://mahalegalservices.site/)</strong> is an independently operated private documentation facilitation service. We are <strong>NOT a government agency, government department, court of law, Joint Sub-Registrar office, law firm, advocate, or government-authorized registration kiosk</strong>.
            </p>
          </div>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">1. No Legal Advice Provided</h2>
          <p className="text-[#6B6B80]">
            The content, articles, procedural guides, and calculation tools provided on this website are published solely for general informational and documentation workflow assistance under the Maharashtra Rent Control Act, 1999 and the Maharashtra Stamp Act, 1958. Nothing on this website constitutes legal counsel, legal advice, or the establishment of an attorney-client relationship. If you require legal advice or representation for contentious tenancy disputes, eviction proceedings, or property title investigation, you should seek guidance from a qualified advocate registered with the Bar Council of Maharashtra and Goa.
          </p>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">2. Official Government Portals & Fees</h2>
          <p className="text-[#6B6B80]">
            The official portal for Leave & License e-registration and stamp duty payments in Maharashtra is maintained exclusively by the <strong>Department of Registration & Stamps, Government of Maharashtra (IGR Maharashtra)</strong> at <a href="https://igrmaharashtra.gov.in" target="_blank" rel="noopener noreferrer" className="text-[#351A76] underline font-semibold inline-flex items-center gap-0.5">igrmaharashtra.gov.in <ExternalLink className="w-3 h-3" /></a>.
          </p>
          <p className="text-[#6B6B80]">
            Any statutory stamp duty (0.25% under Article 36A) and registration fee (Rs. 1,000 for Municipal Corporation limits or Rs. 500 for Rural limits) displayed on our website represent statutory government tariffs calculated as per published state rules as of <strong>{BUSINESS_CONFIG.stampDutyRules.lastVerifiedDate}</strong>. These charges are paid via government e-Challan / GRAS.
          </p>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">3. No Guaranteed Outcomes or Deadlines</h2>
          <p className="text-[#6B6B80]">
            While Maha Legal Services makes every effort to ensure accurate data entry, timely draft delivery, and coordinated biometric appointments, we <strong>do not guarantee registration approval</strong> or specific government processing timelines. The authority to approve, audit, sign, or reject any Leave & License agreement rests exclusively with the designated government Sub-Registrar.
          </p>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">4. Third-Party Trademarks & External Links</h2>
          <p className="text-[#6B6B80]">
            All registered trademarks, department names (such as IGR Maharashtra, UIDAI, BMC, VVMC, MBMC, TMC), and references to statutes are the property of their respective statutory owners and are used purely for descriptive, educational, and jurisdictional context.
          </p>
        </div>
      </section>
    </div>
  );
};
