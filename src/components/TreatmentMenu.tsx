import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { ALL_SERVICES_LIST } from '../data/servicesData';
import { Link } from '../utils/router';
import { useScrollReveal } from '../utils/useScrollReveal';
import { CountUpMetric } from './CountUpMetric';

interface TreatmentMenuProps {
  onSelectService?: (serviceName: string) => void;
}

export const TreatmentMenu: React.FC<TreatmentMenuProps> = ({ onSelectService }) => {
  const [sectionRef, sectionVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      id="services-overview"
      ref={sectionRef}
      className="py-28 md:py-36 bg-transparent text-[#24211D] border-b border-[#E5D8C3] relative overflow-x-clip"
    >
      <div className="gold-dust-section" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
        {/* Section Header */}
        <div
          data-visible={sectionVisible}
          className="reveal-item flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
        >
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#24211D] tracking-tight leading-[1.14] text-balance">
              Thoughtful care, individualized for your biology.
            </h2>
            <p className="mt-5 text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.78]">
              We approach every discipline with biological preservation, unhurried time reservations, and transparent 3D imaging. Explore each dedicated service guide below.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/services/"
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#C5A869] hover:bg-[#B39454] text-[#24211D] font-semibold text-xs tracking-[0.18em] uppercase rounded-[2px] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 shadow-[0_6px_20px_rgba(197,168,105,0.28)] whitespace-nowrap"
            >
              <span>View All 8 Services</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>

        {/* 8 Services Editorial Grid (Clean tonal surfaces without boxy borders) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
          {ALL_SERVICES_LIST.map((service, idx) => (
            <article
              key={service.slug}
              data-visible={sectionVisible}
              style={{ '--reveal-delay': `${Math.min(idx * 55, 330)}ms` } as React.CSSProperties}
              className="reveal-item bg-[#E9DFCC]/72 hover:bg-[#E9DFCC] p-7 sm:p-8 rounded-[2px] flex flex-col justify-between hover:shadow-[0_14px_34px_rgba(36,33,29,0.08)] transition-[background-color,box-shadow,transform] duration-200 group"
            >
              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-warm-grey)] mb-5">
                    <span className="font-mono font-semibold text-[#B39454] tabular-slashed">
                      0<CountUpMetric value={String(idx + 1)} active={sectionVisible} delayMs={idx * 45} durationMs={420} />
                    </span>
                    <span aria-hidden="true" className="text-[#C5A869]">·</span>
                    <span>{service.badge}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-light text-[#24211D] group-hover:text-[#B39454] transition-colors leading-snug mb-3.5">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[var(--color-ink-muted)] font-normal leading-[1.75] mb-8 line-clamp-3">
                    {service.subtitle}
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between gap-3">
                  <Link
                    href={service.url}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#24211D] group-hover:text-[#B39454] transition-colors whitespace-nowrap"
                  >
                    <span>Explore Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C5A869] group-hover:translate-x-1 transition-transform shrink-0" />
                  </Link>

                  {onSelectService && (
                    <button
                      type="button"
                      onClick={() => onSelectService(service.appointmentServiceValue)}
                      className="text-xs text-[var(--color-warm-grey)] hover:text-[#24211D] underline underline-offset-4 font-medium transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Book
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Footnote reassurance banner */}
        <div className="mt-14 px-7 py-6 bg-[#E9DFCC]/70 rounded-[2px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 text-xs sm:text-[13px] text-[var(--color-ink-body)]">
          <div className="flex items-start sm:items-center gap-3.5 font-normal">
            <ShieldCheck className="w-5 h-5 text-[#C5A869] shrink-0 mt-0.5 sm:mt-0" />
            <span className="leading-[1.75]">
              Not certain which restorative pathway best matches your anatomy? We evaluate all options together during an unhurried initial examination.
            </span>
          </div>
          <Link
            href="/services/general-dentistry/"
            className="text-[#24211D] hover:text-[#B39454] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors"
          >
            General Dentistry &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
};
