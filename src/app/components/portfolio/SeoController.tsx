import { useEffect } from 'react';

const copy = {
  en: {
    title: 'Alexey — Junior DevOps Engineer | Linux & Automation',
    description:
      "Alexey's DevOps portfolio: Linux infrastructure, networking, monitoring, containers, CI/CD and automation practice.",
    imageAlt: 'Alexey — DevOps Engineer portfolio',
    locale: 'en_US',
  },
  ru: {
    title: 'Алексей — Junior DevOps Engineer | Linux и автоматизация',
    description:
      'DevOps-портфолио Алексея: Linux-инфраструктура, сети, мониторинг, контейнеры, CI/CD и автоматизация.',
    imageAlt: 'Портфолио Алексея — DevOps Engineer',
    locale: 'ru_RU',
  },
};

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.append(meta);
  }
  meta.content = content;
}

export function SeoController({ lang }: { lang: 'en' | 'ru' }) {
  useEffect(() => {
    const current = copy[lang];
    const origin = window.location.origin;
    const pageUrl = `${origin}/`;
    const imageUrl = `${origin}/og-image.png`;

    document.documentElement.lang = lang;
    document.title = current.title;
    setMeta('name', 'description', current.description);
    setMeta('property', 'og:title', current.title);
    setMeta('property', 'og:description', current.description);
    setMeta('property', 'og:locale', current.locale);
    setMeta('property', 'og:url', pageUrl);
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:image:alt', current.imageAlt);
    setMeta('name', 'twitter:title', current.title);
    setMeta('name', 'twitter:description', current.description);
    setMeta('name', 'twitter:image', imageUrl);

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = pageUrl;

    let schema = document.querySelector<HTMLScriptElement>('#person-schema');
    if (!schema) {
      schema = document.createElement('script');
      schema.id = 'person-schema';
      schema.type = 'application/ld+json';
      document.head.append(schema);
    }
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: lang === 'ru' ? 'Алексей' : 'Alexey',
      jobTitle: 'Junior DevOps Engineer',
      url: pageUrl,
      email: 'mailto:jutserjutserov@gmail.com',
      sameAs: ['https://github.com/IwannaBejutser', 'https://t.me/pouuop'],
      knowsAbout: [
        'Linux',
        'Computer networking',
        'Docker',
        'CI/CD',
        'Zabbix',
        'PostgreSQL',
        'Infrastructure automation',
      ],
    });
  }, [lang]);

  return null;
}
