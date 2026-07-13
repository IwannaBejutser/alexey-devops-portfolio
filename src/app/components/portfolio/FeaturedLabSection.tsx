import type { ReactNode, RefObject } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HRule, Label, Reveal } from './PortfolioUI';
import { MOTION_EASE } from './motion';

interface LabCopy {
  sysLabel: string;
  title: string;
  name: string[];
  stages: Array<{
    id: string;
    label: string;
    title: string;
    body: string;
    topics: string[];
  }>;
}

export function FeaturedLabSection({
  lab,
  stage,
  progress,
  lang,
  sectionRef,
  topology,
}: {
  lab: LabCopy;
  stage: number;
  progress: number;
  lang: 'en' | 'ru';
  sectionRef: RefObject<HTMLDivElement>;
  topology: ReactNode;
}) {
  const currentStage = lab.stages[stage];

  return (
    <div id="practice" ref={sectionRef} className="relative md:h-[600vh]">
      <div className="flex flex-col md:sticky md:top-0 md:h-screen md:overflow-hidden">
        <HRule />
        <div className="px-6 md:px-10 pt-6 pb-4 shrink-0">
          <Reveal>
            <Label>
              {lab.sysLabel} · {lab.title}
            </Label>
          </Reveal>
        </div>

        <div className="hidden flex-1 gap-0 overflow-hidden px-6 md:flex md:flex-row md:px-10">
          <div className="md:w-2/5 flex flex-col justify-center py-8 md:py-0 md:pr-12">
            <Reveal delay={0.1}>
              <h2
                className="font-['Oswald'] font-bold leading-[0.92] mb-6 whitespace-pre-line"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)' }}
              >
                {lab.name.join('\n')}
              </h2>
            </Reveal>
            <div className="w-full max-w-[440px] xl:max-w-[480px] mx-auto md:mx-0">
              {topology}
            </div>
            <div className="relative mt-5 flex max-w-[240px] items-center justify-between">
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
              <motion.div
                className="absolute left-0 top-1/2 h-px -translate-y-1/2 bg-[var(--brand)]"
                animate={{ width: `${progress * 100}%` }}
                transition={{ duration: 0.16, ease: 'linear' }}
                data-lab-progress
              />
              {lab.stages.map((item, index) => (
                <motion.div
                  key={item.id}
                  className="relative h-2 w-2 border border-background"
                  animate={{
                    backgroundColor:
                      index <= stage ? 'var(--brand)' : 'var(--border)',
                    scale: index === stage ? 1.35 : 1,
                  }}
                  transition={{ duration: 0.22 }}
                />
              ))}
            </div>
          </div>

          <div className="md:w-3/5 flex items-center py-8 md:py-0 md:pl-12 md:border-l border-border">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: MOTION_EASE }}
                className="max-w-md"
                data-lab-stage={stage}
                data-active="true"
              >
                <Label className="text-[var(--brand)] mb-3 block">
                  {lang === 'ru' ? 'ЭТАП' : 'STAGE'} {currentStage?.id} /{' '}
                  {currentStage?.label}
                </Label>
                <h3 className="font-['Oswald'] font-semibold text-3xl md:text-4xl leading-tight mb-4">
                  {currentStage?.title}
                </h3>
                <p className="text-sm font-light text-muted-foreground leading-relaxed mb-6">
                  {currentStage?.body}
                </p>
                <div className="mb-6 flex flex-wrap gap-2">
                  {currentStage?.topics.map((topic) => (
                    <span
                      key={topic}
                      className="border border-border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-muted-foreground"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                <p className="font-mono text-[10px] text-muted-foreground tracking-[0.1em]">
                  {stage + 1} / {lab.stages.length} —{' '}
                  {stage === lab.stages.length - 1
                    ? lang === 'ru'
                      ? 'ДАЛЬШЕ К ПРОФИЛЮ'
                      : 'CONTINUE TO PROFILE'
                    : lang === 'ru'
                      ? 'ЛИСТАЙТЕ ДАЛЬШЕ'
                      : 'SCROLL TO ADVANCE'}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="px-6 pb-24 pt-8 md:hidden">
          <h2 className="mb-8 whitespace-pre-line font-['Oswald'] text-4xl font-bold leading-[1.05]">
            {lab.name.join('\n')}
          </h2>
          <div className="mx-auto mb-14 w-full max-w-[440px]">{topology}</div>
          <div className="space-y-12">
            {lab.stages.map((item, index) => (
              <article key={item.id} className="border-t border-border pt-6">
                <Label className="mb-3 block text-[var(--brand)]">
                  {lang === 'ru' ? 'ЭТАП' : 'STAGE'} {item.id} / {item.label}
                </Label>
                <h3 className="mb-4 font-['Oswald'] text-3xl font-semibold leading-tight">
                  {item.title}
                </h3>
                <p className="mb-5 text-sm font-light leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.topics.map((topic) => (
                    <span
                      key={topic}
                      className="border border-border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-muted-foreground"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                <span className="mt-5 block font-mono text-[10px] tracking-[0.1em] text-muted-foreground">
                  {index + 1} / {lab.stages.length}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
