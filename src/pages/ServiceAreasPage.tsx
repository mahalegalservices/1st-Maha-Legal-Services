import React, { useEffect } from 'react';
import { MapPin, ArrowRight, ShieldAlert, CheckCircle2, MessageSquare } from 'lucide-react';
import { LOCATIONS_LIST } from '../data/websiteData';
import { getWhatsAppUrl } from '../config/business';
import { trackEvent } from '../utils/analytics';

interface ServiceAreasPageProps {
  navigate: (path: string) => void;
  onOpenModal: (service?: string, location?: string) => void;
}

export const ServiceAreasPage: React.FC<ServiceAreasPageProps> = ({ navigate, onOpenModal }) => {
  useEffect(() => {
    trackEvent('service_page_view', { page: 'service_areas' });
  }, []);

  const { url: waUrl, isConfigured } = getWhatsAppUrl('Hello Maha Legal Services, I would like to check service availability in my locality.');

  return (
    <div className="pb-20 space-y-12 sm:space-y-16">
      {/* Header */}
      <section className="bg-navy text-white py-14 sm:py-20 px-4 sm:px-6 border-b border-blue-soft/30">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest text-blue-soft font-bold block">
            Maharashtra Geographic Coverage
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Our Supported Service Areas
          </h1>
          <p className="text-base text-white/80 leading-relaxed max-w-2xl">
            We provide Leave & License and rental agreement assistance across major urban and suburban hubs in Mumbai, Thane, and Palghar districts.
          </p>
        </div>
      </section>

      {/* Directory Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOCATIONS_LIST.map((loc) => (
            <div
              key={loc.slug}
              className="bg-white rounded-2xl border border-line p-6 shadow-xs hover:border-blue-soft transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-2 rounded-xl bg-blue-ice text-navy">
                    <MapPin className="w-4 h-4 text-brand" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-ink">{loc.name}</h2>
                    <span className="text-[11px] text-muted block">{loc.region}</span>
                  </div>
                </div>

                <p className="text-xs text-muted line-clamp-3 leading-relaxed mt-3 mb-4">
                  {loc.localIntro}
                </p>

                <div className="space-y-2 text-[11px] text-muted border-t border-line pt-3">
                  <div>
                    <strong className="text-ink block">Jurisdiction:</strong>
                    <span className="line-clamp-2">{loc.jurisdictionInfo}</span>
                  </div>
                  <div>
                    <strong className="text-ink block">Postal Coverage:</strong>
                    <span className="line-clamp-1">{loc.postalContext}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
                <a
                  href={loc.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(loc.path);
                  }}
                  className="text-xs font-semibold text-navy hover:text-navy flex items-center gap-1"
                >
                  <span>Explore {loc.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenModal('Leave & License Agreement', loc.name)}
                  className="text-xs font-semibold text-brand hover:text-brand-hover"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Coverage Clarification Notice */}
        <div className="p-6 bg-blue-ice/60 rounded-2xl border border-blue-soft/30 text-xs text-navy space-y-2 max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-1.5 font-bold text-ink text-sm">
            <ShieldAlert className="w-4 h-4 text-brand shrink-0" />
            <span>Service Availability & Appointment Protocol</span>
          </div>
          <p className="leading-relaxed">
            Doorstep biometric visits are organized by prior appointment during scheduled technician routes. For areas outside these primary hubs, remote digital drafting and electronic filing guidance is accessible across all districts in Maharashtra.
          </p>
        </div>
      </section>
    </div>
  );
};
