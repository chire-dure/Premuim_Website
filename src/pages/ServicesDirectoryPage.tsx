import React, { useState } from 'react';
import { ALL_SERVICES_LIST } from '../data/servicesData';
import { ArrowRight, CheckCircle2, Filter } from 'lucide-react';
import { Link } from '../utils/router';
import { useScrollReveal } from '../utils/useScrollReveal';
import { CountUpMetric } from '../components/CountUpMetric';

interface ServicesDirectoryPageProps {
  onOpenBooking?: (service?: string) => void;
}

export const ServicesDirectoryPage: React.FC<ServicesDirectoryPageProps> = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [journeyRef, journeyVisible] = useScrollReveal({ threshold: 0.14 });

  const categories = ['All', 'Preventative', 'Restorative', 'Aesthetic & Orthodontics'];

  const filteredServices = ALL_SERVICES_LIST.filter(s => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Preventative') {
      return s.slug === 'general-dentistry' || s.slug === 'teeth-cleaning';
    }
    if (selectedCategory === 'Restorative') {
      return (
        s.slug === 'dental-fillings' ||
        s.slug === 'root-canal-treatment' ||
        s.slug === 'crowns-bridges' ||
        s.slug === 'tooth-extraction'
      );
    }
    if (selectedCategory === 'Aesthetic & Orthodontics') {
      return s.slug === 'braces-clear-aligners' || s.slug === 'cosmetic-dentistry';
    }
    return true;
  });

  return (
    <div className="pt-20">
        {/* Editorial Directory Header */}
        <section className="py-24 md:py-32 border-b border-[#E9DFCC] relative bg-alabaster-hero overflow-x-clip">
          <div className="gold-shimmer-hero" aria-hidden="true" />
          <div className="gold-dust-section" aria-hidden="true" />

          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[var(--color-warm-grey)] font-medium mb-10">
              <Link href="/" className="hover:text-[#B39454] transition-colors">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#B39454] font-semibold">Services Directory</span>
            </nav>

            <div className="max-w-3xl">
              <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#24211D] tracking-tight leading-[1.1] text-balance">
                Eight dedicated dental disciplines, delivered with <span className="italic font-normal text-[#C5A869]">precision</span>.
              </h1>
              <p className="mt-6 text-[var(--color-ink-body)] text-base sm:text-lg font-normal leading-[1.8]">
                Every service at Valence is structured around biological preservation, zero auditory distress, and personalized aesthetic balance. Select a discipline below to inspect its workflow and clinical expectations.
              </p>
            </div>

            {/* Category Filter Controls */}
            <div className="mt-12 flex flex-wrap items-center gap-3 pt-7 border-t border-[#E9DFCC]">
              <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-warm-grey)] mr-1 flex items-center gap-1.5 font-semibold whitespace-nowrap">
                <Filter className="w-3.5 h-3.5 text-[#C5A869] shrink-0" /> Filter Discipline:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs uppercase tracking-[0.16em] px-4 py-2.5 rounded-[2px] transition-colors cursor-pointer font-medium whitespace-nowrap shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-[#24211D] text-[#F7F4EE]'
                      : 'bg-[#E9DFCC]/75 text-[#24211D] hover:bg-[#DDD4C5]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Dedicated Services Grid */}
        <section className="py-24 md:py-32 bg-transparent relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
              {filteredServices.map((service, idx) => (
                <article
                  key={service.slug}
                  className="bg-[#E9DFCC]/70 hover:bg-[#E9DFCC] rounded-[2px] overflow-hidden hover:shadow-[0_18px_44px_rgba(36,33,29,0.09)] transition-[background-color,box-shadow] duration-200 flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative isolate aspect-[16/9] overflow-hidden bg-[#24211D]">
                      <img
                        src={service.heroImage}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="scrim-charcoal-soft absolute inset-0 pointer-events-none" />
                    </div>

                    <div className="p-8 sm:p-10">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold text-[var(--color-warm-grey)] mb-3 tabular-slashed">
                        <span className="font-mono text-[#B39454]">Discipline 0{idx + 1}</span>
                        <span aria-hidden="true" className="text-[#C5A869]">·</span>
                        <span>{service.badge}</span>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#24211D] mb-3 group-hover:text-[#B39454] transition-colors">
                        {service.title}
                      </h2>
                      <p className="text-[var(--color-ink-body)] text-sm font-normal leading-[1.78] line-clamp-3">
                        {service.heroSummary}
                      </p>

                      <div className="mt-6 pt-5 border-t border-[#DDD4C5] space-y-2.5">
                        {service.benefitsAndLimitations.benefits.slice(0, 3).map((b: string, bIdx: number) => (
                          <div key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[var(--color-ink-muted)] font-normal leading-[1.68]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A869] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-8 sm:p-10 pt-0">
                    <Link
                      href={service.url}
                      className="w-full inline-flex items-center justify-between px-5 py-4 bg-[#F7F4EE] group-hover:bg-[#C5A869] text-[#24211D] text-xs font-semibold uppercase tracking-[0.16em] transition-colors rounded-[2px] whitespace-nowrap"
                    >
                      <span>Explore Guide &amp; Protocols</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 shrink-0" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Patient Journey Workflow */}
        <section
          ref={journeyRef}
          className="py-28 bg-[#E9DFCC]/30 border-t border-[#E9DFCC] relative overflow-x-clip"
        >
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <h3 className="font-serif text-3xl sm:text-5xl font-light text-[#24211D]">
                How we navigate care together.
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
              {[
                {
                  stageNum: '1',
                  title: '3D Diagnostics',
                  body: 'Low-dose digital scans and high-resolution clinical photography with zero gag-inducing impression putties.',
                },
                {
                  stageNum: '2',
                  title: 'Co-Design',
                  body: 'We review your scans on 4K lounge screens and curate a custom treatment plan with transparent itemized investments.',
                },
                {
                  stageNum: '3',
                  title: 'Gentle Execution',
                  body: 'Unhurried care in private acoustic suites equipped with Bose noise-canceling audio and ultra-quiet electric micro-motors.',
                },
                {
                  stageNum: '4',
                  title: 'Archival Longevity',
                  body: 'Digital documentation and personalized maintenance protocols to protect your restorations for decades.',
                },
              ].map((item, idx) => (
                <div
                  key={item.stageNum}
                  data-visible={journeyVisible}
                  style={{ '--reveal-delay': `${idx * 80}ms` } as React.CSSProperties}
                  className="reveal-item bg-[#F7F4EE]/90 p-8 rounded-[2px] space-y-3"
                >
                  <div className="font-mono text-xs text-[#B39454] font-semibold tabular-slashed">
                    STAGE 0<CountUpMetric value={item.stageNum} active={journeyVisible} delayMs={idx * 80} />
                  </div>
                  <h4 className="font-serif text-xl text-[#24211D] font-medium">{item.title}</h4>
                  <p className="text-xs sm:text-[13px] text-[var(--color-ink-body)] font-normal leading-[1.75]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
    </div>
  );
};
