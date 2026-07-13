import { useEffect } from 'react';

export function NotFoundPage({ lang }: { lang: 'en' | 'ru' }) {
  const isRu = lang === 'ru';
  useEffect(() => {
    document.title = isRu
      ? '404 — Маршрут не найден | Алексей DevOps'
      : '404 — Route not found | Alexey DevOps';
    document
      .querySelector<HTMLMetaElement>('meta[name="robots"]')
      ?.setAttribute('content', 'noindex, follow');
  }, [isRu]);

  return (
    <main className="relative flex min-h-screen items-center overflow-hidden px-6 py-20 md:px-10">
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full text-border"
        aria-hidden="true"
      >
        <g fill="none" stroke="currentColor" opacity="0.4">
          <path d="M0 120H360L520 280H850L1040 90H1200" />
          <path
            d="M0 560H300L480 380H770L930 540H1200"
            strokeDasharray="5 12"
          />
          <circle cx="520" cy="280" r="12" />
          <circle cx="770" cy="380" r="12" />
        </g>
      </svg>
      <div className="relative z-10 max-w-5xl">
        <p className="font-mono text-[10px] tracking-[0.16em] text-[var(--brand)]">
          SYS / 404 · ROUTE_NOT_FOUND
        </p>
        <h1 className="mt-7 font-['Oswald'] text-[clamp(5rem,20vw,15rem)] font-bold leading-[0.82]">
          404
        </h1>
        <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-muted-foreground">
          {isRu
            ? 'Запрошенная нода не отвечает. Основной маршрут портфолио остаётся доступен.'
            : 'The requested node is not responding. The main portfolio route is still available.'}
        </p>
        <a
          href="/"
          className="mt-10 inline-flex min-h-12 items-center border border-[var(--brand)] px-5 font-mono text-[10px] tracking-[0.14em] text-[var(--brand)] transition-colors hover:bg-[var(--brand)] hover:text-background"
        >
          {isRu ? 'ВЕРНУТЬСЯ В СИСТЕМУ' : 'RETURN TO SYSTEM'}
        </a>
      </div>
    </main>
  );
}
