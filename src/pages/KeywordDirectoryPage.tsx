import React, { useState, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink, 
  Filter, 
  Hash, 
  Compass, 
  Scale, 
  Building2 
} from 'lucide-react';
import { 
  SEO_LOCALITIES, 
  SERVICE_INTENTS, 
  TOPICAL_CLUSTERS, 
  TOTAL_KEYWORD_COUNT, 
  generateAllKeywords 
} from '../data/keywordMatrix';
import { BUSINESS_CONFIG } from '../config/business';

interface KeywordDirectoryProps {
  navigate: (path: string) => void;
  onOpenModal: (service?: string, location?: string) => void;
}

export const KeywordDirectoryPage: React.FC<KeywordDirectoryProps> = ({
  navigate,
  onOpenModal
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocality, setSelectedLocality] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<string>('all');

  // Pre-generate sample keywords for fast browsing
  const allKeywords = useMemo(() => generateAllKeywords(), []);

  // Filter keywords dynamically
  const filteredKeywords = useMemo(() => {
    let list = allKeywords;

    if (selectedLocality !== 'all') {
      list = list.filter(k => k.locality.toLowerCase() === selectedLocality.toLowerCase());
    }

    if (selectedService !== 'all') {
      list = list.filter(k => k.service.toLowerCase().includes(selectedService.toLowerCase()));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(k => 
        k.keyword.toLowerCase().includes(q) || 
        k.locality.toLowerCase().includes(q) ||
        k.service.toLowerCase().includes(q)
      );
    }

    return list.slice(0, 120); // Render 120 matching items at a time for smooth DOM performance
  }, [allKeywords, searchQuery, selectedLocality, selectedService]);

  return (
    <div className="pb-20 space-y-12 sm:space-y-16">
      {/* Hero Header */}
      <section className="bg-gradient-to-r from-[#22214F] to-[#351A76] text-white py-14 sm:py-20 px-4 sm:px-6 border-b border-[#B8A0FF]/30">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#B8A0FF] font-semibold">
            <span>Search Engine Topical Index · {TOTAL_KEYWORD_COUNT.toLocaleString()}+ Indexed Search Queries</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Maharashtra Rental Documentation Directory & Search Index
          </h1>

          <p className="text-sm sm:text-base text-white/80 max-w-3xl leading-relaxed">
            Explore our comprehensive directory of over {TOTAL_KEYWORD_COUNT.toLocaleString()} indexed search intents, covering 35+ local micro-markets across Mumbai, Thane, Palghar, and Navi Mumbai for Leave & License e-registration.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-white/70 font-mono">
            <span>Primary Domain: <strong className="text-[#B8A0FF]">{BUSINESS_CONFIG.primaryDomain}</strong></span>
            <span>·</span>
            <span>35 Sub-Registrar Micro-Markets</span>
            <span>·</span>
            <span>12 Core Statutory Intents</span>
          </div>
        </div>
      </section>

      {/* Topical Clusters Overview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="border-b border-[#E6E3ED] pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#24243A]">
            Core Search Themes & Topical Clusters
          </h2>
          <p className="text-xs sm:text-sm text-[#6B6B80] mt-1">
            Systematic semantic clusters organizing consumer inquiries from drafting to biometric verification.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOPICAL_CLUSTERS.map((cluster, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-[#E6E3ED] shadow-xs hover:border-[#B8A0FF] transition flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E6E3ED]">
                  <span className="text-xs font-bold text-[#351A76] uppercase tracking-wide">Cluster {idx + 1}</span>
                  <span className="text-[11px] font-mono font-bold text-[#351A76] bg-[#F3E8F8] px-2 py-0.5 rounded-lg">
                    {cluster.count}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#24243A] leading-snug">{cluster.title}</h3>
                <p className="text-xs text-[#6B6B80] mt-1.5 leading-relaxed">{cluster.description}</p>
                
                <div className="mt-3 pt-3 border-t border-[#E6E3ED] space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#6B6B80] block tracking-wider">Example Long-Tail Queries:</span>
                  {cluster.sampleKeywords.slice(0, 3).map((kw, kIdx) => (
                    <div key={kIdx} className="text-[11px] text-[#6B6B80] flex items-start gap-1.5">
                      <Hash className="w-3 h-3 text-[#FF3154] shrink-0 mt-0.5" />
                      <span className="truncate">{kw}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Keyword Explorer Tool */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="bg-white rounded-2xl border border-[#E6E3ED] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#24243A] flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#351A76]" />
                <span>Search {TOTAL_KEYWORD_COUNT.toLocaleString()}+ Long-Tail Keywords</span>
              </h2>
              <p className="text-xs text-[#6B6B80] mt-0.5">
                Type any suburb, statutory topic, or requirement (e.g. "Borivali", "Naigaon", "GST", "biometric", "calculator", "renewal")
              </p>
            </div>
            <span className="text-xs font-mono font-semibold text-[#351A76] bg-[#F3E8F8] px-3 py-1.5 rounded-xl self-start sm:self-auto">
              Showing {filteredKeywords.length} of {allKeywords.length} queries
            </span>
          </div>

          {/* Search & Filter Bar */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-[#6B6B80] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search keywords, localities, or services..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] text-sm outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedLocality}
                onChange={(e) => setSelectedLocality(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] text-xs outline-none bg-white font-medium"
              >
                <option value="all">All 35+ Localities</option>
                {SEO_LOCALITIES.map((loc) => (
                  <option key={loc.id} value={loc.name}>
                    {loc.name} ({loc.district})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] text-xs outline-none bg-white font-medium"
              >
                <option value="all">All Service Categories</option>
                {SERVICE_INTENTS.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Keywords Output Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
            {filteredKeywords.map((kw, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-[#F5F5F7] border border-[#E6E3ED] hover:border-[#B8A0FF] hover:bg-[#F3E8F8]/40 transition flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] text-[#6B6B80] pb-1.5 border-b border-[#E6E3ED] mb-2">
                    <span className="font-semibold text-[#351A76] truncate">{kw.locality}</span>
                    <span className="capitalize font-mono text-[#6B6B80]">{kw.intentType}</span>
                  </div>
                  <h4 className="text-xs font-semibold text-[#24243A] leading-snug group-hover:text-[#351A76] transition-colors">
                    {kw.keyword}
                  </h4>
                </div>

                <div className="mt-3 pt-2 border-t border-[#E6E3ED] flex items-center justify-between">
                  <span className="text-[10px] text-[#6B6B80] truncate max-w-[140px]">
                    {kw.service}
                  </span>
                  <a
                    href={kw.targetPath}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(kw.targetPath);
                    }}
                    className="text-xs font-semibold text-[#351A76] hover:text-[#22214F] flex items-center gap-1 shrink-0"
                  >
                    <span>View Guide</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredKeywords.length === 0 && (
            <div className="py-12 text-center text-[#6B6B80] text-sm">
              No matching keywords found. Try searching for "Naigaon", "Borivali", "Thane", or "Stamp Duty".
            </div>
          )}
        </div>
      </section>

      {/* 35 Localities Master Jurisdictional Directory */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="border-b border-[#E6E3ED] pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#24243A]">
            Maharashtra Sub-Registrar & Municipality Coverage Directory
          </h2>
          <p className="text-xs sm:text-sm text-[#6B6B80] mt-1">
            Official jurisdictional alignment for Leave & License registration across 35 key micro-markets.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SEO_LOCALITIES.map((loc) => (
            <div key={loc.id} className="p-4 rounded-2xl bg-white border border-[#E6E3ED] shadow-xs space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FF3154] shrink-0" />
                <h3 className="text-sm font-bold text-[#24243A]">{loc.name}</h3>
              </div>
              <div className="text-[11px] text-[#6B6B80] space-y-1">
                <div><strong>District:</strong> {loc.district}</div>
                <div><strong>Civic Body:</strong> {loc.municipalBody}</div>
                <div><strong>Postal PIN:</strong> {loc.pincode}</div>
                <div><strong>Joint Sub-Registrar:</strong> {loc.subRegistrarHub}</div>
              </div>

              {loc.landingPagePath ? (
                <a
                  href={loc.landingPagePath}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(loc.landingPagePath!);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#351A76] hover:underline pt-1"
                >
                  <span>Dedicated Local Guide</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenModal('Leave & License Agreement', loc.name)}
                  className="text-xs font-semibold text-[#FF3154] hover:underline block pt-1"
                >
                  Book Doorstep Slot
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
