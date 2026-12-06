import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
} from 'lucide-react';
import {
  COMPANY_INFO,
  EXTRA_FAQS,
  HOMEPAGE_FAQS,
  IMAGES,
  INDUSTRIES,
  INSIGHT_ARTICLES,
  IndustryItem,
  InsightArticle,
  METHODOLOGY_STAGES,
  PROJECT_STORIES,
  ProjectStorySlot,
  SERVICES,
  VALUE_PROPOSITIONS,
} from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { IndustrialImage } from '../components/ui/IndustrialImage';
import { MethodologyStageDiagram, ServiceTechnicalDiagram } from '../components/ui/TechnicalGraphics';
import { ServiceUniverse } from '../components/sections/ServiceUniverse';
import { CraneAnatomy } from '../components/sections/CraneAnatomy';
import { EquipmentShowcase } from '../components/sections/EquipmentShowcase';
import { ProjectRequirementStudio } from '../components/sections/ProjectRequirementStudio';

/* ============================================================================
   SHARED EDITORIAL PAGE HEADER
============================================================================ */
const PageHeader: React.FC<{
  kicker: string;
  title: string;
  subtitle: string;
  dark?: boolean;
}> = ({ kicker, title, subtitle, dark = true }) => (
  <section
    className={`${
      dark
        ? 'bg-[#5B3758] bg-engineering-grid-dark text-[#FFF9F5]'
        : 'bg-[#F1EEF0] bg-engineering-grid-light text-[#29242A] border-b border-[#5B3758]/15'
    } py-16 lg:py-24`}
  >
    <div className="max-w-[1380px] mx-auto px-6 sm:px-10 max-w-4xl space-y-4">
      <div className="flex items-center gap-3">
        <span
          className={`w-8 h-[2px] ${dark ? 'bg-[#94C9A4]' : 'bg-[#B64C6D]'}`}
          aria-hidden="true"
        />
        <p className={`font-mono text-xs tracking-wider ${dark ? 'text-[#94C9A4]' : 'text-[#B64C6D]'}`}>
          {kicker}
        </p>
      </div>
      <h1
        className={`font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] ${
          dark ? 'text-[#FFF9F5]' : 'text-[#5B3758]'
        }`}
      >
        {title}
      </h1>
      <p
        className={`text-base sm:text-lg leading-relaxed max-w-2xl ${
          dark ? 'text-[#FFF9F5]/85' : 'text-[#29242A]/80'
        }`}
      >
        {subtitle}
      </p>
    </div>
  </section>
);

