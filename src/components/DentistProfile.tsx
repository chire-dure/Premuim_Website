import React from 'react';
import { Award, GraduationCap, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Link } from '../utils/router';
import { useScrollReveal } from '../utils/useScrollReveal';

export const DentistProfile: React.FC = () => {
  const [sectionRef, sectionVisible] = useScrollReveal({ threshold: 0.14 });

  return (
    <section
      id="dentist"
      ref={sectionRef}
      className="py-28 md:py-36 bg-transparent text-[#24211D] border-b border-[#E5D8C3] relative overflow-x-clip"
    >
      <div className="gold-dust-section" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Portrait Image with Docked Academic Bar (5 cols) */}
          <div
            data-visible={sectionVisible}
            style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
            className="reveal-item lg:col-span-5 min-w-0"
          >
            <div className="rounded-[2px] overflow-hidden shadow-[0_22px_54px_rgba(36,33,29,0.16)] bg-[#24211D]">
              <div className="relative isolate aspect-[3/4] overflow-hidden bg-[#24211D]">
                <img
                  src="/assets/images/dr_lead_dentist_portrait_1792659237679.jpg"
                  alt="Dr. Sarah Jenkins, Lead Aesthetic Dentist (Sample Clinician Profile)"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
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

              {/* Cleanly Docked Academic Bar */}
              <div className="bg-[#E9DFCC] px-5 py-4 flex items-center gap-3.5">
                <GraduationCap className="w-5 h-5 text-[#C5A869] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#24211D]">
                    MSc Restorative Dentistry
                  </div>
                  <div className="text-xs text-[var(--color-warm-grey)] font-normal mt-0.5">
                    Columbia University, New York (Sample Credential)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Clinician Bio & Treatment Philosophy (7 cols) */}
          <div
            data-visible={sectionVisible}
            style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
            className="reveal-item lg:col-span-7 min-w-0 space-y-7"
          >
            <div>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#24211D] tracking-tight leading-tight">
                Dr. Sarah Jenkins
              </h2>
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-warm-grey)] mt-2 font-medium">
                Illustrative Lead Clinician Profile &amp; Sample Credentials
              </p>
            </div>

            <p className="text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.8]">
              Dr. Sarah began her dental journey after witnessing firsthand how many friends and colleagues avoided preventative care purely out of intimidation and fear of cold, rushed dental offices. She founded Valence to prove that clinical mastery and deep hospitality belong in the same space.
            </p>

            <p className="text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.8]">
              Her restorative philosophy centers on <em>biological preservation</em>. Rather than aggressively preparing or grinding teeth down for standard artificial crowns, she champions minimally-invasive adhesive protocols that preserve natural healthy dentin while maintaining facial harmony.
            </p>

            {/* Unboxed Credentials Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-[#E5D8C3]">
              <div className="flex items-start gap-3.5">
                <Award className="w-4 h-4 text-[#C5A869] shrink-0 mt-1" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#24211D]">
                    Columbia University
                  </h4>
                  <p className="text-xs text-[var(--color-ink-muted)] mt-1 font-normal leading-[1.7]">
                    MSc in Restorative &amp; Aesthetic Dentistry (Illustrative)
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
                    Doctor of Dental Medicine (DMD), Magna Cum Laude (Illustrative)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <ShieldCheck className="w-4 h-4 text-[#C5A869] shrink-0 mt-1" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#24211D]">
                    AACD Fellow
                  </h4>
                  <p className="text-xs text-[var(--color-ink-muted)] mt-1 font-normal leading-[1.7]">
                    American Academy of Cosmetic Dentistry Active Fellow (Sample)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <HeartHandshake className="w-4 h-4 text-[#C5A869] shrink-0 mt-1" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#24211D]">
                    ITI Member
                  </h4>
                  <p className="text-xs text-[var(--color-ink-muted)] mt-1 font-normal leading-[1.7]">
                    International Team for Implantology, Switzerland (Sample)
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Quote Note */}
            <div className="p-6 sm:p-7 bg-[#E9DFCC]/70 rounded-[2px] text-xs sm:text-sm text-[var(--color-ink-body)] italic leading-[1.8] font-normal">
              <div className="editorial-quote">
                “During your visit, we pull up your 3D digital scans on the screen and examine every finding together. You are never passive here; you remain the principal architect of your health.”
              </div>
            </div>

            <div className="pt-1">
              <Link
                href="/about/#founder"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#24211D] hover:text-[#B39454] transition-colors whitespace-nowrap"
              >
                <span>Read Dr. Sarah&apos;s Full Clinical Story</span>
                <span className="text-[#C5A869]" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
