import React from 'react';
import { VolumeX, Coffee, Eye, Sparkles, Check, Wind } from 'lucide-react';
import { Link } from '../utils/router';

interface ExperiencePageProps {
  onOpenBooking?: (service?: string) => void;
}

export const ExperiencePage: React.FC<ExperiencePageProps> = () => {
  return (
    <div className="pt-20">
        {/* Editorial Experience Hero */}
        <section className="py-20 md:py-32 border-b border-[#E9DFCC] bg-transparent relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />

          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[var(--color-warm-grey)] font-medium mb-10">
              <Link href="/" className="hover:text-[#B39454] transition-colors">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#B39454] font-semibold">The Patient Experience</span>
            </nav>

            <div className="max-w-3xl">
              <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#24211D] tracking-tight leading-[1.08] text-balance">
                Designed to soothe your <span className="italic font-normal text-[#C5A869]">nervous system</span>, not just your teeth.
              </h1>
              <p className="mt-6 text-[var(--color-ink-body)] text-base sm:text-lg font-normal leading-[1.8]">
                We believe clinical excellence cannot flourish in a cold, stressful environment. Every tactile surface, acoustic barrier, and scent note in our atelier was curated to disassemble dental apprehension from the second you cross the threshold.
              </p>
            </div>

            {/* Quick Navigation to the 3 Spaces */}
            <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[#E9DFCC]">
              <Link
                href="#lounge"
                className="p-6 bg-[#E9DFCC]/70 hover:bg-[#E9DFCC] rounded-[2px] transition-colors group"
              >
                <div className="font-mono text-xs text-[#B39454] font-semibold tabular-slashed">SPACE 01</div>
                <div className="font-serif text-xl text-[#24211D] group-hover:text-[#B39454] transition-colors mt-1.5 font-medium">
                  The Arrival Lounge
                </div>
                <div className="text-xs text-[var(--color-ink-muted)] mt-1.5 font-normal leading-relaxed">
                  Sensory decompression &amp; herbal hospitality
                </div>
              </Link>

              <Link
                href="#operatory"
                className="p-6 bg-[#E9DFCC]/70 hover:bg-[#E9DFCC] rounded-[2px] transition-colors group"
              >
                <div className="font-mono text-xs text-[#B39454] font-semibold tabular-slashed">SPACE 02</div>
                <div className="font-serif text-xl text-[#24211D] group-hover:text-[#B39454] transition-colors mt-1.5 font-medium">
                  The Treatment Operatory
                </div>
                <div className="text-xs text-[var(--color-ink-muted)] mt-1.5 font-normal leading-relaxed">
                  Skyline views &amp; ultra-quiet electric drills
                </div>
              </Link>

              <Link
                href="#ceramist"
                className="p-6 bg-[#E9DFCC]/70 hover:bg-[#E9DFCC] rounded-[2px] transition-colors group"
              >
                <div className="font-mono text-xs text-[#B39454] font-semibold tabular-slashed">SPACE 03</div>
                <div className="font-serif text-xl text-[#24211D] group-hover:text-[#B39454] transition-colors mt-1.5 font-medium">
                  The Ceramist Atelier
                </div>
                <div className="text-xs text-[var(--color-ink-muted)] mt-1.5 font-normal leading-relaxed">
                  Hand-layered artisan ceramic restorations
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Space 1: The Arrival Lounge */}
        <section id="lounge" className="py-24 md:py-32 bg-transparent border-b border-[#E9DFCC] scroll-mt-24 relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6 min-w-0 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-[var(--color-warm-grey)] tabular-slashed">
                  <span className="font-mono text-[#B39454]">SPACE 01</span>
                  <span aria-hidden="true" className="text-[#C5A869]">·</span>
                  <span>Sensory Decompression &amp; Herbal Hospitality</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#24211D] tracking-tight leading-tight">
                  The Arrival Lounge
                </h2>

                <p className="text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.8]">
                  Most dental visits begin in crowded waiting rooms with blaring televisions, anxious glances, and the pungent chemical scent of eugenol. Valence eliminates this entirely.
                </p>

                <p className="text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.8]">
                  Upon arrival, our private concierge greets you by name. You are invited to sink into organic linen seating enveloped by travertine acoustic walls that silence city sirens. We offer warm Japanese oshibori towels infused with hinoki essential oils and loose-leaf botanical infusions.
                </p>

                <div className="pt-4 space-y-3.5 border-t border-[#E9DFCC]">
                  <div className="text-xs uppercase tracking-[0.18em] text-[#B39454] font-semibold mb-2">
                    Lounge Features &amp; Hospitality
                  </div>
                  {[
                    { bold: 'Bespoke Herbal Teas:', text: 'Chamomile lavender, lemon verbena, and roasted Kyoto hojicha.' },
                    { bold: 'Zero Waiting Room Queues:', text: 'Appointments are synchronized so you never wait behind other patients.' },
                    { bold: 'Olfactory Calm:', text: 'White tea and cedar botanical diffusers (100% medical odor-free).' },
                    { bold: 'Executive Work Suite:', text: 'High-speed Wi-Fi, wireless charging, and silent acoustic phone booths.' },
                  ].map((item) => (
                    <div key={item.bold} className="flex items-start gap-3 text-xs sm:text-sm text-[var(--color-ink-body)] font-normal leading-relaxed">
                      <div className="w-4 h-4 rounded-full bg-[#C5A869]/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 text-[#C5A869]" />
                      </div>
                      <span><strong className="text-[#24211D] font-semibold">{item.bold}</strong> {item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 min-w-0">
                <div className="relative isolate aspect-[4/3] rounded-[2px] overflow-hidden shadow-[0_24px_56px_rgba(36,33,29,0.18)] border border-[#C5A869]/30 bg-[#24211D] group">
                  <img
                    src="/assets/images/hero_dental_atelier_lounge_1792659237422.jpg"
                    alt="The Arrival Lounge at Valence Dental Atelier"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Space 2: The Treatment Operatory */}
        <section
          id="operatory"
          style={{ backgroundColor: 'var(--color-charcoal)' }}
          className="py-24 md:py-32 bg-[var(--color-charcoal)] text-[#F7F4EE] border-b border-[#C5A869]/25 scroll-mt-24 relative overflow-x-clip"
        >
          <div className="gold-dust-dark" aria-hidden="true" />

          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6 min-w-0 order-2 lg:order-1">
                <div className="relative isolate aspect-[4/3] rounded-[2px] overflow-hidden shadow-[0_24px_56px_rgba(36,33,29,0.48)] border border-[#C5A869]/30 bg-[#1A1815] group">
                  <img
                    src="/assets/images/dental_treatment_suite_1792659238509.jpg"
                    alt="The Treatment Operatory at Valence Dental Atelier"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 min-w-0 space-y-6 order-1 lg:order-2">
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#C5A869] tabular-slashed">
                  <span className="font-mono">SPACE 02</span>
                  <span aria-hidden="true">·</span>
                  <span>Skyline Views &amp; Ultra-Quiet Electric Drills</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#F7F4EE] tracking-tight leading-tight">
                  The Treatment Operatory
                </h2>

                <p className="text-[#D4CBBF] text-sm sm:text-base font-normal leading-[1.8]">
                  Clinical procedures at Valence take place inside expansive private penthouse suites with sweeping floor-to-ceiling vistas overlooking Bonifacio Global City or the lush canopy of Ayala Triangle.
                </p>

                <p className="text-[#D4CBBF] text-sm sm:text-base font-normal leading-[1.8]">
                  We engineered out the two largest triggers of dental panic: <em className="text-[#C5A869] font-normal">sound</em> and <em className="text-[#C5A869] font-normal">discomfort</em>. In place of air-turbine drills that screech at 85+ decibels, our clinicians operate with precision Swiss electric micro-motors humming softly under 55 dB.
                </p>

                <div className="pt-4 space-y-3.5 border-t border-white/10">
                  <div className="text-xs uppercase tracking-[0.18em] text-[#C5A869] font-semibold mb-2">
                    Operatory Engineering
                  </div>
                  {[
                    { bold: 'Ultra-Quiet Electric Motors:', text: 'Brushless Swiss motors eliminate the piercing drill whine.' },
                    { bold: 'Active Acoustic Isolation:', text: 'Bose noise-cancelling headphones streaming curated soundscapes or film audio.' },
                    { bold: 'Ceiling Cinema Displays:', text: 'Stream your preferred media from an effortless reclining angle.' },
                    { bold: 'Ergonomic Memory Contour:', text: 'Custom medical lounges with active lumbar and cervical support.' },
                  ].map((item) => (
                    <div key={item.bold} className="flex items-start gap-3 text-xs sm:text-sm text-[#E9DFCC] font-normal leading-relaxed">
                      <div className="w-4 h-4 rounded-full bg-[#C5A869]/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 text-[#C5A869]" />
                      </div>
                      <span><strong className="text-[#F7F4EE] font-semibold">{item.bold}</strong> {item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Space 3: The Ceramist Atelier */}
        <section id="ceramist" className="py-24 md:py-32 bg-transparent border-b border-[#E9DFCC] scroll-mt-24 relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6 min-w-0 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-[var(--color-warm-grey)] tabular-slashed">
                  <span className="font-mono text-[#B39454]">SPACE 03</span>
                  <span aria-hidden="true" className="text-[#C5A869]">·</span>
                  <span>Hand-Layered Artisan Ceramic Restorations</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#24211D] tracking-tight leading-tight">
                  The Ceramist Atelier
                </h2>

                <p className="text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.8]">
                  Traditional dental clinics ship impressions to anonymous commercial labs that batch-bake identical teeth. Natural human teeth are never uniform flat white; they possess depth, mammelons, light refraction, and subtle micro-textures.
                </p>

                <p className="text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.8]">
                  Valence houses its own dedicated artisan ceramist bench. Under 5500K daylight-calibrated lighting and cross-polarized flash photography, we map your incisal translucency and facial landmarks so every veneer and crown belongs uniquely to you.
                </p>

                <div className="pt-4 space-y-3.5 border-t border-[#E9DFCC]">
                  <div className="text-xs uppercase tracking-[0.18em] text-[#B39454] font-semibold mb-2">
                    Artisanal Ceramic Craftsmanship
                  </div>
                  {[
                    { bold: 'Chairside Shade Customization:', text: 'In-person collaboration directly with the master artisan.' },
                    { bold: 'Microscopic Stratification:', text: 'Individual brush-layering of enamel, dentin, and incisal opalescence.' },
                    { bold: '5500K True-Daylight Studio:', text: 'Eliminates shade discrepancies caused by artificial clinic lighting.' },
                    { bold: 'No Overseas Shipping Delays:', text: 'Rapid custom adjustments performed right in the atelier.' },
                  ].map((item) => (
                    <div key={item.bold} className="flex items-start gap-3 text-xs sm:text-sm text-[var(--color-ink-body)] font-normal leading-relaxed">
                      <div className="w-4 h-4 rounded-full bg-[#C5A869]/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 text-[#C5A869]" />
                      </div>
                      <span><strong className="text-[#24211D] font-semibold">{item.bold}</strong> {item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 min-w-0">
                <div className="relative isolate aspect-[4/3] rounded-[2px] overflow-hidden shadow-[0_24px_56px_rgba(36,33,29,0.18)] border border-[#C5A869]/30 bg-[#24211D] group">
                  <img
                    src="/assets/images/dental_craftsmanship_close_up_1792659238510.jpg"
                    alt="The Ceramist Atelier at Valence Dental Atelier"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Five Senses Summary */}
        <section className="py-28 bg-[#E9DFCC]/30 relative overflow-x-clip">
          <div className="gold-dust-section" aria-hidden="true" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <h3 className="font-serif text-3xl sm:text-5xl font-light text-[#24211D]">
                Every sense considered.
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-7">
              {[
                { icon: <VolumeX className="w-4 h-4" />, title: 'Sound', body: 'Quiet electric drills below 55 dB & Bose noise-canceling audio.' },
                { icon: <Wind className="w-4 h-4" />, title: 'Scent', body: 'Hinoki cedar & white tea botanicals; 100% medical odor-free.' },
                { icon: <Eye className="w-4 h-4" />, title: 'Sight', body: 'Skyline views, warm indirect lighting, and ceiling cinema.' },
                { icon: <Sparkles className="w-4 h-4" />, title: 'Touch', body: 'Memory-foam lounges, warm oshibori towels, soft linen throws.' },
                { icon: <Coffee className="w-4 h-4" />, title: 'Taste', body: 'Organic loose-leaf infusions & pH-neutral botanical rinses.' },
              ].map((sense) => (
                <div key={sense.title} className="bg-[#F7F4EE]/90 p-7 rounded-[2px] space-y-3">
                  <div className="text-[#C5A869]">
                    {sense.icon}
                  </div>
                  <h4 className="font-serif text-xl text-[#24211D] font-medium">{sense.title}</h4>
                  <p className="text-xs sm:text-[13px] text-[var(--color-ink-body)] font-normal leading-[1.75] tabular-slashed">
                    {sense.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
    </div>
  );
};
