import React, { useState } from 'react';
import { TESTIMONIALS, FAQS } from '../data/clinicData';
import { Quote, ChevronDown, ChevronUp } from 'lucide-react';
import { useScrollReveal } from '../utils/useScrollReveal';

export const TestimonialsPress: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sectionRef, sectionVisible] = useScrollReveal({ threshold: 0.1 });

  const toggleFaq = (idx: number) => {
    setOpenFaq(prev => (prev === idx ? null : idx));
  };

  const pressOutlets = [
    { name: 'TATLER PHILIPPINES', quote: 'The architectural dental sanctuary redefining healthcare luxury.' },
    { name: 'MEGA MAGAZINE', quote: 'Where bespoke craftsmanship meets calm medical rigor.' },
    { name: 'SPOT.PH', quote: 'Say goodbye to clinical anxiety in this serene BGC and Makati haven.' },
    { name: 'PHILIPPINE DAILY INQUIRER', quote: 'Elevating dental wellness into an unhurried lifestyle ritual.' },
  ];

  return (
    <section
      id="stories"
      ref={sectionRef}
      className="py-28 md:py-36 bg-transparent text-[#24211D] relative overflow-x-clip"
    >
      <div className="gold-dust-section" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
        {/* Unboxed Editorial Press Recognition Strip */}
        <div className="border-b border-[#E5D8C3] pb-16 mb-24">
          <div className="text-center mb-10">
            <span className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[var(--color-warm-grey)]">
              Illustrative Press Excerpts
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10 items-start text-center">
            {pressOutlets.map((outlet) => (
              <div key={outlet.name} className="space-y-2.5">
                <div className="font-serif text-base tracking-[0.14em] text-[#24211D] font-medium">
                  {outlet.name}
                </div>
                <p className="editorial-quote text-xs sm:text-[13px] text-[var(--color-ink-muted)] italic font-normal leading-[1.75]">
                  “{outlet.quote}”
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Patient Reflections Header */}
        <div
          data-visible={sectionVisible}
          className="reveal-item max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#24211D] tracking-tight text-balance">
            Comfort before conversion.
          </h2>
          <p className="mt-5 text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.78]">
            Illustrative reflections from patients who previously experienced dental intimidation before finding quiet reassurance at Valence.
          </p>
        </div>

        {/* Testimonials Cards (Soft tonal surface without heavy borders) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-28">
          {TESTIMONIALS.map((t, idx) => (
            <article
              key={t.id}
              data-visible={sectionVisible}
              style={{ '--reveal-delay': `${idx * 90}ms` } as React.CSSProperties}
              className="reveal-item bg-[#E9DFCC]/72 p-8 sm:p-9 rounded-[2px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <Quote className="w-5 h-5 text-[#C5A869] shrink-0" />
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-warm-grey)] font-mono tabular-slashed">
                    {t.timeframe}
                  </span>
                </div>
                <p className="editorial-quote font-serif italic text-lg sm:text-[1.2rem] text-[#24211D] leading-[1.72] mb-8 font-normal">
                  “{t.quote}”
                </p>
              </div>

              <div className="pt-4">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#24211D]">
                  {t.author} <span className="text-[var(--color-warm-grey)] font-normal normal-case tracking-normal">(Sample)</span>
                </div>
                <div className="text-xs text-[var(--color-warm-grey)] mt-1 font-normal">
                  {t.location}
                </div>
                <div className="text-xs text-[#B39454] font-medium tracking-wide mt-2">
                  {t.treatment}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Open Editorial Frequently Asked Questions */}
        <div className="max-w-3xl mx-auto pt-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#24211D]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#DDD4C5] border-y border-[#DDD4C5]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-2">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-medium text-sm sm:text-base text-[#24211D] leading-snug">
                      {faq.q}
                    </span>
                    <span className="text-[#C5A869] shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 text-xs sm:text-sm text-[var(--color-ink-body)] font-normal leading-[1.8] pr-8">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
