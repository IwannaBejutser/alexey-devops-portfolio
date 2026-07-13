import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { ContactSection } from './components/portfolio/ContactSection';
import { DirectionSection } from './components/portfolio/DirectionSection';
import { FeaturedLabSection } from './components/portfolio/FeaturedLabSection';
import { HeroSection } from './components/portfolio/HeroSection';
import { KnowledgeSection } from './components/portfolio/KnowledgeSection';
import { ProfileSection } from './components/portfolio/ProfileSection';
import { SiteHeader } from './components/portfolio/SiteHeader';
import { InfraTopologySVG } from './components/portfolio/InfraTopology';
import { TerminalSection } from './components/portfolio/TerminalSection';
import { ResumeSection } from './components/portfolio/ResumeSection';
import { BootSequence } from './components/portfolio/BootSequence';
import { SeoController } from './components/portfolio/SeoController';
import { NotFoundPage } from './components/portfolio/NotFoundPage';

import { T, type Lang } from './content/portfolio';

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

  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    return (localStorage.getItem('alexey-lang') as Lang) || 'en';
  });

  const [scrolled, setScrolled] = useState(false);
  const [directionStep, setDirectionStep] = useState(0);
  const [directionProgress, setDirectionProgress] = useState(0);
  const [labStage, setLabStage] = useState(0);
  const [labProgress, setLabProgress] = useState(0);
  const [activeNode, setActiveNode] = useState<{
    name: string;
    desc: string;
  } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  const directionRef = useRef<HTMLElement>(null);
  const labRef = useRef<HTMLDivElement>(null);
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
  }, [lang]);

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

      if (directionRef.current && directionRef.current.offsetHeight > 0) {
        const rect = directionRef.current.getBoundingClientRect();
        const scrollableDistance = Math.max(
          1,
          directionRef.current.offsetHeight - window.innerHeight,
        );
        const progress = Math.min(
          1,
          Math.max(0, -rect.top / scrollableDistance),
        );
        setDirectionProgress(progress);
        setDirectionStep(Math.min(3, Math.round(progress * 3)));
      }

      if (labRef.current) {
        const rect = labRef.current.getBoundingClientRect();
        const scrollableDistance = Math.max(
          1,
          labRef.current.offsetHeight - window.innerHeight,
        );
        const progress = Math.min(
          1,
          Math.max(0, -rect.top / scrollableDistance),
        );
        setLabProgress(progress);
        setLabStage(Math.min(4, Math.round(progress * 4)));
      }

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
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const toggleTheme = () => setTheme((p) => (p === 'dark' ? 'light' : 'dark'));
  const toggleLang = () => setLang((p) => (p === 'en' ? 'ru' : 'en'));

  const knownPath = window.location.pathname === '/';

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

              <DirectionSection
                copy={t.dir}
                step={directionStep}
                progress={directionProgress}
                lang={lang}
                sectionRef={directionRef}
              />

              <KnowledgeSection
                knowledge={t.knowledge}
                activeNode={activeNode}
                onSelect={setActiveNode}
                lang={lang}
              />

              <TerminalSection lang={lang} />

              <FeaturedLabSection
                lab={t.lab}
                stage={labStage}
                progress={labProgress}
                lang={lang}
                sectionRef={labRef}
                topology={<InfraTopologySVG stage={labStage} lang={lang} />}
              />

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
