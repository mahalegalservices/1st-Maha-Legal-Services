import React from 'react';
import { ShieldCheck, Lock, FileText, AlertCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

export const PrivacyPolicyPage: React.FC = () => {

  return (
    <div className="pb-20 space-y-12">
      <section className="bg-gradient-to-r from-[#22214F] to-[#351A76] text-white py-14 px-4 sm:px-6 border-b border-[#B8A0FF]/30">
        <div className="max-w-4xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest text-[#B8A0FF] font-bold block">
            Legal Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-white/80">
            Last Updated: October 2026 | Effective for https://mahalegalservices.site/
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white p-6 sm:p-10 rounded-2xl border border-[#E6E3ED] shadow-xs space-y-6 text-sm text-[#24243A] leading-relaxed">
          <div className="p-4 bg-[#F3E8F8] rounded-2xl border border-[#B8A0FF]/40 text-xs text-[#351A76] flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#351A76] shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold">Zero Biometric Storage Guarantee:</strong>
              <span className="text-[#6B6B80]">
                Maha Legal Services does not collect, record, process, or store biometric fingerprint data, iris scans, or UIDAI OTPs on our website servers. All biometric verifications occur through authorized STQC biometric hardware directly connecting to the official Government of Maharashtra IGR system.
              </span>
            </div>
          </div>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">1. Scope and Applicability</h2>
          <p className="text-[#6B6B80]">
            This Privacy Policy governs how Maha Legal Services ("we", "us", or "our") collects, uses, maintains, and discloses information gathered from users ("User" or "you") of the website https://mahalegalservices.site/ ("Site"). This applies to all documentation assistance services, rental agreement drafting workflows, and appointment facilitation provided by Maha Legal Services.
          </p>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">2. Information We Collect</h2>
          <p className="text-[#6B6B80]">
            We may collect personal identification information from Users in various ways, including when Users visit our site, fill out a contact form, request a WhatsApp consultation, or communicate with our staff:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#6B6B80]">
            <li><strong>Contact Particulars:</strong> Full name, mobile telephone number, and optional email address.</li>
            <li><strong>Property Particulars:</strong> General property locality, tenancy term (e.g., 11 months), and monthly rental brackets needed for draft structuring and statutory fee estimations.</li>
            <li><strong>Technical Analytics:</strong> Anonymized browser type, operating system, and general aggregated traffic metrics gathered via standard analytics tools to optimize website accessibility.</li>
          </ul>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">3. How We Use Collected Information</h2>
          <p className="text-[#6B6B80]">
            Maha Legal Services collects and uses personal information strictly for the following legitimate purposes:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#6B6B80]">
            <li>To respond to your rental agreement service requests and schedule appointments.</li>
            <li>To prepare initial standardized Leave & License agreement drafts as per mutually agreed terms.</li>
            <li>To communicate calculation breakdowns of statutory Maharashtra stamp duty and registration fees.</li>
            <li>To facilitate technician scheduling for doorstep biometric verification where supported and requested.</li>
          </ul>

          <h2 className="text-lg font-bold text-[#24243A] pt-2">4. Protection of Information</h2>
          <p className="text-[#6B6B80]">
            We adopt appropriate industry-standard data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information submitted through our forms.
          </p>
        </div>
      </section>
    </div>
  );
};
