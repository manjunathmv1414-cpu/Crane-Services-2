import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, INDUSTRIES, SERVICES } from '../../data/siteData';
import { useRouter } from '../../context/RouterContext';
import { BrandMonogram } from '../ui/TechnicalGraphics';

export const Footer: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <footer className="relative bg-[#5B3758] text-[#FFF9F5] overflow-hidden border-t border-[#94C9A4]/25">
      {/* Subtle Architectural Structural Line Graphics */}
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line x1="0" y1="88" x2="1440" y2="88" stroke="#94C9A4" strokeWidth="0.75" />
        <line x1="960" y1="0" x2="1240" y2="420" stroke="#F9ADA0" strokeWidth="0.75" />
        <line x1="1120" y1="0" x2="1400" y2="420" stroke="#94C9A4" strokeWidth="0.75" strokeDasharray="4 6" />
      </svg>

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10 pt-16 pb-12">
        {/* Top Editorial Brand Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#FFF9F5]/15">
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-3 text-left"
            >
              <BrandMonogram className="w-8 h-8" />
              <span className="font-display font-semibold text-xl tracking-tight text-[#FFF9F5]">
                STRATA HEAVY LIFT
              </span>
            </button>
            <p className="text-sm leading-relaxed text-[#FFF9F5]/80 max-w-sm">
              Professional crane rental services and heavy lifting solutions for construction,
              infrastructure development, industrial machinery movement, equipment relocation, and
              factory operations.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-[#94C9A4]">
              <button
                type="button"
                onClick={() => navigate('/request-a-quote')}
                className="inline-flex items-center gap-1.5 text-[#F46A83] hover:text-[#F9ADA0] transition-colors font-display font-semibold text-sm cursor-pointer"
              >
                <span>Start a Project Enquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-xs tracking-wider text-[#94C9A4]">Navigation</h2>
            <ul className="space-y-2.5 text-sm text-[#FFF9F5]/80">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Work Process', path: '/process' },
                { label: 'Equipment', path: '/equipment' },
                { label: 'Projects', path: '/projects' },
                { label: 'Insights', path: '/insights' },
                { label: 'FAQs', path: '/faq' },
                { label: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    onClick={() => navigate(link.path)}
                    className="hover:text-[#F9ADA0] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Crane Rental Services */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs tracking-wider text-[#94C9A4]">Crane Rental Services</h2>
            <ul className="space-y-2.5 text-sm text-[#FFF9F5]/80">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${service.slug}`)}
                    className="text-left hover:text-[#F9ADA0] transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries & Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h2 className="font-mono text-xs tracking-wider text-[#94C9A4]">Industries Served</h2>
              <ul className="space-y-2 text-sm text-[#FFF9F5]/80">
                {INDUSTRIES.map((industry) => (
                  <li key={industry.slug}>
                    <button
                      type="button"
                      onClick={() => navigate(`/industries/${industry.slug}`)}
                      className="text-left hover:text-[#F9ADA0] transition-colors cursor-pointer"
                    >
                      {industry.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[#FFF9F5]/15 space-y-3 text-sm">
              <h2 className="font-mono text-xs tracking-wider text-[#94C9A4]">Direct Contact</h2>
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-2.5 text-[#FFF9F5] hover:text-[#F46A83] transition-colors font-mono text-xs tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#94C9A4] shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 text-[#FFF9F5]/85 hover:text-[#F9ADA0] transition-colors text-xs"
              >
                <Mail className="w-4 h-4 text-[#94C9A4] shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-[#FFF9F5]/75 text-xs leading-relaxed">
                <MapPin className="w-4 h-4 text-[#94C9A4] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {COMPANY_INFO.addressLine1}
                  <br />
                  {COMPANY_INFO.addressLine2}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Social Strip */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#FFF9F5]/70">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} {COMPANY_INFO.brandName}. All rights reserved.</span>
            <span aria-hidden="true" className="text-[#94C9A4]/50">·</span>
            <button
              type="button"
              onClick={() => navigate('/privacy-policy')}
              className="hover:text-[#FFF9F5] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-[#94C9A4]/50">·</span>
            <button
              type="button"
              onClick={() => navigate('/terms-and-conditions')}
              className="hover:text-[#FFF9F5] transition-colors cursor-pointer"
            >
              Terms and Conditions
            </button>
          </div>
          <div className="flex items-center gap-5 font-mono text-[11px] text-[#F9ADA0]">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="hover:text-[#FFF9F5] transition-colors cursor-pointer"
            >
              LinkedIn
            </button>
            <span aria-hidden="true" className="text-[#FFF9F5]/30">/</span>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="hover:text-[#FFF9F5] transition-colors cursor-pointer"
            >
              Instagram
            </button>
            <span aria-hidden="true" className="text-[#FFF9F5]/30">/</span>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="hover:text-[#FFF9F5] transition-colors cursor-pointer"
            >
              YouTube
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
