import React from 'react';
import { FileQuestion, Home, ArrowRight, MessageSquare, MapPin } from 'lucide-react';
import { SERVICES_LIST } from '../data/websiteData';

interface NotFoundProps {
  navigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundProps> = ({ navigate }) => {

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center space-y-8">
      <div className="w-16 h-16 rounded-2xl bg-[#F3E8F8] text-[#351A76] flex items-center justify-center mx-auto border border-[#B8A0FF]/40">
        <FileQuestion className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="text-xs uppercase tracking-widest text-[#6B6B80] font-bold">Error 404</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#24243A]">
          Page Not Found
        </h1>
        <p className="text-sm text-[#6B6B80] max-w-md mx-auto leading-relaxed">
          The page you are looking for may have moved, been renamed, or does not exist. Please use the links below to find what you need.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#22214F] hover:bg-[#351A76] text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition"
        >
          <Home className="w-4 h-4" />
          <span>Return Home</span>
        </button>

        <button
          onClick={() => navigate('/contact/')}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF3154] hover:bg-[#E02646] text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition"
        >
          <span>Contact Us</span>
        </button>

        <button
          onClick={() => navigate('/service-areas/')}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-[#F3E8F8] text-[#24243A] border border-[#E6E3ED] font-semibold text-xs uppercase tracking-wider rounded-xl transition"
        >
          <MapPin className="w-4 h-4 text-[#FF3154]" />
          <span>Service Areas</span>
        </button>
      </div>

      {/* Quick Services Navigation */}
      <div className="pt-8 border-t border-[#E6E3ED] text-left max-w-2xl mx-auto">
        <h2 className="text-xs font-bold text-[#6B6B80] uppercase tracking-wider mb-3">
          Popular Rental Agreement Services:
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {SERVICES_LIST.slice(0, 6).map((svc) => (
            <a
              key={svc.slug}
              href={svc.path}
              onClick={(e) => {
                e.preventDefault();
                navigate(svc.path);
              }}
              className="p-3 rounded-xl border border-[#E6E3ED] hover:border-[#B8A0FF] hover:bg-[#F3E8F8]/40 text-[#24243A] font-medium flex items-center justify-between group transition"
            >
              <span>{svc.shortTitle}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#6B6B80] group-hover:text-[#351A76] group-hover:translate-x-0.5 transition" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
