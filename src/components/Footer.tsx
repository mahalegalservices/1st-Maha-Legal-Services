import React from 'react';
import { Scale, MapPin, Mail, Phone, ShieldAlert, ArrowUpRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { SERVICES_LIST, LOCATIONS_LIST } from '../data/websiteData';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const handleLink = (path: string, e: React.MouseEvent) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#22214F] text-white/80 border-t border-[#351A76] text-sm">
      {/* Upper Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand & Identity Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#351A76] border border-[#B8A0FF]/40 flex items-center justify-center text-[#B8A0FF]">
                <Scale className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                {BUSINESS_CONFIG.name}
              </span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Professional private assistance with Maharashtra Leave & License documentation, e-registration coordination, biometric appointment scheduling, and statutory stamp duty guidance.
            </p>
            <div className="p-3.5 bg-[#351A76]/60 rounded-xl border border-[#B8A0FF]/30 text-xs text-white/80 space-y-1.5">
              <div className="flex items-center gap-2 text-[#B8A0FF] font-semibold text-[11px] uppercase tracking-wider">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                <span>Independent Service Status</span>
              </div>
              <p className="text-[11px] text-white/70 leading-normal">
                {BUSINESS_CONFIG.legalEntityNotice}
              </p>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              Agreement Services
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES_LIST.map((svc) => (
                <li key={svc.slug}>
                  <a
                    href={svc.path}
                    onClick={(e) => handleLink(svc.path, e)}
                    className="text-white/70 hover:text-white transition flex items-center justify-between group"
                  >
                    <span>{svc.shortTitle}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#B8A0FF]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Localities Column */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Service Hubs
              </h4>
              <a
                href="/service-areas/"
                onClick={(e) => handleLink('/service-areas/', e)}
                className="text-[11px] text-[#B8A0FF] hover:underline"
              >
                All Areas
              </a>
            </div>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs">
              {LOCATIONS_LIST.map((loc) => (
                <a
                  key={loc.slug}
                  href={loc.path}
                  onClick={(e) => handleLink(loc.path, e)}
                  className="text-white/70 hover:text-white transition flex items-center gap-1 truncate py-0.5"
                >
                  <MapPin className="w-2.5 h-2.5 text-[#FF3154] shrink-0" />
                  <span className="truncate">{loc.name}</span>
                </a>
              ))}
            </div>
            <p className="text-[11px] text-white/50 pt-1">
              Doorstep biometric visits available by appointment in supported coverage areas.
            </p>
          </div>

          {/* Verification & Office Details */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              Support & Hours
            </h4>
            <div className="space-y-2 text-xs text-white/70">
              <div className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-[#B8A0FF] shrink-0 mt-0.5" />
                <span className="break-all">{BUSINESS_CONFIG.email}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-[#B8A0FF] shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.phoneDisplay}</span>
              </div>
              <div className="pt-2 text-[11px] text-white/60">
                <strong className="text-white/90 block">Working Hours:</strong>
                {BUSINESS_CONFIG.hours}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statutory & Legal Disclaimer Bar */}
      <div className="bg-[#1B1A3F] border-t border-white/10 py-5 px-4 sm:px-6 text-[11px] text-white/60">
        <div className="max-w-7xl mx-auto space-y-2">
          <p className="leading-relaxed">
            <strong>Statutory Disclaimer:</strong> Maha Legal Services provides independent procedural documentation, drafting, and coordination assistance for Maharashtra Leave & License agreements. We are not a government body, sub-registrar office, or law firm. All official stamp duty and registration fees are statutory government levies paid directly to the Government of Maharashtra via GRAS / IGR Maharashtra portal. No legal outcome, court representation, or guaranteed government processing speed is promised. For contentious legal disputes or tenancy litigation, consult an advocate registered with the Bar Council of Maharashtra and Goa.
          </p>
        </div>
      </div>

      {/* Bottom Copyright & Policy Links */}
      <div className="bg-[#161533] py-4 px-4 sm:px-6 text-xs text-white/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {BUSINESS_CONFIG.name}. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a
              href="/privacy-policy/"
              onClick={(e) => handleLink('/privacy-policy/', e)}
              className="hover:text-white transition"
            >
              Privacy Policy
            </a>
            <span>·</span>
            <a
              href="/terms-and-conditions/"
              onClick={(e) => handleLink('/terms-and-conditions/', e)}
              className="hover:text-white transition"
            >
              Terms & Conditions
            </a>
            <span>·</span>
            <a
              href="/disclaimer/"
              onClick={(e) => handleLink('/disclaimer/', e)}
              className="hover:text-white transition"
            >
              Disclaimer
            </a>
            <span>·</span>
            <a
              href="/blog/"
              onClick={(e) => handleLink('/blog/', e)}
              className="text-[#B8A0FF] hover:text-white font-semibold transition"
            >
              Blog & 120+ Guides
            </a>
            <span>·</span>
            <a
              href="/keywords/"
              onClick={(e) => handleLink('/keywords/', e)}
              className="hover:text-white transition"
            >
              Keywords (6,300+)
            </a>
            <span>·</span>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              XML Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
