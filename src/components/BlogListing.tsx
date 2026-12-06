import React, { useState, useMemo } from 'react';
import { 
  Search, 
  BookOpen, 
  Calendar, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  Scale, 
  HelpCircle,
  ExternalLink,
  MessageCircle,
  Filter,
  Layers,
  ChevronRight
} from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_TOPICS_INVENTORY, BlogTopic } from '../data/blogTopics';
import { PUBLISHED_ARTICLES, FullArticle } from '../data/articles';
import { getWhatsAppUrl, BUSINESS_CONFIG } from '../config/business';

interface BlogListingProps {
  navigate: (path: string) => void;
  selectedCategoryKey?: string;
  onOpenModal: (service?: string, location?: string, notes?: string) => void;
}

export const BlogListing: React.FC<BlogListingProps> = ({ 
  navigate, 
  selectedCategoryKey,
  onOpenModal 
}) => {
  const activeCategory = selectedCategoryKey ?? 'all';
  const [searchQuery, setSearchQuery] = useState('');
  const [activeView, setActiveView] = useState<'published' | 'inventory'>('published');

  // Filter published articles
  const filteredArticles = useMemo(() => {
    return PUBLISHED_ARTICLES.filter(article => {
      const matchesCategory = activeCategory === 'all' || article.categoryKey === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;
      const matchesSearch = 
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.primaryKeyword.toLowerCase().includes(q) ||
        article.secondaryKeywords.some(k => k.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Filter topics in inventory
  const filteredTopics = useMemo(() => {
    return BLOG_TOPICS_INVENTORY.filter(topic => {
      const matchesCategory = activeCategory === 'all' || topic.categoryKey === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;
      const matchesSearch = 
        topic.title.toLowerCase().includes(q) ||
        topic.primaryKeyword.toLowerCase().includes(q) ||
        topic.secondaryKeywords.some(k => k.toLowerCase().includes(q)) ||
        topic.statutoryReference.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const activeCategoryMeta = useMemo(() => {
    return BLOG_CATEGORIES.find(c => c.key === activeCategory);
  }, [activeCategory]);

  const handleRouteLink = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(event.currentTarget.pathname);
  };

  return (
    <div className="bg-surface min-h-screen py-10">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        

        {/* Header Hero Banner */}
        <div className="bg-navy rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden mb-10 border border-blue-soft/30">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-blue-soft/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-blue-soft text-xs font-semibold tracking-wider uppercase mb-4 border border-blue-soft/30">
              <Scale className="w-3.5 h-3.5" />
              Maharashtra Tenancy Knowledge Base
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Maharashtra Leave & License <span className="text-blue-soft">Knowledge Hub</span>
            </h1>
            <p className="mt-4 text-white/80 text-base sm:text-lg leading-relaxed">
              Authoritative guides, statutory stamp duty calculations, biometric procedures, and landlord-tenant checklists under Section 55 of the Maharashtra Rent Control Act 1999.
            </p>

            {/* Quick Search */}
            <div className="mt-8 relative max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rent agreement rules, stamp duty 0.25%, biometric, Naigaon, Mira Road..."
                className="w-full pl-12 pr-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-soft text-sm sm:text-base shadow-inner backdrop-blur-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/70 hover:text-white px-2 py-1 bg-white/20 rounded-md"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Statutory Disclaimer Notice */}
        <div className="bg-blue-ice border border-blue-soft/40 rounded-2xl p-4 sm:p-5 mb-8 text-navy text-xs sm:text-sm flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-3">
            <ShieldCheck className="w-5 h-5 text-navy flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-ink">
                Official Independent Provider Notice & Statutory Disclaimer
              </p>
              <p className="text-navy/90 mt-0.5">
                Maha Legal Services is an independent private documentation service. Our guides are for informational purposes under the Maharashtra Rent Control Act 1999 and Maharashtra Stamp Act 1958 and do not constitute formal legal counsel. Verify all government rules on the official portal{' '}
                <a 
                  href="https://igrmaharashtra.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="underline font-semibold hover:text-navy inline-flex items-center gap-0.5"
                >
                  igrmaharashtra.gov.in <ExternalLink className="w-3 h-3" />
                </a>.
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenModal('Leave & License Assistance', 'Maharashtra', 'General Inquiry')}
            className="flex-shrink-0 px-4 py-2 bg-brand hover:bg-brand-hover text-white rounded-xl font-semibold text-xs transition active:scale-[0.98]"
          >
            Direct Inquiry
          </button>
        </div>

        {/* View Switcher: Published Guides vs 120-Topic Inventory */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-line pb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveView('published')}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
                activeView === 'published'
                  ? 'bg-navy text-white shadow-xs'
                  : 'bg-white text-muted hover:bg-blue-ice border border-line'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Published Guides ({PUBLISHED_ARTICLES.length})
            </button>
            <button
              onClick={() => setActiveView('inventory')}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
                activeView === 'inventory'
                  ? 'bg-navy text-white shadow-xs'
                  : 'bg-white text-muted hover:bg-blue-ice border border-line'
              }`}
            >
              <Layers className="w-4 h-4" />
              120+ Topic Content Master Plan ({BLOG_TOPICS_INVENTORY.length})
            </button>
          </div>

          <span className="text-xs text-muted font-medium">
            {activeView === 'published' 
              ? `Showing ${filteredArticles.length} published in-depth articles`
              : `Showing ${filteredTopics.length} planned topic blueprints`
            }
          </span>
        </div>

        {/* Category Filters Carousel/Grid */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
            <Filter className="w-3.5 h-3.5 text-navy" />
            Filter by Strategic Category
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="/blog/"
              onClick={handleRouteLink}
              aria-current={activeCategory === 'all' ? 'page' : undefined}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition ${
                activeCategory === 'all'
                  ? 'bg-navy text-white shadow-xs'
                  : 'bg-white text-muted hover:bg-blue-ice border border-line'
              }`}
            >
              All Topics ({BLOG_TOPICS_INVENTORY.length})
            </a>
            {BLOG_CATEGORIES.map(category => {
              const isSelected = activeCategory === category.key;
              return (
                <a
                  key={category.key}
                  href={`/blog/category/${category.key}/`}
                  onClick={handleRouteLink}
                  aria-current={isSelected ? 'page' : undefined}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-navy text-white shadow-xs'
                      : 'bg-white text-muted hover:bg-blue-ice border border-line'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-surface text-muted'
                  }`}>
                    {category.code}
                  </span>
                  <span>{category.name}</span>
                  <span className="text-[11px] opacity-75">({category.topicsCount})</span>
                </a>
              );
            })}
          </div>

          {/* Active Category Meta Context Banner */}
          {activeCategoryMeta && (
            <div className="mt-4 p-4 rounded-xl bg-white border border-line text-ink text-xs sm:text-sm">
              <span className="font-semibold text-navy">Category {activeCategoryMeta.code}: {activeCategoryMeta.name}</span> — {activeCategoryMeta.description}
              <div className="mt-1 text-muted text-xs">
                <strong>Statutory Context:</strong> {activeCategoryMeta.primaryStatutoryContext}
              </div>
            </div>
          )}
        </div>

        {/* MAIN VIEW: PUBLISHED ARTICLES */}
        {activeView === 'published' && (
          <div>
            {filteredArticles.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-line shadow-xs">
                <HelpCircle className="w-12 h-12 text-muted mx-auto mb-3" />
                <h3 className="text-lg font-bold text-ink">No published articles found</h3>
                <p className="text-sm text-muted mt-1 max-w-md mx-auto">
                  Try clearing your search query or switch to the 120+ Topic Master Plan tab to see upcoming topics for this category.
                </p>
                <button
                  onClick={() => { setSearchQuery(''); navigate('/blog/'); }}
                  className="mt-4 px-4 py-2 bg-brand text-white rounded-xl text-sm font-semibold hover:bg-brand-hover"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map(article => {
                  const wa = getWhatsAppUrl(article.whatsappPrompt);
                  return (
                    <article 
                      key={article.id}
                      className="bg-white rounded-2xl border border-line shadow-xs hover:shadow-md hover:border-blue-soft transition flex flex-col overflow-hidden group"
                    >
                      <div className="p-6 flex-1 flex flex-col">
                        {/* Meta Category & Reading Time */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="px-2.5 py-1 rounded-lg bg-blue-ice text-navy text-[11px] font-semibold">
                            Category {article.categoryCode}: {article.categoryName}
                          </span>
                          <span className="flex items-center gap-1 text-[11px] text-muted font-medium">
                            <Clock className="w-3 h-3" />
                            {article.readTimeMinutes} min read
                          </span>
                        </div>

                        {/* Title */}
                        <h2 className="text-lg font-bold text-ink group-hover:text-navy transition leading-snug">
                          <a
                            href={`/blog/${article.slug}/`}
                            onClick={handleRouteLink}
                            className="text-left"
                          >
                            {article.title}
                          </a>
                        </h2>

                        {/* Excerpt */}
                        <p className="mt-3 text-muted text-xs sm:text-sm line-clamp-3 leading-relaxed flex-1">
                          {article.excerpt}
                        </p>

                        {/* Statutory Reference Tag */}
                        <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-xs text-muted">
                          <span className="flex items-center gap-1 text-[11px] text-ink truncate max-w-[200px]">
                            <Scale className="w-3 h-3 text-navy flex-shrink-0" />
                            {article.statutoryCitations[0]?.law || 'Maharashtra Rent Control Act'}
                          </span>
                          <span className="text-[11px] text-muted">
                            {new Date(article.publishedDate).toLocaleDateString('en-IN', {
                              timeZone: 'Asia/Kolkata',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="px-6 py-3.5 bg-surface border-t border-line flex items-center justify-between">
                        <a
                          href={`/blog/${article.slug}/`}
                          onClick={handleRouteLink}
                          className="text-xs font-semibold text-navy hover:text-navy flex items-center gap-1 group-hover:gap-1.5 transition-all"
                        >
                          Read Guide <ChevronRight className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={wa.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand hover:text-brand-hover px-2.5 py-1 rounded-lg transition"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-current" />
                          WhatsApp
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* INVENTORY VIEW: 120-TOPIC MASTER STRATEGIC PLAN */}
        {activeView === 'inventory' && (
          <div>
            <div className="bg-white rounded-2xl border border-line p-6 mb-6 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-ink">
                    Maha Legal Services 120+ Topic Strategic Blueprint
                  </h3>
                  <p className="text-xs sm:text-sm text-muted mt-1">
                    Complete inventory of all planned articles covering Categories A to H. Click any topic to read published guides or request priority assistance via WhatsApp.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-xl bg-blue-ice text-navy text-xs font-semibold">
                    10 Published
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-surface text-muted text-xs font-semibold border border-line">
                    110 Scheduled
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-line overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-surface border-b border-line text-ink font-semibold text-xs uppercase tracking-wider">
                      <th className="py-3 px-4 w-12 text-center">#</th>
                      <th className="py-3 px-4">Article Topic & Target Intent</th>
                      <th className="py-3 px-4 hidden md:table-cell">Primary Keyword</th>
                      <th className="py-3 px-4 hidden lg:table-cell">Statutory Context</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {filteredTopics.map(topic => {
                      const isPublished = topic.publicationStatus === 'published';
                      const waTopic = getWhatsAppUrl(
                        `Hello Maha Legal Services, I am inquiring about Topic #${topic.id}: "${topic.title}". Please provide procedural assistance.`
                      );

                      return (
                        <tr key={topic.id} className="hover:bg-blue-ice/40 transition">
                          <td className="py-3.5 px-4 text-center font-mono text-xs text-muted">
                            {topic.id}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-ink">
                              {isPublished ? (
                                <button
                                  onClick={() => navigate(`/blog/${topic.slug}/`)}
                                  className="text-left text-navy hover:text-navy underline font-semibold"
                                >
                                  {topic.title}
                                </button>
                              ) : (
                                <span>{topic.title}</span>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-2 mt-1 text-[11px] text-muted">
                              <span className="bg-surface px-2 py-0.5 rounded text-ink">
                                Cat {topic.categoryCode}: {topic.categoryName}
                              </span>
                              <span className="bg-blue-ice px-2 py-0.5 rounded text-navy">
                                {topic.searchIntent}
                              </span>
                              <span className="text-muted">Audience: {topic.targetAudience}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 hidden md:table-cell text-xs text-muted font-mono">
                            {topic.primaryKeyword}
                          </td>
                          <td className="py-3.5 px-4 hidden lg:table-cell text-xs text-muted">
                            <span className="truncate max-w-[220px] block" title={topic.statutoryReference}>
                              {topic.statutoryReference}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            {isPublished ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                                <CheckCircle2 className="w-3 h-3" /> Live
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-surface text-muted">
                                <Clock className="w-3 h-3" /> Scheduled
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            {isPublished ? (
                              <button
                                onClick={() => navigate(`/blog/${topic.slug}/`)}
                                className="px-3 py-1.5 bg-navy hover:bg-navy text-white rounded-lg text-xs font-semibold transition"
                              >
                                Read
                              </button>
                            ) : (
                              <a
                                href={waTopic.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 bg-brand hover:bg-brand-hover text-white rounded-lg text-xs font-semibold transition"
                              >
                                <MessageCircle className="w-3 h-3 fill-current" /> Enquire
                              </a>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Conversion CTA Block at bottom of blog listing */}
        <div className="mt-12 bg-navy rounded-3xl p-8 sm:p-10 text-white shadow-lg border border-blue-soft/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-bold">
              Need Doorstep Biometrics or Leave & License Drafting in Maharashtra?
            </h3>
            <p className="mt-2 text-white/80 text-xs sm:text-sm leading-relaxed">
              Skip the government office queues. Our field specialists bring certified biometric scanners directly to your home in Mumbai, Thane, Vasai-Virar, Naigaon, and Mira Road.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <a
              href={getWhatsAppUrl("Hello Maha Legal Services, I need assistance with Leave & License drafting and doorstep biometric registration.").url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-brand hover:bg-brand-hover text-white font-semibold rounded-xl text-sm transition shadow-md active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              WhatsApp Consultation
            </a>
            <button
              onClick={() => onOpenModal('Leave & License Agreement', 'Mumbai / Thane / Palghar')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-ink hover:bg-blue-ice font-semibold rounded-xl text-sm transition"
            >
              Book Callback
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
