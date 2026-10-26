/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppFloating } from './components/WhatsAppFloating';
import { EnquiryModal } from './components/EnquiryModal';
import { SEOManager } from './components/SEOManager';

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
import { getPublishedArticleBySlug } from './data/articles';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      return path || '/';
    }
    return '/';
  });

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
    let normalized = path;
    if (!normalized.startsWith('/')) normalized = `/${normalized}`;
    
    // Update browser history
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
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

  // Normalize path for matching (strip trailing slash if length > 1)
  const cleanPath = currentPath.endsWith('/') && currentPath.length > 1
    ? currentPath.slice(0, -1)
    : currentPath;

  // Match routes
  let pageComponent = <NotFoundPage navigate={navigate} />;

  if (cleanPath === '' || cleanPath === '/') {
    pageComponent = <HomePage navigate={navigate} lang={lang} onOpenModal={handleOpenModal} />;
  } else if (cleanPath === '/about') {
    pageComponent = <AboutPage navigate={navigate} onOpenModal={handleOpenModal} />;
  } else if (cleanPath === '/service-areas') {
    pageComponent = <ServiceAreasPage navigate={navigate} onOpenModal={handleOpenModal} />;
  } else if (cleanPath === '/keywords') {
    pageComponent = <KeywordDirectoryPage navigate={navigate} onOpenModal={handleOpenModal} />;
  } else if (cleanPath === '/contact') {
    pageComponent = <ContactPage />;
  } else if (cleanPath === '/faqs') {
    pageComponent = <FaqPage navigate={navigate} onOpenModal={handleOpenModal} />;
  } else if (cleanPath === '/privacy-policy') {
    pageComponent = <PrivacyPolicyPage />;
  } else if (cleanPath === '/terms-and-conditions') {
    pageComponent = <TermsPage />;
  } else if (cleanPath === '/disclaimer') {
    pageComponent = <DisclaimerPage />;
  } else if (cleanPath === '/blog') {
    pageComponent = <BlogListing navigate={navigate} onOpenModal={handleOpenModal} />;
  } else if (cleanPath.startsWith('/blog/category/')) {
    const cat = cleanPath.replace('/blog/category/', '');
    pageComponent = <BlogListing navigate={navigate} selectedCategoryKey={cat} onOpenModal={handleOpenModal} />;
  } else if (cleanPath.startsWith('/blog/')) {
    const articleSlug = cleanPath.replace('/blog/', '');
    const article = getPublishedArticleBySlug(articleSlug);
    if (article) {
      pageComponent = <BlogArticleView article={article} navigate={navigate} onOpenModal={handleOpenModal} />;
    } else {
      pageComponent = <NotFoundPage navigate={navigate} />;
    }
  } else if (cleanPath.startsWith('/locations/')) {
    const slug = cleanPath.replace('/locations/', '');
    pageComponent = <LocationLandingPage slug={slug} navigate={navigate} onOpenModal={handleOpenModal} />;
  } else {
    // Check service pages
    const serviceSlugs = [
      'leave-and-license-agreement',
      'online-rent-agreement',
      'residential-rent-agreement',
      'commercial-rent-agreement',
      'stamp-duty-registration-fees',
      'e-registration-assistance',
      'biometric-assistance',
      'agreement-renewal'
    ];
    const matchSlug = serviceSlugs.find(s => cleanPath === `/${s}`);
    if (matchSlug) {
      pageComponent = <ServiceDetailPage slug={matchSlug} navigate={navigate} onOpenModal={handleOpenModal} />;
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#24243A] font-sans selection:bg-[#FF3154] selection:text-white">
      <SEOManager currentPath={currentPath} />

      <Header
        currentPath={currentPath}
        navigate={navigate}
        lang={lang}
        setLang={setLang}
        onOpenModal={handleOpenModal}
      />

      <main className="flex-1">
        {pageComponent}
      </main>

      <Footer navigate={navigate} />

      <WhatsAppFloating
        currentPath={currentPath}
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
