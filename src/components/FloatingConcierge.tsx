import React, { useState } from 'react';
import { MessageSquare, Phone, Calendar, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface FloatingConciergeProps {
  onOpenBooking: () => void;
}

export const FloatingConcierge: React.FC<FloatingConciergeProps> = ({ onOpenBooking }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Opt-in Expanded Menu */}
      {expanded && (
        <div className="bg-[#24211D] text-[#F7F4EE] p-4 rounded-[2px] border border-[#C5A869]/35 shadow-[0_20px_50px_rgba(36,33,29,0.45)] mb-1 flex flex-col gap-2.5 min-w-[228px] animate-fadeIn text-xs font-medium">
          <div className="text-[11px] uppercase tracking-[0.16em] text-[#C5A869] font-semibold border-b border-white/10 pb-2">
            Atelier Concierge
          </div>

          <button
            type="button"
            onClick={() => {
              setExpanded(false);
              onOpenBooking();
            }}
            className="flex items-center gap-2.5 py-2 text-[#F7F4EE] hover:text-[#C5A869] transition-colors text-left cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 text-[#C5A869] shrink-0" />
            <span>Reserve Consultation</span>
          </button>

          <a
            href="https://wa.me/639178425300"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 py-2 text-[#F7F4EE] hover:text-[#C5A869] transition-colors whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 text-[#C5A869] shrink-0" />
            <span>WhatsApp Direct</span>
          </a>

          <a
            href="viber://chat?number=639178425300"
            className="flex items-center gap-2.5 py-2 text-[#F7F4EE] hover:text-[#C5A869] transition-colors whitespace-nowrap"
          >
            <span className="font-semibold text-[#C5A869] text-xs w-4 text-center shrink-0">V</span>
            <span>Viber Concierge</span>
          </a>

          <a
            href={`tel:${CLINIC_INFO.mobile}`}
            className="flex items-center gap-2.5 py-2 text-[#F7F4EE] hover:text-[#C5A869] transition-colors whitespace-nowrap tabular-slashed"
          >
            <Phone className="w-4 h-4 text-[#C5A869] shrink-0" />
            <span>Call Concierge Desk</span>
          </a>

        </div>
      )}

      {/* Main Opt-In Trigger Button */}
      <button
        type="button"
        onClick={() => setExpanded(prev => !prev)}
        aria-expanded={expanded}
        className="h-11 px-4 rounded-full bg-[#24211D] text-[#F7F4EE] border border-[#C5A869]/60 hover:border-[#C5A869] shadow-[0_12px_28px_rgba(36,33,29,0.35)] flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase font-medium transition-colors cursor-pointer whitespace-nowrap"
        aria-label="Toggle concierge assistance"
      >
        <span className="font-serif tracking-[0.16em] text-[13px] text-[#F7F4EE]">Concierge</span>
        {expanded ? (
          <X className="w-4 h-4 text-[#C5A869] shrink-0" />
        ) : (
          <MessageSquare className="w-4 h-4 text-[#C5A869] shrink-0" />
        )}
      </button>
    </div>
  );
};