/* ============================================================================
   ABOUT US PAGE
============================================================================ */
export const AboutPage: React.FC = () => {
  const { navigate } = useRouter();
  return (
    <div>
      <PageHeader
        kicker="About Strata Heavy Lift"
        title="Engineered crane rental grounded in practical assessment."
        subtitle="We partner with construction managers, industrial facility teams, engineering contractors, and warehouse operators to coordinate dependable heavy lifting support."
      />

      <section className="bg-[#FFF9F5] py-16 lg:py-24 border-b border-[#5B3758]/12">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs text-[#B64C6D]">Our Approach</p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#5B3758] leading-tight">
              Clarity before mobilization. Discipline on site.
            </h2>
            <p className="text-sm sm:text-base text-[#29242A]/85 leading-relaxed">
              Every industrial lift carries distinct physical constraints—whether hoisting structural
              steel trusses on an active building frame, transferring a manufacturing press through
              a factory bay, or offloading heavy turbine assemblies at a staging yard.
            </p>
            <p className="text-sm sm:text-base text-[#29242A]/85 leading-relaxed">
              Our role begins long before a crane reaches your gate. By reviewing load weight,
              working radius, overhead clearances, and site access early, we align equipment
              selection and scheduling around your real operational requirements.
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/request-a-quote')}
                className="px-6 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/process')}
                className="px-6 py-3.5 border border-[#5B3758]/30 text-[#5B3758] font-display font-medium text-sm cursor-pointer"
              >
                Explore Our Work Process
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-7 aspect-[4/5]">
              <IndustrialImage
                src={IMAGES.machineryMove}
                alt="Industrial rigging crew guiding heavy factory machinery into position"
                className="w-full h-full border border-[#5B3758]/15"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="flex-1">
                <IndustrialImage
                  src={IMAGES.steelInstall}
                  alt="Crane hoisting structural steel framing"
                  className="w-full h-full border border-[#5B3758]/15"
                  overlay="blush"
                />
              </div>
              <div className="bg-[#5B3758] text-[#FFF9F5] p-5">
                <span className="font-mono text-[11px] text-[#94C9A4] block mb-1">
                  Company Profile Notice
                </span>
                <p className="text-xs text-[#FFF9F5]/85 leading-relaxed">
                  Verified company credentials, regional yard history, and fleet registry details
                  populate this profile directly from official operational records.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="bg-[#F1EEF0] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="max-w-2xl mb-12 space-y-2">
            <p className="font-mono text-xs text-[#B64C6D]">Working Principles</p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#5B3758]">
              How we support industrial and construction teams.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUE_PROPOSITIONS.map((val) => (
              <div
                key={val.number}
                className="bg-[#FFF9F5] border border-[#5B3758]/15 p-7 space-y-3"
              >
                <span className="font-mono text-lg font-semibold text-[#B64C6D] tabular-nums">
                  {val.number}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#5B3758]">{val.title}</h3>
                <p className="text-sm text-[#29242A]/80 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   CRANE RENTAL SERVICES HUB PAGE
============================================================================ */
export const ServicesHubPage: React.FC = () => {
  const { navigate } = useRouter();
  return (
    <div>
      <PageHeader
        kicker="Crane Rental Solutions"
        title="Eight specialised heavy lifting disciplines."
        subtitle="Explore our full service scope—from heavy construction material hoisting and structural steel placement to indoor factory machinery movement."
      />

      <ServiceUniverse />

      <section className="bg-[#FFF9F5] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs text-[#B64C6D]">Complete Service Directory</p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#5B3758]">
              Detailed specifications for every lifting requirement.
            </h2>
          </div>

          <div className="divide-y divide-[#5B3758]/15 border-y border-[#5B3758]/15">
            {SERVICES.map((service) => (
              <div
                key={service.slug}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-1 font-mono text-2xl font-semibold text-[#B64C6D] tabular-nums">
                  {service.number}
                </div>
                <div className="lg:col-span-3 aspect-[16/10]">
                  <IndustrialImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full border border-[#5B3758]/15"
                  />
                </div>
                <div className="lg:col-span-5 space-y-2">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#5B3758]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#29242A]/80 leading-relaxed">{service.heroIntro}</p>
                </div>
                <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${service.slug}`)}
                    className="px-4 py-3 bg-[#5B3758] hover:bg-[#432641] text-[#FFF9F5] font-display font-medium text-xs inline-flex items-center justify-between cursor-pointer"
                  >
                    <span>Open Service Page</span>
                    <ArrowUpRight className="w-4 h-4 text-[#94C9A4]" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/request-a-quote', { preselectService: service.title })
                    }
                    className="px-4 py-3 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-xs inline-flex items-center justify-between cursor-pointer"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   EQUIPMENT PAGE
============================================================================ */
export const EquipmentPage: React.FC = () => (
  <div>
    <PageHeader
      kicker="Equipment & Technical Profiles"
      title="Matched to your load, reach, and site geometry."
      subtitle="Explore our crane categories and editable specification sheet structure. Actual crane models, load charts, and availability are confirmed against verified operational inventory."
    />
    <EquipmentShowcase compactHeader />
    <CraneAnatomy />
  </div>
);

/* ============================================================================
   INDUSTRIES DIRECTORY & INDIVIDUAL INDUSTRY PAGES
============================================================================ */
export const IndustriesPage: React.FC = () => {
  const { navigate } = useRouter();
  return (
    <div>
      <PageHeader
        kicker="Industries Served"
        title="Heavy lifting across construction, industrial, and engineering sectors."
        subtitle="Select an industry below to view typical lifting applications, site planning considerations, and relevant crane rental services."
      />

      <section className="bg-[#FFF9F5] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 space-y-10">
          {INDUSTRIES.map((industry, idx) => (
            <div
              key={industry.slug}
              className={`grid grid-cols-1 lg:grid-cols-12 border border-[#5B3758]/15 overflow-hidden ${
                idx % 2 === 1 ? 'bg-[#5B3758] text-[#FFF9F5]' : 'bg-[#F1EEF0] text-[#29242A]'
              }`}
            >
              <div
                className={`lg:col-span-5 min-h-[260px] ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
              >
                <IndustrialImage
                  src={industry.image}
                  alt={industry.imageAlt}
                  className="w-full h-full"
                  overlay={idx % 2 === 1 ? 'blush' : 'none'}
                />
              </div>
              <div className="lg:col-span-7 p-8 sm:p-11 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      idx % 2 === 1 ? 'text-[#94C9A4]' : 'text-[#B64C6D]'
                    }`}
                  >
                    Sector {industry.number} / 06
                  </span>
                  <h2
                    className={`font-display text-2xl sm:text-3xl font-semibold ${
                      idx % 2 === 1 ? 'text-[#FFF9F5]' : 'text-[#5B3758]'
                    }`}
                  >
                    {industry.title}
                  </h2>
                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      idx % 2 === 1 ? 'text-[#FFF9F5]/85' : 'text-[#29242A]/80'
                    }`}
                  >
                    {industry.editorialIntro}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/industries/${industry.slug}`)}
                    className={`px-5 py-3 font-display font-semibold text-sm inline-flex items-center gap-2 cursor-pointer ${
                      idx % 2 === 1
                        ? 'bg-[#F46A83] text-[#29242A] hover:bg-[#E55570]'
                        : 'bg-[#5B3758] text-[#FFF9F5] hover:bg-[#432641]'
                    }`}
                  >
                    <span>Explore {industry.shortTitle}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const IndustryDetailPage: React.FC<{ industry: IndustryItem }> = ({ industry }) => {
  const { navigate } = useRouter();
  const relatedServices = SERVICES.filter((s) => industry.relatedServiceSlugs.includes(s.slug));

  return (
    <div>
      <div className="bg-[#F1EEF0] border-b border-[#5B3758]/12 py-3.5">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
          <button
            type="button"
            onClick={() => navigate('/industries')}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#5B3758] hover:text-[#B64C6D] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Industries</span>
          </button>
        </div>
      </div>

      <section className="bg-[#5B3758] text-[#FFF9F5]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-6 sm:px-10 lg:px-14 py-14 lg:py-20 flex flex-col justify-center space-y-5">
            <span className="font-mono text-xs text-[#94C9A4] tabular-nums">
              Industry Sector {industry.number} / 06
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
              {industry.title}
            </h1>
            <p className="text-base text-[#FFF9F5]/85 leading-relaxed">{industry.editorialIntro}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/request-a-quote')}
                className="px-6 py-4 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Discuss Your Sector Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[340px]">
            <IndustrialImage
              src={industry.image}
              alt={industry.imageAlt}
              className="w-full h-full"
              overlay="blush"
              loading="eager"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#FFF9F5] py-16 lg:py-24 border-b border-[#5B3758]/12">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs text-[#B64C6D]">Typical Lifting Scopes</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#5B3758]">
              Key applications in {industry.shortTitle.toLowerCase()}.
            </h2>
            <ul className="divide-y divide-[#5B3758]/12 border-y border-[#5B3758]/12">
              {industry.keyApplications.map((app, i) => (
                <li key={app} className="py-4 flex items-baseline gap-4 text-sm sm:text-base text-[#29242A]/85">
                  <span className="font-mono text-xs text-[#B64C6D] tabular-nums">0{i + 1}</span>
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-[#EAF3EB] border border-[#94C9A4]/60 p-8 space-y-5">
            <p className="font-mono text-xs text-[#5B3758]">Pre-Lift Coordination Focus</p>
            <h3 className="font-display text-2xl font-semibold text-[#5B3758]">
              What our team reviews for this environment.
            </h3>
            <ul className="space-y-4">
              {industry.planningFocus.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#29242A]/85">
                  <span className="w-4 h-[2px] bg-[#5B3758] mt-2.5 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#F1EEF0] py-16 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 space-y-8">
          <h2 className="font-display text-2xl font-semibold text-[#5B3758]">
            Core Crane Rental Services for {industry.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((srv) => (
              <button
                key={srv.slug}
                type="button"
                onClick={() => navigate(`/services/${srv.slug}`)}
                className="text-left bg-[#FFF9F5] border border-[#5B3758]/15 hover:border-[#B64C6D] p-6 space-y-3 cursor-pointer"
              >
                <span className="font-mono text-xs text-[#B64C6D] tabular-nums">
                  Service {srv.number}
                </span>
                <div className="font-display text-lg font-semibold text-[#5B3758]">{srv.title}</div>
                <p className="text-xs text-[#29242A]/75 leading-relaxed">{srv.summary}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   PROJECTS GALLERY & INDIVIDUAL PROJECT RECORD PAGES
============================================================================ */
export const ProjectsPage: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', ...PROJECT_STORIES.map((p) => p.category)];

  const filtered =
    selectedCategory === 'All'
      ? PROJECT_STORIES
      : PROJECT_STORIES.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <PageHeader
        kicker="Project Stories & Operational Environments"
        title="Real lifting environments, transparently documented."
        subtitle="Browse our six industrial lifting categories. Each portfolio slot is structured for verified company project documentation without fabricated client names or statistics."
      />

      <section className="bg-[#FFF9F5] py-14 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 space-y-10">
          {/* Interactive Category Filter Controls */}
          <div className="flex flex-wrap gap-2 pb-6 border-b border-[#5B3758]/15">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#5B3758] text-[#FFF9F5] border-[#5B3758]'
                      : 'bg-[#F1EEF0] text-[#5B3758] border-[#5B3758]/15 hover:border-[#B64C6D]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Varied Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((proj) => (
              <article
                key={proj.id}
                className="bg-[#F1EEF0] border border-[#5B3758]/15 flex flex-col justify-between"
              >
                <div className="aspect-[4/3]">
                  <IndustrialImage
                    src={proj.image}
                    alt={proj.imageAlt}
                    className="w-full h-full"
                    caption={`${proj.number} · ${proj.category}`}
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] text-[#B64C6D]">{proj.statusNote}</p>
                    <h2 className="font-display text-xl font-semibold text-[#5B3758]">
                      {proj.title}
                    </h2>
                    <p className="text-sm text-[#29242A]/80 leading-relaxed">
                      {proj.environmentSummary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/projects/${proj.slug}`)}
                    className="inline-flex items-center gap-2 font-display font-semibold text-sm text-[#5B3758] hover:text-[#B64C6D] cursor-pointer"
                  >
                    <span>View Documentation Slot</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const ProjectDetailPage: React.FC<{ project: ProjectStorySlot }> = ({ project }) => {
  const { navigate } = useRouter();
  const relatedService = SERVICES.find((s) => s.slug === project.relatedServiceSlug);

  return (
    <div>
      <div className="bg-[#F1EEF0] border-b border-[#5B3758]/12 py-3.5">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
          <button
            type="button"
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#5B3758] hover:text-[#B64C6D] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Project Gallery</span>
          </button>
        </div>
      </div>

      <section className="bg-[#FFF9F5] py-14 lg:py-20">
        <div className="max-w-[1260px] mx-auto px-6 sm:px-10 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs text-[#B64C6D]">
              {project.number} · {project.category}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#5B3758] leading-tight">
              {project.title}
            </h1>
            <p className="font-mono text-xs text-[#5B3758] bg-[#EAF3EB] border border-[#94C9A4]/60 inline-block px-3 py-1.5">
              {project.statusNote}
            </p>
          </div>

          <div className="aspect-[16/9] border border-[#5B3758]/15">
            <IndustrialImage
              src={project.image}
              alt={project.imageAlt}
              className="w-full h-full"
              loading="eager"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#5B3758]">
                Operational Environment Overview
              </h2>
              <p className="text-base text-[#29242A]/85 leading-relaxed">
                {project.environmentSummary}
              </p>
              <p className="text-sm text-[#29242A]/75 leading-relaxed">
                To maintain complete factual integrity, client names, load weights, and site dates
                are intentionally left as clearly marked documentation fields until verified project
                records are published by the operations team.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#F1EEF0] border border-[#5B3758]/15 p-7 space-y-4">
              <h3 className="font-mono text-xs text-[#B64C6D]">Structured Project Record Fields</h3>
              <dl className="divide-y divide-[#5B3758]/12 text-sm">
                {[
                  ['Project Location', project.documentationFields.projectLocation],
                  ['Load Type', project.documentationFields.loadType],
                  ['Lifting Scope', project.documentationFields.liftingScope],
                  ['Site Environment', project.documentationFields.siteEnvironment],
                  ['Verified Record Notes', project.documentationFields.projectNotes],
                ].map(([label, val]) => (
                  <div key={label} className="py-3">
                    <dt className="font-mono text-[11px] text-[#5B3758]/75 mb-0.5">{label}</dt>
                    <dd className="text-[#29242A]">{val}</dd>
                  </div>
                ))}
              </dl>
              {relatedService && (
                <button
                  type="button"
                  onClick={() =>
                    navigate('/request-a-quote', { preselectService: relatedService.title })
                  }
                  className="w-full px-5 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center justify-between cursor-pointer"
                >
                  <span>Enquire About Similar Lift</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   WORK PROCESS PAGE
============================================================================ */
export const ProcessPage: React.FC = () => {
  const { navigate } = useRouter();
  return (
    <div>
      <PageHeader
        kicker="Work Process — Lift Planning Methodology"
        title="How we coordinate a heavy lift from enquiry to execution."
        subtitle="A structured four-stage workflow designed for clarity and practical alignment. Every project adapts according to actual load geometry, site conditions, and schedule requirements."
      />

      <section className="bg-[#FFF9F5] py-16 lg:py-24">
        <div className="max-w-[1140px] mx-auto px-6 sm:px-10 space-y-8">
          {METHODOLOGY_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#F1EEF0] border border-[#5B3758]/15 p-7 sm:p-10"
            >
              <div className="md:col-span-3 flex md:flex-col items-center md:items-start justify-between gap-4">
                <span className="font-mono text-4xl font-semibold text-[#B64C6D] tabular-nums">
                  {stage.step}
                </span>
                <MethodologyStageDiagram step={stage.step} />
              </div>
              <div className="md:col-span-9 space-y-3">
                <span className="font-mono text-xs text-[#5B3758]">{stage.subtitle}</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#5B3758]">
                  {stage.title}
                </h2>
                <p className="text-sm sm:text-base text-[#29242A]/85 leading-relaxed">
                  {stage.description}
                </p>
                <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-[#5B3758]">
                  {stage.checklist.map((item) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      <span className="w-2.5 h-[2px] bg-[#94C9A4]" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <div className="bg-[#5B3758] text-[#FFF9F5] p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-semibold">Start Stage 01 — Understand</h2>
              <p className="text-sm text-[#FFF9F5]/80">
                Outline your project location, material or machinery type, and target date.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/request-a-quote')}
              className="px-6 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Open Requirement Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   INSIGHTS / BLOG HUB & ARTICLE PAGES
============================================================================ */
export const InsightsPage: React.FC = () => {
  const { navigate } = useRouter();
  return (
    <div>
      <PageHeader
        kicker="Insights & Technical Briefs"
        title="Practical guidance for smoother lifting operations."
        subtitle="Field-oriented planning notes covering site access checks, crane quote preparation, factory machinery relocations, and structural erection sequencing."
      />

      <section className="bg-[#FFF9F5] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {INSIGHT_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="bg-[#F1EEF0] border border-[#5B3758]/15 flex flex-col justify-between"
            >
              <div className="aspect-[16/10]">
                <IndustrialImage
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full h-full"
                />
              </div>
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#B64C6D]">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedLabel}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#5B3758] leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#29242A]/80 leading-relaxed">{article.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/insights/${article.slug}`)}
                  className="inline-flex items-center gap-2 font-display font-semibold text-sm text-[#5B3758] hover:text-[#B64C6D] cursor-pointer"
                >
                  <span>Read Technical Guide</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export const InsightDetailPage: React.FC<{ article: InsightArticle }> = ({ article }) => {
  const { navigate } = useRouter();
  const relatedService = SERVICES.find((s) => s.slug === article.relatedServiceSlug);

  return (
    <div>
      <div className="bg-[#F1EEF0] border-b border-[#5B3758]/12 py-3.5">
        <div className="max-w-[1060px] mx-auto px-6 sm:px-10">
          <button
            type="button"
            onClick={() => navigate('/insights')}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#5B3758] hover:text-[#B64C6D] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Insights</span>
          </button>
        </div>
      </div>

      <article className="bg-[#FFF9F5] py-14 lg:py-20">
        <div className="max-w-[1060px] mx-auto px-6 sm:px-10 space-y-10">
          <header className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs text-[#B64C6D]">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedLabel}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#5B3758] leading-tight">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-[#29242A]/80 leading-relaxed">
              {article.excerpt}
            </p>
          </header>

          <div className="aspect-[16/9] border border-[#5B3758]/15">
            <IndustrialImage
              src={article.image}
              alt={article.imageAlt}
              className="w-full h-full"
              loading="eager"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-8">
              {article.sections.map((sec) => (
                <section key={sec.heading} className="space-y-3">
                  <h2 className="font-display text-2xl font-semibold text-[#5B3758]">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p) => (
                    <p key={p} className="text-base text-[#29242A]/85 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#EAF3EB] border border-[#94C9A4]/60 p-6 space-y-4">
                <h3 className="font-mono text-xs font-semibold text-[#5B3758]">Key Planning Takeaways</h3>
                <ul className="space-y-3 text-sm text-[#29242A]/85">
                  {article.keyTakeaways.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <span className="w-3 h-[2px] bg-[#5B3758] mt-2 shrink-0" aria-hidden="true" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {relatedService && (
                <div className="bg-[#5B3758] text-[#FFF9F5] p-6 space-y-4">
                  <span className="font-mono text-[11px] text-[#94C9A4]">Related Service</span>
                  <h3 className="font-display text-lg font-semibold">{relatedService.title}</h3>
                  <ServiceTechnicalDiagram type={relatedService.graphicType} dark className="w-full h-28" />
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${relatedService.slug}`)}
                    className="w-full px-4 py-3 bg-[#F46A83] text-[#29242A] font-display font-semibold text-xs inline-flex items-center justify-between cursor-pointer"
                  >
                    <span>View Service Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>
    </div>
  );
};

/* ============================================================================
   REQUEST A QUOTE PAGE
============================================================================ */
export const RequestQuotePage: React.FC = () => (
  <div>
    <PageHeader
      kicker="Request a Crane Rental Quote"
      title="Let's find the right lifting solution."
      subtitle="Complete the guided Project Requirement Studio below with your lifting scope, site location, and optional project photos or drawings."
    />
    <ProjectRequirementStudio standalone />
  </div>
);

/* ============================================================================
   CONTACT US PAGE
============================================================================ */
export const ContactPage: React.FC = () => {
  const { navigate } = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and project message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div>
      <PageHeader
        kicker="Contact Strata Heavy Lift"
        title="Talk directly with our lifting coordination team."
        subtitle="Whether you have finalised engineering drawings or an early-stage construction schedule, reach out by phone, email, or message."
      />

      <section className="bg-[#FFF9F5] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#5B3758] text-[#FFF9F5] p-8 space-y-6">
              <h2 className="font-display text-2xl font-semibold">Direct Enquiries</h2>
              <div className="space-y-4 text-sm">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-start gap-3.5 hover:text-[#F46A83] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#94C9A4] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-mono text-[11px] text-[#94C9A4]">Phone</span>
                    <span className="font-mono text-base tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
                  </div>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-start gap-3.5 hover:text-[#F9ADA0] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#94C9A4] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-mono text-[11px] text-[#94C9A4]">Email</span>
                    <span>{COMPANY_INFO.email}</span>
                  </div>
                </a>
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#94C9A4] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-mono text-[11px] text-[#94C9A4]">Operations Yard</span>
                    <span className="text-[#FFF9F5]/85">
                      {COMPANY_INFO.addressLine1}
                      <br />
                      {COMPANY_INFO.addressLine2}
                    </span>
                  </div>
                </div>
              </div>
              <p className="pt-4 border-t border-[#FFF9F5]/15 text-xs text-[#FFF9F5]/75">
                {COMPANY_INFO.operatingHours}
              </p>
            </div>

            <div className="bg-[#EAF3EB] border border-[#94C9A4]/60 p-7 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#5B3758]">
                Need to send site photos or load specs?
              </h3>
              <p className="text-sm text-[#29242A]/80 leading-relaxed">
                Use our guided 3-step Project Requirement Studio to attach site photographs and
                specify equipment needs directly.
              </p>
              <button
                type="button"
                onClick={() => navigate('/request-a-quote')}
                className="inline-flex items-center gap-2 font-display font-semibold text-sm text-[#5B3758] hover:text-[#B64C6D] cursor-pointer"
              >
                <span>Open Project Requirement Studio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-7 bg-[#F1EEF0] border border-[#5B3758]/15 p-8 sm:p-10">
            {sent ? (
              <div className="space-y-5 py-6">
                <CheckCircle2 className="w-10 h-10 text-[#6EA880]" />
                <h2 className="font-display text-2xl font-semibold text-[#5B3758]">
                  Message received — thank you, {name}.
                </h2>
                <p className="text-sm sm:text-base text-[#29242A]/80 leading-relaxed">
                  Our team will review your note and reply to{' '}
                  <span className="font-medium text-[#5B3758]">{email}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="px-5 py-3 border border-[#5B3758] text-[#5B3758] font-display font-semibold text-sm cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#5B3758]">
                  Send a General Enquiry
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block font-mono text-xs text-[#5B3758] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm focus:border-[#B64C6D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block font-mono text-xs text-[#5B3758] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm focus:border-[#B64C6D] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-email" className="block font-mono text-xs text-[#5B3758] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm focus:border-[#B64C6D] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-msg" className="block font-mono text-xs text-[#5B3758] mb-1.5">
                    How can we help? *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your lifting location, timeframe, or general question"
                    className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm focus:border-[#B64C6D] focus:outline-none"
                  />
                </div>
                {error && (
                  <p role="alert" className="text-sm text-[#B64C6D] font-medium">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   DEDICATED FAQ PAGE
============================================================================ */
export const FaqPage: React.FC = () => {
  const { navigate } = useRouter();
  const allFaqs = [...HOMEPAGE_FAQS, ...EXTRA_FAQS];
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div>
      <PageHeader
        kicker="Frequently Asked Questions"
        title="Before the lift, get the details right."
        subtitle="Transparent answers covering our crane rental capabilities, machinery movement assistance, quote requirements, and site coordination."
      />

      <section className="bg-[#FFF9F5] py-16 lg:py-24">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 space-y-12">
          <div className="divide-y divide-[#5B3758]/15 border-y border-[#5B3758]/15">
            {allFaqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-6 cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#B64C6D] tabular-nums shrink-0">
                        {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                      </span>
                      <span className="font-display text-base sm:text-lg font-semibold text-[#5B3758]">
                        {faq.question}
                      </span>
                    </span>
                    <span className="text-[#5B3758] shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-6 pl-9 pr-6 text-sm sm:text-[15px] text-[#29242A]/85 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-[#5B3758] text-[#FFF9F5] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl font-semibold">Still have a project-specific question?</h2>
              <p className="text-sm text-[#FFF9F5]/80 mt-1">
                Speak directly with our team or outline your requirement online.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/request-a-quote')}
              className="px-6 py-3.5 bg-[#F46A83] text-[#29242A] font-display font-semibold text-sm whitespace-nowrap cursor-pointer"
            >
              Discuss Your Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   PRIVACY POLICY & TERMS PAGES
============================================================================ */
export const PrivacyPolicyPage: React.FC = () => (
  <div>
    <PageHeader
      kicker="Legal & Data Handling"
      title="Privacy Policy"
      subtitle="How Strata Heavy Lift collects, uses, and protects information submitted through project enquiries and contact forms."
      dark={false}
    />
    <section className="bg-[#FFF9F5] py-16">
      <div className="max-w-[860px] mx-auto px-6 sm:px-10 space-y-8 text-sm sm:text-base text-[#29242A]/85 leading-relaxed">
        <div className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#5B3758]">
            1. Information Submitted Through Enquiries
          </h2>
          <p>
            When you submit a crane rental enquiry through the Project Requirement Studio or Contact
            form, we collect the contact details, project location, approximate load descriptions,
            and optional site photographs or documents you choose to provide.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#5B3758]">
            2. Purpose of Collection
          </h2>
          <p>
            Submitted details are used solely to review your lifting requirement, evaluate equipment
            suitability, coordinate site assessments, and communicate with you regarding your
            project enquiry.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#5B3758]">
            3. Confidentiality of Site Documents
          </h2>
          <p>
            Site drawings, machinery specifications, and facility photographs shared during
            quotation review are handled strictly for lifting assessment and scheduling coordination.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#5B3758]">
            4. Contact Regarding Your Data
          </h2>
          <p>
            To request updates or removal of previously submitted enquiry details, please contact{' '}
            <span className="font-medium text-[#5B3758]">{COMPANY_INFO.email}</span>.
          </p>
        </div>
      </div>
    </section>
  </div>
);

export const TermsPage: React.FC = () => (
  <div>
    <PageHeader
      kicker="Legal & Operational Scope"
      title="Terms and Conditions"
      subtitle="General website terms and project quotation conditions governing enquiries made with Strata Heavy Lift."
      dark={false}
    />
    <section className="bg-[#FFF9F5] py-16">
      <div className="max-w-[860px] mx-auto px-6 sm:px-10 space-y-8 text-sm sm:text-base text-[#29242A]/85 leading-relaxed">
        <div className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#5B3758]">
            1. Website Information
          </h2>
          <p>
            Information presented on this website describes general crane rental and heavy lifting
            capabilities. Final equipment suitability, lifting arrangements, and project pricing are
            confirmed only following written project assessment and mutual agreement.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#5B3758]">
            2. Project Enquiries &amp; Scheduling
          </h2>
          <p>
            Submitting an enquiry through the Project Requirement Studio initiates an operational
            review and does not constitute a confirmed crane booking until schedule, site conditions,
            and commercial terms are formally accepted.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-semibold text-[#5B3758]">
            3. Site Readiness &amp; Accuracy of Load Data
          </h2>
          <p>
            Accurate load weight, centre-of-gravity information, ground bearing disclosure, and
            clear site access remain essential to every agreed crane rental arrangement.
          </p>
        </div>
      </div>
    </section>
  </div>
);

/* ============================================================================
   404 ERROR PAGE
============================================================================ */
export const NotFoundPage: React.FC = () => {
  const { navigate } = useRouter();
  return (
    <section className="bg-[#FFF9F5] bg-engineering-grid-light py-24 lg:py-32">
      <div className="max-w-[840px] mx-auto px-6 sm:px-10 text-center space-y-6">
        <p className="font-mono text-sm text-[#B64C6D] tabular-nums">Error 404 · Route Not Found</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#5B3758]">
          This lifting coordinate doesn&apos;t exist.
        </h1>
        <p className="text-base text-[#29242A]/80 max-w-lg mx-auto">
          The page you requested may have moved or been renamed. Return to the homepage or explore
          our eight crane rental services directly.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-6 py-3.5 bg-[#5B3758] text-[#FFF9F5] font-display font-semibold text-sm cursor-pointer"
          >
            Return to Homepage
          </button>
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="px-6 py-3.5 bg-[#F46A83] text-[#29242A] font-display font-semibold text-sm cursor-pointer"
          >
            Explore Services
          </button>
        </div>
      </div>
    </section>
  );
};
