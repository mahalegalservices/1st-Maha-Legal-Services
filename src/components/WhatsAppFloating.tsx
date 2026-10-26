import React, { useState } from 'react';
import { MessageSquare, PhoneCall, X } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { trackEvent } from '../utils/analytics';

interface WhatsAppFloatingProps {
  currentPath: string;
  onOpenModal: (service?: string, location?: string) => void;
}

export const WhatsAppFloating: React.FC<WhatsAppFloatingProps> = ({ currentPath, onOpenModal }) => {
  const [showTooltip, setShowTooltip] = useState(true);

  // Generate page-specific contextual WhatsApp text
  let prefilledText = `Hello Maha Legal Services, I need assistance with a Leave & License Agreement in Maharashtra. Please share the process and applicable charges.`;

  if (currentPath.includes('/locations/')) {
    const locSlug = currentPath.split('/locations/')[1]?.replace(/\//g, '') || 'my locality';
    const cleanName = locSlug.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
    prefilledText = `Hello Maha Legal Services, I need assistance with a Leave & License Agreement in ${cleanName}. Please share the process and applicable charges.`;
  } else if (currentPath.includes('commercial-rent-agreement')) {
    prefilledText = `Hello Maha Legal Services, I need assistance with a Commercial Leave & License Agreement for office/shop. Please share terms and fee structure.`;
  } else if (currentPath.includes('agreement-renewal')) {
    prefilledText = `Hello Maha Legal Services, our 11-month agreement is expiring soon. I need assistance with Leave & License renewal.`;
  } else if (currentPath.includes('stamp-duty-registration-fees')) {
    prefilledText = `Hello Maha Legal Services, I need help calculating the official Maharashtra Stamp Duty and Registration fees for my rental agreement.`;
  } else if (currentPath.includes('biometric-assistance')) {
    prefilledText = `Hello Maha Legal Services, I would like to enquire about doorstep biometric appointment availability in my area.`;
  }

  const { url, isConfigured } = getWhatsAppUrl(prefilledText);

  const handleClick = (e: React.MouseEvent) => {
    trackEvent('whatsapp_click', { path: currentPath, isConfigured });
    if (!isConfigured) {
      e.preventDefault();
      onOpenModal('Leave & License Agreement', 'Maharashtra');
    }
  };

  return (
    <>
      {/* Desktop Floating Action Button (bottom-right) */}
      <aside aria-label="WhatsApp enquiry options" className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col items-end gap-2">
        {showTooltip && (
          <div className="bg-[#22214F] text-white text-xs py-2 px-3.5 rounded-xl shadow-xl border border-[#B8A0FF]/30 flex items-center gap-2 max-w-xs animate-in slide-in-from-bottom-2">
            <span>Need quick rent agreement assistance?</span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-white/60 hover:text-white"
              aria-label="Dismiss message"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <a
          href={url}
          target={isConfigured ? "_blank" : undefined}
          rel={isConfigured ? "noopener noreferrer" : undefined}
          onClick={handleClick}
          aria-label="Chat with Maha Legal Services on WhatsApp"
          className="group flex items-center gap-2.5 bg-[#FF3154] hover:bg-[#E02646] text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#FF3154] focus:ring-offset-2"
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <MessageSquare className="w-5 h-5 fill-current" />
          </div>
          <span className="text-xs font-semibold tracking-wide uppercase pr-1">Enquire on WhatsApp</span>
        </a>
      </aside>

      {/* Mobile Sticky Bottom Floating Bar (<= 15% mobile viewport cap) */}
      <aside aria-label="Mobile quick actions" className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-[#E6E3ED] p-2.5 px-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
        <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
          <button
            onClick={() => onOpenModal()}
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl border border-[#E6E3ED] bg-white text-[#24243A] text-xs font-semibold active:bg-[#F5F5F7] transition"
          >
            <span>Book Appointment</span>
          </button>

          <a
            href={url}
            target={isConfigured ? "_blank" : undefined}
            rel={isConfigured ? "noopener noreferrer" : undefined}
            onClick={handleClick}
            className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#FF3154] hover:bg-[#E02646] text-white text-xs font-semibold shadow-xs active:scale-[0.98] transition"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>
      </aside>
    </>
  );
};
