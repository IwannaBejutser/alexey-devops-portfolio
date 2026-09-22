import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { ContactSection } from './components/portfolio/ContactSection';
import {
  DirectionStory,
  LabStory,
} from './components/portfolio/ScrollSections';
import { HeroSection } from './components/portfolio/HeroSection';
import { KnowledgeSection } from './components/portfolio/KnowledgeSection';
import { ProfileSection } from './components/portfolio/ProfileSection';
import { SiteHeader } from './components/portfolio/SiteHeader';
import { TerminalSection } from './components/portfolio/TerminalSection';
import { ResumeSection } from './components/portfolio/ResumeSection';
import { BootSequence } from './components/portfolio/BootSequence';
import { SeoController } from './components/portfolio/SeoController';
import { NotFoundPage } from './components/portfolio/NotFoundPage';

import { T, type Lang } from './content/portfolio';

function readLanguage(): Lang {
  if (typeof window === 'undefined') return 'en';
  const pathLang = window.location.pathname.split('/')[1];
  if (pathLang === 'ru' || pathLang === 'en') return pathLang;
  return localStorage.getItem('alexey-lang') === 'ru' ? 'ru' : 'en';
}

// ── Helper Components ─────────────────────────────────────────────────────────
// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const stored = localStorage.getItem('alexey-theme') as
      'dark' | 'light' | null;
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  const [lang, setLang] = useState<Lang>(readLanguage);

  const [scrolled, setScrolled] = useState(false);
  const [activeNode, setActiveNode] = useState<{
    name: string;
    desc: string;
  } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  const contactRef = useRef<HTMLElement>(null);
  const scrollFrameRef = useRef<number | null>(null);
  const t = T[lang];

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('alexey-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('alexey-lang', lang);
    // Give the root history entry a language before any anchor navigation.
    if (window.location.pathname === '/') {
      window.history.replaceState(
        window.history.state,
        '',
        `/${lang}/${window.location.search}${window.location.hash}`,
      );
    }
  }, [lang]);

  useEffect(() => {
    const onPop = () => setLang(readLanguage());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const targetId = window.location.hash.slice(1);
    if (!targetId) return;
    let active = true;
    const alignTarget = () => {
      if (active) document.getElementById(targetId)?.scrollIntoView();
    };
    const frame = window.requestAnimationFrame(alignTarget);
    void document.fonts?.ready.then(alignTarget);
    return () => {
      active = false;
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 60);

      if (
        contactRef.current &&
        contactRef.current.getBoundingClientRect().top <
          window.innerHeight * 0.9
      ) {
        setContactVisible(true);
      }
    };

    const onScroll = () => {
      if (scrollFrameRef.current !== null) return;
      scrollFrameRef.current = window.requestAnimationFrame(() => {
        scrollFrameRef.current = null;
        updateScrollState();
      });
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollFrameRef.current);
      }
    };
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, '', `#${id}`);
    }
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      });
    });
  };

  const toggleTheme = () => setTheme((p) => (p === 'dark' ? 'light' : 'dark'));
  const toggleLang = () => {
    const next = lang === 'en' ? 'ru' : 'en';
    window.history.pushState(
      null,
      '',
      `/${next}/${window.location.search}${window.location.hash}`,
    );
    setLang(next);
  };

  const knownPath = /^\/(?:ru\/?|en\/?)?$/.test(window.location.pathname);

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative isolate min-h-screen bg-background text-foreground"
        style={{ fontFamily: "'Manrope', sans-serif" }}
      >
        <SeoController lang={lang} />
        <BootSequence lang={lang} />
        {!knownPath ? (
          <NotFoundPage lang={lang} />
        ) : (
          <>
            <a href="#main-content" className="skip-link">
              {lang === 'ru' ? 'К содержимому' : 'Skip to content'}
            </a>
            <SiteHeader
              copy={t}
              lang={lang}
              theme={theme}
              scrolled={scrolled}
              mobileOpen={mobileMenuOpen}
              onNavigate={scrollTo}
              onToggleLang={toggleLang}
              onToggleTheme={toggleTheme}
              onToggleMobile={() => setMobileMenuOpen((open) => !open)}
            />

            <main id="main-content" tabIndex={-1} className="relative z-10">
              <HeroSection hero={t.hero} />

              <DirectionStory lang={lang} />

              <KnowledgeSection
                knowledge={t.knowledge}
                activeNode={activeNode}
                onSelect={setActiveNode}
                lang={lang}
              />

              <LabStory lang={lang} />
              <TerminalSection lang={lang} />

              <ProfileSection background={t.bg} profile={t.profile} />
              <ResumeSection lang={lang} />
              <ContactSection
                contact={t.contact}
                visible={contactVisible}
                sectionRef={contactRef}
              />
            </main>
          </>
        )}
      </div>
    </MotionConfig>
  );
}
