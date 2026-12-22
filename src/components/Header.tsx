import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { STUDIO_INFO } from '../data';
import { Menu, X } from 'lucide-react';
import { getResponsiveSrcSets, logoImage } from '../assets/media';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const logoSources = getResponsiveSrcSets(logoImage);

  const LogoPicture = () => (
    <picture className="block h-full w-full">
      <source type="image/avif" srcSet={logoSources.avif} />
      <source type="image/webp" srcSet={logoSources.webp} />
      <img
        src={logoImage.fallback}
        alt="Harrogate Violin Studio Logo"
        className="h-full w-auto object-contain"
        referrerPolicy="no-referrer"
        width="71"
        height="48"
        loading="eager"
        decoding="async"
        fetchPriority="high"
      />
    </picture>
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check immediately
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const isTransparent = !isScrolled;

  const navItems: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Teaching', page: 'teaching' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Contact', page: 'contact' },
    { label: 'FAQ', page: 'faq' },
  ];

  const navHref = (page: Page) => (page === 'home' ? '/' : `/${page}/`);

  const handleNavClick = (page: Page) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Let the browser open links normally (new tab, copy link), but keep SPA navigation for plain clicks
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setCurrentPage(page);
    window.history.pushState({}, '', navHref(page));
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out ${
        isTransparent
          ? 'bg-transparent text-white border-b border-transparent'
          : 'bg-white/95 backdrop-blur-md text-wood-dark border-b border-wood-border shadow-sm'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo / Brand */}
            <div className="flex items-center">
              <a
                href={navHref('home')}
                onClick={handleNavClick('home')}
                className={`flex items-center space-x-3 group text-left focus:outline-none`}
                id="header-logo-btn"
              >
                <div className="h-12 flex items-center justify-center transition-all group-hover:scale-105">
                  <LogoPicture />
                </div>
                <div>
                  <span className={`block font-serif font-bold text-lg sm:text-xl leading-tight tracking-tight transition-colors ${
                    isTransparent
                      ? 'text-white group-hover:text-white/80'
                      : 'text-wood-dark group-hover:text-wood-sand'
                  }`}>
                    Harrogate Violin Studio
                  </span>
                  <span className={`block font-mono text-[9px] uppercase tracking-widest transition-colors ${
                    isTransparent ? 'text-white/70' : 'text-wood-muted'
                  }`}>
                    Katherine Rosin
                  </span>
                </div>
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navItems.map((item) => {
                const isActive = currentPage === item.page;
                return (
                  <a
                    key={item.page}
                    id={`nav-${item.page}-desktop`}
                    href={navHref(item.page)}
                    onClick={handleNavClick(item.page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-4 py-2 font-mono text-xs uppercase tracking-wider font-semibold transition-all ${
                      isTransparent
                        ? isActive
                          ? 'text-white border-b-2 border-white rounded-none pb-1'
                          : 'text-white/80 hover:text-white hover:bg-white/10 rounded-md'
                        : isActive
                          ? 'text-wood-sand border-b-2 border-wood-sand rounded-none pb-1'
                          : 'text-wood-muted hover:text-wood-sand hover:bg-wood-beige/40 rounded-md'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className={`ml-4 px-4 py-2 border rounded-sm font-mono text-[10px] font-bold uppercase tracking-widest transition-all ${
                  isTransparent
                    ? 'border-white/30 hover:bg-white hover:border-white text-white hover:text-wood-dark'
                    : 'border-wood-border hover:bg-wood-sand hover:border-wood-sand text-wood-muted hover:text-white'
                }`}
              >
                Email Katherine
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-md transition-all focus:outline-none ${
                  isTransparent
                    ? 'text-white/80 hover:text-white hover:bg-white/10'
                    : 'text-wood-muted hover:text-wood-dark hover:bg-wood-beige/40'
                }`}
                aria-label="Toggle navigation menu"
                id="mobile-menu-toggle-btn"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Slide-out */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex justify-end" id="mobile-navigation-drawer">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          ></div>

          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white pt-5 pb-4 border-l border-wood-border">
            <div className="absolute top-0 left-0 -ml-12 pt-2">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="mr-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                id="drawer-close-btn"
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>

            <div className="flex-shrink-0 flex items-center px-6">
              <div className="flex items-center space-x-2">
                <div className="h-10 flex items-center justify-center">
                  <LogoPicture />
                </div>
                <span className="font-serif font-bold text-wood-dark text-base leading-tight">
                  Harrogate Violin Studio
                </span>
              </div>
            </div>

            <div className="mt-8 flex-1 h-0 overflow-y-auto px-4">
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.page}
                    id={`nav-${item.page}-mobile`}
                    href={navHref(item.page)}
                    onClick={handleNavClick(item.page)}
                    aria-current={currentPage === item.page ? 'page' : undefined}
                    className={`w-full text-left px-4 py-3 rounded-md font-mono text-xs uppercase tracking-wider font-semibold transition-all flex items-center justify-between ${
                      currentPage === item.page
                        ? 'bg-wood-sand text-white'
                        : 'text-wood-muted hover:text-wood-sand hover:bg-wood-beige/40'
                    }`}
                  >
                    <span>{item.label}</span>
                    {currentPage === item.page && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </a>
                ))}
              </nav>

              <div className="mt-8 pt-6 border-t border-wood-border text-xs text-wood-muted font-mono space-y-2 px-4">
                <p className="font-bold text-wood-dark">Katherine Rosin</p>
                <a href={`mailto:${STUDIO_INFO.email}`} className="block text-wood-sand hover:underline">
                  {STUDIO_INFO.email}
                </a>
                <p className="block">{STUDIO_INFO.phoneDisplay}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};