import { useEffect, useMemo, useRef, useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';

export function Manifesto() {
  const { meta } = usePortfolio();
  const words = useMemo(() => meta.t.manifesto.split(' '), [meta.t.manifesto]);
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0.08);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onRM = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) setProgress(1);
    };
    mq.addEventListener('change', onRM);

    if (mq.matches) {
      setProgress(1);
      return () => mq.removeEventListener('change', onRM);
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end + rect.height * 0.35);
      const clamped = Math.max(0.05, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      mq.removeEventListener('change', onRM);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const litCount = reducedMotion ? words.length : Math.max(1, Math.round(progress * words.length));

  return (
    <section ref={sectionRef} className="py-24 sm:py-36 bg-[#FAF7F3]">
      <div className="max-w-[920px] mx-auto px-5 sm:px-8 text-center">
        <p className="text-2xl sm:text-4xl lg:text-[42px] font-normal leading-[1.2] tracking-[-0.025em]">
          {words.map((word, index) => {
            const isLit = index < litCount;
            return (
              <span
                key={`${index}-${word}`}
                className={`inline-block transition-[color,filter] duration-300 ${
                  isLit ? 'text-[#111111]' : 'text-[#111111]/15'
                }`}
                style={
                  reducedMotion
                    ? undefined
                    : { filter: isLit ? 'blur(0px)' : 'blur(1px)' }
                }
              >
                {word}
                {index < words.length - 1 ? '\u00A0' : ''}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
