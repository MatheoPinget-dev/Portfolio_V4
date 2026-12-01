import { useEffect, useRef, useState } from 'react';
import { ArrowButtonLight, ArrowLinkLight } from '@/components/ui/ArrowLink';
import { BlurReveal } from '@/components/ui/BlurReveal';
import { usePortfolio } from '@/context/PortfolioContext';
import { PROFILE } from '@/data/profile';

export function HeroBio() {
  const { actions, meta } = usePortfolio();
  const { hero, bio } = meta.t;
  const stageRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroStartOffset, setHeroStartOffset] = useState(292);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateRM = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', updateRM);

    if (mq.matches) {
      return () => mq.removeEventListener('change', updateRM);
    }

    let rafId = 0;

    const measureAndUpdate = () => {
      rafId = 0;
      const stage = stageRef.current;
      if (!stage) return;
      const vh = window.innerHeight || 900;
      const stageHeight = stage.offsetHeight;
      const maxScroll = Math.max(1, stageHeight - vh);
      const raw = window.scrollY / maxScroll;
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);
      setHeroStartOffset(Math.max(190, Math.round(vh * 0.5 - 148)));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measureAndUpdate);
      }
    };

    measureAndUpdate();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureAndUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      mq.removeEventListener('change', updateRM);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureAndUpdate);
    };
  }, []);

  // Smooth easeInOutQuad curve for 3D portrait transition
  const eased =
    scrollProgress < 0.5
      ? 2 * scrollProgress * scrollProgress
      : 1 - Math.pow(-2 * scrollProgress + 2, 2) / 2;

  const translateY = heroStartOffset * (1 - eased);
  const scale = 0.52 + 0.48 * eased;
  const rotateY = 180 * eased;
  const rotateZ = -2 * eased;

  return (
    <div ref={stageRef} className="relative bg-[#FAF7F3]">
      {/* Desktop Sticky 3D Flipping & Scaling Portrait (Monochrome Hero -> Color Bio) */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 pointer-events-none z-20"
        >
          <div className="sticky top-0 h-[100svh] w-full flex items-center justify-center">
            <div
              className="w-[340px] h-[396px] preserve-3d will-change-transform"
              style={{
                transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) perspective(1200px) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg)`,
              }}
            >
              {/* Front Face (Hero): Crisp Monochrome Portrait */}
              <div className="absolute inset-0 backface-hidden rounded-[22px] overflow-hidden bg-[#111111] shadow-[0_24px_48px_rgba(17,17,17,0.16)]">
                <img
                  src={PROFILE.avatar}
                  alt=""
                  width={340}
                  height={396}
                  fetchPriority="high"
                  className="w-full h-full object-cover grayscale contrast-[1.12] brightness-95"
                />
              </div>

              {/* Back Face (Bio): Full-Color Warm Portrait */}
              <div
                className="absolute inset-0 backface-hidden rounded-[22px] overflow-hidden bg-[#111111] shadow-[0_28px_56px_rgba(17,17,17,0.18)]"
                style={{ transform: 'rotateY(180deg)' }}
              >
                <img
                  src={PROFILE.avatar}
                  alt=""
                  width={340}
                  height={396}
                  className="w-full h-full object-cover contrast-[1.04] saturate-[1.08]"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HERO BAND */}
      <section
        id="hero-section"
        className="min-h-[calc(100svh-1rem)] pt-28 pb-10 flex flex-col justify-between relative z-10"
      >
        <div className="max-w-[1220px] w-full mx-auto px-5 sm:px-8 flex-1 flex flex-col justify-center">
          <div className="relative py-6 sm:py-10">
            {/* 3D Beveled Monochrome 4-Point Star with Float + Scroll Parallax */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute -top-2 left-2 lg:left-6 w-16 h-16 will-change-transform"
              style={{
                transform: reducedMotion
                  ? undefined
                  : `translate3d(0, ${(-scrollProgress * 56).toFixed(1)}px, 0)`,
              }}
            >
              <svg
                viewBox="0 0 64 64"
                className="w-full h-full animate-float-star drop-shadow-[0_10px_14px_rgba(17,17,17,0.18)]"
              >
                <defs>
                  <linearGradient id="star-bevel" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3c3c3c" />
                    <stop offset="45%" stopColor="#111111" />
                    <stop offset="100%" stopColor="#050505" />
                  </linearGradient>
                </defs>
                <path
                  d="M32 4C34.5 22 42 29.5 60 32C42 34.5 34.5 42 32 60C29.5 42 22 34.5 4 32C22 29.5 29.5 22 32 4Z"
                  fill="url(#star-bevel)"
                  stroke="#FAF7F3"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              </svg>
            </div>

            <h1
              className="text-center font-extrabold uppercase text-[#111111] text-[clamp(3.15rem,11.8vw,172px)] leading-[0.88] tracking-[-0.025em]"
              data-enter
            >
              <span className="block">{hero.line1}</span>
              <span className="block">{hero.line2}</span>
            </h1>

            {/* 3D Beveled Monochrome Lightning Bolt with Float + Scroll Parallax */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute -bottom-2 right-2 lg:right-8 w-16 h-16 will-change-transform"
              style={{
                transform: reducedMotion
                  ? undefined
                  : `translate3d(0, ${(scrollProgress * 44).toFixed(1)}px, 0)`,
              }}
            >
              <svg
                viewBox="0 0 64 64"
                className="w-full h-full animate-float-bolt drop-shadow-[0_10px_14px_rgba(17,17,17,0.18)]"
              >
                <defs>
                  <linearGradient id="bolt-bevel" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#404040" />
                    <stop offset="50%" stopColor="#111111" />
                    <stop offset="100%" stopColor="#050505" />
                  </linearGradient>
                </defs>
                <path
                  d="M38 6L14 36H30L25 58L50 28H34L38 6Z"
                  fill="url(#bolt-bevel)"
                  stroke="#FAF7F3"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </div>
        </div>

        <div
          className="max-w-[1220px] w-full mx-auto px-5 sm:px-8 pt-6"
          data-enter
          style={{ animationDelay: '120ms' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 items-end gap-6">
            <div className="order-2 md:order-1">
              <p className="text-4xl sm:text-5xl lg:text-[68px] font-semibold leading-none tracking-[-0.02em] text-[#111111] tabular-nums">
                {hero.year}
              </p>
            </div>

            {/* Portrait spacer on desktop (covered seamlessly by sticky 3D portrait at p=0); visible on mobile/reduced-motion */}
            <div className="order-1 md:order-2 flex justify-center">
              <div
                className={`${
                  reducedMotion ? 'block' : 'lg:hidden'
                } w-40 h-40 sm:w-48 sm:h-48 rounded-[18px] overflow-hidden bg-[#111111] shadow-[0_16px_40px_rgba(17,17,17,0.14)]`}
              >
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  width={192}
                  height={192}
                  fetchPriority="high"
                  className="w-full h-full object-cover grayscale contrast-[1.12]"
                />
              </div>
              {!reducedMotion && <div className="hidden lg:block w-44 h-[206px]" aria-hidden="true" />}
            </div>

            <div className="order-3 md:text-right">
              <p className="text-sm sm:text-[17px] font-normal tracking-[-0.02em] text-[#111111] uppercase tabular-nums">
                {hero.since}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BIO ("Hey!") BAND */}
      <section
        id="about"
        className="py-24 sm:py-32 lg:min-h-[760px] flex items-center relative z-10"
      >
        <div className="max-w-[1220px] w-full mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-4 min-w-0 flex flex-col justify-between lg:min-h-[420px] gap-8">
              <BlurReveal>
                <h2 className="text-5xl sm:text-6xl lg:text-[76px] font-semibold leading-none tracking-[-0.02em] text-[#111111]">
                  {bio.heading}
                </h2>
              </BlurReveal>
              <BlurReveal delay={100}>
                <p className="text-xl sm:text-[22px] font-semibold leading-[1.38] tracking-[-0.03em] text-[#111111]">
                  {bio.boldIntro}
                </p>
              </BlurReveal>
            </div>

            {/* Center slot: occupied seamlessly by flipped sticky 3D portrait on desktop */}
            <div className="lg:col-span-4 min-w-0 flex justify-center">
              <div
                className={`${
                  reducedMotion ? 'block' : 'lg:hidden'
                } w-full max-w-[350px] aspect-[4/4.6] rounded-[20px] overflow-hidden bg-[#111111] shadow-[0_24px_48px_rgba(17,17,17,0.14)]`}
              >
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  width={350}
                  height={402}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              {!reducedMotion && (
                <div className="hidden lg:block w-[340px] h-[396px]" aria-hidden="true" />
              )}
            </div>

            <div className="lg:col-span-4 min-w-0 space-y-5 lg:self-end">
              <BlurReveal delay={140}>
                <p className="text-base sm:text-[18px] leading-[1.45] tracking-[-0.02em] text-[#111111]">
                  {bio.paragraph1}
                </p>
              </BlurReveal>
              <BlurReveal delay={200}>
                <p className="text-base sm:text-[18px] leading-[1.45] tracking-[-0.02em] text-[#111111]">
                  {bio.paragraph2}
                </p>
              </BlurReveal>
              <BlurReveal delay={260}>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                  <ArrowLinkLight
                    label={bio.ctaCalendar}
                    href={PROFILE.calendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                  <ArrowButtonLight
                    label={bio.ctaCv}
                    onClick={() => actions.navigateToView('cv')}
                  />
                </div>
              </BlurReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
