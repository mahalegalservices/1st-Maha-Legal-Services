import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  Clock, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  ShieldAlert 
} from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { trackEvent } from '../utils/analytics';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Leave & License Agreement');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    trackEvent('service_page_view', { page: 'contact' });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile contact number.');
      return;
    }

    trackEvent('enquiry_form_submit', {
      service_selected: service,
      location_selected: location
    });

    setSubmitted(true);
  };

  const whatsappMessage = `Hello Maha Legal Services, I am submitting a contact enquiry:\n` +
    `• Name: ${name || 'Prospective Client'}\n` +
    `• Phone: ${phone}\n` +
    (email ? `• Email: ${email}\n` : '') +
    `• Service: ${service}\n` +
    (location ? `• Location: ${location}\n` : '') +
    (message ? `• Message: ${message}\n` : '') +
    `Please connect with me regarding agreement assistance.`;

  const { url: waUrl, isConfigured } = getWhatsAppUrl(whatsappMessage);

  return (
    <div className="pb-20 space-y-12 sm:space-y-16">
      {/* Hero Header */}
      <section className="bg-gradient-to-r from-[#22214F] to-[#351A76] text-white py-14 sm:py-20 px-4 sm:px-6 border-b border-[#B8A0FF]/30">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#B8A0FF] font-bold block">
            Direct Process Facilitation
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Contact Maha Legal Services
          </h1>
          <p className="text-base text-white/80 leading-relaxed max-w-2xl">
            Reach out via WhatsApp or submit your requirement through our form. We assist property owners and tenants across Maharashtra by appointment.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Contact Info & Protocol */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E3ED] shadow-xs space-y-6">
              <h2 className="text-xl font-bold text-[#24243A]">Contact Information</h2>

              <div className="space-y-4 text-sm text-[#24243A]">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-[#F3E8F8] text-[#351A76] shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-[#24243A] font-semibold">Primary WhatsApp Support</strong>
                    <span className="text-xs text-[#6B6B80] block mb-1">Fastest response for agreement queries</span>
                    {isConfigured ? (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#FF3154] hover:underline"
                      >
                        Click to Chat on WhatsApp →
                      </a>
                    ) : (
                      <span className="text-xs text-[#6B6B80] italic">WhatsApp number pending client configuration</span>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-[#F3E8F8] text-[#351A76] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-[#24243A] font-semibold">Email Enquiries</strong>
                    <span className="text-xs text-[#6B6B80] break-all">{BUSINESS_CONFIG.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-[#F5F5F7] text-[#6B6B80] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-[#24243A] font-semibold">Operating Schedule</strong>
                    <span className="text-xs text-[#6B6B80] block">{BUSINESS_CONFIG.hours}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-[#F5F5F7] text-[#6B6B80] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-[#24243A] font-semibold">Geographic Scope</strong>
                    <span className="text-xs text-[#6B6B80] block">Maharashtra, India (Remote e-filing statewide; doorstep biometrics by appointment in Mumbai, Thane, and Palghar)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Non-Government Status Note */}
            <div className="bg-[#F3E8F8]/60 p-6 rounded-2xl border border-[#B8A0FF]/30 text-xs text-[#351A76] space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#24243A]">
                <ShieldAlert className="w-4 h-4 text-[#FF3154] shrink-0" />
                <span>Notice on Physical Premises & Government Identity</span>
              </div>
              <p className="leading-relaxed">
                Maha Legal Services operates as an independent private facilitation service. We do not operate an open public walk-in counter without prior appointment. We are not a government sub-registrar office, municipal ward, or government authority.
              </p>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E3ED] shadow-xs">
              <h2 className="text-xl font-bold text-[#24243A] mb-1">Send an Enquiry</h2>
              <p className="text-xs text-[#6B6B80] mb-6">
                Fill in your details below. You will receive an immediate confirmation and WhatsApp handoff.
              </p>

              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 bg-[#F3E8F8] text-[#351A76] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#24243A]">Enquiry Prepared Successfully</h3>
                  <p className="text-xs text-[#6B6B80] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{name}</strong>. Your enquiry details have been recorded. You can now connect directly with our documentation team on WhatsApp.
                  </p>

                  {isConfigured ? (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FF3154] hover:bg-[#E02646] text-white text-xs font-semibold uppercase tracking-wider rounded-xl shadow-xs transition active:scale-[0.98]"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>Continue to WhatsApp</span>
                    </a>
                  ) : (
                    <div className="p-4 bg-[#F5F5F7] rounded-xl border border-[#E6E3ED] text-left text-xs text-[#24243A]">
                      <strong>Client Setup Notice:</strong> Verified WhatsApp number can be updated in <code className="bg-white px-1 py-0.5 rounded font-mono">src/config/business.ts</code>. Your enquiry details:
                      <pre className="mt-2 p-2 bg-white rounded-lg border border-[#E6E3ED] text-[11px] whitespace-pre-wrap font-sans text-[#6B6B80]">
                        {whatsappMessage}
                      </pre>
                    </div>
                  )}

                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-[#351A76] hover:underline block mx-auto pt-2 font-semibold"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-[#24243A] uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Amit Patil"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] text-sm outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#24243A] uppercase tracking-wider mb-1">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit number"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] text-sm outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#24243A] uppercase tracking-wider mb-1">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#24243A] uppercase tracking-wider mb-1">
                        Service Required
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] text-sm outline-none bg-white"
                      >
                        <option value="Leave & License Agreement">Leave & License Agreement</option>
                        <option value="Residential Rental Agreement">Residential Rental Agreement</option>
                        <option value="Commercial Rental Agreement">Commercial Rental Agreement</option>
                        <option value="Stamp Duty & Registration Fee Guide">Stamp Duty & Fees</option>
                        <option value="E-Registration Assistance">E-Registration Assistance</option>
                        <option value="Biometric Appointment Assistance">Doorstep Biometric Assistance</option>
                        <option value="Agreement Renewal">Agreement Renewal</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#24243A] uppercase tracking-wider mb-1">
                        Location / Suburb in Maharashtra
                      </label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Mira Road, Borivali, Thane"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#24243A] uppercase tracking-wider mb-1">
                      Message / Requirements (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Number of months, rent amount, preferred time for biometric appointment, etc."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] text-sm outline-none resize-none"
                    />
                  </div>

                  <p className="text-[11px] text-[#6B6B80] leading-normal">
                    We respect your privacy. No sensitive identity documents (Aadhaar/PAN numbers) should be entered in this form.
                  </p>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#FF3154] hover:bg-[#E02646] text-white font-semibold text-xs uppercase tracking-wider rounded-xl shadow-xs transition active:scale-[0.98]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
