import React, { useState } from 'react';
import { ServiceDetail } from '../data/servicesData';
import { Link } from '../utils/router';
import { scrollToSection } from '../utils/useLenisScroll';
import { useScrollReveal } from '../utils/useScrollReveal';
import { CountUpMetric } from './CountUpMetric';
import {
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Clock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface ServicePageLayoutProps {
  service: ServiceDetail;
  onOpenBooking?: (service?: string) => void;
}

export const ServicePageLayout: React.FC<ServicePageLayoutProps> = ({ service, onOpenBooking }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [stepsRef, stepsVisible] = useScrollReveal({ threshold: 0.14 });

  const toggleFaq = (idx: number) => {
    setOpenFaq(prev => (prev === idx ? null : idx));
  };

  const handleScrollToBooking = () => {
    if (onOpenBooking) {
      onOpenBooking(service.appointmentServiceValue);
    } else {
      scrollToSection('booking');
    }
  };

  return (
    <div className="pt-20">
        {/* Breadcrumb Navigation */}
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 py-5 border-b border-[#E5D8C3]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-warm-grey)] font-medium">
            <Link href="/" className="hover:text-[#B39454] transition-colors uppercase tracking-[0.14em] whitespace-nowrap">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#C5A869]/70 shrink-0" />
            <Link href="/services/" className="hover:text-[#B39454] transition-colors uppercase tracking-[0.14em] whitespace-nowrap">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#C5A869]/70 shrink-0" />
            <span className="text-[#24211D] font-semibold uppercase tracking-[0.14em]" aria-current="page">
              {service.shortTitle}
            </span>
          </nav>
        </div>

        {/* Hero Section */}
        <section className="relative py-24 md:py-32 overflow-x-clip border-b border-[#E5D8C3] bg-alabaster-hero">
          <div className="gold-shimmer-hero" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 min-w-0 space-y-7">
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-[var(--color-warm-grey)]">
                  <span className="text-[#B39454]">{service.category}</span>
                  <span aria-hidden="true" className="text-[#C5A869]">·</span>
                  <span className="text-[#24211D]">{service.badge}</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-[#24211D] tracking-tight leading-[1.1] text-balance">
                  {service.title}
                </h1>

                <p className="editorial-quote font-serif italic text-lg sm:text-2xl text-[var(--color-ink-body)] font-normal leading-[1.5]">
                  “{service.subtitle}”
                </p>

                <p className="text-[var(--color-ink-body)] text-base leading-[1.8] font-normal max-w-2xl">
                  {service.heroSummary}
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={handleScrollToBooking}
                    className="inline-flex items-center gap-2.5 px-8 py-[18px] bg-[#C5A869] hover:bg-[#B39454] text-[#24211D] text-[13px] font-semibold tracking-[0.18em] uppercase rounded-[2px] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 shadow-[0_8px_22px_rgba(197,168,105,0.32)] cursor-pointer whitespace-nowrap"
                  >
                    <span>Reserve Consultation</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  <Link
                    href="#overview"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-warm-grey)] hover:text-[#24211D] transition-colors py-3 whitespace-nowrap"
                  >
                    <span>Read Treatment Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C5A869] shrink-0" />
                  </Link>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-5 min-w-0">
                <div className="relative isolate aspect-[4/3] rounded-[2px] overflow-hidden shadow-[0_22px_52px_rgba(36,33,29,0.16)] bg-[#24211D]">
                  <img
                    src={service.heroImage}
                    alt={`${service.title} at Valence Dental Atelier`}
                    className="w-full h-full object-cover"
                    loading="eager"
                    referrerPolicy="no-referrer"
                  />
                  <div className="scrim-charcoal-bottom absolute inset-0 pointer-events-none" />
                  <div className="absolute bottom-5 left-5 right-5 z-10 text-[#F7F4EE] text-xs flex justify-between items-center gap-3">
                    <span className="font-serif text-base tracking-wide">Valence Clinical Operatory</span>
                    <span className="text-[11px] tracking-[0.16em] uppercase text-[#C5A869] font-semibold whitespace-nowrap">
                      {service.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Overview & Clinical Context */}
        <section id="overview" className="py-24 md:py-32 bg-transparent border-b border-[#E5D8C3] relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#24211D] mb-6">
                Understanding the clinical approach.
              </h2>
              <div className="space-y-6 text-sm sm:text-base text-[var(--color-ink-body)] font-normal leading-[1.82]">
                <p>{service.overview.leadParagraph}</p>
                <p>{service.overview.clinicalContext}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Candidacy & Reasons */}
        <section id="candidacy" className="py-24 md:py-32 bg-transparent border-b border-[#E5D8C3] relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-6">
                <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#24211D]">
                  Who considers this treatment?
                </h2>
                <p className="text-sm sm:text-base text-[var(--color-ink-body)] font-normal leading-[1.78]">
                  {service.candidacy.whenToConsider}
                </p>
                <div className="p-6 bg-[#E9DFCC]/70 rounded-[2px] text-xs sm:text-[13px] text-[var(--color-ink-muted)] font-normal leading-[1.75]">
                  <strong className="text-[#24211D] font-semibold">Clinical Note:</strong> Treatment suitability is determined during an in-person diagnostic evaluation. Recommendations depend entirely on personal oral health.
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#E9DFCC]/75 p-8 sm:p-10 rounded-[2px] space-y-6">
                <div className="text-xs uppercase tracking-[0.18em] font-semibold text-[#24211D]">
                  Common Patient Presentations
                </div>
                <div className="space-y-4">
                  {service.candidacy.reasons.map((reason, idx) => (
                    <div key={idx} className="flex items-start gap-3.5 text-sm text-[#24211D] font-normal leading-[1.75]">
                      <CheckCircle2 className="w-4 h-4 text-[#C5A869] shrink-0 mt-1" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits & Transparent Limitations */}
        <section className="py-24 md:py-32 bg-transparent border-b border-[#E5D8C3] relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="max-w-2xl mb-14">
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#24211D]">
                Potential benefits &amp; clinical limitations.
              </h2>
              <p className="text-xs sm:text-sm text-[var(--color-ink-body)] mt-3 font-normal leading-[1.78]">
                We believe in complete transparency before treatment begins. We do not make unsupported claims or promise guaranteed permanent results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              <div className="p-8 sm:p-9 bg-[#E9DFCC]/75 rounded-[2px] space-y-5">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#455348]">
                  <ShieldCheck className="w-4 h-4 text-[#455348] shrink-0" />
                  <span>Clinical Benefits</span>
                </div>
                <ul className="space-y-4">
                  {service.benefitsAndLimitations.benefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#24211D] font-normal leading-[1.75]">
                      <span aria-hidden="true" className="text-[#455348] font-semibold shrink-0">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 sm:p-9 bg-[#E9DFCC]/75 rounded-[2px] space-y-5">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#24211D]">
                  <AlertCircle className="w-4 h-4 text-[var(--color-warm-grey)] shrink-0" />
                  <span>Important Clinical Considerations</span>
                </div>
                <ul className="space-y-4">
                  {service.benefitsAndLimitations.limitations.map((lim, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#24211D] font-normal leading-[1.75]">
                      <span aria-hidden="true" className="text-[var(--color-warm-grey)] font-semibold shrink-0">—</span>
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Step-by-Step Treatment Process */}
        <section
          ref={stepsRef}
          className="py-24 md:py-32 bg-transparent border-b border-[#E5D8C3] relative overflow-x-clip"
        >
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="max-w-2xl mb-14">
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#24211D]">
                The consultation &amp; treatment journey.
              </h2>
              <p className="text-sm text-[var(--color-ink-body)] font-normal mt-3 leading-[1.78]">
                What you can expect from the moment you sit down in our consultation lounge through completion.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
              {service.treatmentProcess.map((step, idx) => (
                <div
                  key={step.step}
                  data-visible={stepsVisible}
                  style={{ '--reveal-delay': `${idx * 80}ms` } as React.CSSProperties}
                  className="reveal-item p-8 bg-[#E9DFCC]/75 rounded-[2px] flex flex-col justify-between"
                >
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#B39454] tracking-wider mb-4 tabular-slashed">
                      STEP <CountUpMetric value={step.step} active={stepsVisible} delayMs={idx * 80} />
                    </div>
                    <h3 className="font-serif text-xl font-normal text-[#24211D] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[var(--color-ink-muted)] font-normal leading-[1.75]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What to Expect Before & After */}
        <section className="py-24 md:py-32 bg-transparent border-b border-[#E5D8C3] relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="max-w-2xl mb-14">
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#24211D]">
                What to expect before &amp; after your visit.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              <div className="p-8 sm:p-9 bg-[#E9DFCC]/75 rounded-[2px] space-y-5">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#24211D]">
                  Before Treatment
                </div>
                <div className="space-y-4">
                  {service.patientExpectations.beforeTreatment.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3.5 text-xs sm:text-sm text-[#24211D] font-normal leading-[1.75]">
                      <Clock className="w-4 h-4 text-[#C5A869] shrink-0 mt-1" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 sm:p-9 bg-[#E9DFCC]/75 rounded-[2px] space-y-5">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#24211D]">
                  Aftercare &amp; Recovery
                </div>
                <div className="space-y-4">
                  {service.patientExpectations.afterTreatment.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3.5 text-xs sm:text-sm text-[#24211D] font-normal leading-[1.75]">
                      <CheckCircle2 className="w-4 h-4 text-[#C5A869] shrink-0 mt-1" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service-Specific FAQ */}
        <section className="py-24 md:py-32 bg-transparent border-b border-[#E5D8C3] relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#24211D]">
                  Questions regarding {service.shortTitle}.
                </h2>
              </div>

              <div className="divide-y divide-[#DDD4C5] border-y border-[#DDD4C5]">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="py-2">
                      <button
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        aria-expanded={isOpen}
                        className="w-full py-5 flex items-center justify-between text-left gap-4 cursor-pointer group"
                      >
                        <span className="font-serif text-lg sm:text-xl font-normal text-[#24211D] group-hover:text-[#B39454] transition-colors leading-snug">
                          {faq.q}
                        </span>
                        <span className="text-[#C5A869] shrink-0">
                          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-6 text-xs sm:text-sm text-[var(--color-ink-body)] font-normal leading-[1.8] pr-6">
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

        {/* Related Dental Services */}
        <section className="py-24 md:py-32 bg-transparent relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14 gap-4">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#24211D]">
                  Related services at Valence Atelier.
                </h2>
              </div>
              <Link
                href="/services/"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B39454] hover:text-[#24211D] transition-colors whitespace-nowrap"
              >
                All Services &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {service.relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={rel.url}
                  className="p-8 sm:p-9 bg-[#E9DFCC]/72 hover:bg-[#E9DFCC] rounded-[2px] transition-colors group flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-serif text-xl font-normal text-[#24211D] group-hover:text-[#B39454] transition-colors mb-3">
                      {rel.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[var(--color-ink-muted)] font-normal leading-[1.75]">
                      {rel.desc}
                    </p>
                  </div>
                  <div className="pt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#24211D] group-hover:text-[#B39454] mt-4 whitespace-nowrap">
                    <span>View Service Page</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C5A869] group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
    </div>
  );
};
