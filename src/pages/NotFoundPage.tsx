import React from 'react';
import { FileQuestion, Home, ArrowRight, MessageSquare, MapPin } from 'lucide-react';
import { SERVICES_LIST } from '../data/websiteData';

interface NotFoundProps {
  navigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundProps> = ({ navigate }) => {

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center space-y-8">
      <div className="w-16 h-16 rounded-2xl bg-blue-ice text-navy flex items-center justify-center mx-auto border border-blue-soft/40">
        <FileQuestion className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="text-xs uppercase tracking-widest text-muted font-bold">Error 404</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink">
          Page Not Found
        </h1>
        <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
          The page you are looking for may have moved, been renamed, or does not exist. Please use the links below to find what you need.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-navy hover:bg-navy text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition"
        >
          <Home className="w-4 h-4" />
          <span>Return Home</span>
        </a>

        <a
          href="/contact/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-hover text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition"
        >
          <span>Contact Us</span>
        </a>

        <a
          href="/service-areas/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-blue-ice text-ink border border-line font-semibold text-xs uppercase tracking-wider rounded-xl transition"
        >
          <MapPin className="w-4 h-4 text-brand" />
          <span>Service Areas</span>
        </a>
      </div>

      {/* Quick Services Navigation */}
      <div className="pt-8 border-t border-line text-left max-w-2xl mx-auto">
        <h2 className="text-xs font-bold text-muted uppercase tracking-wider mb-3">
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
              className="p-3 rounded-xl border border-line hover:border-blue-soft hover:bg-blue-ice/40 text-ink font-medium flex items-center justify-between group transition"
            >
              <span>{svc.shortTitle}</span>
              <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:text-navy group-hover:translate-x-0.5 transition" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
