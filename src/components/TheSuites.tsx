import React, { useState } from 'react';
import { SUITE_SPACES } from '../data/clinicData';
import { Check, VolumeX, Eye } from 'lucide-react';
import { Link } from '../utils/router';
import { useScrollReveal } from '../utils/useScrollReveal';

export const TheSuites: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const activeSpace = SUITE_SPACES[activeTab];
  const [sectionRef, sectionVisible] = useScrollReveal({ threshold: 0.12 });

  return (
    <section
      id="suites"
      ref={sectionRef}
      style={{ backgroundColor: 'var(--color-charcoal)' }}
      className="py-28 md:py-36 bg-[var(--color-charcoal)] text-[#F7F4EE] border-b border-[#C5A869]/25 relative overflow-x-clip"
    >
      <div className="gold-dust-dark" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
        {/* Section Header */}
        <div
          data-visible={sectionVisible}
          className="reveal-item max-w-2xl mb-16"
        >
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#F7F4EE] tracking-tight leading-[1.15] text-balance">
            Designed for acoustic and sensory tranquility.
          </h2>
          <p className="mt-5 text-[#D4CBBF] text-sm sm:text-base font-normal leading-[1.78]">
            Every material — from the travertine walls that absorb reverberation to the hidden surgical equipment — was selected to replace clinical intimidation with deep physical rest.
          </p>
        </div>

        {/* Space Selector Tabs */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-5 sm:gap-8 border-b border-white/10 pb-4 mb-14" role="tablist" aria-label="Suite Spaces">
          {SUITE_SPACES.map((space, idx) => (
            <button
              key={space.id}
              type="button"
              role="tab"
              aria-selected={activeTab === idx}
              onClick={() => setActiveTab(idx)}
              className={`pb-3 text-xs uppercase tracking-[0.16em] font-medium transition-colors relative whitespace-nowrap shrink-0 cursor-pointer tabular-slashed ${
                activeTab === idx
                  ? 'text-[#C5A869]'
                  : 'text-[#D4CBBF] hover:text-[#F7F4EE]'
              }`}
            >
              <span>0{idx + 1}. {space.title}</span>
              {activeTab === idx && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#C5A869]" />
              )}
            </button>
          ))}
        </div>

        {/* Space Detailed Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Visual Carrier (7 cols) */}
          <div className="lg:col-span-7 min-w-0">
            <div className="relative isolate aspect-[16/10] overflow-hidden rounded-[2px] bg-[#1A1815] shadow-[0_24px_56px_rgba(36,33,29,0.48)] group">
              <img
                src={activeSpace.image}
                alt={activeSpace.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="scrim-charcoal-bottom absolute inset-0 pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-wrap items-end justify-between gap-3 text-xs">
                <div className="min-w-0">
                  <div className="font-serif text-lg text-[#F7F4EE]">{activeSpace.title}</div>
                  <div className="text-[#C5A869] text-[11px] font-medium tracking-[0.16em] uppercase mt-0.5">
                    {activeSpace.subtitle}
                  </div>
                </div>
                <span className="text-[#E9DFCC] text-[11px] font-medium uppercase tracking-[0.14em] inline-flex items-center gap-1.5 whitespace-nowrap">
                  <Eye className="w-3.5 h-3.5 text-[#C5A869]" />
                  <span>Suite Preview</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Content Column (5 cols) */}
          <div className="lg:col-span-5 min-w-0 space-y-7">
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#F7F4EE] mb-4">
                {activeSpace.title}
              </h3>
              <p className="text-[#D4CBBF] text-sm sm:text-base font-normal leading-[1.78]">
                {activeSpace.description}
              </p>
            </div>

            <div className="border-t border-white/10 pt-6 space-y-3.5">
              <div className="text-xs uppercase tracking-[0.18em] text-[#C5A869] font-medium mb-2">
                Curated Environment Details
              </div>
              {activeSpace.features.map((feature, fIdx) => (
                <div key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm text-[#E9DFCC] font-normal leading-[1.7]">
                  <div className="w-5 h-5 rounded-full bg-[#C5A869]/18 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#C5A869]" />
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="p-5 sm:p-6 bg-[#1A1815]/90 rounded-[2px]">
              <div className="flex items-center gap-2 text-xs text-[#C5A869] font-medium uppercase tracking-[0.16em] mb-2">
                <VolumeX className="w-4 h-4 shrink-0" />
                <span>Zero Sound Shock</span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#D4CBBF] leading-[1.75] font-normal tabular-slashed">
                Hospital drills hit 85+ decibels. Valence suites operate under acoustic dampers and brushless motors so you never experience sudden auditory shock.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/experience/"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#C5A869] hover:bg-[#B39454] text-[#24211D] font-semibold text-xs tracking-[0.18em] uppercase rounded-[2px] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 shadow-[0_6px_20px_rgba(197,168,105,0.28)] whitespace-nowrap"
              >
                <span>Discover The Complete Experience</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
