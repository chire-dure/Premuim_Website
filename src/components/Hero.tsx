import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Link } from '../utils/router';
import { useScrollReveal } from '../utils/useScrollReveal';
import { CountUpMetric } from './CountUpMetric';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageParallaxRef = useRef<HTMLImageElement | null>(null);
  const frameParallaxRef = useRef<HTMLDivElement | null>(null);
  const [statsRef, statsVisible] = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  // Restrained GPU-composited cursor parallax strictly on desktop pointer devices
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const pointerQuery = window.matchMedia('(pointer: fine) and (hover: hover) and (min-width: 1024px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!pointerQuery.matches || motionQuery.matches) return;

    const section = sectionRef.current;
    if (!section) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let running = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (imageParallaxRef.current) {
        imageParallaxRef.current.style.transform = `translate3d(${(currentX * -9).toFixed(2)}px, ${(currentY * -7).toFixed(2)}px, 0) scale(1.035)`;
      }
      if (frameParallaxRef.current) {
        frameParallaxRef.current.style.transform = `translate3d(${(currentX * 4).toFixed(2)}px, ${(currentY * 3).toFixed(2)}px, 0)`;
      }

      const settled =
        Math.abs(targetX - currentX) < 0.002 && Math.abs(targetY - currentY) < 0.002;
      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const scheduleTick = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = section.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
      scheduleTick();
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      scheduleTick();
    };

    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92svh] flex flex-col justify-between bg-[#F7F4EE] bg-alabaster-hero text-[#24211D] pt-32 pb-16 md:pt-40 md:pb-24 border-b border-[#E5D8C3]"
    >
      {/* Subtle Film-Grain Texture Overlay */}
      <div className="gold-shimmer-hero" aria-hidden="true" />

      {/* Main Content Container */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 w-full my-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Headline & Story (7 cols) */}
          <div className="lg:col-span-7 min-w-0 space-y-8">
            <div
              className="hero-stagger flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--color-warm-grey)] tabular-slashed"
              style={{ '--hero-delay': '0ms' } as React.CSSProperties}
            >
              <span className="text-[#B39454] font-semibold">Est. {CLINIC_INFO.estYear}</span>
              <span aria-hidden="true" className="text-[#C5A869]/60">·</span>
              <span>BGC &amp; Makati CBD</span>
              <span aria-hidden="true" className="text-[#C5A869]/60">·</span>
              <span className="text-[#24211D] font-semibold">Private Suites</span>
            </div>

            {/* Display Headline (enters first, followed by emphasis pause before lead copy) */}
            <h1
              className="hero-stagger font-serif text-4xl sm:text-6xl lg:text-[4.65rem] xl:text-[5.35rem] font-light leading-[1.06] tracking-[-0.02em] text-[#24211D] text-balance"
              style={{ '--hero-delay': '90ms' } as React.CSSProperties}
            >
              Your smile, <br />
              <em className="font-normal italic text-[#C5A869] pr-2">reconsidered.</em>
            </h1>

            {/* Editorial Lead Paragraph (250ms emphasis pause after headline begins) */}
            <p
              className="hero-stagger text-[var(--color-ink-body)] text-base sm:text-lg lg:text-[1.2rem] font-normal leading-[1.78] max-w-2xl"
              style={{ '--hero-delay': '340ms' } as React.CSSProperties}
            >
              We do not treat teeth in clinical isolation. We think about how you carry yourself in conversation, how you articulate when relaxed, and how you laugh when you forget anyone is watching — then we design from there.
            </p>

            {/* Primary Focal CTA + Subordinate Navigation Link */}
            <div
              className="hero-stagger flex flex-wrap items-center gap-6 pt-2"
              style={{ '--hero-delay': '450ms' } as React.CSSProperties}
            >
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-3 px-9 py-[18px] bg-[#C5A869] hover:bg-[#B39454] text-[#24211D] font-semibold text-[13px] tracking-[0.18em] uppercase rounded-[2px] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(197,168,105,0.34)] hover:shadow-[0_12px_30px_rgba(197,168,105,0.44)] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Reserve Consultation</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <Link
                href="#services-overview"
                className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase font-medium text-[var(--color-warm-grey)] hover:text-[#24211D] transition-colors group py-3 whitespace-nowrap shrink-0"
              >
                <span>Explore Eight Services</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C5A869] group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
            </div>

            {/* Quiet Reassurance Line */}
            <div
              className="hero-stagger pt-1 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[var(--color-warm-grey)] tabular-slashed leading-relaxed"
              style={{ '--hero-delay': '540ms' } as React.CSSProperties}
            >
              <span>60–90 min unhurried appointments</span>
              <span aria-hidden="true" className="text-[#C5A869]">·</span>
              <span>Quiet electric instruments under 55 dB</span>
            </div>
          </div>

          {/* Right Column: Architectural Visual Asset with Restrained Desktop Cursor Parallax (5 cols) */}
          <div
            className="hero-stagger lg:col-span-5 min-w-0"
            style={{ '--hero-delay': '280ms' } as React.CSSProperties}
          >
            <div
              ref={frameParallaxRef}
              className="rounded-[2px] overflow-hidden shadow-[0_24px_56px_rgba(36,33,29,0.16)] bg-[#E9DFCC] will-change-transform"
            >
              <div className="relative isolate aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-[#24211D]">
                <img
                  ref={imageParallaxRef}
                  src="/assets/images/hero_dental_atelier_lounge_1792659237422.jpg"
                  alt="Valence Dental Atelier Arrival Lounge Interior"
                  className="w-full h-full object-cover object-center will-change-transform"
                  loading="eager"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                />

                <div className="scrim-charcoal-bottom absolute inset-0 pointer-events-none" />

                <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between gap-3 text-[#F7F4EE] text-xs">
                  <div className="min-w-0">
                    <div className="font-serif text-lg tracking-wide text-[#F7F4EE]">
                      The Arrival Lounge
                    </div>
                    <div className="text-[#E9DFCC] text-[11px] font-medium tracking-[0.14em] uppercase mt-1">
                      Travertine, Fluted Oak &amp; Daylight
                    </div>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#C5A869] whitespace-nowrap shrink-0">
                    Sensory Suite
                  </span>
                </div>
              </div>

              <div className="bg-[var(--color-ivory-surface)] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] font-medium text-[#24211D] tabular-slashed">
                <span>Private Suites · Level 14 &amp; 21</span>
                <span className="text-[var(--color-warm-grey)]">By Appointment Only</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Proof Stats Strip with Gentle Scroll-Triggered Staggered Count-Up */}
      <div
        ref={statsRef}
        className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 w-full mt-16 pt-10 border-t border-[#E5D8C3] relative z-10"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 md:divide-x divide-[#E5D8C3]">
          {CLINIC_INFO.stats.map((stat, idx) => (
            <div
              key={stat.label}
              data-visible={statsVisible}
              style={{ '--reveal-delay': `${idx * 90}ms` } as React.CSSProperties}
              className={`reveal-item pt-2 md:pt-0 ${idx > 0 ? 'md:pl-8' : ''}`}
            >
              <div className="font-serif text-3xl sm:text-4xl text-[#C5A869] font-normal mb-1.5 tabular-slashed">
                <CountUpMetric value={stat.value} active={statsVisible} delayMs={idx * 90} />
              </div>
              <div className="text-xs uppercase tracking-[0.16em] font-semibold text-[#24211D] leading-snug">
                {stat.label}
              </div>
              <div className="text-xs text-[var(--color-warm-grey)] mt-1 font-normal leading-relaxed">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
