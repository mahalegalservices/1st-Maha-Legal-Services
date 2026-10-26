import React from 'react';
import { FileText, ShieldAlert } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

export const TermsPage: React.FC = () => {

  return (
    <div className="pb-20 space-y-12">
      <section className="bg-gradient-to-r from-[#22214F] to-[#351A76] text-white py-14 px-4 sm:px-6 border-b border-[#B8A0FF]/30">
        <div className="max-w-4xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest text-[#B8A0FF] font-bold block">
            Service Terms
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Terms & Conditions
          </h1>
          <p className="text-xs sm:text-sm text-white/80">
            Last Updated: October 2026 | Effective for https://mahalegalservices.site/
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white p-6 sm:p-10 rounded-2xl border border-[#E6E3ED] shadow-xs space-y-6 text-sm text-[#24243A] leading-relaxed">
          <h2 className="text-lg font-bold text-[#24243A]">1. Acceptance of Terms</h2>
          <p className="text-[#6B6B80]">
            By accessing or engaging the services of Maha Legal Services ("Service Provider", "we", "us"), whether via our website (https://mahalegalservices.site/), telephone, WhatsApp, or through appointment scheduling, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services.
          </p>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">2. Nature of Services (Independent Provider)</h2>
          <p className="text-[#6B6B80]">
            Maha Legal Services operates strictly as an <strong>independent private documentation and procedural facilitation provider</strong>. We assist citizens, landlords, and tenants in preparing standardized Leave & License drafts, estimating statutory stamp duty, navigating the e-registration process, and scheduling biometric appointments.
          </p>
          <div className="p-4 bg-[#F3E8F8] rounded-xl border border-[#B8A0FF]/40 text-xs text-[#351A76]">
            <strong>Clear Statutory Notice:</strong> We are NOT a government department, court, Sub-Registrar office, or law firm. We do not provide judicial advocacy, legal opinions, or court litigation representation.
          </div>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">3. Accuracy of Client Information</h2>
          <p className="text-[#6B6B80]">
            Clients (both Licensor and Licensee) represent and warrant that all information, identity documents, Aadhaar details, PAN numbers, property documents, and ownership proofs supplied for drafting and e-registration are genuine, authentic, and accurate. Maha Legal Services disclaims any liability arising from fraudulent representations, forged documents, or falsified ownership claims made by clients.
          </p>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">4. Government Fees vs. Service Charges</h2>
          <p className="text-[#6B6B80]">
            All fees are clearly divided into two distinct components:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#6B6B80]">
            <li><strong>Statutory Government Charges:</strong> Stamp duty (0.25% under Article 36A) and government registration fees (Rs. 1,000 for Municipal limits or Rs. 500 for Rural limits) are deposited directly to the Government of Maharashtra via official GRAS e-Challan. These are statutory levies and non-refundable once processed by the state treasury.</li>
            <li><strong>Private Service Fees:</strong> Our charges cover drafting, data entry assistance, travel coordination, and certified hardware technician visits.</li>
          </ul>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">5. Appointment Scheduling & Rescheduling</h2>
          <p className="text-[#6B6B80]">
            Doorstep biometric visits are scheduled subject to technician availability in supported locations. Clients must ensure that all signatories (Landlord, Tenant, and two adult witnesses with valid Aadhaar cards linked to active mobile numbers) are present at the scheduled time. Rescheduling requests must be communicated at least 4 hours in advance.
          </p>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">6. Limitation of Liability</h2>
          <p className="text-[#6B6B80]">
            While we strive for prompt and accurate service, the final approval, timeline, and issuance of registered Leave & License agreements rest entirely with the Department of Registration & Stamps, Government of Maharashtra. We cannot be held liable for government server outages, UIDAI biometric downtime, or departmental delays beyond our reasonable control.
          </p>
        </div>
      </section>
    </div>
  );
};
