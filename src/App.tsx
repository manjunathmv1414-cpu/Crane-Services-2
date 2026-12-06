import React from 'react';
import { INDUSTRIES, INSIGHT_ARTICLES, PROJECT_STORIES, SERVICES } from './data/siteData';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import {
  AboutPage,
  ContactPage,
  EquipmentPage,
  FaqPage,
  IndustriesPage,
  IndustryDetailPage,
  InsightDetailPage,
  InsightsPage,
  NotFoundPage,
  PrivacyPolicyPage,
  ProcessPage,
  ProjectDetailPage,
  ProjectsPage,
  RequestQuotePage,
  ServicesHubPage,
  TermsPage,
} from './pages/InnerPages';

const RouteRenderer: React.FC = () => {
  const { pathname } = useRouter();

  if (pathname === '/') return <HomePage />;
  if (pathname === '/about') return <AboutPage />;
  if (pathname === '/services') return <ServicesHubPage />;
  if (pathname === '/equipment') return <EquipmentPage />;
  if (pathname === '/industries') return <IndustriesPage />;
  if (pathname === '/projects') return <ProjectsPage />;
  if (pathname === '/process') return <ProcessPage />;
  if (pathname === '/insights') return <InsightsPage />;
  if (pathname === '/request-a-quote') return <RequestQuotePage />;
  if (pathname === '/contact') return <ContactPage />;
  if (pathname === '/faq') return <FaqPage />;
  if (pathname === '/privacy-policy') return <PrivacyPolicyPage />;
  if (pathname === '/terms-and-conditions') return <TermsPage />;

  if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '');
    const found = SERVICES.find((s) => s.slug === slug);
    return found ? <ServiceDetailPage service={found} /> : <NotFoundPage />;
  }

  if (pathname.startsWith('/industries/')) {
    const slug = pathname.replace('/industries/', '');
    const found = INDUSTRIES.find((i) => i.slug === slug);
    return found ? <IndustryDetailPage industry={found} /> : <NotFoundPage />;
  }

  if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '');
    const found = PROJECT_STORIES.find((p) => p.slug === slug);
    return found ? <ProjectDetailPage project={found} /> : <NotFoundPage />;
  }

  if (pathname.startsWith('/insights/')) {
    const slug = pathname.replace('/insights/', '');
    const found = INSIGHT_ARTICLES.find((a) => a.slug === slug);
    return found ? <InsightDetailPage article={found} /> : <NotFoundPage />;
  }

  return <NotFoundPage />;
};

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#FFF9F5] text-[#29242A]">
        <Navbar />
        <main className="flex-1">
          <RouteRenderer />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
