import React from 'react';
import { Check } from 'lucide-react';
import { Link } from '../utils/router';
import { useScrollReveal } from '../utils/useScrollReveal';

export const PhilosophyStory: React.FC = () => {
  const [prologueRef, prologueVisible] = useScrollReveal();
  const [featureRef, featureVisible] = useScrollReveal();
  const [quoteRef, quoteVisible] = useScrollReveal();

  return (
    <section id="philosophy" className="py-28 md:py-36 bg-transparent text-[#24211D] relative overflow-x-clip border-b border-[#E5D8C3]">
      <div className="gold-dust-section" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
        {/* Centered Editorial Prologue */}
        <div
          ref={prologueRef}
          data-visible={prologueVisible}
          className="reveal-item max-w-3xl mx-auto text-center mb-24"
        >
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-[#24211D] tracking-tight leading-[1.12] text-balance">
            Why we founded Valence.
          </h2>
          <p className="mt-8 text-[var(--color-ink-body)] text-base sm:text-lg font-normal leading-[1.8]">
            Most dental visits in modern cities feel like hurried transactions — sterile waiting rooms, sudden diagnoses delivered over a tilted chair, and prescriptions made without conversation. We established Valence on a single conviction: clinical precision and deeply respectful hospitality are not opposites. They belong together.
          </p>
        </div>

        {/* Side-by-Side Asymmetric Feature: The Standard */}
        <div
          ref={featureRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-24"
        >
          {/* Visual Showcase (7 cols) */}
          <div
            data-visible={featureVisible}
            style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
            className="reveal-item lg:col-span-7 min-w-0"
          >
            <div className="rounded-[2px] overflow-hidden shadow-[0_22px_52px_rgba(36,33,29,0.12)] bg-[#E9DFCC]">
              <div className="relative isolate aspect-[16/10] overflow-hidden bg-[#24211D]">
                <img
                  src="/assets/images/dental_treatment_suite_1792659238509.jpg"
                  alt="Valence Operatory Treatment Suite"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="scrim-charcoal-bottom absolute inset-0 pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-wrap items-end justify-between gap-3 text-[#F7F4EE] text-xs">
                  <div>
                    <div className="font-serif text-lg tracking-wide">
                      The Operatory Suite · Skyline View
                    </div>
                    <div className="text-[#E9DFCC] text-[11px] font-medium tracking-[0.14em] uppercase mt-1">
                      Level 14, One Bonifacio High Street
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A869] whitespace-nowrap">
                    Acoustic Sanctuary
                  </span>
                </div>
              </div>

              {/* Cleanly Docked Architectural Note */}
              <div className="relative px-6 py-5 bg-[#E9DFCC] overflow-hidden">
                <div className="card-marble-cream" aria-hidden="true" />
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[#24211D] font-semibold whitespace-nowrap">
                    Zero High-Pitched Drills
                  </div>
                  <p className="text-xs text-[var(--color-ink-muted)] leading-[1.7] font-normal tabular-slashed">
                    Brushless Swiss electric handpieces operating under 50 decibels for calm auditory comfort.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Content (5 cols) */}
          <div
            data-visible={featureVisible}
            style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
            className="reveal-item lg:col-span-5 min-w-0 space-y-6"
          >
            <h3 className="font-serif text-3xl sm:text-[2.6rem] font-light text-[#24211D] leading-[1.15] text-balance">
              One standard. <br />
              <em className="font-normal italic text-[#C5A869]">Every single visit.</em>
            </h3>
            <p className="text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.8]">
              You will never encounter an assembly line here. Every appointment is booked with generous buffer time so our clinicians never hurry your questions, rush diagnostic imaging, or begin before anesthesia is complete.
            </p>
            <p className="text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.8]">
              From hospital-grade class-B autoclave sterilization to sub-millimeter 3D CBCT digital imaging, the environment was designed so that you remain the informed author of your own smile.
            </p>

            <div className="pt-3 space-y-4">
              {[
                '60–90 minutes reserved per patient visit',
                'Digital mockups and scans reviewed together before any treatment',
                'Non-invasive biomimetic techniques preserving natural tooth roots',
                'Personalized sensory controls for lighting, sound, and room climate',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3.5 text-xs sm:text-sm text-[#24211D] font-normal leading-[1.7]">
                  <div className="w-5 h-5 rounded-full bg-[#E9DFCC] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#C5A869]" />
                  </div>
                  <span className="tabular-slashed">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                href="/about/"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#E9DFCC] border border-[#C5A869]/60 text-[#24211D] hover:bg-[#C5A869] font-semibold text-xs tracking-[0.18em] uppercase rounded-[2px] transition-colors whitespace-nowrap"
              >
                <span>Read Our Full Atelier Story</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Pullquote Anchor Break */}
        <div
          ref={quoteRef}
          data-visible={quoteVisible}
          className="reveal-item mt-20 pt-16 border-t border-[#E5D8C3] text-center max-w-3xl mx-auto"
        >
          <blockquote className="editorial-quote font-serif italic text-2xl sm:text-3xl lg:text-[2.15rem] text-[#24211D] font-light leading-[1.55]">
            “Dentistry is subtle architecture. When our work is at its finest, no one notices the intervention — they simply see your calm assurance.”
          </blockquote>
          <div className="mt-6 text-xs uppercase tracking-[0.2em] text-[#B39454] font-semibold">
            — Dr. Sarah Jenkins, DMD, MSc · Clinical Director (Sample Profile)
          </div>
          <div className="mt-4">
            <Link
              href="/about/#founder"
              className="text-xs uppercase tracking-[0.16em] font-medium text-[var(--color-warm-grey)] hover:text-[#24211D] transition-colors underline underline-offset-4 whitespace-nowrap"
            >
              View Clinician Credentials &amp; Background &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
