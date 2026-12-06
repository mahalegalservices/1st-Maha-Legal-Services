import React, { useState } from 'react';
import { 
  Scale, 
  ChevronDown, 
  Menu, 
  X, 
  MessageSquare, 
  Globe, 
  MapPin, 
  Calculator, 
  ArrowRight,
  FileText
} from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { SERVICES_LIST, LOCATIONS_LIST, UI_TRANSLATIONS } from '../data/websiteData';
import { trackEvent } from '../utils/analytics';

interface HeaderProps {
  currentPath: string;
  navigate: (path: string) => void;
  lang: 'en' | 'mr' | 'hi';
  setLang: (lang: 'en' | 'mr' | 'hi') => void;
  onOpenModal: (service?: string, location?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  navigate,
  lang,
  setLang,
  onOpenModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [locationsDropdownOpen, setLocationsDropdownOpen] = useState(false);

  const t = UI_TRANSLATIONS[lang];
  const { url: waUrl, isConfigured } = getWhatsAppUrl("Hello Maha Legal Services, I need assistance with a Leave & License Agreement in Maharashtra.");

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setLocationsDropdownOpen(false);
    navigate(path);
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    trackEvent('whatsapp_click', { source: 'header_cta' });
    if (!isConfigured) {
      e.preventDefault();
      onOpenModal('Leave & License Agreement', 'Maharashtra');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E6E3ED] shadow-xs">
      {/* Top Banner: Independent Legal Notice & Language Selection */}
      <div className="bg-[#22214F] text-white/90 text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B8A0FF] shrink-0 hidden sm:inline-block" />
            <span className="text-[11px] sm:text-xs text-white/80">
              <strong className="text-[#B8A0FF] font-semibold">Independent Service:</strong> {t.quickNotice}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="flex items-center gap-1.5 text-[11px]">
              <Globe className="w-3.5 h-3.5 text-[#B8A0FF]" />
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 rounded transition ${lang === 'en' ? 'bg-[#351A76] text-white font-semibold' : 'text-white/70 hover:text-white'}`}
              >
                English
              </button>
              <span className="text-white/30">·</span>
              <button
                onClick={() => setLang('mr')}
                className={`px-2 py-0.5 rounded transition ${lang === 'mr' ? 'bg-[#351A76] text-white font-semibold' : 'text-white/70 hover:text-white'}`}
              >
                मराठी
              </button>
              <span className="text-white/30">·</span>
              <button
                onClick={() => setLang('hi')}
                className={`px-2 py-0.5 rounded transition ${lang === 'hi' ? 'bg-[#351A76] text-white font-semibold' : 'text-white/70 hover:text-white'}`}
              >
                हिन्दी
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand Name */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className="flex min-w-0 items-center gap-3 group lg:shrink-0"
          >
            <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-[#22214F] to-[#351A76] flex items-center justify-center text-white shadow-sm group-hover:opacity-95 transition">
              <Scale className="w-5 h-5 text-[#B8A0FF]" />
            </div>
            <div>
              <div className="text-lg sm:text-xl font-bold tracking-tight text-[#24243A] flex items-center gap-1.5">
                <span>{BUSINESS_CONFIG.name}</span>
              </div>
              <p className="text-[11px] text-[#6B6B80] tracking-wide uppercase font-medium">
                Maharashtra Leave & License Assistance
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className={`px-3 py-2 text-sm font-medium transition rounded-lg ${
                currentPath === '/' ? 'text-[#351A76] font-semibold bg-[#F3E8F8]' : 'text-[#6B6B80] hover:text-[#24243A] hover:bg-[#F5F5F7]'
              }`}
            >
              Home
            </a>

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition ${
                  servicesDropdownOpen ? 'text-[#351A76] bg-[#F3E8F8]' : 'text-[#6B6B80] hover:text-[#24243A] hover:bg-[#F5F5F7]'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesDropdownOpen ? 'rotate-180 text-[#351A76]' : ''}`} />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 w-84 bg-white rounded-2xl shadow-xl border border-[#E6E3ED] py-2 animate-in fade-in slide-in-from-top-2 z-50">
                  <div className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#6B6B80] border-b border-[#E6E3ED]">
                    Agreement & Registration Services
                  </div>
                  {SERVICES_LIST.map((svc) => (
                    <a
                      key={svc.slug}
                      href={svc.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(svc.path);
                      }}
                      className="block px-4 py-2.5 text-xs font-medium text-[#24243A] hover:bg-[#F3E8F8] hover:text-[#351A76] transition"
                    >
                      <div className="font-semibold text-sm">{svc.shortTitle}</div>
                      <div className="text-[11px] text-[#6B6B80] line-clamp-1">{svc.tagline}</div>
                    </a>
                  ))}
                  <div className="p-2 border-t border-[#E6E3ED] bg-[#F5F5F7] mt-1 rounded-b-xl">
                    <a
                      href="/stamp-duty-registration-fees/"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick('/stamp-duty-registration-fees/');
                      }}
                      className="flex items-center justify-between text-xs font-semibold text-[#351A76] hover:text-[#22214F] p-2 rounded-lg hover:bg-[#F3E8F8] transition"
                    >
                      <span className="flex items-center gap-2">
                        <Calculator className="w-4 h-4 text-[#FF3154]" />
                        Stamp Duty Calculator
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Service Areas Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setLocationsDropdownOpen(true)}
              onMouseLeave={() => setLocationsDropdownOpen(false)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition ${
                  locationsDropdownOpen ? 'text-[#351A76] bg-[#F3E8F8]' : 'text-[#6B6B80] hover:text-[#24243A] hover:bg-[#F5F5F7]'
                }`}
              >
                <span>Service Areas</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${locationsDropdownOpen ? 'rotate-180 text-[#351A76]' : ''}`} />
              </button>

              {locationsDropdownOpen && (
                <div className="absolute top-full -left-12 w-88 bg-white rounded-2xl shadow-xl border border-[#E6E3ED] p-3 animate-in fade-in slide-in-from-top-2 z-50">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B80] pb-2 border-b border-[#E6E3ED] mb-2 flex items-center justify-between">
                    <span>Supported Maharashtra Hubs</span>
                    <a 
                      href="/service-areas/"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick('/service-areas/');
                      }}
                      className="text-[#FF3154] hover:underline font-semibold"
                    >
                      All Areas →
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {LOCATIONS_LIST.map((loc) => (
                      <a
                        key={loc.slug}
                        href={loc.path}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(loc.path);
                        }}
                        className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs text-[#24243A] hover:bg-[#F3E8F8] hover:text-[#351A76] transition font-medium"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#FF3154] shrink-0" />
                        <span className="truncate">{loc.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a
              href="/blog/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/blog/');
              }}
              className={`px-3 py-2 text-sm font-medium transition rounded-lg ${
                currentPath.startsWith('/blog') ? 'text-[#351A76] font-semibold bg-[#F3E8F8]' : 'text-[#6B6B80] hover:text-[#24243A] hover:bg-[#F5F5F7]'
              }`}
            >
              Blog & Guides
            </a>

            <a
              href="/faqs/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/faqs/');
              }}
              className={`px-3 py-2 text-sm font-medium transition rounded-lg ${
                currentPath === '/faqs/' ? 'text-[#351A76] font-semibold bg-[#F3E8F8]' : 'text-[#6B6B80] hover:text-[#24243A] hover:bg-[#F5F5F7]'
              }`}
            >
              FAQs
            </a>

            <a
              href="/about/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/about/');
              }}
              className={`px-3 py-2 text-sm font-medium transition rounded-lg ${
                currentPath === '/about/' ? 'text-[#351A76] font-semibold bg-[#F3E8F8]' : 'text-[#6B6B80] hover:text-[#24243A] hover:bg-[#F5F5F7]'
              }`}
            >
              About
            </a>

            <a
              href="/contact/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/contact/');
              }}
              className={`px-3 py-2 text-sm font-medium transition rounded-lg ${
                currentPath === '/contact/' ? 'text-[#351A76] font-semibold bg-[#F3E8F8]' : 'text-[#6B6B80] hover:text-[#24243A] hover:bg-[#F5F5F7]'
              }`}
            >
              Contact
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenModal()}
              className="px-4 py-2 text-xs font-semibold text-[#24243A] hover:text-[#351A76] border border-[#E6E3ED] rounded-xl hover:bg-[#F3E8F8] transition"
            >
              Quick Enquiry
            </button>

            <a
              href={waUrl}
              target={isConfigured ? "_blank" : undefined}
              rel={isConfigured ? "noopener noreferrer" : undefined}
              onClick={handleWhatsAppClick}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#FF3154] hover:bg-[#E02646] text-white text-xs font-semibold rounded-xl shadow-xs transition active:scale-[0.98]"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden shrink-0 p-2 text-[#24243A] hover:text-[#351A76] rounded-xl hover:bg-[#F5F5F7] transition"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E6E3ED] px-4 py-4 space-y-4 animate-in slide-in-from-top max-h-[85vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-[#E6E3ED]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal();
              }}
              className="w-full py-2.5 px-3 bg-[#22214F] text-white rounded-xl text-xs font-semibold text-center"
            >
              Enquiry Form
            </button>
            <a
              href={waUrl}
              target={isConfigured ? "_blank" : undefined}
              rel={isConfigured ? "noopener noreferrer" : undefined}
              onClick={handleWhatsAppClick}
              className="w-full py-2.5 px-3 bg-[#FF3154] hover:bg-[#E02646] text-white rounded-xl text-xs font-semibold text-center flex items-center justify-center gap-1.5"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>WhatsApp</span>
            </a>
          </div>

          <nav className="space-y-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#24243A] hover:bg-[#F5F5F7]"
            >
              Home
            </a>

            <div className="pt-2">
              <span className="block px-3 py-1 text-[11px] font-bold text-[#6B6B80] uppercase tracking-wider">
                Services
              </span>
              {SERVICES_LIST.map((svc) => (
                <a
                  key={svc.slug}
                  href={svc.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(svc.path);
                  }}
                  className="block px-3 py-2 text-xs font-medium text-[#24243A] hover:bg-[#F3E8F8] rounded-lg"
                >
                  {svc.shortTitle}
                </a>
              ))}
            </div>

            <div className="pt-2">
              <div className="flex items-center justify-between px-3 py-1">
                <span className="text-[11px] font-bold text-[#6B6B80] uppercase tracking-wider">
                  Service Areas
                </span>
                <a
                  href="/service-areas/"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/service-areas/');
                  }}
                  className="text-xs text-[#FF3154] font-semibold"
                >
                  All Hubs →
                </a>
              </div>
              <div className="grid grid-cols-2 gap-1 px-1">
                {LOCATIONS_LIST.map((loc) => (
                  <a
                    key={loc.slug}
                    href={loc.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(loc.path);
                    }}
                    className="block px-2.5 py-1.5 text-xs text-[#6B6B80] hover:text-[#351A76] hover:bg-[#F3E8F8] rounded-lg"
                  >
                    {loc.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E6E3ED] space-y-1">
              <a
                href="/blog/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/blog/');
                }}
                className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#351A76] hover:bg-[#F3E8F8]"
              >
                Blog & Knowledge Base (120+ Topics)
              </a>
              <a
                href="/stamp-duty-registration-fees/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/stamp-duty-registration-fees/');
                }}
                className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#24243A] hover:bg-[#F5F5F7]"
              >
                Stamp Duty Calculator
              </a>
              <a
                href="/faqs/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/faqs/');
                }}
                className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#24243A] hover:bg-[#F5F5F7]"
              >
                Frequently Asked Questions
              </a>
              <a
                href="/about/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/about/');
                }}
                className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#24243A] hover:bg-[#F5F5F7]"
              >
                About Us
              </a>
              <a
                href="/keywords/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/keywords/');
                }}
                className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#24243A] hover:bg-[#F5F5F7]"
              >
                Keywords Directory (6,300+ Queries)
              </a>
              <a
                href="/contact/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/contact/');
                }}
                className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#24243A] hover:bg-[#F5F5F7]"
              >
                Contact
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
