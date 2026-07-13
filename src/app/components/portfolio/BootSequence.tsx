import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export function BootSequence({ lang }: { lang: 'en' | 'ru' }) {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(
    () => !sessionStorage.getItem('alexey-boot-seen'),
  );

  useEffect(() => {
    if (!visible) return;
    sessionStorage.setItem('alexey-boot-seen', 'true');
    const timer = window.setTimeout(() => setVisible(false), 1050);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && !reduceMotion && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[90] flex items-end bg-background px-6 pb-8 md:px-10 md:pb-10"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          aria-hidden="true"
        >
          <div className="w-full font-mono text-[10px] tracking-[0.12em]">
            <div className="mb-3 flex items-center justify-between text-muted-foreground">
              <span>
                {lang === 'ru'
                  ? 'ИНИЦИАЛИЗАЦИЯ СИСТЕМЫ'
                  : 'SYSTEM INITIALIZATION'}
              </span>
              <span>READY / 01</span>
            </div>
            <div className="h-px overflow-hidden bg-border">
              <motion.div
                className="h-full origin-left bg-[var(--brand)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
              />
            </div>
            <motion.p
              className="mt-3 text-[var(--brand)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.68, duration: 0.12 }}
            >
              PORTFOLIO / ONLINE
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
