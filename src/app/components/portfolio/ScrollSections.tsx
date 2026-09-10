import { useEffect, useRef, useState, type RefObject } from 'react';
import { DirectionSection } from './DirectionSection';
import { FeaturedLabSection } from './FeaturedLabSection';
import { InfraTopologySVG } from './InfraTopology';
import { T, type Lang } from '../../content/portfolio';

// Keep frame-by-frame updates inside the active story, away from the page tree.
function useStoryProgress(ref: RefObject<HTMLElement>, count: number) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = ref.current;
      if (!section) return;
      const sticky = [...section.querySelectorAll<HTMLElement>('.sticky')].find(
        (item) => item.offsetHeight > 0,
      );
      const viewport = sticky?.offsetHeight ?? window.innerHeight;
      const distance = Math.max(1, section.offsetHeight - viewport);
      setProgress(
        Math.min(
          1,
          Math.max(0, -section.getBoundingClientRect().top / distance),
        ),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(schedule);
    if (ref.current) observer?.observe(ref.current);
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ref]);
  return {
    progress,
    stage: Math.min(count - 1, Math.round(progress * (count - 1))),
  };
}

export function DirectionStory({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLElement>(null);
  const { progress, stage } = useStoryProgress(ref, 4);
  return (
    <DirectionSection
      copy={T[lang].dir}
      lang={lang}
      step={stage}
      progress={progress}
      sectionRef={ref}
    />
  );
}

export function LabStory({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const { progress, stage } = useStoryProgress(ref, 5);
  return (
    <FeaturedLabSection
      lab={T[lang].lab}
      lang={lang}
      stage={stage}
      progress={progress}
      sectionRef={ref}
      topology={<InfraTopologySVG stage={stage} lang={lang} />}
    />
  );
}
