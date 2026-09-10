import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { SEO, SITE_ORIGIN } from './src/app/content/seo';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'localized-html',
      enforce: 'post',
      generateBundle(_, bundle) {
        const index = bundle['index.html'];
        if (!index || index.type !== 'asset') return;
        const escape = (value: string) =>
          value
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;');
        for (const lang of ['en', 'ru'] as const) {
          const copy = SEO[lang];
          let html = String(index.source)
            .replace('<html lang="en">', `<html lang="${lang}">`)
            .replace(
              /<title>.*?<\/title>/,
              `<title>${escape(copy.title)}</title>`,
            );
          const values: Record<string, string> = {
            description: copy.description,
            'og:title': copy.title,
            'og:description': copy.description,
            'og:locale': copy.locale,
            'og:locale:alternate': SEO[lang === 'ru' ? 'en' : 'ru'].locale,
            'og:url': `${SITE_ORIGIN}/${lang}/`,
            'og:image:alt': copy.imageAlt,
            'twitter:title': copy.title,
            'twitter:description': copy.description,
          };
          html = html.replace(
            /<meta\s+(name|property)="([^"]+)"\s+content="[^"]*"\s*\/>/g,
            (tag, attribute: string, key: string) =>
              values[key]
                ? `<meta ${attribute}="${key}" content="${escape(values[key])}" />`
                : tag,
          );
          html = html.replace(
            /<link rel="canonical"[^>]*>/,
            `<link rel="canonical" href="${SITE_ORIGIN}/${lang}/" />`,
          );
          if (lang === 'ru') {
            const preloads = Object.keys(bundle)
              .filter((name) =>
                /(?:manrope|oswald)-cyrillic.*\.woff2$/.test(name),
              )
              .map(
                (name) =>
                  `<link rel="preload" href="/${name}" as="font" type="font/woff2" crossorigin />`,
              )
              .join('');
            html = html.replace('</head>', `${preloads}</head>`);
          }
          this.emitFile({
            type: 'asset',
            fileName: `${lang}/index.html`,
            source: html,
          });
        }
      },
    },
  ],
  assetsInclude: ['**/*.svg', '**/*.csv'],
});
