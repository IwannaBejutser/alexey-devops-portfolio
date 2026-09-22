import { AnimatePresence, motion } from 'motion/react';
import type { MouseEvent } from 'react';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

interface HeaderCopy {
  logo: string;
  logoSub: string;
  nav: Array<{ id: string; label: string }>;
}

export function SiteHeader({
  copy,
  lang,
  theme,
  scrolled,
  mobileOpen,
  onNavigate,
  onToggleLang,
  onToggleTheme,
  onToggleMobile,
}: {
  copy: HeaderCopy;
  lang: 'en' | 'ru';
  theme: 'dark' | 'light';
  scrolled: boolean;
  mobileOpen: boolean;
  onNavigate: (id: string) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onToggleMobile: () => void;
}) {
  const navLabel = lang === 'ru' ? 'Основная навигация' : 'Primary navigation';
  const navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    onNavigate(id);
  };
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'border-b border-border bg-background/95 backdrop-blur-sm' : ''}`}
    >
      <div className="flex items-center justify-between px-6 py-4 md:px-10">
        <a
          href="#hero"
          onClick={(event) => navigate(event, 'hero')}
          className="group flex min-h-11 items-center gap-2"
          aria-label={lang === 'ru' ? 'Наверх' : 'Back to top'}
        >
          <span className="font-['Oswald'] text-[15px] font-bold leading-none tracking-[0.15em]">
            {copy.logo}
          </span>
          <span className="font-mono text-[9px] tracking-[0.2em] text-muted-foreground transition-colors group-hover:text-[var(--brand)]">
            / {copy.logoSub}
          </span>
        </a>
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label={navLabel}
        >
          {copy.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => navigate(event, item.id)}
              className="inline-flex min-h-11 items-center px-1 font-mono text-[10px] tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleLang}
            aria-label={
              lang === 'en' ? 'Переключить на русский' : 'Switch to English'
            }
            className="min-h-11 min-w-11 font-mono text-[10px] tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
          >
            {lang === 'en' ? 'RU' : 'EN'}
          </button>
          <button
            onClick={onToggleTheme}
            aria-label={lang === 'ru' ? 'Переключить тему' : 'Toggle theme'}
            className="grid min-h-11 min-w-11 place-items-center text-muted-foreground transition-colors hover:text-foreground"
          >
            {theme === 'dark' ? <SunIcon size={17} /> : <MoonIcon size={17} />}
          </button>
          <button
            onClick={onToggleMobile}
            aria-label={
              mobileOpen
                ? lang === 'ru'
                  ? 'Закрыть навигацию'
                  : 'Close navigation'
                : lang === 'ru'
                  ? 'Открыть навигацию'
                  : 'Open navigation'
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="grid min-h-11 min-w-11 place-items-center text-muted-foreground transition-colors hover:text-foreground md:hidden"
          >
            {mobileOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-background/98 backdrop-blur-sm md:hidden"
            aria-label={navLabel}
          >
            <div className="grid grid-cols-2 px-6 py-3">
              {copy.nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => navigate(event, item.id)}
                  className="inline-flex min-h-11 items-center py-3 text-left font-mono text-[10px] tracking-[0.14em] text-muted-foreground hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
