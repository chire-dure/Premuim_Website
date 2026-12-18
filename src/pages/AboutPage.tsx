import React from 'react';
import { Link } from '../utils/router';
import { scrollToSection } from '../utils/useLenisScroll';
import {
  Award,
  GraduationCap,
  ShieldCheck,
  HeartHandshake,
  Check,
  ArrowRight,
  MapPin,
} from 'lucide-react';

interface AboutPageProps {
  onOpenBooking?: (service?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenBooking }) => {
  const handleOpenBooking = (service?: string) => {
    if (onOpenBooking) {
      onOpenBooking(service);
    } else {
      scrollToSection('booking');
    }
  };

  return (
    <div className="pt-20">
        {/* Editorial Hero Section */}
        <section className="relative py-20 md:py-32 border-b border-[#E9DFCC] overflow-x-clip bg-alabaster-hero">
          <div className="gold-shimmer-hero" aria-hidden="true" />
          <div className="gold-dust-section" aria-hidden="true" />

          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[var(--color-warm-grey)] font-medium mb-10">
              <Link href="/" className="hover:text-[#B39454] transition-colors">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#B39454] font-semibold">About Us</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Left Headline & Abstract (7 cols) */}
              <div className="lg:col-span-7 min-w-0 space-y-7">
                <h1 className="font-serif text-4xl sm:text-6xl lg:text-[64px] font-light text-[#24211D] leading-[1.08] tracking-tight text-balance">
                  Dentistry reconsidered as an{' '}
                  <span className="italic font-normal text-[#C5A869]">unhurried, human art.</span>
                </h1>

                <p className="text-[var(--color-ink-body)] text-base sm:text-lg font-normal leading-[1.8] max-w-2xl pt-1">
                  Valence Dental Atelier was established in 2016 as a quiet rebellion against high-volume commercial dentistry. We believe that caring for teeth is fundamentally caring for a human being — demanding patient dialogue, acoustic stillness, and master-level ceramic preservation.
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => handleOpenBooking()}
                    className="bg-[#C5A869] hover:bg-[#B39454] text-[#24211D] text-[13px] font-semibold tracking-[0.18em] uppercase px-8 py-[18px] rounded-[2px] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 shadow-[0_8px_22px_rgba(197,168,105,0.3)] cursor-pointer whitespace-nowrap"
                  >
                    Schedule Consultation
                  </button>
                  <Link
                    href="#founder"
                    className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-warm-grey)] hover:text-[#24211D] transition-colors flex items-center gap-2 py-3 whitespace-nowrap"
                  >
                    <span>Meet Dr. Sarah Jenkins</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C5A869] shrink-0" />
                  </Link>
                </div>
              </div>

              {/* Right Architectural Image Frame (5 cols) */}
              <div className="lg:col-span-5 min-w-0">
                <div className="relative isolate aspect-[4/5] rounded-[2px] overflow-hidden shadow-[0_24px_56px_rgba(36,33,29,0.18)] border border-[#C5A869]/30 bg-[#24211D]">
                  <img
                    src="/assets/images/hero_dental_atelier_lounge_1792659237422.jpg"
                    alt="Valence Dental Atelier Architectural Lounge"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="scrim-charcoal-bottom absolute inset-0 pointer-events-none" />
                  <div className="absolute bottom-6 left-6 right-6 z-10 text-[#F7F4EE] text-xs">
                    <div className="font-serif text-xl font-normal">One Bonifacio High Street Suite</div>
                    <div className="text-[#C5A869] text-[11px] font-medium uppercase tracking-[0.18em] mt-1">
                      Natural travertine &amp; acoustic wool
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founding Manifesto & Contrast Section */}
        <section className="py-24 md:py-32 bg-[#E9DFCC]/30 border-b border-[#E9DFCC] relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="max-w-3xl mb-16">
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#24211D] tracking-tight text-balance">
                Why we rejected the corporate clinic template.
              </h2>
              <p className="mt-5 text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.8]">
                Most dental clinics are structured like transit hubs: bright flickering fluorescent lights, 15-minute appointment slots, sharp drill whines, and pressure to agree to aggressive irreversible procedures. We envisioned something profoundly different.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <div className="bg-[#F7F4EE]/90 p-8 sm:p-10 rounded-[2px] space-y-6">
                <div className="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--color-warm-grey)] border-b border-[#E9DFCC] pb-4">
                  Conventional Clinical Model
                </div>
                <ul className="space-y-4 text-xs sm:text-sm text-[var(--color-ink-body)] font-normal leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="text-[#8B5A4B] font-bold shrink-0">✕</span>
                    <span>15–20 minute rapid rotations where patients feel like numbers on a conveyor.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#8B5A4B] font-bold shrink-0">✕</span>
                    <span>Aggressive tooth reduction removing up to 70% of healthy enamel for standardized crowns.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#8B5A4B] font-bold shrink-0">✕</span>
                    <span>Auditory shock from 85+ decibel air-turbine drills that trigger dental anxiety.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#8B5A4B] font-bold shrink-0">✕</span>
                    <span>Outsourced mass-batch ceramic labs with uniform monochromatic results.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#8B5A4B] font-bold shrink-0">✕</span>
                    <span>Paternalistic shaming or guilt regarding past dental lapses.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#24211D] text-[#F7F4EE] p-7 sm:p-10 border border-[#C5A869]/40 shadow-[0_16px_40px_rgba(36,33,29,0.22)] rounded-[2px] space-y-6 relative overflow-hidden">
                <div className="gold-dust-dark" aria-hidden="true" />
                <div className="text-xs uppercase tracking-[0.18em] font-semibold text-[#C5A869] border-b border-[#C5A869]/20 pb-4 relative z-10">
                  The Valence Atelier Standard
                </div>
                <ul className="space-y-4 text-xs sm:text-sm text-[#E9DFCC] font-normal leading-relaxed relative z-10">
                  <li className="flex items-start gap-3">
                    <div className="w-4 h-4 rounded-full bg-[#C5A869]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-[#C5A869]" />
                    </div>
                    <span><strong className="text-[#F7F4EE] font-semibold">60 to 90 minutes</strong> reserved solely for you. No waiting, no rushing, no shared operatories.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-4 h-4 rounded-full bg-[#C5A869]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-[#C5A869]" />
                    </div>
                    <span><strong className="text-[#F7F4EE] font-semibold">Biomimetic Preservation:</strong> We preserve every millimeter of viable natural tooth structure.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-4 h-4 rounded-full bg-[#C5A869]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-[#C5A869]" />
                    </div>
                    <span><strong className="text-[#F7F4EE] font-semibold">Acoustic Stillness:</strong> Swiss electric motors under 55 dB and active noise-cancelling headphones.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-4 h-4 rounded-full bg-[#C5A869]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-[#C5A869]" />
                    </div>
                    <span><strong className="text-[#F7F4EE] font-semibold">Artisan In-House Ceramist:</strong> Micro-layered porcelain matched chairside under 5500K daylight.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-4 h-4 rounded-full bg-[#C5A869]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-[#C5A869]" />
                    </div>
                    <span><strong className="text-[#F7F4EE] font-semibold">Zero Guilt Guarantee:</strong> Total empathy and collaborative co-diagnosis on 4K digital scans.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Clinician Section */}
        <section id="founder" className="py-24 md:py-32 bg-transparent border-b border-[#E9DFCC] relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Clinician Portrait with Docked Academic Bar (5 cols) */}
              <div className="lg:col-span-5 min-w-0">
                <div className="rounded-[2px] overflow-hidden shadow-[0_24px_56px_rgba(36,33,29,0.18)] bg-[#24211D] border border-[#C5A869]/30">
                  <div className="relative isolate aspect-[3/4] overflow-hidden bg-[#24211D]">
                    <img
                      src="/assets/images/dr_lead_dentist_portrait_1792659237679.jpg"
                      alt="Dr. Sarah Jenkins, Lead Restorative Dentist"
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                    <div className="scrim-charcoal-bottom absolute inset-0 pointer-events-none" />
                    <div className="absolute bottom-5 left-5 right-5 z-10 text-[#F7F4EE]">
                      <div className="font-serif text-2xl font-normal">Dr. Sarah Jenkins, DMD, MSc</div>
                      <div className="text-[#C5A869] text-xs uppercase tracking-[0.18em] font-medium mt-1">
                        Founder &amp; Clinical Director
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#E9DFCC] px-5 py-3.5 flex items-center gap-3.5">
                    <GraduationCap className="w-5 h-5 text-[#C5A869] shrink-0" />
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#24211D]">
                        MSc Restorative Dentistry
                      </div>
                      <div className="text-xs text-[var(--color-warm-grey)] font-normal">
                        Columbia University, New York (Sample Credential)
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clinician Bio & Philosophy (7 cols) */}
              <div className="lg:col-span-7 min-w-0 space-y-7">
                <div>
                  <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#24211D] tracking-tight leading-tight">
                    Dr. Sarah Jenkins
                  </h2>
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-warm-grey)] mt-2 font-medium">
                    Illustrative Lead Clinician Profile &amp; Sample Credentials
                  </p>
                </div>

                <p className="text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.8]">
                  After completing her Doctor of Dental Medicine at the University of the Philippines Manila with Magna Cum Laude honors, Dr. Sarah pursued post-graduate specialization in New York at Columbia University, focusing on advanced adhesive protocols and aesthetic biomimetics.
                </p>

                <p className="text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.8]">
                  Her approach is rooted in the Swiss concept of <em>biological conservation</em>. She treats teeth not as isolated pegs to be ground down, but as vital living structures requiring microscopic precision. Under her leadership, Valence maintains an ethos where no clinician is incentivized by procedure speed or quotas.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-[#E9DFCC]">
                  <div className="flex items-start gap-3.5">
                    <Award className="w-4 h-4 text-[#C5A869] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#24211D]">
                        Columbia University
                      </h4>
                      <p className="text-xs text-[var(--color-ink-muted)] mt-1 font-normal leading-[1.7]">
                        Master of Science in Restorative &amp; Aesthetic Dentistry (Sample)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <GraduationCap className="w-4 h-4 text-[#C5A869] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#24211D]">
                        UP Manila
                      </h4>
                      <p className="text-xs text-[var(--color-ink-muted)] mt-1 font-normal leading-[1.7]">
                        Doctor of Dental Medicine (DMD), Magna Cum Laude (Sample)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <ShieldCheck className="w-4 h-4 text-[#C5A869] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#24211D]">
                        AACD Member
                      </h4>
                      <p className="text-xs text-[var(--color-ink-muted)] mt-1 font-normal leading-[1.7]">
                        American Academy of Cosmetic Dentistry Active Member (Sample)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <HeartHandshake className="w-4 h-4 text-[#C5A869] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#24211D]">
                        ITI Fellow
                      </h4>
                      <p className="text-xs text-[var(--color-ink-muted)] mt-1 font-normal leading-[1.7]">
                        International Team for Implantology, Basel (Sample)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-7 bg-[#E9DFCC]/70 rounded-[2px] text-xs sm:text-sm text-[var(--color-ink-body)] italic leading-[1.8] font-normal editorial-quote">
                  “When a patient trusts us with their smile, they are trusting us with their identity and emotional confidence. That honor will never be treated casually or hurriedly in this atelier.”
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The 5 Patient Guarantees */}
        <section className="py-24 md:py-32 bg-[#E9DFCC]/30 border-b border-[#E9DFCC] relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#24211D] tracking-tight">
                The Valence Patient Charter
              </h2>
              <p className="mt-5 text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.78]">
                Five non-negotiable standards upheld for every consultation and treatment session.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  code: '01 · TIME',
                  title: 'Unhurried Sessions',
                  body: 'We schedule generous appointment windows so we never juggle multiple patients at once. When you are in our chair, you have our complete clinical attention.',
                },
                {
                  code: '02 · AUTONOMY',
                  title: 'Co-Diagnosis & Clarity',
                  body: 'We display high-resolution intraoral photography and 3D digital scans on screen. We explain findings openly, giving you options without coercive pressure.',
                },
                {
                  code: '03 · COMFORT',
                  title: 'Zero Auditory Shock',
                  body: 'We replaced piercing pneumatic drills with brushless electric micro-motors under 55 dB, accompanied by warm lighting and noise cancellation.',
                },
                {
                  code: '04 · BIOLOGY',
                  title: 'Preservation First',
                  body: 'We avoid destructive, irreversible enamel reduction. Our biomimetic protocols conserve tooth structure for decades of predictable biological health.',
                },
                {
                  code: '05 · INTEGRITY',
                  title: 'Financial Transparency',
                  body: 'Detailed written treatment scopes with fixed fees provided before any work starts. Zero surprise facility surcharges or hidden line items.',
                },
              ].map((item) => (
                <div key={item.code} className="bg-[#F7F4EE]/90 p-8 sm:p-9 rounded-[2px] space-y-4">
                  <div className="font-mono text-xs text-[#B39454] font-semibold tabular-slashed">{item.code}</div>
                  <h3 className="font-serif text-2xl text-[#24211D] font-normal">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-ink-body)] font-normal leading-[1.78]">
                    {item.body}
                  </p>
                </div>
              ))}

              <div className="bg-[#24211D] text-[#F7F4EE] p-8 sm:p-9 rounded-[2px] space-y-4 flex flex-col justify-between relative overflow-hidden">
                <div className="gold-dust-dark" aria-hidden="true" />
                <div className="relative z-10">
                  <div className="font-mono text-xs text-[#C5A869] font-semibold">EXPLORE</div>
                  <h3 className="font-serif text-2xl text-[#F7F4EE] font-normal mt-2.5">
                    Experience The Atelier
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D4CBBF] font-normal leading-[1.78] mt-3">
                    Tour our private suites, sensory arrival lounge, and artisan ceramic laboratory.
                  </p>
                </div>
                <Link
                  href="/experience/"
                  className="relative z-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#C5A869] hover:text-[#F7F4EE] transition-colors pt-3 whitespace-nowrap"
                >
                  <span>Explore The Experience &rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Locations & Access */}
        <section id="locations" className="py-28 md:py-36 bg-[#F7F4EE] relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="max-w-3xl mb-16">
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#24211D] tracking-tight text-balance">
                Two private urban sanctuaries in Metro Manila.
              </h2>
              <p className="mt-5 text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.8]">
                Positioned in the twin financial capitals of Bonifacio Global City and Makati CBD, each atelier suite is designed for seamless arrival, underground valet parking, and complete acoustic privacy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <div className="bg-[#E9DFCC]/65 p-8 sm:p-10 rounded-[2px] flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DDD4C5]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#F7F4EE] border border-[#DDD4C5] flex items-center justify-center text-[#C5A869] shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-[#B39454] font-semibold tabular-slashed">
                          LOCATION 01 · BGC FLAGSHIP
                        </span>
                        <div className="font-serif text-xl sm:text-2xl text-[#24211D] font-medium">
                          One Bonifacio High Street Suite
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm text-[var(--color-ink-body)] font-normal leading-relaxed">
                    <div>
                      <strong className="text-[#24211D] block font-semibold">Full Address</strong>
                      Level 14, Penthouse Suite 1408, One Bonifacio High Street, 5th Avenue corner 28th Street, Bonifacio Global City, Taguig City, 1634 Metro Manila
                    </div>
                    <div>
                      <strong className="text-[#24211D] block font-semibold">Concierge Operating Hours</strong>
                      Monday to Saturday: 9:00 AM – 7:00 PM · Closed Sundays (Emergency On-Call)
                    </div>
                    <div>
                      <strong className="text-[#24211D] block font-semibold">Guest Arrival &amp; Parking</strong>
                      Complimentary valet service available at B1 Hotel/Suite drop-off. Private high-speed elevator directly to Penthouse Level 14.
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#DDD4C5] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <a
                    href="https://maps.google.com/?q=One+Bonifacio+High+Street+Taguig"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B39454] hover:text-[#24211D] font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Open Navigation Map</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleOpenBooking()}
                    className="text-[#24211D] hover:text-[#B39454] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Select Location &rarr;
                  </button>
                </div>
              </div>

              <div className="bg-[#E9DFCC]/65 p-8 sm:p-10 rounded-[2px] flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DDD4C5]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#F7F4EE] border border-[#DDD4C5] flex items-center justify-center text-[#C5A869] shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-[#B39454] font-semibold tabular-slashed">
                          LOCATION 02 · MAKATI CBD
                        </span>
                        <div className="font-serif text-xl sm:text-2xl text-[#24211D] font-medium">
                          Ayala Triangle Tower Two Suite
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm text-[var(--color-ink-body)] font-normal leading-relaxed">
                    <div>
                      <strong className="text-[#24211D] block font-semibold">Full Address</strong>
                      Level 21, Executive Tower Two, Paseo de Roxas corner Makati Avenue, Makati Central Business District, 1226 Metro Manila
                    </div>
                    <div>
                      <strong className="text-[#24211D] block font-semibold">Concierge Operating Hours</strong>
                      Monday to Friday: 8:30 AM – 6:30 PM · By Appointment Only
                    </div>
                    <div>
                      <strong className="text-[#24211D] block font-semibold">Guest Arrival &amp; Parking</strong>
                      Dedicated underground parking accessible via Makati Avenue entrance. Direct elevator bank to Level 21 Executive Suites.
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#DDD4C5] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <a
                    href="https://maps.google.com/?q=Ayala+Triangle+Gardens+Tower+2+Makati"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B39454] hover:text-[#24211D] font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Open Navigation Map</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleOpenBooking()}
                    className="text-[#24211D] hover:text-[#B39454] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Select Location &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
    </div>
  );
};
