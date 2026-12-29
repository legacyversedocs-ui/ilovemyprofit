import type { FaqItem } from '@/components/Faq';

export function faqJsonLd(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function appJsonLd(name: string, path: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    url: `https://ilovemyprofit.com${path}`,
    description,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
}
