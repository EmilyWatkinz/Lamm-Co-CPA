import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://lammcocpa.com';
const DEFAULT_DESCRIPTION = 'Lamm & Company CPA provides trusted tax preparation, accounting, payroll, bookkeeping, and business advisory services across Idaho and remotely nationwide.';

const PAGE_SEO = {
  '/': { title: 'Lamm & Company CPA | Idaho Tax & Accounting Services', description: DEFAULT_DESCRIPTION },
  '/about': { title: 'About Our CPA Team | Lamm & Company CPA', description: 'Meet the Lamm & Company CPA team serving individuals, families, farmers, and businesses in Idaho and nationwide.' },
  '/services': { title: 'Accounting & Tax Services | Lamm & Company CPA', description: 'Explore tax preparation, bookkeeping, payroll, tax planning, QuickBooks setup, business consulting, and CFO services.' },
  '/resources': { title: 'Tax and Accounting Resources | Lamm & Company CPA', description: 'Access useful tax, accounting, business, and financial planning resources from Lamm & Company CPA.' },
  '/resources/documents': { title: 'Downloadable Tax Documents | Lamm & Company CPA', description: 'Download tax forms and client documents offered by Lamm & Company CPA.' },
  '/blog': { title: 'Accounting & Tax Blog | Lamm & Company CPA', description: 'Read practical tax, accounting, business startup, and financial guidance from Lamm & Company CPA.' },
  '/blog/setting-up-new-business': { title: 'Setting Up a New Business | Lamm & Company CPA', description: 'Learn key tax, entity, accounting, and bookkeeping considerations when starting a new business.' },
  '/blog/tax-prep-4-u': { title: 'Tax Preparation for You | Lamm & Company CPA', description: 'Helpful tax preparation guidance to help individuals and businesses get organized for tax season.' },
  '/blog/how-do-i-file': { title: 'How Do I File My Taxes? | Lamm & Company CPA', description: 'Understand the basic options and steps for filing individual tax returns.' },
  '/reviews': { title: 'Client Reviews | Lamm & Company CPA', description: 'Read client experiences and reviews of Lamm & Company CPA and our accounting and tax services.' },
  '/tax-calendar': { title: 'Tax Calendar & Filing Deadlines | Lamm & Company CPA', description: 'View important federal and state tax calendar dates and filing deadlines.' },
  '/locations': { title: 'CPA Office Locations in Idaho | Lamm & Company CPA', description: 'Find Lamm & Company CPA offices in McCall, Boise, Grangeville, Fruitland, Emmett, Weiser, and Kuna, Idaho.' },
  '/secure-upload': { title: 'Secure Document Upload | Lamm & Company CPA', description: 'Submit documents securely to Lamm & Company CPA.', noindex: true },
  '/pay-bill': { title: 'Pay Your CPA Invoice | Lamm & Company CPA', description: 'Pay a Lamm & Company CPA invoice securely.', noindex: true },
  '/employee-portal': { title: 'Employee Portal | Lamm & Company CPA', description: 'Employee access for Lamm & Company CPA team members.', noindex: true },
  '/job-openings': { title: 'Job Openings | Careers at Lamm & Company CPA', description: 'Explore current career opportunities at Lamm & Company CPA.' },
};

function setMeta(selector, attribute, value) {
  let element = document.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    const [attributeName, attributeValue] = selector.includes('name=')
      ? ['name', selector.match(/name="([^"]+)"/)?.[1]]
      : ['property', selector.match(/property="([^"]+)"/)?.[1]];
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

function setLink(rel, href) {
  let element = document.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const config = PAGE_SEO[pathname] || {
      title: 'Lamm & Company CPA',
      description: DEFAULT_DESCRIPTION,
    };
    const canonicalUrl = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;
    const imageUrl = `${SITE_URL}/Logo_lammnew.jpg`;

    document.title = config.title;

    setMeta('meta[name="description"]', 'content', config.description);
    setMeta('meta[name="robots"]', 'content', config.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('meta[name="googlebot"]', 'content', config.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    setMeta('meta[property="og:type"]', 'content', pathname.startsWith('/blog/') ? 'article' : 'website');
    setMeta('meta[property="og:site_name"]', 'content', 'Lamm & Company CPA');
    setMeta('meta[property="og:title"]', 'content', config.title);
    setMeta('meta[property="og:description"]', 'content', config.description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[property="og:image"]', 'content', imageUrl);
    setMeta('meta[property="og:image:alt"]', 'content', 'Lamm & Company CPA');
    setMeta('meta[property="og:locale"]', 'content', 'en_US');

    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'content', config.title);
    setMeta('meta[name="twitter:description"]', 'content', config.description);
    setMeta('meta[name="twitter:image"]', 'content', imageUrl);

    setLink('canonical', canonicalUrl);

    let organizationScript = document.querySelector('script[data-seo="organization"]');
    if (!organizationScript) {
      organizationScript = document.createElement('script');
      organizationScript.type = 'application/ld+json';
      organizationScript.dataset.seo = 'organization';
      document.head.appendChild(organizationScript);
    }
    organizationScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'AccountingService',
      '@id': `${SITE_URL}/#organization`,
      name: 'Lamm & Company CPA',
      url: SITE_URL,
      logo: imageUrl,
      image: imageUrl,
      telephone: '+1-208-634-2351',
      email: 'info@lammcocpa.com',
      description: DEFAULT_DESCRIPTION,
      foundingDate: '1989',
      areaServed: ['Idaho', 'United States', 'International'],
      sameAs: [
        'https://www.facebook.com/lammcocpa/',
        'https://www.linkedin.com/company/lamm-&-company-cpa/',
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: '311 Deinhard Lane',
        addressLocality: 'McCall',
        addressRegion: 'ID',
        postalCode: '83638',
        addressCountry: 'US',
      },
    });

    let breadcrumbScript = document.querySelector('script[data-seo="breadcrumbs"]');
    if (!breadcrumbScript) {
      breadcrumbScript = document.createElement('script');
      breadcrumbScript.type = 'application/ld+json';
      breadcrumbScript.dataset.seo = 'breadcrumbs';
      document.head.appendChild(breadcrumbScript);
    }
    const segments = pathname.split('/').filter(Boolean);
    const breadcrumbItems = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }];
    let currentPath = '';
    segments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: index + 2,
        name: PAGE_SEO[currentPath]?.title?.replace(/ \| Lamm & Company CPA$/, '') || segment.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
        item: `${SITE_URL}${currentPath}`,
      });
    });
    breadcrumbScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });
  }, [pathname]);

  return null;
}
