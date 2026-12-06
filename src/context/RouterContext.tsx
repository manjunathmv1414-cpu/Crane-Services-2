import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  COMPANY_INFO,
  HOMEPAGE_FAQS,
  INDUSTRIES,
  INSIGHT_ARTICLES,
  PROJECT_STORIES,
  SERVICES,
} from '../data/siteData';

interface NavigateOptions {
  preselectService?: string;
  hash?: string;
}

interface RouterContextValue {
  pathname: string;
  preselectedService: string;
  setPreselectedService: (serviceTitle: string) => void;
  navigate: (to: string, options?: NavigateOptions) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0] || '/';
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean;
}

function updateMetaTag(selector: string, attribute: 'content', value: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (selector.includes('property=')) {
      const match = selector.match(/property="([^"]+)"/);
      if (match) el.setAttribute('property', match[1]);
    } else if (selector.includes('name=')) {
      const match = selector.match(/name="([^"]+)"/);
      if (match) el.setAttribute('name', match[1]);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attribute, value);
}

function updateDynamicJsonLd(schemaObj: Record<string, unknown> | null) {
  const existing = document.getElementById('dynamic-route-schema');
  if (!schemaObj) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.id = 'dynamic-route-schema';
  script.setAttribute('type', 'application/ld+json');
  script.textContent = JSON.stringify(schemaObj);
  if (!existing) {
    document.head.appendChild(script);
  }
}

