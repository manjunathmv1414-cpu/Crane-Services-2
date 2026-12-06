import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO, PRIMARY_NAV } from '../../data/siteData';
import { useRouter } from '../../context/RouterContext';
import { BrandMonogram } from '../ui/TechnicalGraphics';

export const Navbar: React.FC = () => {
  const { pathname, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-[#5B3758] text-[#FFF9F5] border-b transition-all duration-200 ${
        scrolled
          ? 'border-[#94C9A4]/25 py-2.5 shadow-md shadow-[#29242A]/15'
          : 'border-[#FFF9F5]/10 py-4'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-3 text-left group shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F46A83]"
          aria-label="Strata Heavy Lift Home"
        >
          <BrandMonogram className={`transition-transform duration-200 ${scrolled ? 'w-6 h-6' : 'w-7 h-7'}`} />
          <span className="font-display font-semibold tracking-tight text-base sm:text-lg text-[#FFF9F5] whitespace-nowrap">
            STRATA HEAVY LIFT
          </span>
        </button>

        {/* Zone 2: Central Editorial Navigation */}
        <nav className="hidden xl:flex items-center gap-6" aria-label="Main Navigation">
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                className={`relative py-1.5 text-[13.5px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active ? 'text-[#FFF9F5]' : 'text-[#FFF9F5]/80 hover:text-[#FFF9F5]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#94C9A4] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Compact Contact + Primary Coral Rose Enquiry CTA */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <a
            href={COMPANY_INFO.phoneHref}
            className="hidden lg:inline-flex items-center gap-1.5 font-mono text-xs text-[#F9ADA0] hover:text-[#FFF9F5] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#94C9A4]" aria-hidden="true" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => navigate('/request-a-quote')}
            className="px-4 py-2.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-xs tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request a Quote
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex xl:hidden items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/request-a-quote')}
            className="md:hidden px-3 py-2 bg-[#F46A83] text-[#29242A] font-display font-semibold text-xs whitespace-nowrap shrink-0"
          >
            Enquire
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 text-[#FFF9F5] border border-[#FFF9F5]/20 hover:border-[#94C9A4] transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#432641] border-t border-[#94C9A4]/20 px-6 py-6">
          <nav className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6" aria-label="Mobile Navigation">
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.path);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`text-left px-3 py-2.5 text-sm font-medium border transition-colors ${
                    active
                      ? 'border-[#94C9A4] bg-[#5B3758] text-[#FFF9F5]'
                      : 'border-[#FFF9F5]/10 text-[#FFF9F5]/85 hover:border-[#F9ADA0]/40'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="pt-4 border-t border-[#FFF9F5]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-mono text-sm text-[#F9ADA0] tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#94C9A4]" aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => navigate('/request-a-quote')}
              className="px-5 py-3 bg-[#F46A83] text-[#29242A] font-display font-semibold text-sm text-center"
            >
              Discuss Your Project
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
