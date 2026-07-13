import type { RefObject } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HRule, Label, Reveal } from './PortfolioUI';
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
            animate={reduceMotion ? undefined : { scale: [0.7, 1.2, 0.7] }}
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
  return (
    <div id="direction">
      <section ref={sectionRef} className="relative hidden h-[420vh] md:block">
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden bg-background px-10 pb-10 pt-20">
          <HRule />
          <div className="flex items-center justify-between pt-8">
            <Label>{copy.sysLabel}</Label>
            <Label className="text-[var(--brand)]">0{step + 1} / 04</Label>
          </div>
          <DirectionFlow progress={progress} />
          <div className="relative z-10 flex flex-1 items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 56, clipPath: 'inset(20% 0 0 0)' }}
                animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }}
                exit={{ opacity: 0, y: -44 }}
                transition={{ duration: 0.75, ease: MOTION_EASE }}
                className="w-full"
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
      </section>
      <section className="overflow-hidden px-6 py-32 md:hidden">
        <HRule />
        <div className="pt-12">
          <Reveal>
            <Label>{copy.sysLabel}</Label>
          </Reveal>
          <div className="mt-16 space-y-20">
            {[copy.act1, copy.act2, copy.act3].map((act, actIndex) => (
              <Reveal key={actIndex}>
                <div>
                  {act.map((line) => (
                    <p
                      key={line}
                      className={`font-['Oswald'] font-semibold leading-[0.95] ${actIndex === 1 ? 'text-muted-foreground' : ''}`}
                      style={{
                        fontSize:
                          lang === 'ru'
                            ? 'clamp(2.25rem,10.5vw,4rem)'
                            : 'clamp(2.5rem,13vw,4.5rem)',
                      }}
                    >
                      {line}
                    </p>
                  ))}
                  {actIndex === 1 && (
                    <div className="mt-10 flex flex-wrap gap-x-4 gap-y-2">
                      {copy.words.map((word) => (
                        <span
                          key={word}
                          className="font-['Oswald'] text-3xl font-bold text-[var(--brand)]"
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  )}
                  {actIndex === 2 && (
                    <p className="mt-8 text-sm font-light leading-relaxed text-muted-foreground">
                      {copy.body}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