function resolveRouteSeo(pathname: string): {
  title: string;
  description: string;
  schema: Record<string, unknown> | null;
} {
  if (pathname === '/') {
    return {
      title: `${COMPANY_INFO.brandName} | Crane Rental & Heavy Lifting Solutions`,
      description:
        'Professional crane rental services and heavy lifting solutions for construction, industrial machinery movement, structural installation, and infrastructure projects.',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOMEPAGE_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    };
  }

  if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '');
    const service = SERVICES.find((s) => s.slug === slug);
    if (service) {
      return {
        title: service.seoTitle,
        description: service.seoDescription,
        schema: {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.seoDescription,
          provider: {
            '@type': 'LocalBusiness',
            name: COMPANY_INFO.brandName,
          },
          serviceType: service.title,
        },
      };
    }
  }

  if (pathname.startsWith('/industries/')) {
    const slug = pathname.replace('/industries/', '');
    const ind = INDUSTRIES.find((i) => i.slug === slug);
    if (ind) {
      return {
        title: ind.seoTitle,
        description: ind.seoDescription,
        schema: {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `${ind.title} Crane Rental Support`,
          description: ind.seoDescription,
          provider: { '@type': 'LocalBusiness', name: COMPANY_INFO.brandName },
        },
      };
    }
  }

  if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '');
    const proj = PROJECT_STORIES.find((p) => p.slug === slug);
    if (proj) {
      return {
        title: `${proj.title} | Projects | ${COMPANY_INFO.brandName}`,
        description: proj.environmentSummary,
        schema: null,
      };
    }
  }

  if (pathname.startsWith('/insights/')) {
    const slug = pathname.replace('/insights/', '');
    const art = INSIGHT_ARTICLES.find((a) => a.slug === slug);
    if (art) {
      return {
        title: art.seoTitle,
        description: art.seoDescription,
        schema: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: art.title,
          description: art.seoDescription,
          publisher: { '@type': 'Organization', name: COMPANY_INFO.brandName },
        },
      };
    }
  }

  const staticMeta: Record<string, { title: string; description: string }> = {
    '/about': {
      title: `About Us | ${COMPANY_INFO.brandName}`,
      description:
        'Learn how Strata Heavy Lift approaches project-focused crane rental, practical requirement assessment, and transparent industrial lifting coordination.',
    },
    '/services': {
      title: `Crane Rental Services | ${COMPANY_INFO.brandName}`,
      description:
        'Explore our eight specialised crane rental and heavy lifting services for construction, manufacturing, warehousing, and infrastructure projects.',
    },
    '/equipment': {
      title: `Equipment & Specifications | ${COMPANY_INFO.brandName}`,
      description:
        'Review crane categories and structured specification profiles matched to real project load, reach, and site access requirements.',
    },
    '/industries': {
      title: `Industries Served | ${COMPANY_INFO.brandName}`,
      description:
        'Crane rental and heavy lifting support across construction, infrastructure, manufacturing, warehousing, heavy machinery, and EPC engineering.',
    },
    '/projects': {
      title: `Project Stories & Operational Environments | ${COMPANY_INFO.brandName}`,
      description:
        'Explore real industrial lifting environments across construction, machinery movement, equipment loading, structural steel, and infrastructure.',
    },
    '/process': {
      title: `Work Process & Lift Planning | ${COMPANY_INFO.brandName}`,
      description:
        'Discover our structured four-stage lift planning methodology: Understand, Assess, Coordinate, and Execute.',
    },
    '/insights': {
      title: `Insights & Lift Planning Guides | ${COMPANY_INFO.brandName}`,
      description:
        'Technical guides and operational insights on crane rental planning, site access preparation, industrial machinery relocation, and structural lifts.',
    },
    '/request-a-quote': {
      title: `Request a Crane Rental Quote | ${COMPANY_INFO.brandName}`,
      description:
        'Use the Project Requirement Studio to share your lifting scope, site access details, and project schedule for tailored crane rental support.',
    },
    '/contact': {
      title: `Contact Us | ${COMPANY_INFO.brandName}`,
      description:
        'Speak directly with Strata Heavy Lift to discuss your upcoming crane rental, machinery movement, or heavy lifting project requirements.',
    },
    '/faq': {
      title: `Frequently Asked Questions | ${COMPANY_INFO.brandName}`,
      description:
        'Clear answers about our crane rental services, machinery movement support, quote requirements, and project scheduling.',
    },
    '/privacy-policy': {
      title: `Privacy Policy | ${COMPANY_INFO.brandName}`,
      description: 'How Strata Heavy Lift handles project enquiry data, site documents, and contact information.',
    },
    '/terms-and-conditions': {
      title: `Terms and Conditions | ${COMPANY_INFO.brandName}`,
      description: 'Website usage terms and general project enquiry guidelines for Strata Heavy Lift.',
    },
  };

  if (staticMeta[pathname]) {
    return { ...staticMeta[pathname], schema: null };
  }

  return {
    title: `Page Not Found | ${COMPANY_INFO.brandName}`,
    description: 'The requested page could not be located. Return to Strata Heavy Lift to explore crane rental services.',
    schema: null,
  };
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pathname, setPathname] = useState<string>(() => normalizePath(window.location.pathname));
  const [preselectedService, setPreselectedService] = useState<string>('');

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const seo = resolveRouteSeo(pathname);
    document.title = seo.title;
    updateMetaTag('meta[name="description"]', 'content', seo.description);
    updateMetaTag('meta[property="og:title"]', 'content', seo.title);
    updateMetaTag('meta[property="og:description"]', 'content', seo.description);
    updateMetaTag('meta[name="twitter:title"]', 'content', seo.title);
    updateMetaTag('meta[name="twitter:description"]', 'content', seo.description);
    updateDynamicJsonLd(seo.schema);
  }, [pathname]);

  const navigate = useCallback((to: string, options?: NavigateOptions) => {
    if (options?.preselectService) {
      setPreselectedService(options.preselectService);
    }

    const [pathPart, inlineHash] = to.split('#');
    const targetPath = normalizePath(pathPart || '/');
    const targetHash = options?.hash || inlineHash;

    if (targetPath !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', targetHash ? `${targetPath}#${targetHash}` : targetPath);
      setPathname(targetPath);
    } else if (targetHash) {
      window.history.replaceState({}, '', `${targetPath}#${targetHash}`);
    }

    if (targetHash) {
      window.setTimeout(() => {
        const targetEl = document.getElementById(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const value = useMemo(
    () => ({
      pathname,
      preselectedService,
      setPreselectedService,
      navigate,
    }),
    [pathname, preselectedService, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
};

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
