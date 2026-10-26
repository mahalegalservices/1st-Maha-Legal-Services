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
  const [activeCategory, setActiveCategory] = useState<string>(selectedCategoryKey || 'all');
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

  const handleCategoryClick = (key: string) => {
    setActiveCategory(key);
    if (key === 'all') {
      navigate('/blog/');
    } else {
      navigate(`/blog/category/${key}/`);
    }
  };

  return (
    <div className="bg-[#F5F5F7] min-h-screen py-10">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-[#6B6B80]">
          <button 
            onClick={() => navigate('/')} 
            className="hover:text-[#351A76] transition"
          >
            Home
          </button>
          <span>/</span>
          {activeCategory === 'all' ? (
            <span className="text-[#24243A] font-semibold">Blog & Guides</span>
          ) : (
            <>
              <button 
                onClick={() => handleCategoryClick('all')} 
                className="hover:text-[#351A76] transition"
              >
                Blog & Guides
              </button>
              <span>/</span>
              <span className="text-[#24243A] font-semibold">{activeCategoryMeta?.name}</span>
            </>
          )}
        </nav>

        {/* Header Hero Banner */}
        <div className="bg-gradient-to-r from-[#22214F] to-[#351A76] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden mb-10 border border-[#B8A0FF]/30">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-[#B8A0FF]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#B8A0FF] text-xs font-semibold tracking-wider uppercase mb-4 border border-[#B8A0FF]/30">
              <Scale className="w-3.5 h-3.5" />
              Maharashtra Tenancy Knowledge Base
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Maharashtra Leave & License <span className="text-[#B8A0FF]">Knowledge Hub</span>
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
                className="w-full pl-12 pr-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#B8A0FF] text-sm sm:text-base shadow-inner backdrop-blur-xs"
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
        <div className="bg-[#F3E8F8] border border-[#B8A0FF]/40 rounded-2xl p-4 sm:p-5 mb-8 text-[#351A76] text-xs sm:text-sm flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-3">
            <ShieldCheck className="w-5 h-5 text-[#351A76] flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#24243A]">
                Official Independent Provider Notice & Statutory Disclaimer
              </p>
              <p className="text-[#351A76]/90 mt-0.5">
                Maha Legal Services is an independent private documentation service. Our guides are for informational purposes under the Maharashtra Rent Control Act 1999 and Maharashtra Stamp Act 1958 and do not constitute formal legal counsel. Verify all government rules on the official portal{' '}
                <a 
                  href="https://igrmaharashtra.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="underline font-semibold hover:text-[#22214F] inline-flex items-center gap-0.5"
                >
                  igrmaharashtra.gov.in <ExternalLink className="w-3 h-3" />
                </a>.
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenModal('Leave & License Assistance', 'Maharashtra', 'General Inquiry')}
            className="flex-shrink-0 px-4 py-2 bg-[#FF3154] hover:bg-[#E02646] text-white rounded-xl font-semibold text-xs transition active:scale-[0.98]"
          >
            Direct Inquiry
          </button>
        </div>

        {/* View Switcher: Published Guides vs 120-Topic Inventory */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-[#E6E3ED] pb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveView('published')}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
                activeView === 'published'
                  ? 'bg-[#351A76] text-white shadow-xs'
                  : 'bg-white text-[#6B6B80] hover:bg-[#F3E8F8] border border-[#E6E3ED]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Published Guides ({PUBLISHED_ARTICLES.length})
            </button>
            <button
              onClick={() => setActiveView('inventory')}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
                activeView === 'inventory'
                  ? 'bg-[#351A76] text-white shadow-xs'
                  : 'bg-white text-[#6B6B80] hover:bg-[#F3E8F8] border border-[#E6E3ED]'
              }`}
            >
              <Layers className="w-4 h-4" />
              120+ Topic Content Master Plan ({BLOG_TOPICS_INVENTORY.length})
            </button>
          </div>

          <span className="text-xs text-[#6B6B80] font-medium">
            {activeView === 'published' 
              ? `Showing ${filteredArticles.length} published in-depth articles`
              : `Showing ${filteredTopics.length} planned topic blueprints`
            }
          </span>
        </div>

        {/* Category Filters Carousel/Grid */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wider text-[#6B6B80]">
            <Filter className="w-3.5 h-3.5 text-[#351A76]" />
            Filter by Strategic Category
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleCategoryClick('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition ${
                activeCategory === 'all'
                  ? 'bg-[#22214F] text-white shadow-xs'
                  : 'bg-white text-[#6B6B80] hover:bg-[#F3E8F8] border border-[#E6E3ED]'
              }`}
            >
              All Topics ({BLOG_TOPICS_INVENTORY.length})
            </button>
            {BLOG_CATEGORIES.map(category => {
              const isSelected = activeCategory === category.key;
              return (
                <button
                  key={category.key}
                  onClick={() => handleCategoryClick(category.key)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#351A76] text-white shadow-xs'
                      : 'bg-white text-[#6B6B80] hover:bg-[#F3E8F8] border border-[#E6E3ED]'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-[#F5F5F7] text-[#6B6B80]'
                  }`}>
                    {category.code}
                  </span>
                  <span>{category.name}</span>
                  <span className="text-[11px] opacity-75">({category.topicsCount})</span>
                </button>
              );
            })}
          </div>

          {/* Active Category Meta Context Banner */}
          {activeCategoryMeta && (
            <div className="mt-4 p-4 rounded-xl bg-white border border-[#E6E3ED] text-[#24243A] text-xs sm:text-sm">
              <span className="font-semibold text-[#351A76]">Category {activeCategoryMeta.code}: {activeCategoryMeta.name}</span> — {activeCategoryMeta.description}
              <div className="mt-1 text-[#6B6B80] text-xs">
                <strong>Statutory Context:</strong> {activeCategoryMeta.primaryStatutoryContext}
              </div>
            </div>
          )}
        </div>

        {/* MAIN VIEW: PUBLISHED ARTICLES */}
        {activeView === 'published' && (
          <div>
            {filteredArticles.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-[#E6E3ED] shadow-xs">
                <HelpCircle className="w-12 h-12 text-[#6B6B80] mx-auto mb-3" />
                <h3 className="text-lg font-bold text-[#24243A]">No published articles found</h3>
                <p className="text-sm text-[#6B6B80] mt-1 max-w-md mx-auto">
                  Try clearing your search query or switch to the 120+ Topic Master Plan tab to see upcoming topics for this category.
                </p>
                <button
                  onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                  className="mt-4 px-4 py-2 bg-[#FF3154] text-white rounded-xl text-sm font-semibold hover:bg-[#E02646]"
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
                      className="bg-white rounded-2xl border border-[#E6E3ED] shadow-xs hover:shadow-md hover:border-[#B8A0FF] transition flex flex-col overflow-hidden group"
                    >
                      <div className="p-6 flex-1 flex flex-col">
                        {/* Meta Category & Reading Time */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="px-2.5 py-1 rounded-lg bg-[#F3E8F8] text-[#351A76] text-[11px] font-semibold">
                            Category {article.categoryCode}: {article.categoryName}
                          </span>
                          <span className="flex items-center gap-1 text-[11px] text-[#6B6B80] font-medium">
                            <Clock className="w-3 h-3" />
                            {article.readTimeMinutes} min read
                          </span>
                        </div>

                        {/* Title */}
                        <h2 className="text-lg font-bold text-[#24243A] group-hover:text-[#351A76] transition leading-snug">
                          <button
                            onClick={() => navigate(`/blog/${article.slug}/`)}
                            className="text-left focus:outline-none"
                          >
                            {article.title}
                          </button>
                        </h2>

                        {/* Excerpt */}
                        <p className="mt-3 text-[#6B6B80] text-xs sm:text-sm line-clamp-3 leading-relaxed flex-1">
                          {article.excerpt}
                        </p>

                        {/* Statutory Reference Tag */}
                        <div className="mt-4 pt-3 border-t border-[#E6E3ED] flex items-center justify-between text-xs text-[#6B6B80]">
                          <span className="flex items-center gap-1 text-[11px] text-[#24243A] truncate max-w-[200px]">
                            <Scale className="w-3 h-3 text-[#351A76] flex-shrink-0" />
                            {article.statutoryCitations[0]?.law || 'Maharashtra Rent Control Act'}
                          </span>
                          <span className="text-[11px] text-[#6B6B80]">
                            {new Date(article.publishedDate).toLocaleDateString('en-IN', {
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="px-6 py-3.5 bg-[#F5F5F7] border-t border-[#E6E3ED] flex items-center justify-between">
                        <button
                          onClick={() => navigate(`/blog/${article.slug}/`)}
                          className="text-xs font-semibold text-[#351A76] hover:text-[#22214F] flex items-center gap-1 group-hover:gap-1.5 transition-all"
                        >
                          Read Guide <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                        <a
                          href={wa.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FF3154] hover:text-[#E02646] px-2.5 py-1 rounded-lg transition"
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
            <div className="bg-white rounded-2xl border border-[#E6E3ED] p-6 mb-6 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-[#24243A]">
                    Maha Legal Services 120+ Topic Strategic Blueprint
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B6B80] mt-1">
                    Complete inventory of all planned articles covering Categories A to H. Click any topic to read published guides or request priority assistance via WhatsApp.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-xl bg-[#F3E8F8] text-[#351A76] text-xs font-semibold">
                    10 Published
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-[#F5F5F7] text-[#6B6B80] text-xs font-semibold border border-[#E6E3ED]">
                    110 Scheduled
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E6E3ED] overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#F5F5F7] border-b border-[#E6E3ED] text-[#24243A] font-semibold text-xs uppercase tracking-wider">
                      <th className="py-3 px-4 w-12 text-center">#</th>
                      <th className="py-3 px-4">Article Topic & Target Intent</th>
                      <th className="py-3 px-4 hidden md:table-cell">Primary Keyword</th>
                      <th className="py-3 px-4 hidden lg:table-cell">Statutory Context</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E3ED]">
                    {filteredTopics.map(topic => {
                      const isPublished = topic.publicationStatus === 'published';
                      const waTopic = getWhatsAppUrl(
                        `Hello Maha Legal Services, I am inquiring about Topic #${topic.id}: "${topic.title}". Please provide procedural assistance.`
                      );

                      return (
                        <tr key={topic.id} className="hover:bg-[#F3E8F8]/40 transition">
                          <td className="py-3.5 px-4 text-center font-mono text-xs text-[#6B6B80]">
                            {topic.id}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-[#24243A]">
                              {isPublished ? (
                                <button
                                  onClick={() => navigate(`/blog/${topic.slug}/`)}
                                  className="text-left text-[#351A76] hover:text-[#22214F] underline font-semibold"
                                >
                                  {topic.title}
                                </button>
                              ) : (
                                <span>{topic.title}</span>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-2 mt-1 text-[11px] text-[#6B6B80]">
                              <span className="bg-[#F5F5F7] px-2 py-0.5 rounded text-[#24243A]">
                                Cat {topic.categoryCode}: {topic.categoryName}
                              </span>
                              <span className="bg-[#F3E8F8] px-2 py-0.5 rounded text-[#351A76]">
                                {topic.searchIntent}
                              </span>
                              <span className="text-[#6B6B80]">Audience: {topic.targetAudience}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 hidden md:table-cell text-xs text-[#6B6B80] font-mono">
                            {topic.primaryKeyword}
                          </td>
                          <td className="py-3.5 px-4 hidden lg:table-cell text-xs text-[#6B6B80]">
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
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F5F5F7] text-[#6B6B80]">
                                <Clock className="w-3 h-3" /> Scheduled
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            {isPublished ? (
                              <button
                                onClick={() => navigate(`/blog/${topic.slug}/`)}
                                className="px-3 py-1.5 bg-[#351A76] hover:bg-[#22214F] text-white rounded-lg text-xs font-semibold transition"
                              >
                                Read
                              </button>
                            ) : (
                              <a
                                href={waTopic.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#FF3154] hover:bg-[#E02646] text-white rounded-lg text-xs font-semibold transition"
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
        <div className="mt-12 bg-gradient-to-r from-[#22214F] to-[#351A76] rounded-3xl p-8 sm:p-10 text-white shadow-lg border border-[#B8A0FF]/30 flex flex-col md:flex-row items-center justify-between gap-6">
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
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FF3154] hover:bg-[#E02646] text-white font-semibold rounded-xl text-sm transition shadow-md active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              WhatsApp Consultation
            </a>
            <button
              onClick={() => onOpenModal('Leave & License Agreement', 'Mumbai / Thane / Palghar')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#24243A] hover:bg-[#F3E8F8] font-semibold rounded-xl text-sm transition"
            >
              Book Callback
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
