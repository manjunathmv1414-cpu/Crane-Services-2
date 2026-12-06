import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { IndustrialImage } from '../components/ui/IndustrialImage';
import { ServiceTechnicalDiagram } from '../components/ui/TechnicalGraphics';

interface ServiceDetailPageProps {
  service: ServiceItem;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ service }) => {
  const { navigate } = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const relatedServices = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  // Render genuinely varied hero layouts across the 8 individual service pages
  const renderUniqueHero = () => {
    switch (service.layoutVariant) {
      case 'panoramic-band':
        return (
          <section className="bg-[#5B3758] text-[#FFF9F5]">
            <div className="max-w-[1380px] mx-auto px-6 sm:px-10 pt-12 pb-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8 space-y-4">
                  <p className="font-mono text-xs text-[#94C9A4] tabular-nums">
                    Crane Rental Solution {service.number} / 08
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
                    {service.title}
                  </h1>
                </div>
                <div className="lg:col-span-4 space-y-4">
                  <p className="text-sm text-[#FFF9F5]/85 leading-relaxed">{service.heroIntro}</p>
                  <button
                    type="button"
                    onClick={() => navigate('/request-a-quote', { preselectService: service.title })}
                    className="px-5 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Plan Your Lift</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            <div className="w-full h-[340px] sm:h-[460px] border-t border-[#94C9A4]/30">
              <IndustrialImage
                src={service.image}
                alt={service.imageAlt}
                className="w-full h-full"
                overlay="blush"
                loading="eager"
              />
            </div>
          </section>
        );

      case 'asymmetric-vertical':
        return (
          <section className="bg-[#FFF9F5] border-b border-[#5B3758]/15 py-14 lg:py-20">
            <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-[#5B3758] text-[#FFF9F5] p-8 sm:p-11">
                <div className="space-y-4">
                  <span className="font-mono text-xs text-[#94C9A4] tabular-nums">
                    Service {service.number} · Transport &amp; Yard Operations
                  </span>
                  <h1 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.1]">
                    {service.title}
                  </h1>
                  <p className="text-sm sm:text-base text-[#FFF9F5]/85 leading-relaxed">
                    {service.heroIntro}
                  </p>
                </div>
                <div className="pt-6 border-t border-[#FFF9F5]/15">
                  <button
                    type="button"
                    onClick={() => navigate('/request-a-quote', { preselectService: service.title })}
                    className="w-full px-5 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center justify-between cursor-pointer"
                  >
                    <span>Request a Crane Rental Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5 min-h-[340px]">
                <IndustrialImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full border border-[#5B3758]/15"
                  loading="eager"
                />
              </div>
              <div className="hidden lg:block lg:col-span-2">
                <IndustrialImage
                  src={service.secondaryImage}
                  alt={service.title}
                  className="w-full h-full border border-[#5B3758]/15"
                  overlay="plum"
                />
              </div>
            </div>
          </section>
        );

      case 'blueprint-split':
        return (
          <section className="bg-[#5B3758] bg-engineering-grid-dark text-[#FFF9F5] py-14 lg:py-20">
            <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="aspect-[3/4] max-h-[520px] border border-[#94C9A4]/40">
                  <IndustrialImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full"
                    imgClassName="object-cover object-top"
                    loading="eager"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
                <span className="font-mono text-xs text-[#94C9A4] tabular-nums">
                  Structural Lifting Discipline {service.number}
                </span>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
                  {service.title}
                </h1>
                <p className="text-base text-[#FFF9F5]/85 leading-relaxed max-w-2xl">
                  {service.heroIntro}
                </p>
                <div className="bg-[#432641] border border-[#94C9A4]/30 p-5 max-w-lg">
                  <p className="font-mono text-[11px] text-[#F9ADA0] mb-2">
                    Equilibrium &amp; Spreader Geometry Reference
                  </p>
                  <ServiceTechnicalDiagram type={service.graphicType} dark className="w-full h-36" />
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/request-a-quote', { preselectService: service.title })}
                  className="px-6 py-4 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Discuss Your Structural Lift</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        );

      case 'offset-monograph':
        return (
          <section className="bg-[#F1EEF0] py-14 lg:py-20 border-b border-[#5B3758]/15">
            <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="font-mono text-xs text-[#B64C6D] tabular-nums">
                  Relocation Solution {service.number} / 08
                </span>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#5B3758]">
                  {service.title}
                </h1>
                <p className="text-base text-[#29242A]/85 leading-relaxed max-w-xl">
                  {service.heroIntro}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/request-a-quote', { preselectService: service.title })}
                    className="px-6 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Get Project Assistance</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/process')}
                    className="px-6 py-3.5 border border-[#5B3758]/30 text-[#5B3758] font-display font-medium text-sm cursor-pointer"
                  >
                    Review Lift Process
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6 relative">
                <div className="aspect-[4/4] max-h-[500px] border border-[#5B3758]/20">
                  <IndustrialImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full"
                    loading="eager"
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-6 -left-6 bg-[#B64C6D] text-[#FFF9F5] p-5 max-w-xs">
                  <span className="font-mono text-[11px] text-[#F9ADA0]">Outrigger &amp; Path Assessment</span>
                  <p className="text-xs mt-1 leading-relaxed">
                    Every relocation scope evaluates both extraction and destination pad conditions.
                  </p>
                </div>
              </div>
            </div>
          </section>
        );

      case 'banded-technical':
        return (
          <section className="bg-[#B64C6D] text-[#FFF9F5] py-14 lg:py-20">
            <div className="max-w-[1380px] mx-auto px-6 sm:px-10 space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-7 space-y-3">
                  <span className="font-mono text-xs text-[#F9ADA0] tabular-nums">
                    Civil &amp; Engineering Lifting · {service.number}
                  </span>
                  <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
                    {service.title}
                  </h1>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-base text-[#FFF9F5]/90 leading-relaxed">
                    {service.heroIntro}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-8 aspect-[16/9]">
                  <IndustrialImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full border border-[#FFF9F5]/20"
                    overlay="plum"
                    loading="eager"
                  />
                </div>
                <div className="lg:col-span-4 bg-[#5B3758] p-7 flex flex-col justify-between border border-[#94C9A4]/35">
                  <div>
                    <p className="font-mono text-[11px] text-[#94C9A4] mb-3">Span Placement Vector</p>
                    <ServiceTechnicalDiagram type={service.graphicType} dark className="w-full h-40" />
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/request-a-quote', { preselectService: service.title })}
                    className="mt-6 w-full px-5 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center justify-between cursor-pointer"
                  >
                    <span>Discuss Infrastructure Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        );

      case 'dual-frame':
        return (
          <section className="bg-[#FFF9F5] py-14 lg:py-20 border-b border-[#5B3758]/15">
            <div className="max-w-[1380px] mx-auto px-6 sm:px-10 space-y-10">
              <div className="max-w-3xl space-y-4">
                <span className="font-mono text-xs text-[#B64C6D] tabular-nums">
                  Facility Material Handling · {service.number}
                </span>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#5B3758]">
                  {service.title}
                </h1>
                <p className="text-base text-[#29242A]/80 leading-relaxed">{service.heroIntro}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                <div className="md:col-span-7 aspect-[16/10]">
                  <IndustrialImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full border border-[#5B3758]/15"
                    loading="eager"
                  />
                </div>
                <div className="md:col-span-5 flex flex-col justify-between bg-[#EAF3EB] border border-[#94C9A4]/60 p-7">
                  <div>
                    <p className="font-mono text-xs text-[#5B3758] mb-3">
                      Indoor Bay Clearance Schematic
                    </p>
                    <ServiceTechnicalDiagram type={service.graphicType} className="w-full h-40" />
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/request-a-quote', { preselectService: service.title })}
                    className="mt-6 w-full px-5 py-3.5 bg-[#5B3758] hover:bg-[#432641] text-[#FFF9F5] font-display font-semibold text-sm inline-flex items-center justify-between cursor-pointer"
                  >
                    <span>Plan Warehouse Handling</span>
                    <ArrowRight className="w-4 h-4 text-[#94C9A4]" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        );

      case 'architectural-grid':
        return (
          <section className="bg-[#2F1A2E] text-[#FFF9F5] bg-engineering-grid-dark py-14 lg:py-20">
            <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
                <span className="font-mono text-xs text-[#94C9A4] tabular-nums">
                  Precision Placement · Service {service.number}
                </span>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
                  {service.title}
                </h1>
                <p className="text-base text-[#FFF9F5]/85 leading-relaxed">{service.heroIntro}</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/request-a-quote', { preselectService: service.title })}
                    className="px-6 py-4 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Schedule Installation Support</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <div className="aspect-[3/4]">
                  <IndustrialImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full border border-[#94C9A4]/30"
                    loading="eager"
                  />
                </div>
                <div className="aspect-[3/4] mt-8">
                  <IndustrialImage
                    src={service.secondaryImage}
                    alt={service.title}
                    className="w-full h-full border border-[#F9ADA0]/30"
                    overlay="blush"
                  />
                </div>
              </div>
            </div>
          </section>
        );

      case 'split-editorial':
      default:
        return (
          <section className="bg-[#5B3758] text-[#FFF9F5]">
            <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 px-6 sm:px-10 lg:px-14 py-14 lg:py-20 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <span className="font-mono text-xs text-[#94C9A4] tabular-nums">
                    Crane Rental Service {service.number} / 08
                  </span>
                  <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
                    {service.title}
                  </h1>
                  <p className="text-base text-[#FFF9F5]/85 leading-relaxed">{service.heroIntro}</p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => navigate('/request-a-quote', { preselectService: service.title })}
                    className="px-6 py-4 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Request a Crane Rental Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6 min-h-[340px] lg:min-h-[480px]">
                <IndustrialImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full"
                  overlay="blush"
                  loading="eager"
                />
              </div>
            </div>
          </section>
        );
    }
  };

  return (
    <div className="w-full">
      {/* Breadcrumb Bar */}
      <div className="bg-[#F1EEF0] border-b border-[#5B3758]/12 py-3.5">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 flex items-center justify-between gap-4 text-xs font-mono text-[#5B3758]">
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="inline-flex items-center gap-2 hover:text-[#B64C6D] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Crane Rental Services</span>
          </button>
          <span className="hidden sm:inline text-[#29242A]/60 tabular-nums">
            Service {service.number} of 08
          </span>
        </div>
      </div>

      {/* Unique Service Hero */}
      {renderUniqueHero()}

      {/* Detailed Service Scope, Technical Graphic & Applications */}
      <section className="bg-[#FFF9F5] py-16 lg:py-24 border-b border-[#5B3758]/12">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Typical Applications */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs text-[#B64C6D]">Typical Applications</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#5B3758]">
                Where this lifting service supports your operations.
              </h2>
            </div>
            <ul className="divide-y divide-[#5B3758]/12 border-y border-[#5B3758]/12">
              {service.applications.map((app, idx) => (
                <li key={app} className="py-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs font-semibold text-[#B64C6D] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-base text-[#29242A]/85 leading-relaxed">
                    {app}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Dedicated Technical Graphic Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#F1EEF0] border border-[#5B3758]/15 p-7 space-y-5">
              <div className="flex items-center justify-between border-b border-[#5B3758]/12 pb-3">
                <span className="font-mono text-xs text-[#5B3758]">Technical Lift Reference</span>
                <span className="font-mono text-xs text-[#B64C6D] tabular-nums">Ref {service.number}</span>
              </div>
              <ServiceTechnicalDiagram type={service.graphicType} className="w-full h-44" />
              <p className="text-xs text-[#29242A]/75 leading-relaxed">
                Illustration represents general lifting geometry for {service.title.toLowerCase()}.
                Actual rigging hardware, boom configuration, and setup zones are confirmed during
                site assessment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Considerations */}
      <section className="bg-[#EAF3EB] py-16 lg:py-24 border-b border-[#94C9A4]/50">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="max-w-2xl mb-12 space-y-2">
            <p className="font-mono text-xs text-[#5B3758]">Project Considerations</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#5B3758]">
              Key site and load details we review before scheduling.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.considerations.map((item, idx) => (
              <div
                key={item.label}
                className="bg-[#FFF9F5] border border-[#5B3758]/15 p-7 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#B64C6D] tabular-nums">
                    Factor 0{idx + 1}
                  </span>
                  <span className="w-6 h-[1.5px] bg-[#94C9A4]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#5B3758]">
                  {item.label}
                </h3>
                <p className="text-sm text-[#29242A]/80 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service-Specific FAQs */}
      <section className="bg-[#FFF9F5] py-16 lg:py-24 border-b border-[#5B3758]/12">
        <div className="max-w-[1060px] mx-auto px-6 sm:px-10">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#5B3758] mb-8">
            Common Questions About {service.shortTitle}
          </h2>
          <div className="divide-y divide-[#5B3758]/15 border-y border-[#5B3758]/15">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#5B3758]">
                      {faq.question}
                    </span>
                    <span className="text-[#B64C6D] shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-6 text-sm sm:text-[15px] text-[#29242A]/85 leading-relaxed pr-8">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Services + Service-Specific Enquiry CTA */}
      <section className="bg-[#F1EEF0] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 space-y-12">
          <div className="bg-[#5B3758] text-[#FFF9F5] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs text-[#94C9A4]">Ready to Plan This Scope?</span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                Request crane rental support for {service.title.toLowerCase()}.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/request-a-quote', { preselectService: service.title })}
              className="px-6 py-4 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 whitespace-nowrap self-start lg:self-auto cursor-pointer"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-6">
            <h3 className="font-mono text-xs text-[#B64C6D]">Related Lifting Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => navigate(`/services/${rel.slug}`)}
                  className="text-left bg-[#FFF9F5] border border-[#5B3758]/15 hover:border-[#B64C6D] p-6 space-y-3 transition-colors cursor-pointer group"
                >
                  <span className="font-mono text-xs font-semibold text-[#B64C6D] tabular-nums">
                    Service {rel.number}
                  </span>
                  <div className="font-display text-lg font-semibold text-[#5B3758] group-hover:text-[#B64C6D] transition-colors">
                    {rel.title}
                  </div>
                  <p className="text-xs text-[#29242A]/75 leading-relaxed">{rel.summary}</p>
                  <span className="inline-flex items-center gap-1.5 font-display font-semibold text-xs text-[#5B3758] pt-1">
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
