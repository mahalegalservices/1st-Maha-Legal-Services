import React, { useState, useEffect } from 'react';
import { HelpCircle, ChevronDown, MessageSquare, ArrowRight } from 'lucide-react';
import { GENERAL_FAQS, SERVICES_LIST } from '../data/websiteData';
import { getWhatsAppUrl } from '../config/business';
import { trackEvent } from '../utils/analytics';

interface FaqPageProps {
  navigate: (path: string) => void;
  onOpenModal: (service?: string, location?: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ navigate, onOpenModal }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Combine general FAQs with service-specific FAQs
  const allFaqs = [
    ...GENERAL_FAQS,
    {
      question: 'What is Section 55 of the Maharashtra Rent Control Act, 1999?',
      answer: 'Section 55 mandates that any tenancy or leave and license agreement in Maharashtra must be executed in writing and registered under the Registration Act, 1908. It specifically assigns the responsibility of getting the agreement registered to the landlord (licensor). Failure to register can attract statutory penalties under the Act.'
    },
    {
      question: 'What is the lock-in period in a Leave & License agreement?',
      answer: 'A lock-in period is a mutually agreed timeframe during which neither the licensor nor the licensee can terminate the agreement except in cases of material breach. In residential agreements, standard lock-in durations range from 1 to 6 months.'
    },
    {
      question: 'Can the security deposit amount be refunded through the agreement?',
      answer: 'Yes, the Leave & License draft explicitly defines the refundable interest-free security deposit amount, terms of handover, and deductions permitted for unpaid electricity bills, maintenance, or property damages upon handover.'
    },
    {
      question: 'Is police verification mandatory along with Leave & License registration in Mumbai/Thane?',
      answer: 'Yes, local police commissionerates across Greater Mumbai, Thane, Navi Mumbai, and Mira-Bhayandar mandate online tenant intimation. The registered Leave & License agreement serves as the foundational document required for submitting tenant verification.'
    }
  ];

  useEffect(() => {
    trackEvent('service_page_view', { page: 'faqs' });
  }, []);

  const { url: waUrl, isConfigured } = getWhatsAppUrl('Hello Maha Legal Services, I have a question regarding Leave & License registration.');

  return (
    <div className="pb-20 space-y-12 sm:space-y-16">
      <section className="bg-gradient-to-r from-[#22214F] to-[#351A76] text-white py-14 sm:py-20 px-4 sm:px-6 border-b border-[#B8A0FF]/30">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#B8A0FF] font-bold block">
            Legal & Procedural Clarifications
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-white/80 leading-relaxed max-w-2xl">
            Detailed legal and procedural answers regarding Maharashtra Leave & License agreements, official stamp duty, and biometric appointments.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="space-y-3">
          {allFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-[#E6E3ED] overflow-hidden shadow-xs hover:border-[#B8A0FF] transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left font-bold text-sm sm:text-base text-[#24243A] flex items-center justify-between gap-4 hover:bg-[#F5F5F7] transition"
                >
                  <span className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-[#351A76] shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown className={`w-5 h-5 text-[#6B6B80] transition-transform shrink-0 ${isOpen ? 'rotate-180 text-[#351A76]' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#6B6B80] leading-relaxed border-t border-[#E6E3ED] pl-13">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Card */}
        <div className="mt-12 p-8 sm:p-10 bg-gradient-to-r from-[#22214F] to-[#351A76] rounded-2xl text-white text-center space-y-4 border border-[#B8A0FF]/30">
          <h2 className="text-xl sm:text-2xl font-bold">Have a Specific Question?</h2>
          <p className="text-xs sm:text-sm text-white/80 max-w-lg mx-auto">
            Our team is available on WhatsApp to answer queries regarding registration fees, society permissions, and doorstep biometric schedules.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={waUrl}
              target={isConfigured ? '_blank' : undefined}
              rel={isConfigured ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                trackEvent('whatsapp_click', { source: 'faq_page_cta' });
                if (!isConfigured) {
                  e.preventDefault();
                  onOpenModal('Leave & License Agreement', 'Maharashtra');
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF3154] hover:bg-[#E02646] text-white font-semibold text-xs uppercase tracking-wider rounded-xl shadow-xs transition active:scale-[0.98]"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Ask on WhatsApp</span>
            </a>
            <button
              onClick={() => onOpenModal()}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider rounded-xl border border-white/20 transition"
            >
              Submit an Enquiry
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
