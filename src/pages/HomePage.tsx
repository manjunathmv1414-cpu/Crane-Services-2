import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import {
  HOMEPAGE_FAQS,
  IMAGES,
  INDUSTRIES,
  METHODOLOGY_STAGES,
  PROJECT_STORIES,
  VALUE_PROPOSITIONS,
} from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { IndustrialImage } from '../components/ui/IndustrialImage';
import { HeroBoomOverlay, MethodologyStageDiagram } from '../components/ui/TechnicalGraphics';
import { ServiceUniverse } from '../components/sections/ServiceUniverse';
import { CraneAnatomy } from '../components/sections/CraneAnatomy';
import { EquipmentShowcase } from '../components/sections/EquipmentShowcase';
import { ProjectRequirementStudio } from '../components/sections/ProjectRequirementStudio';

export const HomePage: React.FC = () => {
  const { navigate } = useRouter();
  const [heroScrollOffset, setHeroScrollOffset] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const onScroll = () => {
      const y = Math.min(window.scrollY, 700);
      setHeroScrollOffset(y * 0.08);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="w-full overflow-x-clip">
      {/* =====================================================================
          SECTION 02 – HERO: LIFTING BEYOND EXPECTATIONS
      ===================================================================== */}
      <section className="relative bg-[#5B3758] text-[#FFF9F5] min-h-[calc(100vh-72px)] flex items-stretch overflow-hidden">
        <HeroBoomOverlay />

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Editorial Typographic Panel */}
          <div className="lg:col-span-6 relative z-10 flex flex-col justify-between px-6 sm:px-10 lg:px-14 xl:px-20 py-14 lg:py-20 bg-[#5B3758] bg-engineering-grid-dark">
            <div className="space-y-8 my-auto max-w-xl">
              {/* Editorial Label */}
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#94C9A4]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.16em] text-[#94C9A4] uppercase">
                  Engineered Lifting Solutions
                </span>
              </div>

              {/* Oversized Architectural Headline */}
              <h1 className="font-display font-bold tracking-tight text-[#FFF9F5] text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[0.98]">
                WE MOVE
                <br />
                WHAT MATTERS.
              </h1>

              {/* Supporting Copy */}
              <p className="text-base sm:text-lg text-[#FFF9F5]/85 leading-relaxed max-w-lg">
                Professional crane rental and heavy lifting solutions for construction, industrial
                machinery, infrastructure, and complex equipment movement.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/request-a-quote')}
                  className="px-6 py-4 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/', { hash: 'service-universe' })}
                  className="px-6 py-4 border border-[#FFF9F5]/35 hover:border-[#94C9A4] text-[#FFF9F5] font-display font-medium text-sm inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Our Services</span>
                </button>
              </div>
            </div>

            {/* Bottom Animated Lifting-Position Indicator Strip */}
            <div className="pt-12 mt-10 border-t border-[#FFF9F5]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="block font-mono text-[11px] text-[#F9ADA0]">
                  Load Axis · Vertical &amp; Slew Control
                </span>
                <div className="relative w-48 h-[3px] bg-[#FFF9F5]/15 overflow-hidden" aria-hidden="true">
                  <div className="animate-indicator-glide w-16 h-full bg-[#94C9A4]" />
                </div>
              </div>
              <div className="font-mono text-[11px] text-[#FFF9F5]/75 flex items-center gap-3">
                <span>Construction</span>
                <span className="text-[#94C9A4]" aria-hidden="true">/</span>
                <span>Industrial</span>
                <span className="text-[#94C9A4]" aria-hidden="true">/</span>
                <span>Infrastructure</span>
              </div>
            </div>
          </div>

          {/* Right Full-Bleed Industrial Crane Photography Panel */}
          <div className="lg:col-span-6 relative min-h-[420px] lg:min-h-full bg-[#2F1A2E] overflow-hidden">
            {/* Subtle Geometric Blush Accent Corner Frame */}
            <div
              className="pointer-events-none absolute top-0 left-0 w-24 h-24 border-r border-b border-[#F9ADA0]/45 bg-[#5B3758]/35 z-10 hidden lg:block"
              aria-hidden="true"
            />
            <div
              className="w-full h-full will-change-transform"
              style={{ transform: `translateY(${heroScrollOffset}px) scale(1.04)` }}
            >
              <IndustrialImage
                src={IMAGES.heroLift}
                alt="Large all-terrain mobile crane extending its boom to hoist a massive structural steel truss at dusk"
                className="w-full h-full"
                imgClassName="object-cover object-center"
                overlay="blush"
                loading="eager"
              />
            </div>

            {/* Subtle Architectural Caption Strip */}
            <div className="absolute bottom-6 right-6 z-20 bg-[#29242A]/85 border border-[#94C9A4]/35 px-4 py-3 text-right max-w-xs">
              <span className="block font-mono text-[10px] tracking-wider text-[#94C9A4] uppercase">
                Heavy Structural Hoisting
              </span>
              <span className="block text-xs text-[#FFF9F5]/90 mt-0.5">
                Coordinated crane rental for building, plant, and civil lift scopes
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 – THE SCALE OF OUR WORK
      ===================================================================== */}
      <section className="bg-[#FFF9F5] text-[#29242A] py-20 lg:py-28">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
          {/* Typographic Lead */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-20">
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-xs tracking-wider text-[#B64C6D]">
                03. The Scale of Our Work
              </p>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight leading-[1.06] text-[#5B3758]">
                Every project has a different weight to carry.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[#5B3758] hover:bg-[#432641] text-[#FFF9F5] font-display font-medium text-sm transition-colors cursor-pointer"
              >
                <span>Explore Our Capabilities</span>
                <ArrowRight className="w-4 h-4 text-[#94C9A4]" />
              </button>
            </div>
          </div>

          {/* Three Asymmetric Editorial Storytelling Areas */}
          <div className="space-y-16 lg:space-y-24">
            {/* Area 01: Construction */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 relative">
                <div className="aspect-[16/10] border border-[#5B3758]/15">
                  <IndustrialImage
                    src={IMAGES.steelInstall}
                    alt="Crane hoisting a long-span structural steel truss onto a multi-storey construction frame"
                    className="w-full h-full"
                    imgClassName="object-cover object-center"
                    overlay="blush"
                  />
                </div>
                <div
                  className="hidden sm:block absolute -bottom-5 -right-5 w-28 h-28 border border-[#94C9A4] pointer-events-none"
                  aria-hidden="true"
                />
              </div>
              <div className="lg:col-span-5 lg:-ml-16 relative z-10 bg-[#FFF9F5] border border-[#5B3758]/18 p-7 sm:p-10 space-y-4">
                <div className="flex items-baseline justify-between border-b border-[#5B3758]/12 pb-3">
                  <span className="font-mono text-4xl sm:text-5xl font-semibold text-[#F46A83] tabular-nums">
                    01
                  </span>
                  <span className="font-mono text-xs text-[#5B3758]/70">Building &amp; Structural</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#5B3758]">
                  Construction
                </h3>
                <p className="text-sm sm:text-base text-[#29242A]/80 leading-relaxed">
                  Lifting and positioning materials for building and structural development
                  projects—from structural steel frames and precast components to heavy mechanical
                  packages.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/services/lifting-heavy-construction-materials')}
                  className="inline-flex items-center gap-2 font-display font-semibold text-sm text-[#B64C6D] hover:text-[#5B3758] transition-colors pt-1 cursor-pointer"
                >
                  <span>Construction Lifting Support</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Area 02: Industry (Reversed Asymmetric Overlap) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 lg:-mr-16 relative z-10 order-2 lg:order-1 bg-[#5B3758] text-[#FFF9F5] p-7 sm:p-10 space-y-4">
                <div className="flex items-baseline justify-between border-b border-[#FFF9F5]/15 pb-3">
                  <span className="font-mono text-4xl sm:text-5xl font-semibold text-[#94C9A4] tabular-nums">
                    02
                  </span>
                  <span className="font-mono text-xs text-[#F9ADA0]">Factory &amp; Plant</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FFF9F5]">
                  Industry
                </h3>
                <p className="text-sm sm:text-base text-[#FFF9F5]/85 leading-relaxed">
                  Supporting machinery movement, equipment handling, and industrial operations
                  inside manufacturing bays, fabrication workshops, and heavy logistics facilities.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/services/moving-industrial-machinery')}
                  className="inline-flex items-center gap-2 font-display font-semibold text-sm text-[#F46A83] hover:text-[#F9ADA0] transition-colors pt-1 cursor-pointer"
                >
                  <span>Industrial Machinery Support</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <div className="lg:col-span-7 order-1 lg:order-2 relative">
                <div className="aspect-[16/10] border border-[#5B3758]/15">
                  <IndustrialImage
                    src={IMAGES.machineryMove}
                    alt="Rigging crew hoisting a heavy manufacturing press inside a clean high-bay factory"
                    className="w-full h-full"
                    imgClassName="object-cover"
                    overlay="none"
                  />
                </div>
              </div>
            </div>

            {/* Area 03: Infrastructure */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 relative">
                <div className="aspect-[16/10] border border-[#5B3758]/15">
                  <IndustrialImage
                    src={IMAGES.loadingYard}
                    alt="Hydraulic crane loading heavy turbine hardware onto a multi-axle heavy haul flatbed"
                    className="w-full h-full"
                    imgClassName="object-cover"
                    overlay="plum"
                  />
                </div>
              </div>
              <div className="lg:col-span-5 lg:-ml-16 relative z-10 bg-[#EAF3EB] border border-[#94C9A4]/60 p-7 sm:p-10 space-y-4">
                <div className="flex items-baseline justify-between border-b border-[#5B3758]/15 pb-3">
                  <span className="font-mono text-4xl sm:text-5xl font-semibold text-[#5B3758] tabular-nums">
                    03
                  </span>
                  <span className="font-mono text-xs text-[#B64C6D]">Civil &amp; Engineering</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#5B3758]">
                  Infrastructure
                </h3>
                <p className="text-sm sm:text-base text-[#29242A]/85 leading-relaxed">
                  Providing crane rental support for infrastructure and large-scale engineering
                  activities—coordinated closely with civil schedules, utility staging, and site
                  engineering requirements.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/services/supporting-infrastructure-projects')}
                  className="inline-flex items-center gap-2 font-display font-semibold text-sm text-[#5B3758] hover:text-[#B64C6D] transition-colors pt-1 cursor-pointer"
                >
                  <span>Infrastructure Project Support</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 – SERVICE UNIVERSE (INTERACTIVE RADIAL CENTERPIECE)
      ===================================================================== */}
      <ServiceUniverse />

      {/* =====================================================================
          SECTION 05 – INTERACTIVE CRANE ANATOMY
      ===================================================================== */}
      <CraneAnatomy />

      {/* =====================================================================
          SECTION 06 – EQUIPMENT SHOWCASE: DESIGNED FOR THE JOB
      ===================================================================== */}
      <EquipmentShowcase />

      {/* =====================================================================
          SECTION 07 – INDUSTRIES WE MOVE FORWARD (STAGGERED EDITORIAL)
      ===================================================================== */}
      <section className="bg-[#B64C6D] text-[#FFF9F5] py-20 lg:py-28">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-xs tracking-wider text-[#F9ADA0]">
                07. Industries We Move Forward
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.1] text-[#FFF9F5]">
                Supporting the industries that build the future.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() => navigate('/industries')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#FFF9F5] text-[#5B3758] hover:bg-[#EAF3EB] font-display font-semibold text-sm transition-colors cursor-pointer"
              >
                <span>View All Industries</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Staggered Non-Repetitive Editorial Composition for All 6 Industries */}
          <div className="space-y-8">
            {/* Band 1: Full-Width Architectural Feature (Industry 01) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#5B3758] border border-[#FFF9F5]/15 overflow-hidden">
              <div className="lg:col-span-7 min-h-[280px] lg:min-h-[360px]">
                <IndustrialImage
                  src={INDUSTRIES[0].image}
                  alt={INDUSTRIES[0].imageAlt}
                  className="w-full h-full"
                  overlay="blush"
                />
              </div>
              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="font-mono text-xs text-[#94C9A4] tabular-nums">
                    Sector {INDUSTRIES[0].number}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                    {INDUSTRIES[0].title}
                  </h3>
                  <p className="text-sm text-[#FFF9F5]/85 leading-relaxed">
                    {INDUSTRIES[0].summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/industries/${INDUSTRIES[0].slug}`)}
                  className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-sm text-[#F9ADA0] hover:text-[#FFF9F5] transition-colors cursor-pointer"
                >
                  <span>Explore Sector Scope</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Band 2: Vertical Strip + Wide Offset (Industries 02 & 03) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 bg-[#FFF9F5] text-[#29242A] border border-[#5B3758]/15 flex flex-col justify-between">
                <div className="aspect-[4/3]">
                  <IndustrialImage
                    src={INDUSTRIES[1].image}
                    alt={INDUSTRIES[1].imageAlt}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-7 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <span className="font-mono text-xs text-[#B64C6D] tabular-nums">
                      Sector {INDUSTRIES[1].number}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#5B3758]">
                      {INDUSTRIES[1].title}
                    </h3>
                    <p className="text-sm text-[#29242A]/80 leading-relaxed">
                      {INDUSTRIES[1].summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/industries/${INDUSTRIES[1].slug}`)}
                    className="pt-4 inline-flex items-center gap-2 font-display font-semibold text-sm text-[#5B3758] hover:text-[#B64C6D] cursor-pointer"
                  >
                    <span>Explore Infrastructure</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#432641] border border-[#94C9A4]/30 grid grid-cols-1 sm:grid-cols-12 items-stretch">
                <div className="sm:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="font-mono text-xs text-[#94C9A4] tabular-nums">
                      Sector {INDUSTRIES[2].number}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FFF9F5]">
                      {INDUSTRIES[2].title}
                    </h3>
                    <p className="text-sm text-[#FFF9F5]/80 leading-relaxed">
                      {INDUSTRIES[2].summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/industries/${INDUSTRIES[2].slug}`)}
                    className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-sm text-[#F46A83] hover:text-[#F9ADA0] cursor-pointer"
                  >
                    <span>Explore Manufacturing</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="sm:col-span-6 min-h-[260px]">
                  <IndustrialImage
                    src={INDUSTRIES[2].image}
                    alt={INDUSTRIES[2].imageAlt}
                    className="w-full h-full"
                    overlay="plum"
                  />
                </div>
              </div>
            </div>

            {/* Band 3: Editorial Ledger Strip for Industries 04, 05, 06 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 bg-[#FFF9F5] text-[#29242A] divide-y lg:divide-y-0 lg:divide-x divide-[#5B3758]/15 border border-[#5B3758]/15">
              {INDUSTRIES.slice(3, 6).map((ind) => (
                <div key={ind.id} className="p-7 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#B64C6D] tabular-nums">
                        Sector {ind.number}
                      </span>
                      <span className="w-8 h-[1px] bg-[#94C9A4]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#5B3758]">
                      {ind.title}
                    </h3>
                    <p className="text-sm text-[#29242A]/80 leading-relaxed">
                      {ind.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/industries/${ind.slug}`)}
                    className="inline-flex items-center gap-2 font-display font-semibold text-xs text-[#5B3758] hover:text-[#B64C6D] transition-colors cursor-pointer"
                  >
                    <span>View Sector Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08 – PROJECT METHODOLOGY: WINDING CRANE-CABLE PATH
      ===================================================================== */}
      <section className="bg-[#FFF9F5] py-20 lg:py-28 border-b border-[#5B3758]/10">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-xs tracking-wider text-[#B64C6D]">
                08. Project Methodology — The Art of Planning a Lift
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-[#5B3758]">
                A disciplined path from first brief to final set-down.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-[#29242A]/75 leading-relaxed">
                This four-stage framework represents our general coordination process and adapts
                according to individual site conditions, load geometry, and project requirements.
              </p>
            </div>
          </div>

          {/* Vertically Flowing Winding Mechanical Crane-Cable Path */}
          <div className="relative">
            {/* Winding Sage Green Crane-Cable Spine (Desktop Center) */}
            <svg
              viewBox="0 0 120 960"
              fill="none"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-28 h-full"
              aria-hidden="true"
            >
              <path
                d="M 60 20 C 110 140, 10 260, 60 360 C 110 460, 10 580, 60 700 C 110 800, 30 890, 60 945"
                stroke="#94C9A4"
                strokeWidth="2.5"
              />
              <circle cx="60" cy="20" r="5" fill="#5B3758" />
              <circle cx="60" cy="360" r="5" fill="#F46A83" />
              <circle cx="60" cy="700" r="5" fill="#B64C6D" />
              <circle cx="60" cy="945" r="5" fill="#5B3758" />
            </svg>

            {/* Mobile Vertical Sage Cable Line */}
            <div
              className="lg:hidden absolute left-4 top-2 bottom-2 w-[2px] bg-[#94C9A4]"
              aria-hidden="true"
            />

            <div className="space-y-10 lg:space-y-14">
              {METHODOLOGY_STAGES.map((stage, idx) => {
                const isRight = idx % 2 === 1;
                return (
                  <div
                    key={stage.step}
                    className={`relative pl-12 lg:pl-0 grid grid-cols-1 lg:grid-cols-12 items-center`}
                  >
                    {/* Mobile Node Dot */}
                    <div
                      className="lg:hidden absolute left-[9px] top-8 w-3.5 h-3.5 rounded-full bg-[#5B3758] border-2 border-[#94C9A4]"
                      aria-hidden="true"
                    />

                    <div
                      className={`lg:col-span-5 ${
                        isRight ? 'lg:col-start-8' : 'lg:col-start-1'
                      } bg-[#F1EEF0] border border-[#5B3758]/15 p-7 sm:p-8 space-y-5`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="font-mono text-xs font-semibold text-[#B64C6D] tabular-nums">
                            Stage {stage.step} · {stage.subtitle}
                          </span>
                          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#5B3758] mt-1">
                            {stage.title}
                          </h3>
                        </div>
                        <MethodologyStageDiagram step={stage.step} />
                      </div>

                      <p className="text-sm sm:text-[15px] text-[#29242A]/85 leading-relaxed">
                        {stage.description}
                      </p>

                      <ul className="pt-3 border-t border-[#5B3758]/12 space-y-1.5 text-xs font-mono text-[#5B3758]">
                        {stage.checklist.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="w-3 h-[1.5px] bg-[#94C9A4] shrink-0" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-[#5B3758]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <p className="text-sm text-[#29242A]/75">
              Ready to outline your site conditions and lifting schedule?
            </p>
            <button
              type="button"
              onClick={() => navigate('/request-a-quote')}
              className="px-6 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2.5 transition-colors self-start sm:self-auto cursor-pointer"
            >
              <span>Discuss Your Lifting Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09 – PROJECT STORIES: HEAVY LIFTING IN REAL ENVIRONMENTS
      ===================================================================== */}
      <section className="bg-[#F1EEF0] py-20 lg:py-28 border-b border-[#5B3758]/10">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs tracking-wider text-[#B64C6D]">
                09. Project Stories — Heavy Lifting in Real Environments
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-[#5B3758]">
                Real projects. Real industrial challenges.
              </h2>
              <p className="text-sm text-[#29242A]/75 leading-relaxed">
                Structured portfolio environments showcasing our six core operational scenarios.
                Verified client details and project records populate each documentation slot as
                published.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#5B3758] hover:bg-[#432641] text-[#FFF9F5] font-display font-medium text-sm transition-colors self-start lg:self-auto cursor-pointer"
            >
              <span>View Full Project Gallery</span>
              <ArrowRight className="w-4 h-4 text-[#94C9A4]" />
            </button>
          </div>

          {/* Editorial Gallery with Varied Compositions */}
          <div className="space-y-10">
            {/* Row 1: Wide Landscape Showcase + Vertical Offset Portrait */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <article className="lg:col-span-7 bg-[#FFF9F5] border border-[#5B3758]/15 flex flex-col">
                <div className="aspect-[16/10]">
                  <IndustrialImage
                    src={PROJECT_STORIES[0].image}
                    alt={PROJECT_STORIES[0].imageAlt}
                    className="w-full h-full"
                    caption={`${PROJECT_STORIES[0].number} · ${PROJECT_STORIES[0].category}`}
                  />
                </div>
                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] text-[#B64C6D]">
                      {PROJECT_STORIES[0].statusNote}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#5B3758]">
                      {PROJECT_STORIES[0].title}
                    </h3>
                    <p className="text-sm text-[#29242A]/80 leading-relaxed">
                      {PROJECT_STORIES[0].environmentSummary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/projects/${PROJECT_STORIES[0].slug}`)}
                    className="inline-flex items-center gap-2 font-display font-semibold text-sm text-[#5B3758] hover:text-[#B64C6D] cursor-pointer"
                  >
                    <span>Open Project Record Slot</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>

              <article className="lg:col-span-5 bg-[#5B3758] text-[#FFF9F5] border border-[#94C9A4]/30 flex flex-col">
                <div className="aspect-[4/4] sm:aspect-[4/3] lg:aspect-[5/4]">
                  <IndustrialImage
                    src={PROJECT_STORIES[3].image}
                    alt={PROJECT_STORIES[3].imageAlt}
                    className="w-full h-full"
                    imgClassName="object-cover object-top"
                    caption={`${PROJECT_STORIES[3].number} · ${PROJECT_STORIES[3].category}`}
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] text-[#94C9A4]">
                      {PROJECT_STORIES[3].statusNote}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold">
                      {PROJECT_STORIES[3].title}
                    </h3>
                    <p className="text-sm text-[#FFF9F5]/80 leading-relaxed">
                      {PROJECT_STORIES[3].environmentSummary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/projects/${PROJECT_STORIES[3].slug}`)}
                    className="inline-flex items-center gap-2 font-display font-semibold text-sm text-[#F46A83] hover:text-[#F9ADA0] cursor-pointer"
                  >
                    <span>Open Project Record Slot</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            </div>

            {/* Row 2: Overlapping Horizontal Feature (Project 02) + Split Pair (Projects 03 & 05) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {[PROJECT_STORIES[1], PROJECT_STORIES[2], PROJECT_STORIES[4]].map((proj, idx) => (
                <article
                  key={proj.id}
                  className={`${
                    idx === 0 ? 'lg:col-span-5' : idx === 1 ? 'lg:col-span-4' : 'lg:col-span-3'
                  } bg-[#FFF9F5] border border-[#5B3758]/15 flex flex-col justify-between`}
                >
                  <div className="aspect-[4/3]">
                    <IndustrialImage
                      src={proj.image}
                      alt={proj.imageAlt}
                      className="w-full h-full"
                      overlay={idx === 2 ? 'plum' : 'none'}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="block font-mono text-[11px] text-[#B64C6D] tabular-nums">
                        {proj.number} · {proj.category}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#5B3758] leading-snug">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-[#29242A]/75 leading-relaxed">
                        {proj.statusNote}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(`/projects/${proj.slug}`)}
                      className="inline-flex items-center gap-1.5 font-display font-semibold text-xs text-[#5B3758] hover:text-[#B64C6D] cursor-pointer"
                    >
                      <span>View Project Slot</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 – WHY CHOOSE OUR CRANE RENTAL SERVICES?
      ===================================================================== */}
      <section className="bg-[#FFF9F5] py-20 lg:py-28">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Left: Large Crane Photograph with Coral Architectural Geometric Overlay */}
            <div className="lg:col-span-5 relative min-h-[420px] lg:min-h-[620px]">
              <div className="relative w-full h-full border border-[#5B3758]/15">
                <IndustrialImage
                  src={IMAGES.equipmentRelocation}
                  alt="Hydraulic crane stabilized on heavy outrigger spreader pads relocating an industrial chiller"
                  className="w-full h-full"
                  imgClassName="object-cover"
                />
                {/* Intentional Architectural Coral & Blush Geometric Overlay */}
                <div
                  className="pointer-events-none absolute bottom-0 left-0 w-3/4 h-28 bg-[#F46A83]/85 mix-blend-multiply"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute top-6 right-6 w-20 h-20 border-2 border-[#F9ADA0]"
                  aria-hidden="true"
                />
                <div className="absolute bottom-6 left-6 right-6 text-[#FFF9F5]">
                  <p className="font-mono text-xs text-[#FFF9F5]/90">
                    Operational Transparency
                  </p>
                  <p className="font-display text-lg font-semibold leading-snug mt-1">
                    Practical assessments grounded in real site requirements.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Value Propositions with Oversized Numbers & Thin Sage Green Separators */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-3">
                <p className="font-mono text-xs tracking-wider text-[#B64C6D]">
                  10. Why Choose Our Crane Rental Services
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-[#5B3758]">
                  The right lifting support starts with the right partner.
                </h2>
              </div>

              <div className="divide-y divide-[#94C9A4]/60 border-y border-[#94C9A4]/60">
                {VALUE_PROPOSITIONS.map((item) => (
                  <div
                    key={item.number}
                    className="py-5 grid grid-cols-12 gap-4 items-baseline"
                  >
                    <span className="col-span-2 sm:col-span-1 font-mono text-xl sm:text-2xl font-semibold text-[#B64C6D] tabular-nums">
                      {item.number}
                    </span>
                    <div className="col-span-10 sm:col-span-11 space-y-1">
                      <h3 className="font-display text-lg font-semibold text-[#5B3758]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#29242A]/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11 – PROJECT REQUIREMENT STUDIO
      ===================================================================== */}
      <ProjectRequirementStudio />

      {/* =====================================================================
          SECTION 12 – FAQ: EVERYTHING YOU NEED TO KNOW
      ===================================================================== */}
      <section className="bg-[#FFF9F5] py-20 lg:py-28">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Editorial Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <p className="font-mono text-xs tracking-wider text-[#B64C6D]">
                12. Frequently Asked Questions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.12] text-[#5B3758]">
                Before the lift, get the details right.
              </h2>
              <p className="text-sm sm:text-[15px] text-[#29242A]/80 leading-relaxed">
                Clear answers covering our crane rental services, machinery movement assistance,
                site details needed for quotes, and project coordination.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="px-5 py-3 bg-[#5B3758] hover:bg-[#432641] text-[#FFF9F5] font-display font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Talk to Our Team</span>
                  <ArrowRight className="w-4 h-4 text-[#94C9A4]" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/faq')}
                  className="px-5 py-3 border border-[#5B3758]/25 text-[#5B3758] hover:border-[#B64C6D] font-display font-medium text-sm transition-colors cursor-pointer"
                >
                  All FAQs
                </button>
              </div>
            </div>

            {/* Right Interactive Accordion */}
            <div className="lg:col-span-8 divide-y divide-[#5B3758]/15 border-y border-[#5B3758]/15">
              {HOMEPAGE_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="py-1">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 text-left flex items-center justify-between gap-6 group cursor-pointer"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#B64C6D] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-base sm:text-lg font-semibold text-[#5B3758] group-hover:text-[#B64C6D] transition-colors">
                          {faq.question}
                        </span>
                      </span>
                      <span
                        className={`w-8 h-8 shrink-0 border flex items-center justify-center transition-colors ${
                          isOpen
                            ? 'bg-[#5B3758] border-[#5B3758] text-[#94C9A4]'
                            : 'border-[#5B3758]/25 text-[#5B3758]'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-6 pl-9 pr-4 sm:pr-12">
                        <p className="text-sm sm:text-[15px] leading-relaxed text-[#29242A]/85">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 13 – FINAL BRAND STATEMENT AND CONVERSION
      ===================================================================== */}
      <section className="relative bg-[#2F1A2E] text-[#FFF9F5] overflow-hidden">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Dramatic Industrial Crane Photograph */}
          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[480px]">
            <IndustrialImage
              src={IMAGES.heroLift}
              alt="Towering industrial crane operating at twilight against an architectural steel structure"
              className="w-full h-full"
              imgClassName="object-cover object-left"
              overlay="plum-duotone"
            />
          </div>

          {/* Large Deep Plum Text Panel with Soft Blush Geometry & Sage Accent */}
          <div className="lg:col-span-6 relative bg-[#5B3758] p-8 sm:p-14 lg:p-16 flex flex-col justify-center overflow-hidden">
            {/* Soft Blush Architectural Geometric Shape */}
            <div
              className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 bg-[#F9ADA0]/20 border border-[#F9ADA0]/40"
              aria-hidden="true"
            />
            <div className="relative z-10 space-y-6 max-w-lg">
              <div className="flex items-center gap-3">
                <span className="w-10 h-[2px] bg-[#94C9A4]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-wider text-[#94C9A4]">
                  Project Coordination
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.08] text-[#FFF9F5]">
                When the job is big, think beyond the lift.
              </h2>
              <p className="text-sm sm:text-base text-[#FFF9F5]/85 leading-relaxed">
                From heavy construction materials to industrial machinery, let&apos;s discuss the
                crane rental support your next project requires.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/request-a-quote')}
                  className="px-6 py-4 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="px-6 py-4 border border-[#FFF9F5]/35 hover:border-[#94C9A4] text-[#FFF9F5] font-display font-medium text-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  Talk to Our Team
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
