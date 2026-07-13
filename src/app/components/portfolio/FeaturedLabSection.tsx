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

function StageProgress({
  count,
  stage,
  progress,
}: {
  count: number;
  stage: number;
  progress: number;
}) {
  return (
    <div className="relative flex items-center justify-between">
      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
      <motion.div
        className="absolute left-0 top-1/2 h-px -translate-y-1/2 bg-[var(--brand)]"
        animate={{ width: `${progress * 100}%` }}
        transition={{ duration: 0.16, ease: 'linear' }}
        data-lab-progress
      />
      {Array.from({ length: count }, (_, index) => (
        <motion.div
          key={index}
          className="relative h-2 w-2 border border-background"
          animate={{
            backgroundColor: index <= stage ? 'var(--brand)' : 'var(--border)',
            scale: index === stage ? 1.35 : 1,
          }}
          transition={{ duration: 0.22 }}
        />
      ))}
    </div>
  );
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
    <div
      id="practice"
      ref={sectionRef}
      className="relative h-[600svh] md:h-[600vh]"
    >
      <div className="sticky top-0 hidden h-screen flex-col overflow-hidden md:flex">
        <HRule />
        <div className="shrink-0 px-10 pb-4 pt-6">
          <Reveal>
            <Label>
              {lab.sysLabel} · {lab.title}
            </Label>
          </Reveal>
        </div>

        <div className="flex flex-1 flex-row gap-0 overflow-hidden px-10">
          <div className="flex w-2/5 flex-col justify-center py-0 pr-12">
            <Reveal delay={0.1}>
              <h2
                className="mb-6 whitespace-pre-line font-['Oswald'] font-bold leading-[0.92]"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)' }}
              >
                {lab.name.join('\n')}
              </h2>
            </Reveal>
            <div className="mx-0 w-full max-w-[440px] xl:max-w-[480px]">
              {topology}
            </div>
            <div className="mt-5 w-full max-w-[240px]">
              <StageProgress
                count={lab.stages.length}
                stage={stage}
                progress={progress}
              />
            </div>
          </div>

          <div className="flex w-3/5 items-center border-l border-border py-0 pl-12">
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
                <Label className="mb-3 block text-[var(--brand)]">
                  {lang === 'ru' ? 'ЭТАП' : 'STAGE'} {currentStage?.id} /{' '}
                  {currentStage?.label}
                </Label>
                <h3 className="mb-4 font-['Oswald'] text-3xl font-semibold leading-tight md:text-4xl">
                  {currentStage?.title}
                </h3>
                <p className="mb-6 text-sm font-light leading-relaxed text-muted-foreground">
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
                <p className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground">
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
      </div>

      <div
        className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-background px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-20 md:hidden"
        data-lab-mobile-sticky
      >
        <div className="shrink-0">
          <HRule />
          <div className="flex items-center justify-between gap-3 pt-4">
            <Label>
              {lab.sysLabel} · {lab.title}
            </Label>
            <Label className="shrink-0 text-[var(--brand)]">
              {stage + 1} / {lab.stages.length}
            </Label>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(150px,28svh)_minmax(0,1fr)] pt-4">
          <h2 className="whitespace-pre-line font-['Oswald'] text-[clamp(1.75rem,9vw,2.4rem)] font-bold leading-[0.94]">
            {lab.name.join('\n')}
          </h2>

          <div className="flex min-h-0 items-center justify-center overflow-hidden py-2">
            <div className="w-full max-w-[330px]">{topology}</div>
          </div>

          <div className="flex min-h-0 flex-col justify-center overflow-hidden border-t border-border pt-4">
            <AnimatePresence mode="wait">
              <motion.article
                key={stage}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.42, ease: MOTION_EASE }}
                data-lab-mobile-stage={stage}
                data-active="true"
              >
                <Label className="mb-2 block text-[var(--brand)]">
                  {lang === 'ru' ? 'ЭТАП' : 'STAGE'} {currentStage?.id} /{' '}
                  {currentStage?.label}
                </Label>
                <h3 className="mb-2 font-['Oswald'] text-[clamp(1.45rem,7vw,2rem)] font-semibold leading-tight">
                  {currentStage?.title}
                </h3>
                <p className="text-[clamp(0.68rem,2.9vw,0.8rem)] font-light leading-relaxed text-muted-foreground">
                  {currentStage?.body}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {currentStage?.topics.map((topic) => (
                    <span
                      key={topic}
                      className="border border-border px-2 py-1 font-mono text-[9px] tracking-[0.06em] text-muted-foreground"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-4 shrink-0">
          <StageProgress
            count={lab.stages.length}
            stage={stage}
            progress={progress}
          />
        </div>
      </div>
    </div>
  );
}
