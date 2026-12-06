import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  ArrowRight, 
  Share2, 
  MessageCircle, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Scale, 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink,
  UserCheck,
  Building,
  HelpCircle
} from 'lucide-react';
import { FullArticle, PUBLISHED_ARTICLES, getPublishedArticleBySlug } from '../data/articles';
import { getWhatsAppUrl, BUSINESS_CONFIG } from '../config/business';

interface BlogArticleViewProps {
  article: FullArticle;
  navigate: (path: string) => void;
  onOpenModal: (service?: string, location?: string, notes?: string) => void;
}

export const BlogArticleView: React.FC<BlogArticleViewProps> = ({ 
  article, 
  navigate, 
  onOpenModal 
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [copySuccess, setCopySuccess] = useState(false);

  const whatsapp = getWhatsAppUrl(article.whatsappPrompt);

  // Find previous and next published articles
  const currentIndex = PUBLISHED_ARTICLES.findIndex(a => a.slug === article.slug);
  const prevArticle = currentIndex > 0 ? PUBLISHED_ARTICLES[currentIndex - 1] : null;
  const nextArticle = currentIndex < PUBLISHED_ARTICLES.length - 1 ? PUBLISHED_ARTICLES[currentIndex + 1] : null;

  // Resolve related articles
  const relatedArticles = article.relatedSlugs
    .map(slug => getPublishedArticleBySlug(slug))
    .filter((a): a is FullArticle => Boolean(a));

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2500);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="bg-surface min-h-screen py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        

        {/* Back to Blog Button */}
        <button
          onClick={() => navigate('/blog/')}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-muted hover:text-navy transition mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Knowledge Base
        </button>

        {/* Article Header Card */}
        <header className="bg-white rounded-3xl p-6 sm:p-10 border border-line shadow-xs mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="px-3 py-1 rounded-xl bg-blue-ice text-navy text-xs font-bold tracking-wide uppercase">
              Category {article.categoryCode}: {article.categoryName}
            </span>
            <div className="flex items-center gap-4 text-xs text-muted">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-muted" />
                {article.readTimeMinutes} min read
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-muted" />
                Updated {new Date(article.lastUpdatedDate).toLocaleDateString('en-IN', {
                  timeZone: 'Asia/Kolkata',
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}
              </span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-ink tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed font-normal">
            {article.excerpt}
          </p>

          {/* Author & Editorial Assurance */}
          <div className="mt-6 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-ice border border-blue-soft/30 flex items-center justify-center text-navy">
                <UserCheck className="w-5 h-5 text-navy" />
              </div>
              <div>
                <p className="font-bold text-ink">{article.author.name}</p>
                <p className="text-muted">{article.author.role}</p>
                <p className="text-[11px] text-emerald-600 font-medium mt-0.5">
                  ✓ {article.author.reviewStatus}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface hover:bg-line text-ink rounded-xl text-xs font-semibold transition"
              >
                <Share2 className="w-3.5 h-3.5" />
                {copySuccess ? 'Link Copied!' : 'Share Article'}
              </button>
              <a
                href={whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand hover:bg-brand-hover text-white rounded-xl text-xs font-semibold transition shadow-xs active:scale-[0.98]"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                WhatsApp Question
              </a>
            </div>
          </div>
        </header>

        {/* Layout: Sidebar TOC + Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Article Body (8 cols) */}
          <main className="lg:col-span-8 space-y-8">
            
            {/* Key Takeaways Box */}
            <div className="bg-blue-ice border border-blue-soft/40 rounded-2xl p-6 text-navy shadow-xs">
              <h2 className="text-sm font-bold uppercase tracking-wider text-navy flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-4 h-4 text-navy" />
                Key Summary & Practical Takeaways
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-ink">
                {article.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-navy font-bold mt-0.5">•</span>
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Structured Sections */}
            {article.sections.map(section => (
              <section 
                key={section.id} 
                id={section.id} 
                className="bg-white rounded-2xl p-6 sm:p-8 border border-line shadow-xs scroll-mt-20"
              >
                <h2 className="text-xl sm:text-2xl font-bold text-ink mb-4 tracking-tight">
                  {section.title}
                </h2>

                {/* Section Content with Markdown-style paragraphs */}
                <div className="text-ink text-sm sm:text-base leading-relaxed space-y-4">
                  {section.content.split('\n\n').map((paragraph, pIdx) => {
                    // Check if paragraph is table markdown
                    if (paragraph.includes('|')) {
                      const lines = paragraph.trim().split('\n');
                      const headerLine = lines[0];
                      const dataLines = lines.slice(2);
                      const headers = headerLine.split('|').filter(c => c.trim().length > 0).map(c => c.trim());

                      return (
                        <div key={pIdx} className="overflow-x-auto my-4">
                          <table className="w-full text-left text-xs sm:text-sm border-collapse border border-line">
                            <thead>
                              <tr className="bg-surface">
                                {headers.map((h, hIdx) => (
                                  <th key={hIdx} className="p-3 border border-line font-bold text-ink">
                                    {h.replace(/\*\*/g, '')}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {dataLines.map((row, rIdx) => {
                                const cells = row.split('|').filter(c => c.trim().length > 0).map(c => c.trim());
                                return (
                                  <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-surface'}>
                                    {cells.map((cell, cIdx) => (
                                      <td key={cIdx} className="p-3 border border-line text-ink">
                                        {cell.replace(/\*\*/g, '')}
                                      </td>
                                    ))}
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      );
                    }

                    // Render standard formatted text
                    return (
                      <p key={pIdx} className="whitespace-pre-line text-muted">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>

                {/* Optional Checklist in Section */}
                {section.checklist && (
                  <div className="mt-5 p-4 rounded-xl bg-surface border border-line">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-ink mb-2">
                      Statutory Requirements Checklist:
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-muted">
                      {section.checklist.map((item, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Optional Callout Box in Section */}
                {section.calloutBox && (
                  <div className={`mt-5 p-4 rounded-xl border flex items-start gap-3 ${
                    section.calloutBox.type === 'statute'
                      ? 'bg-blue-ice border-blue-soft/40 text-navy'
                      : section.calloutBox.type === 'warning'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-white border-line text-ink'
                  }`}>
                    {section.calloutBox.type === 'statute' && <Scale className="w-5 h-5 text-navy flex-shrink-0 mt-0.5" />}
                    {section.calloutBox.type === 'warning' && <AlertTriangle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />}
                    {section.calloutBox.type === 'info' && <FileText className="w-5 h-5 text-navy flex-shrink-0 mt-0.5" />}
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm mb-1">{section.calloutBox.title}</h4>
                      <p className="text-xs sm:text-sm leading-relaxed">{section.calloutBox.text}</p>
                    </div>
                  </div>
                )}
              </section>
            ))}

            {/* Statutory Citations Box */}
            <section className="bg-navy text-white rounded-2xl p-6 sm:p-8 border border-blue-soft/30 shadow-xs">
              <h2 className="text-lg font-bold flex items-center gap-2 mb-4 text-blue-soft">
                <Scale className="w-5 h-5" />
                Statutory Citations & Legal Framework
              </h2>
              <div className="space-y-3">
                {article.statutoryCitations.map((cite, idx) => (
                  <div key={idx} className="p-3.5 bg-white/10 rounded-xl border border-white/10 text-xs sm:text-sm">
                    <span className="font-semibold text-white">{cite.law}</span>{' '}
                    <span className="text-blue-soft font-mono">({cite.sectionOrArticle})</span>:
                    <p className="text-white/80 text-xs mt-1">{cite.relevance}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Frequently Asked Questions Accordion */}
            {article.faqs.length > 0 && (
              <section id="faqs" className="bg-white rounded-2xl p-6 sm:p-8 border border-line shadow-xs scroll-mt-20">
                <h2 className="text-xl sm:text-2xl font-bold text-ink mb-6 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-navy" />
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div 
                        key={idx}
                        className="border border-line rounded-xl overflow-hidden transition"
                      >
                        <button
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full p-4 text-left font-semibold text-ink hover:text-navy transition flex items-center justify-between text-xs sm:text-sm bg-surface"
                        >
                          <span>{faq.question}</span>
                          {isOpen ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
                        </button>
                        {isOpen && (
                          <div className="p-4 text-muted text-xs sm:text-sm leading-relaxed bg-white border-t border-line">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Mandatory Regulatory Disclaimer */}
            <div className="bg-blue-ice/60 border border-blue-soft/30 rounded-2xl p-5 text-navy text-xs leading-relaxed">
              <p className="font-semibold text-ink mb-1 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-navy" />
                Independent Service Provider & Legal Disclaimer
              </p>
              <p>
                Maha Legal Services is an independent private documentation and facilitation service. Website articles and calculation examples are for general informational guidance under the Maharashtra Rent Control Act 1999 and Maharashtra Stamp Act 1958 and do not substitute for formal legal representation or judicial advice. Government fees, stamp duty calculations, and registration rules are subject to official notification by the Department of Registration & Stamps, Government of Maharashtra (IGR). Always verify current circulars at{' '}
                <a 
                  href="https://igrmaharashtra.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-navy underline font-semibold"
                >
                  igrmaharashtra.gov.in
                </a>.
              </p>
            </div>

            {/* Previous / Next Article Navigation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {prevArticle ? (
                <button
                  onClick={() => navigate(`/blog/${prevArticle.slug}/`)}
                  className="p-4 rounded-xl bg-white border border-line text-left hover:border-blue-soft hover:shadow-xs transition group"
                >
                  <span className="text-[11px] font-semibold text-muted uppercase tracking-wider flex items-center gap-1 mb-1">
                    <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition" /> Previous Article
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-ink group-hover:text-navy line-clamp-2">
                    {prevArticle.title}
                  </p>
                </button>
              ) : <div />}

              {nextArticle && (
                <button
                  onClick={() => navigate(`/blog/${nextArticle.slug}/`)}
                  className="p-4 rounded-xl bg-white border border-line text-right hover:border-blue-soft hover:shadow-xs transition group"
                >
                  <span className="text-[11px] font-semibold text-muted uppercase tracking-wider flex items-center justify-end gap-1 mb-1">
                    Next Article <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition" />
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-ink group-hover:text-navy line-clamp-2">
                    {nextArticle.title}
                  </p>
                </button>
              )}
            </div>

          </main>

          {/* Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* Table of Contents Sticky Widget */}
            <div className="bg-white rounded-2xl p-6 border border-line shadow-xs sticky top-24">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink mb-3 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-navy" />
                Table of Contents
              </h3>
              <nav className="space-y-1">
                {article.tableOfContents.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => scrollToSection(item.id)}
                    className="w-full text-left py-1.5 px-2 rounded-lg text-xs font-medium text-muted hover:text-navy hover:bg-blue-ice transition truncate block"
                  >
                    {item.text}
                  </button>
                ))}
              </nav>

              {/* High-Converting Pink WhatsApp CTA in Sidebar */}
              <div className="mt-6 pt-6 border-t border-line">
                <div className="bg-navy rounded-xl p-4 text-white">
                  <h4 className="font-bold text-sm text-white">
                    Need Help With This In Maharashtra?
                  </h4>
                  <p className="text-xs text-white/80 mt-1 leading-relaxed">
                    Speak directly with our Leave & License documentation team for drafting, calculation, or doorstep biometrics.
                  </p>
                  <a
                    href={whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full py-2.5 px-4 bg-brand hover:bg-brand-hover text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition shadow-xs active:scale-[0.98]"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    Enquire on WhatsApp
                  </a>
                  <button
                    onClick={() => onOpenModal('Leave & License Agreement', 'Maharashtra', `Inquiry from article: ${article.title}`)}
                    className="mt-2 w-full py-2 px-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-medium text-xs transition"
                  >
                    Request Callback Form
                  </button>
                </div>
              </div>

              {/* Service Areas Tag Cloud */}
              <div className="mt-6 pt-6 border-t border-line">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted mb-2">
                  Doorstep Biometrics Hubs
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {BUSINESS_CONFIG.primaryServiceHubs.map(hub => (
                    <span 
                      key={hub} 
                      className="px-2 py-0.5 bg-surface text-ink text-[10px] rounded-md border border-line"
                    >
                      {hub}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </aside>

        </div>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 pt-10 border-t border-line">
            <h2 className="text-xl sm:text-2xl font-bold text-ink mb-6">
              Related Maharashtra Tenancy Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map(rel => (
                <div 
                  key={rel.id}
                  className="bg-white rounded-2xl p-6 border border-line shadow-xs hover:shadow-md hover:border-blue-soft transition flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-navy bg-blue-ice px-2 py-0.5 rounded-lg">
                      Category {rel.categoryCode}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-ink hover:text-navy transition line-clamp-2">
                      <button onClick={() => navigate(`/blog/${rel.slug}/`)} className="text-left">
                        {rel.title}
                      </button>
                    </h3>
                    <p className="mt-2 text-xs text-muted line-clamp-3">
                      {rel.excerpt}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate(`/blog/${rel.slug}/`)}
                    className="mt-4 pt-3 border-t border-line text-xs font-semibold text-navy hover:text-navy flex items-center gap-1"
                  >
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </article>
  );
};
