import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SERVICES } from '../../data/siteData';
import { useRouter } from '../../context/RouterContext';
import { IndustrialImage } from '../ui/IndustrialImage';
import { ServiceTechnicalDiagram } from '../ui/TechnicalGraphics';

// Radial positions (in % of a 1000x700 desktop radial stage) carefully arranged
// in two balanced curved arcs on left & right around the central lifting aperture
const RADIAL_POSITIONS: {
  x: number; // % left
  y: number; // % top
  align: 'left' | 'right';
  svgStartX: number; // in 1000x700 coords
  svgStartY: number;
  svgCtrlX: number;
  svgCtrlY: number;
}[] = [
  { x: 2, y: 10, align: 'left', svgStartX: 258, svgStartY: 96, svgCtrlX: 355, svgCtrlY: 130 },
  { x: 0, y: 34, align: 'left', svgStartX: 238, svgStartY: 264, svgCtrlX: 330, svgCtrlY: 280 },
  { x: 0, y: 58, align: 'left', svgStartX: 238, svgStartY: 432, svgCtrlX: 330, svgCtrlY: 420 },
  { x: 2, y: 82, align: 'left', svgStartX: 258, svgStartY: 600, svgCtrlX: 355, svgCtrlY: 568 },
  { x: 74, y: 10, align: 'right', svgStartX: 742, svgStartY: 96, svgCtrlX: 645, svgCtrlY: 130 },
  { x: 76, y: 34, align: 'right', svgStartX: 762, svgStartY: 264, svgCtrlX: 670, svgCtrlY: 280 },
  { x: 76, y: 58, align: 'right', svgStartX: 762, svgStartY: 432, svgCtrlX: 670, svgCtrlY: 420 },
  { x: 74, y: 82, align: 'right', svgStartX: 742, svgStartY: 600, svgCtrlX: 645, svgCtrlY: 568 },
];

