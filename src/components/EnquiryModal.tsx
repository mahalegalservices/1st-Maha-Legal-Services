import React, { useState } from 'react';
import { X, MessageSquare, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { trackEvent } from '../utils/analytics';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  defaultLocation?: string;
  prefilledNotes?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  defaultService = 'Leave & License Agreement',
  defaultLocation = 'Mumbai / Thane / Palghar',
  prefilledNotes = '',
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService);
  const [location, setLocation] = useState(defaultLocation);
  const [role, setRole] = useState<'Owner' | 'Tenant' | 'Representative'>('Owner');
  const [notes, setNotes] = useState(prefilledNotes);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Form validation
    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile contact number.');
      return;
    }

    // Track submission event
    trackEvent('enquiry_form_submit', {
      service_selected: service,
      location_selected: location,
      user_role: role
    });

    setIsSubmitted(true);
  };

  const formattedWhatsAppText = `Hello Maha Legal Services, I require assistance with ${service}.\n` +
    `• Name: ${name || 'Prospective Client'}\n` +
    `• Phone: ${phone}\n` +
    `• Role: ${role}\n` +
    `• Location: ${location}\n` +
    (notes ? `• Details: ${notes}\n` : '') +
    `Please share the step-by-step process, document requirements, and applicable fee breakdown.`;

  const waConfig = getWhatsAppUrl(formattedWhatsAppText);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/70 backdrop-blur-xs transition-opacity animate-in fade-in">
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-line overflow-hidden"
      >
        {/* Header */}
        <div className="bg-navy text-white px-6 py-5 flex items-center justify-between border-b border-blue-soft/30">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-soft block">Assistance Request</span>
            <h3 id="enquiry-modal-title" className="text-lg font-bold text-white">Contact Maha Legal Services</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 text-white/60 hover:text-white rounded-xl hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {isSubmitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 bg-blue-ice text-navy rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-ink">Enquiry Ready to Connect</h4>
              <p className="text-xs text-muted leading-relaxed max-w-sm mx-auto">
                Thank you, <strong>{name}</strong>. Your enquiry details have been prepared. Connect directly with our team on WhatsApp for instant guidance.
              </p>

              {waConfig.isConfigured ? (
                <a
                  href={waConfig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'modal_submit_success' })}
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-4 bg-brand hover:bg-brand-hover text-white font-semibold text-sm rounded-xl shadow-xs transition active:scale-[0.98]"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Start WhatsApp Chat Now</span>
                </a>
              ) : (
                <div className="p-4 bg-surface rounded-xl border border-line text-left text-xs text-ink space-y-2">
                  <div className="flex items-center gap-2 font-bold text-navy">
                    <AlertCircle className="w-4 h-4 text-navy shrink-0" />
                    <span>WhatsApp Number Configuration Notice</span>
                  </div>
                  <p>
                    Verified business WhatsApp number is available in <code className="bg-white px-1 py-0.5 rounded font-mono">src/config/business.ts</code>.
                  </p>
                  <p className="text-muted">
                    <strong>Prepared Enquiry Text:</strong>
                    <br />
                    <span className="font-mono text-[11px] block mt-1 p-2 bg-white rounded-lg border border-line whitespace-pre-wrap">
                      {formattedWhatsAppText}
                    </span>
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="text-xs text-muted hover:text-ink underline block mx-auto pt-2"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {errorMsg && (
                <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajesh Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line focus:border-navy focus:ring-1 focus:ring-navy text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1">
                    Mobile Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-line focus:border-navy focus:ring-1 focus:ring-navy text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1">
                    You Are The:
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as 'Owner' | 'Tenant' | 'Representative')}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-line focus:border-navy focus:ring-1 focus:ring-navy text-sm outline-none bg-white"
                  >
                    <option value="Owner">Property Owner (Licensor)</option>
                    <option value="Tenant">Tenant (Licensee)</option>
                    <option value="Representative">Authorized Representative / PoA</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1">
                    Service Required
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-line focus:border-navy focus:ring-1 focus:ring-navy text-sm outline-none bg-white"
                  >
                    <option value="Leave & License Agreement">Leave & License Agreement</option>
                    <option value="Residential Rental Agreement">Residential Rental Agreement</option>
                    <option value="Commercial Rental Agreement">Commercial Rental Agreement</option>
                    <option value="E-Registration Assistance">E-Registration Assistance</option>
                    <option value="Biometric Assistance">Doorstep Biometric Assistance</option>
                    <option value="Agreement Renewal">Agreement Renewal</option>
                    <option value="Stamp Duty & Fee Calculation">Stamp Duty Guidance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1">
                    Property Location / Area
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Naigaon, Borivali, Thane"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-line focus:border-navy focus:ring-1 focus:ring-navy text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1">
                  Additional Details (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Monthly rent, deposit amount, preferred appointment date, etc."
                  className="w-full px-3.5 py-2 rounded-xl border border-line focus:border-navy focus:ring-1 focus:ring-navy text-sm outline-none resize-none"
                />
              </div>

              <p className="text-[11px] text-muted leading-normal">
                By submitting, you agree to receive assistance regarding your rental agreement documentation. No government Aadhaar biometric data or PAN credentials are collected here.
              </p>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs font-medium text-muted hover:text-ink rounded-xl hover:bg-surface transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand hover:bg-brand-hover text-white font-semibold text-xs rounded-xl shadow-xs transition active:scale-[0.98]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit & Connect</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
