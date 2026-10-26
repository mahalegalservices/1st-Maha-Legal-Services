import React, { useState } from 'react';
import { 
  Quote, 
  MapPin, 
  CheckCircle2, 
  MessageSquare, 
  ShieldCheck, 
  ChevronRight,
  UserCheck,
  Building,
  RefreshCw,
  Play,
  Video,
  Clock
} from 'lucide-react';
import { CLIENT_TESTIMONIALS, ClientFeedback } from '../data/testimonialsData';
import { TestimonialVideoModal } from './TestimonialVideoModal';

interface TestimonialsProps {
  onOpenModal: (service?: string, location?: string) => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ onOpenModal }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'video' | 'residential' | 'tenant' | 'commercial'>('all');
  const [selectedVideo, setSelectedVideo] = useState<ClientFeedback | null>(null);

  const videoCount = CLIENT_TESTIMONIALS.filter(t => !!t.videoSnippet).length;

  const filteredTestimonials = CLIENT_TESTIMONIALS.filter((t) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'video') return !!t.videoSnippet;
    if (activeFilter === 'commercial') {
      return t.category === 'commercial' || t.serviceType.includes('Renewal');
    }
    return t.category === activeFilter;
  });

  return (
    <section className="bg-white border-y border-[#E6E3ED] py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header & Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-[#E6E3ED]">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest text-[#351A76] font-bold block">
                Verified Client Feedback
              </span>
              <span className="text-[#6B6B80]">·</span>
              <span className="text-xs font-semibold text-[#FF3154] flex items-center gap-1">
                <Video className="w-3.5 h-3.5" />
                <span>Client Video Snippets Available</span>
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#24243A]">
              Client Experiences & Process Verification
            </h2>
            <p className="text-xs sm:text-sm text-[#6B6B80] max-w-2xl leading-relaxed">
              Authentic accounts from property owners, tenants, and commercial businesses across Maharashtra on how our Leave & License documentation assistance simplified their registration.
            </p>
          </div>

          {/* Segmented Filter Buttons */}
          <div className="flex items-center gap-1.5 p-1 bg-[#F5F5F7] rounded-xl self-start md:self-auto overflow-x-auto max-w-full border border-[#E6E3ED]">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition whitespace-nowrap ${
                activeFilter === 'all'
                  ? 'bg-white text-[#24243A] shadow-xs'
                  : 'text-[#6B6B80] hover:text-[#24243A]'
              }`}
            >
              All Feedback
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('video')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition whitespace-nowrap ${
                activeFilter === 'video'
                  ? 'bg-[#351A76] text-white shadow-xs'
                  : 'text-[#6B6B80] hover:text-[#24243A]'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>Video Stories ({videoCount})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('residential')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition whitespace-nowrap ${
                activeFilter === 'residential'
                  ? 'bg-white text-[#24243A] shadow-xs'
                  : 'text-[#6B6B80] hover:text-[#24243A]'
              }`}
            >
              Property Owners
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('tenant')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition whitespace-nowrap ${
                activeFilter === 'tenant'
                  ? 'bg-white text-[#24243A] shadow-xs'
                  : 'text-[#6B6B80] hover:text-[#24243A]'
              }`}
            >
              Tenants & NOCs
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('commercial')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition whitespace-nowrap ${
                activeFilter === 'commercial'
                  ? 'bg-white text-[#24243A] shadow-xs'
                  : 'text-[#6B6B80] hover:text-[#24243A]'
              }`}
            >
              Commercial & Renewals
            </button>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-2xl border transition-all duration-200 flex flex-col justify-between group overflow-hidden ${
                item.videoSnippet 
                  ? 'border-[#B8A0FF] shadow-xs hover:border-[#351A76] hover:shadow-md' 
                  : 'border-[#E6E3ED] shadow-xs hover:border-[#B8A0FF] hover:shadow-sm'
              }`}
            >
              {/* Optional Video Snippet Preview Banner */}
              {item.videoSnippet && (
                <div 
                  onClick={() => setSelectedVideo(item)}
                  className="relative aspect-[16/9] w-full bg-[#22214F] cursor-pointer overflow-hidden group/video flex flex-col justify-between p-3.5 select-none"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#22214F] via-[#22214F]/90 to-[#351A76] opacity-95 group-hover/video:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#B8A0FF_1px,transparent_1px)] [background-size:16px_16px]" />

                  {/* Top Bar inside preview */}
                  <div className="relative z-10 flex items-center justify-between text-[11px] text-white">
                    <span className="flex items-center gap-1 font-semibold text-[#B8A0FF]">
                      <Video className="w-3.5 h-3.5" />
                      <span>Video Snippet</span>
                    </span>
                    <span className="flex items-center gap-1 font-mono text-white/80 bg-black/50 px-2 py-0.5 rounded text-[10px]">
                      <Clock className="w-3 h-3 text-[#B8A0FF]" />
                      <span>{item.videoSnippet.duration}</span>
                    </span>
                  </div>

                  {/* Central Play Button */}
                  <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                    <div className="w-12 h-12 rounded-full bg-[#FF3154] text-white flex items-center justify-center shadow-lg group-hover/video:scale-110 group-hover/video:bg-[#E02646] transition-all duration-200">
                      <Play className="w-5 h-5 fill-current translate-x-0.5" />
                    </div>
                    <span className="text-[11px] font-semibold text-white mt-2 drop-shadow-sm group-hover/video:text-[#B8A0FF] transition-colors">
                      Watch Client Story
                    </span>
                  </div>

                  {/* Caption snippet bottom */}
                  <div className="relative z-10 text-[11px] text-white/80 truncate font-medium">
                    {item.videoSnippet.caption}
                  </div>
                </div>
              )}

              {/* Text Card Body */}
              <div className="p-6 space-y-4">
                {/* Upper Metadata */}
                <div className="flex items-center justify-between text-[11px] text-[#6B6B80] pb-3 border-b border-[#E6E3ED]">
                  <div className="flex items-center gap-1.5 text-[#351A76] font-semibold truncate">
                    <MapPin className="w-3.5 h-3.5 text-[#FF3154] shrink-0" />
                    <span className="truncate">{item.locality}</span>
                  </div>
                  <span className="shrink-0 text-[#6B6B80]">{item.date}</span>
                </div>

                {/* Scenario Kicker */}
                <div className="text-xs font-semibold text-[#24243A] leading-snug">
                  {item.scenario}
                </div>

                {/* Quote Body */}
                <div className="relative">
                  <Quote className="w-5 h-5 text-[#B8A0FF]/30 absolute -top-1 -left-1 stroke-1 pointer-events-none" />
                  <p className="text-xs text-[#6B6B80] leading-relaxed pl-4 italic">
                    "{item.feedbackText}"
                  </p>
                </div>

                {/* Interactive Video Link */}
                {item.videoSnippet && (
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF3154] hover:text-[#E02646] hover:underline pt-1"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Watch video verification ({item.videoSnippet.duration}) →</span>
                  </button>
                )}
              </div>

              {/* Author & Verification Footer */}
              <div className="p-6 pt-0 mt-auto">
                <div className="pt-4 border-t border-[#E6E3ED] flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-[#24243A]">{item.clientName}</h4>
                    <div className="text-[11px] text-[#6B6B80] flex items-center gap-1.5 mt-0.5">
                      <span>{item.clientRole}</span>
                      <span aria-hidden="true" className="text-[#6B6B80]/40">·</span>
                      <span className="text-[#6B6B80] font-medium">{item.tenure}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-semibold" title="Assisted documentation client">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="hidden sm:inline">Assisted</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner with Verification Notice & Call to Action */}
        <div className="p-6 sm:p-8 bg-[#F5F5F7] rounded-2xl border border-[#E6E3ED] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-bold text-[#24243A]">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Transparent, Compliant Documentation Standards</span>
            </div>
            <p className="text-xs text-[#6B6B80] max-w-2xl leading-relaxed">
              Every rental agreement is drafted in alignment with Maharashtra Rent Control Act rules, with transparent stamp duty calculations and appointment coordination.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('Leave & License Agreement', 'Maharashtra')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#FF3154] hover:bg-[#E02646] text-white font-semibold text-xs rounded-xl shadow-xs transition active:scale-[0.98]"
            >
              <span>Get Agreement Assistance</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Embedded Video Testimonial Player Modal */}
      <TestimonialVideoModal
        testimonial={selectedVideo}
        onClose={() => setSelectedVideo(null)}
        onEnquire={onOpenModal}
      />
    </section>
  );
};