export const ServiceUniverse: React.FC = () => {
  const { navigate } = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SERVICES.length);
  };

  return (
    <section
      id="service-universe"
      className="relative bg-[#F1EEF0] bg-engineering-grid-light py-20 lg:py-28 border-y border-[#5B3758]/10 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs tracking-wider text-[#B64C6D]">
              04. Service Universe — Explore What We Lift
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-[#5B3758]">
              Eight lifting disciplines, engineered around your load.
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-[#29242A]/70 tabular-nums">
              Selected {activeService.number} / 08
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous lifting service"
                className="w-10 h-10 border border-[#5B3758]/25 bg-[#FFF9F5] text-[#5B3758] hover:bg-[#5B3758] hover:text-[#FFF9F5] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next lifting service"
                className="w-10 h-10 border border-[#5B3758]/25 bg-[#FFF9F5] text-[#5B3758] hover:bg-[#5B3758] hover:text-[#FFF9F5] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* DESKTOP RADIAL SERVICE DISCOVERY SYSTEM (lg+) */}
        <div className="hidden lg:block">
          <div className="relative w-full h-[700px] max-w-[1260px] mx-auto">
            {/* Precision Engineering SVG Orbital Rings & Curved Connectors */}
            <svg
              viewBox="0 0 1000 700"
              fill="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {/* Outer & Inner Structural Compass Rings */}
              <circle cx="500" cy="350" r="244" stroke="#5B3758" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="500" cy="350" r="218" stroke="#94C9A4" strokeOpacity="0.6" strokeWidth="1.25" />

              {/* Vertical crane suspension axis through center */}
              <line x1="500" y1="18" x2="500" y2="118" stroke="#5B3758" strokeWidth="1.5" strokeDasharray="3 4" />
              <line x1="500" y1="582" x2="500" y2="682" stroke="#5B3758" strokeOpacity="0.3" strokeWidth="1" />

              {/* Top Mechanical Hook & Sheave Assembly */}
              <rect x="484" y="88" width="32" height="18" fill="#5B3758" stroke="#94C9A4" strokeWidth="1.2" />
              <circle cx="500" cy="97" r="4" fill="#F46A83" />
              <path d="M500 106 V118 C500 124 509 125 509 119" stroke="#F46A83" strokeWidth="2" strokeLinecap="round" />

              {/* Curved Connecting Lines from all 8 Radial Nodes to Central Aperture */}
              {SERVICES.map((service, idx) => {
                const pos = RADIAL_POSITIONS[idx];
                const isSelected = idx === activeIndex;
                const targetX = pos.align === 'left' ? 302 : 698;
                const targetY = 350 + (idx % 4 - 1.5) * 58;
                return (
                  <g key={service.id}>
                    <path
                      d={`M ${pos.svgStartX} ${pos.svgStartY} Q ${pos.svgCtrlX} ${pos.svgCtrlY}, ${targetX} ${targetY}`}
                      stroke={isSelected ? '#B64C6D' : '#5B3758'}
                      strokeOpacity={isSelected ? 0.95 : 0.2}
                      strokeWidth={isSelected ? 2 : 1}
                      strokeDasharray={isSelected ? undefined : '3 4'}
                    />
                    <circle
                      cx={targetX}
                      cy={targetY}
                      r={isSelected ? 5 : 2.5}
                      fill={isSelected ? '#F46A83' : '#94C9A4'}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Central Mechanical Lifting Aperture Viewport */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[396px] h-[396px] rounded-full bg-[#5B3758] p-3 border-2 border-[#94C9A4]/75 shadow-xl shadow-[#5B3758]/15 flex items-center justify-center">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-[#2F1A2E]">
                <IndustrialImage
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  className="w-full h-full"
                  imgClassName={`object-cover ${activeService.imagePosition} scale-[1.03]`}
                  overlay="scrim-bottom"
                  loading="eager"
                />
                {/* Editorial Readout Overlay Inside Central Hub */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2F1A2E]/95 via-[#2F1A2E]/45 to-transparent flex flex-col justify-end p-8 text-center">
                  <span className="font-mono text-xs tracking-wider text-[#94C9A4] mb-1.5 tabular-nums">
                    Service {activeService.number} of 08
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#FFF9F5] leading-snug mb-2">
                    {activeService.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#FFF9F5]/85 mb-4 line-clamp-3">
                    {activeService.summary}
                  </p>
                  <div className="flex items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigate(`/services/${activeService.slug}`)}
                      className="px-3.5 py-2 bg-[#FFF9F5] text-[#5B3758] hover:bg-[#EAF3EB] font-display font-semibold text-xs transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Service Details
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/request-a-quote', { preselectService: activeService.title })
                      }
                      className="px-3.5 py-2 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-xs transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Plan Your Lift
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 8 Numbered Radial Service Nodes */}
            {SERVICES.map((service, idx) => {
              const pos = RADIAL_POSITIONS[idx];
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  className={`absolute w-[24%] text-left p-4 transition-all duration-200 border cursor-pointer group ${
                    isSelected
                      ? 'bg-[#5B3758] text-[#FFF9F5] border-[#B64C6D] shadow-lg shadow-[#5B3758]/15 -translate-y-0.5'
                      : 'bg-[#FFF9F5] text-[#29242A] border-[#5B3758]/15 hover:border-[#B64C6D]/60 hover:bg-white'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#94C9A4]' : 'text-[#B64C6D]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-[2px] w-7 transition-colors ${
                        isSelected ? 'bg-[#F46A83]' : 'bg-[#5B3758]/15 group-hover:bg-[#94C9A4]'
                      }`}
                    />
                  </div>
                  <div className="font-display text-sm font-semibold leading-snug">
                    {service.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Lower Editorial Technical Bar Linked to Active Radial Service */}
          <div className="mt-10 bg-[#FFF9F5] border border-[#5B3758]/15 p-6 lg:p-8 grid grid-cols-12 gap-8 items-center">
            <div className="col-span-4 border-r border-[#5B3758]/12 pr-6">
              <p className="font-mono text-[11px] text-[#B64C6D] mb-2">
                Technical Lift Geometry · {activeService.number}
              </p>
              <ServiceTechnicalDiagram type={activeService.graphicType} className="w-full h-32" />
            </div>
            <div className="col-span-5 space-y-2.5">
              <h3 className="font-display text-lg font-semibold text-[#5B3758]">
                {activeService.title}
              </h3>
              <p className="text-sm text-[#29242A]/80 leading-relaxed">
                {activeService.heroIntro}
              </p>
            </div>
            <div className="col-span-3 flex flex-col gap-2.5 items-stretch">
              <button
                type="button"
                onClick={() => navigate(`/services/${activeService.slug}`)}
                className="px-4 py-3 bg-[#5B3758] hover:bg-[#432641] text-[#FFF9F5] font-display font-medium text-xs inline-flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>Open Full Service Page</span>
                <ArrowRight className="w-4 h-4 text-[#94C9A4]" />
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate('/request-a-quote', { preselectService: activeService.title })
                }
                className="px-4 py-3 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-xs inline-flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>Enquire About Service {activeService.number}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET ACCESSIBLE VERTICAL INTERACTIVE SELECTOR (< lg) */}
        <div className="lg:hidden space-y-6">
          {/* Active Service Spotlight Card */}
          <div className="bg-[#5B3758] text-[#FFF9F5] border border-[#94C9A4]/35 overflow-hidden">
            <div className="aspect-[16/10] w-full">
              <IndustrialImage
                key={activeService.id}
                src={activeService.image}
                alt={activeService.imageAlt}
                className="w-full h-full"
                imgClassName={`object-cover ${activeService.imagePosition}`}
                overlay="scrim-bottom"
              />
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-[#94C9A4] tabular-nums">
                <span>Service {activeService.number} / 08</span>
                <span>{activeService.shortTitle}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold leading-tight">
                {activeService.title}
              </h3>
              <p className="text-sm text-[#FFF9F5]/85 leading-relaxed">
                {activeService.summary}
              </p>
              <div className="bg-[#432641] p-3 border border-[#94C9A4]/20">
                <ServiceTechnicalDiagram type={activeService.graphicType} dark className="w-full h-28" />
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    navigate('/request-a-quote', { preselectService: activeService.title })
                  }
                  className="flex-1 px-4 py-3 bg-[#F46A83] text-[#29242A] font-display font-semibold text-xs text-center whitespace-nowrap"
                >
                  Plan Your Lift
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/services/${activeService.slug}`)}
                  className="flex-1 px-4 py-3 border border-[#FFF9F5]/30 text-[#FFF9F5] font-display font-medium text-xs text-center whitespace-nowrap"
                >
                  Full Service Details
                </button>
              </div>
            </div>
          </div>

          {/* Vertical Selector List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="tablist" aria-label="Crane Rental Services">
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center justify-between gap-3 p-4 text-left border transition-colors min-h-[56px] ${
                    isSelected
                      ? 'bg-[#5B3758] text-[#FFF9F5] border-[#B64C6D]'
                      : 'bg-[#FFF9F5] text-[#29242A] border-[#5B3758]/15'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#94C9A4]' : 'text-[#B64C6D]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span className="font-display text-sm font-semibold leading-snug">
                      {service.shortTitle}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-[#F46A83]' : 'text-[#5B3758]/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
