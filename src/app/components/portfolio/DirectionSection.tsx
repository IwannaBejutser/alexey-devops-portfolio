import { useRef, type RefObject } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useInView,
} from 'motion/react';
import { HRule, Label } from './PortfolioUI';
import { MOTION_EASE } from './motion';

interface DirectionCopy {
  sysLabel: string;
  act1: string[];
  act2: string[];
  act3: string[];
  words: string[];
  body: string;
}

function DirectionFlow({ progress }: { progress: number }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref);
  const nodes = [
    [35, 50],
    [105, 28],
    [105, 76],
    [185, 52],
    [265, 26],
    [265, 78],
    [335, 52],
  ];
  return (
    <svg
      ref={ref}
      viewBox="0 0 370 105"
      className="absolute bottom-12 right-8 w-[34vw] max-w-[520px] text-border opacity-60"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.8">
        <path d="M35 50L105 28M35 50L105 76M105 28L185 52M105 76L185 52M185 52L265 26M185 52L265 78M265 26L335 52M265 78L335 52" />
      </g>
      {nodes.map(([x, y], i) => (
        <motion.g
          key={i}
          animate={{ opacity: i / (nodes.length - 1) <= progress ? 1 : 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <circle
            cx={x}
            cy={y}
            r="9"
            fill="var(--background)"
            stroke="var(--brand)"
          />
          <motion.circle
            cx={x}
            cy={y}
            r="3"
            fill="var(--brand)"
            animate={
              reduceMotion || !inView
                ? { scale: 1 }
                : { scale: [0.7, 1.2, 0.7] }
            }
            transition={{
              duration: 2,
              repeat: reduceMotion ? 0 : Infinity,
              delay: i * 0.15,
            }}
          />
        </motion.g>
      ))}
    </svg>
  );
}

export function DirectionSection({
  copy,
  step,
  progress,
  lang,
  sectionRef,
}: {
  copy: DirectionCopy;
  step: number;
  progress: number;
  lang: 'en' | 'ru';
  sectionRef: RefObject<HTMLElement>;
}) {
  const desktopContent =
    step === 0
      ? copy.act1
      : step === 1
        ? copy.act2
        : step === 3
          ? copy.act3
          : null;
  const mobileContent =
    step === 0
      ? copy.act1
      : step === 1
        ? copy.act2
        : step === 3
          ? copy.act3
          : null;

  return (
    <div id="direction">
      <section
        ref={sectionRef}
        className="scroll-story direction-story relative h-[420svh] md:h-[420vh]"
      >
        <div className="story-reading px-6 py-24">
          <Label>{copy.sysLabel}</Label>
          <h2 className="sr-only">
            {lang === 'ru' ? 'Мой путь в DevOps' : 'My path to DevOps'}
          </h2>
          {[copy.act1, copy.act2, copy.words, copy.act3].map((lines, index) => (
            <div key={index} className="my-12">
              <p className="font-['Oswald'] text-3xl leading-[1.1]">
                {lines.join(' ')}
              </p>
            </div>
          ))}
          <p className="text-base leading-relaxed text-muted-foreground">
            {copy.body}
          </p>
        </div>
        <div className="sticky top-0 hidden h-screen flex-col overflow-hidden bg-background px-10 pb-10 pt-20 md:flex">
          <HRule />
          <div className="flex items-center justify-between pt-8">
            <Label>{copy.sysLabel}</Label>
            <Label className="text-[var(--brand)]">0{step + 1} / 04</Label>
          </div>
          <DirectionFlow progress={progress} />
          <div className="relative z-10 grid flex-1 items-center">
            <AnimatePresence mode="sync">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 56, clipPath: 'inset(20% 0 0 0)' }}
                animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }}
                exit={{ opacity: 0, y: -44 }}
                transition={{ duration: 0.75, ease: MOTION_EASE }}
                className="w-full [grid-area:1/1]"
                data-direction-stage={step}
                data-active="true"
              >
                {desktopContent && (
                  <div
                    className={
                      step === 0 ? 'pl-[8vw]' : 'ml-[18vw] max-w-[72vw]'
                    }
                  >
                    {desktopContent.map((line, index) => (
                      <p
                        key={line}
                        className={`font-['Oswald'] font-semibold leading-[0.9] ${step === 1 && index < 2 ? 'text-muted-foreground' : ''}`}
                        style={{
                          fontSize:
                            step === 1
                              ? 'clamp(4rem,7vw,7.5rem)'
                              : 'clamp(4.5rem,8vw,9rem)',
                        }}
                      >
                        {line}
                      </p>
                    ))}
                    {step === 3 && (
                      <p className="mt-8 max-w-lg text-sm font-light leading-relaxed text-muted-foreground">
                        {copy.body}
                      </p>
                    )}
                  </div>
                )}
                {step === 2 && (
                  <div className="grid grid-cols-12 gap-y-2">
                    {copy.words.map((word, index) => (
                      <motion.p
                        key={word}
                        initial={{ opacity: 0, x: -36 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.08, duration: 0.55 }}
                        className={`col-span-10 font-['Oswald'] font-bold leading-[0.92] text-[var(--brand)] ${index % 2 === 0 ? 'col-start-1' : 'col-start-3'}`}
                        style={{ fontSize: 'clamp(3rem,5.7vw,6rem)' }}
                      >
                        {word}
                      </motion.p>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="relative h-px bg-border">
            <motion.div
              className="absolute inset-y-0 left-0 bg-[var(--brand)]"
              data-direction-progress
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.16, ease: 'linear' }}
            />
          </div>
        </div>

        <div
          className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-background px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-20 md:hidden"
          data-direction-mobile-sticky
        >
          <HRule />
          <div className="flex shrink-0 items-center justify-between pt-5">
            <Label>{copy.sysLabel}</Label>
            <Label className="text-[var(--brand)]">0{step + 1} / 04</Label>
          </div>

          <div className="grid min-h-0 flex-1 items-center py-5">
            <AnimatePresence mode="sync">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 34, clipPath: 'inset(18% 0 0 0)' }}
                animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }}
                exit={{ opacity: 0, y: -28 }}
                transition={{ duration: 0.58, ease: MOTION_EASE }}
                className="w-full min-w-0 [grid-area:1/1]"
                data-direction-mobile-stage={step}
                data-active="true"
              >
                {mobileContent && (
                  <div>
                    {mobileContent.map((line, index) => (
                      <p
                        key={line}
                        className={`font-['Oswald'] font-semibold leading-[0.93] ${step === 1 && index < 2 ? 'text-muted-foreground' : ''}`}
                        style={{
                          fontSize:
                            step === 1
                              ? lang === 'ru'
                                ? 'clamp(2.35rem,11vw,3.5rem)'
                                : 'clamp(2.5rem,12vw,3.8rem)'
                              : lang === 'ru'
                                ? 'clamp(2.7rem,13vw,4rem)'
                                : 'clamp(3rem,14vw,4.3rem)',
                        }}
                      >
                        {line}
                      </p>
                    ))}
                    {step === 3 && (
                      <p className="mt-7 max-w-md text-sm font-light leading-relaxed text-muted-foreground">
                        {copy.body}
                      </p>
                    )}
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-1">
                    {copy.words.map((word, index) => (
                      <motion.p
                        key={word}
                        initial={{ opacity: 0, x: -28 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.07, duration: 0.46 }}
                        className={`font-['Oswald'] text-[clamp(2.7rem,13vw,4rem)] font-bold leading-[0.94] text-[var(--brand)] ${index % 2 ? 'pl-7' : ''}`}
                      >
                        {word}
                      </motion.p>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="shrink-0">
            <div className="relative h-px bg-border">
              <motion.div
                className="absolute inset-y-0 left-0 bg-[var(--brand)]"
                animate={{ width: `${progress * 100}%` }}
                transition={{ duration: 0.16, ease: 'linear' }}
              />
            </div>
            <p className="mt-4 font-mono text-[9px] tracking-[0.12em] text-muted-foreground">
              {step === 3
                ? lang === 'ru'
                  ? 'ПРОДОЛЖИТЬ К КАРТЕ ЗНАНИЙ'
                  : 'CONTINUE TO KNOWLEDGE SYSTEM'
                : lang === 'ru'
                  ? 'ЛИСТАЙТЕ ДАЛЬШЕ'
                  : 'SCROLL TO ADVANCE'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
