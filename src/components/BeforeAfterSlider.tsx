import React, { useState, useRef, useCallback } from 'react';
import { SlidersHorizontal, CheckCircle2, Info } from 'lucide-react';
import { useScrollReveal } from '../utils/useScrollReveal';
import { CountUpMetric } from './CountUpMetric';

interface CaseStudy {
  id: string;
  patientNote: string;
  treatmentName: string;
  duration: string;
  technique: string;
  beforeImage: string;
  beforeAlt: string;
  beforeLabel: string;
  afterImage: string;
  afterAlt: string;
  afterLabel: string;
  notes: string[];
}

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(52);
  const [activeCase, setActiveCase] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [sectionRef, sectionVisible] = useScrollReveal({ threshold: 0.14 });

  const cases: CaseStudy[] = [
    {
      id: 'case-1',
      treatmentName: 'Biomimetic Ceramic Veneers (6 Anterior Units)',
      patientNote:
        'Correction of incisal wear, mild diastema, and intrinsic fluorosis staining while preserving 95% of healthy natural enamel.',
      duration: '3 visits over 2 weeks',
      technique: 'Micro-layered Feldspathic Porcelain with Vita 3D Master Bleach Blending',
      beforeImage: '/assets/images/clinical_case_veneers_before.jpg',
      beforeAlt: 'Initial diagnostic dental arch cast showing minor anterior incisal wear and diastema spacing before ceramic veneer fabrication',
      beforeLabel: 'Before · Diagnostic Study Cast',
      afterImage: '/assets/images/dental_craftsmanship_close_up_1792659238510.jpg',
      afterAlt: 'Hand-layered feldspathic porcelain veneers prepared on dark slate beside shade calibration tabs',
      afterLabel: 'After · Layered Porcelain',
      notes: [
        'Incisal edge length balanced to lower lip curvature',
        'Individualized surface micro-texture mimicking natural developmental grooves',
        'Zero artificial flat opaque white effect',
      ],
    },
    {
      id: 'case-2',
      treatmentName: 'Clear Aligner Guided Harmony + Biological Enamel Brightening',
      patientNote:
        'Correction of lower anterior crowding and crossbite coupled with gentle in-office remineralizing brightening.',
      duration: '8 months non-extraction alignment',
      technique: 'Custom clear aligner sequence with low-friction biomechanics',
      beforeImage: '/assets/images/clinical_case_aligners_before.jpg',
      beforeAlt: 'Initial orthodontic diagnostic arch cast showing mild lower anterior crowding alongside measurement gauges',
      beforeLabel: 'Before · Baseline Arch Cast',
      afterImage: '/assets/images/clinical_case_aligners_after.jpg',
      afterAlt: 'Transparent custom orthodontic aligner tray seated on an aligned porcelain-toned dental arch model',
      afterLabel: 'After · Aligned Arch Sequence',
      notes: [
        'Airway posture and arch width expanded by 2.4 mm',
        'No tooth extractions required',
        'Followed by Guided Biofilm Therapy deep prophylaxis',
      ],
    },
  ];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) {
      handleMove(e.clientX);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 1 : 5;
    let next: number | null = null;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      next = Math.max(0, sliderPosition - step);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      next = Math.min(100, sliderPosition + step);
    } else if (e.key === 'PageDown') {
      next = Math.max(0, sliderPosition - 15);
    } else if (e.key === 'PageUp') {
      next = Math.min(100, sliderPosition + 15);
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = 100;
    }
    if (next !== null) {
      e.preventDefault();
      setSliderPosition(next);
    }
  };

  const currentCase = cases[activeCase];
  const roundedPercent = Math.round(sliderPosition);

  return (
    <section
      ref={sectionRef}
      className="py-28 md:py-36 bg-transparent text-[#24211D] border-b border-[#E5D8C3] relative overflow-x-clip"
    >
      <div className="gold-dust-section" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 lg:px-14 relative z-10">
        {/* Section Header */}
        <div
          data-visible={sectionVisible}
          className="reveal-item max-w-2xl mb-14"
        >
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#24211D] tracking-tight leading-[1.15] mb-6 text-balance">
            Subtle architecture. <br />
            <em className="font-normal italic text-[#C5A869]">Imperceptible intervention.</em>
          </h2>
          <p className="text-[var(--color-ink-body)] text-sm sm:text-base font-normal leading-[1.78]">
            When restorative dentistry achieves its highest form, no one notices the dental work — they simply see your quiet assurance. Slide or use the arrow keys to compare the diagnostic study cast against finished ceramic layering.
          </p>
        </div>

        {/* Case Switcher Tabs */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 mb-12 pb-1" role="tablist" aria-label="Clinical documentation cases">
          {cases.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={activeCase === idx}
              onClick={() => setActiveCase(idx)}
              className={`px-5 py-3 text-xs uppercase tracking-[0.14em] font-semibold rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-slashed ${
                activeCase === idx
                  ? 'bg-[#C5A869] text-[#24211D] shadow-[0_6px_18px_rgba(36,33,29,0.12)]'
                  : 'bg-[#E9DFCC] text-[#24211D] hover:bg-[#DDD4C5]'
              }`}
            >
              Case 0{idx + 1}: {c.treatmentName.split('(')[0].split('+')[0].trim()}
            </button>
          ))}
        </div>

        {/* Interactive Comparison Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Interactive Split Visual Card in Deep Charcoal (7 cols) */}
          <div className="lg:col-span-7 min-w-0 bg-[#24211D] p-4 sm:p-7 rounded-[2px] shadow-[0_24px_56px_rgba(36,33,29,0.22)]">
            <div
              ref={containerRef}
              role="slider"
              tabIndex={0}
              aria-label={`Before and after comparison for ${currentCase.treatmentName}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={roundedPercent}
              aria-valuetext={`${roundedPercent} percent before state visible`}
              onKeyDown={handleKeyDown}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onClick={(e) => handleMove(e.clientX)}
              className="relative isolate w-full aspect-[4/3] overflow-hidden select-none cursor-ew-resize rounded-[2px] bg-[#1A1815]"
            >
              {/* After Image */}
              <div className="absolute inset-0">
                <img
                  src={currentCase.afterImage}
                  alt={currentCase.afterAlt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="scrim-charcoal-soft absolute inset-0 pointer-events-none" />
                <div className="absolute bottom-3.5 right-3.5 z-10 bg-[#24211D]/90 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] font-medium text-[#C5A869] rounded-[2px] whitespace-nowrap">
                  {currentCase.afterLabel}
                </div>
              </div>

              {/* Before Image */}
              <div
                className="absolute inset-0 will-change-[clip-path]"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={currentCase.beforeImage}
                  alt={currentCase.beforeAlt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="scrim-charcoal-soft absolute inset-0 pointer-events-none" />
                <div className="absolute bottom-3.5 left-3.5 z-10 bg-[#24211D]/90 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] font-medium text-[#F7F4EE] rounded-[2px] whitespace-nowrap">
                  {currentCase.beforeLabel}
                </div>
              </div>

              {/* GPU-Composited Divider Track */}
              <div
                className="absolute inset-0 pointer-events-none z-20 will-change-transform"
                style={{ transform: `translateX(${sliderPosition}%)` }}
              >
                <div className="absolute top-0 bottom-0 left-0 -translate-x-1/2 w-[2px] bg-[#C5A869] shadow-[0_0_14px_rgba(36,33,29,0.75)]">
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#24211D] border-2 border-[#C5A869] text-[#C5A869] flex items-center justify-center shadow-[0_6px_18px_rgba(36,33,29,0.45)]">
                    <SlidersHorizontal className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 mt-5 text-[11px] font-medium text-[#D4CBBF] tracking-[0.14em] uppercase">
              <span>Drag or press Left / Right arrows to compare</span>
              <span className="text-[#C5A869] font-mono tabular-slashed whitespace-nowrap">
                <CountUpMetric value={`${roundedPercent}% baseline view`} active={sectionVisible} durationMs={480} />
              </span>
            </div>
          </div>

          {/* Case Technical Specifications & Narrative (5 cols) */}
          <div className="lg:col-span-5 min-w-0 space-y-8">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#24211D] mb-3.5 text-balance">
                {currentCase.treatmentName}
              </h3>
              <p className="text-[var(--color-ink-body)] text-sm leading-[1.78] font-normal">
                {currentCase.patientNote}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-[#E5D8C3] py-6 text-xs">
              <div>
                <span className="text-[11px] uppercase tracking-[0.16em] font-medium text-[var(--color-warm-grey)] block mb-1.5">
                  Treatment Duration
                </span>
                <span className="font-medium text-[#24211D] tabular-slashed">{currentCase.duration}</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-[0.16em] font-medium text-[var(--color-warm-grey)] block mb-1.5">
                  Primary Modality
                </span>
                <span className="font-medium text-[#24211D] text-xs leading-relaxed block">{currentCase.technique}</span>
              </div>
            </div>

            <div className="space-y-3.5">
              <span className="text-xs uppercase tracking-[0.16em] text-[#24211D] font-semibold block">
                Biomimetic Clinical Highlights
              </span>
              {currentCase.notes.map((note, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[var(--color-ink-body)] font-normal leading-[1.7]">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A869] shrink-0 mt-0.5" />
                  <span>{note}</span>
                </div>
              ))}
            </div>

            {/* Factual Educational Disclaimer */}
            <div className="p-5 bg-[#E9DFCC]/70 rounded-[2px] flex items-start gap-3 text-xs text-[var(--color-ink-muted)] font-normal leading-[1.75]">
              <Info className="w-4 h-4 text-[#C5A869] shrink-0 mt-0.5" />
              <span>
                Representative studio case documentation. Clinical recommendations and final outcomes depend on individual evaluation.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
