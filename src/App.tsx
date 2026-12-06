/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppFloating } from './components/WhatsAppFloating';
import { EnquiryModal } from './components/EnquiryModal';
import { getRouteSEO, SEOManager } from './components/SEOManager';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServiceAreasPage } from './pages/ServiceAreasPage';
import { LocationLandingPage } from './pages/LocationLandingPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { KeywordDirectoryPage } from './pages/KeywordDirectoryPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { BlogListing } from './components/BlogListing';
import { BlogArticleView } from './components/BlogArticleView';
import { matchRoute } from './routes';

export default function App({ initialPath = '/' }: { initialPath?: string }) {
  const [currentPath, setCurrentPath] = useState(initialPath);

  const [lang, setLang] = useState<'en' | 'mr' | 'hi'>('en');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState('Leave & License Agreement');
  const [modalLocation, setModalLocation] = useState('Mumbai / Thane / Palghar');
  const [modalNotes, setModalNotes] = useState('');

  // Handle browser popstate (back / forward)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    const url = new URL(path, window.location.origin);
    const normalized = matchRoute(url.pathname)?.path ?? url.pathname;
    const target = `${normalized}${url.search}${url.hash}`;
    
    // Update browser history
    if (target !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenModal = (service?: string, location?: string, notes?: string) => {
    if (service) setModalService(service);
    if (location) setModalLocation(location);
    if (notes) setModalNotes(notes);
    setModalOpen(true);
  };

  const route = matchRoute(currentPath);
  const seo = getRouteSEO(route);

  // Match routes
  let pageComponent = <NotFoundPage navigate={navigate} />;

  if (route?.kind === 'home') {
    pageComponent = <HomePage navigate={navigate} lang={lang} onOpenModal={handleOpenModal} />;
  } else if (route?.kind === 'about') {
    pageComponent = <AboutPage navigate={navigate} onOpenModal={handleOpenModal} />;
  } else if (route?.kind === 'service-areas') {
    pageComponent = <ServiceAreasPage navigate={navigate} onOpenModal={handleOpenModal} />;
  } else if (route?.kind === 'keywords') {
    pageComponent = <KeywordDirectoryPage navigate={navigate} onOpenModal={handleOpenModal} />;
  } else if (route?.kind === 'contact') {
    pageComponent = <ContactPage />;
  } else if (route?.kind === 'faqs') {
    pageComponent = <FaqPage navigate={navigate} onOpenModal={handleOpenModal} />;
  } else if (route?.kind === 'privacy') {
    pageComponent = <PrivacyPolicyPage />;
  } else if (route?.kind === 'terms') {
    pageComponent = <TermsPage />;
  } else if (route?.kind === 'disclaimer') {
    pageComponent = <DisclaimerPage />;
  } else if (route?.kind === 'blog' || route?.kind === 'category') {
    pageComponent = <BlogListing navigate={navigate} selectedCategoryKey={route.kind === 'category' ? route.category.key : undefined} onOpenModal={handleOpenModal} />;
  } else if (route?.kind === 'article') {
    pageComponent = <BlogArticleView article={route.article} navigate={navigate} onOpenModal={handleOpenModal} />;
  } else if (route?.kind === 'location') {
    pageComponent = <LocationLandingPage slug={route.location.slug} navigate={navigate} onOpenModal={handleOpenModal} />;
  } else if (route?.kind === 'service') {
    pageComponent = <ServiceDetailPage slug={route.service.slug} navigate={navigate} onOpenModal={handleOpenModal} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#24243A] font-sans selection:bg-[#FF3154] selection:text-white">
      <SEOManager route={route} />

      <Header
        currentPath={route?.path ?? '/404.html'}
        navigate={navigate}
        lang={lang}
        setLang={setLang}
        onOpenModal={handleOpenModal}
      />

      <main className="flex-1">
        {route && seo.breadcrumbs && seo.breadcrumbs.length > 1 && (
          <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 py-2 text-xs text-[#6B6B80] sm:px-6">
            <ol className="flex flex-wrap items-center gap-2">
              {seo.breadcrumbs.map((crumb, index, trail) => (
                <li key={crumb.url} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {index === trail.length - 1 ? <span aria-current="page">{crumb.name}</span> : (
                    <a href={crumb.url} className="underline underline-offset-2" onClick={event => {
                      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      navigate(crumb.url);
                    }}>{crumb.name}</a>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {pageComponent}
      </main>

      <Footer navigate={navigate} />

      <WhatsAppFloating
        currentPath={route?.path ?? '/404.html'}
        onOpenModal={handleOpenModal}
      />

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService={modalService}
        defaultLocation={modalLocation}
        prefilledNotes={modalNotes}
      />
    </div>
  );
}
